/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Report step of the nightly E2E workflow: sums the targets up, sets
 * the commit status and prepares the notification.
 *
 * This file is part of AdGuard Browser Extension (https://github.com/AdguardTeam/AdguardBrowserExtension).
 *
 * AdGuard Browser Extension is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * AdGuard Browser Extension is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 * See the GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with AdGuard Browser Extension. If not, see <http://www.gnu.org/licenses/>.
 */

import fs from 'node:fs';
import path from 'node:path';

import {
    classifyResult,
    CommitState,
    decideNotification,
    Notification,
    Outcome,
    selectTargets,
    STATUS_CONTEXT,
    summarizeBranch,
    toShortSha,
} from './decisions.mjs';
import { createGitHubApi } from './github-api.mjs';
import {
    createWorkflowWriters,
    logLine,
    runAsScript,
} from './workflow-io.mjs';

const JSON_FILE_EXTENSION = '.json';

/**
 * How the outcome of a target reads in the run summary.
 */
const OUTCOME_LABELS = {
    [Outcome.Passed]: '✅ passed',
    [Outcome.Tests]: '❌ tests failed',
    [Outcome.Timeout]: '❌ timeout',
    [Outcome.BeforeTests]: '❌ failed before the tests',
    [Outcome.NoResult]: '❌ no result',
};

/**
 * Colors of the Slack message.
 */
const MessageColor = Object.freeze({
    Danger: 'danger',
    Good: 'good',
});

/**
 * Branch of the run, as the plan step passes it on.
 *
 * @typedef {object} PlannedBranch
 * @property {string} name Branch name.
 * @property {string} sha Commit the run checked.
 * @property {'success' | 'failure' | null} previousState State of the previous verified commit.
 * @property {boolean} isNightlyBranch Whether the branch is in the list of the scheduled run.
 */

/**
 * What a target job leaves for the report.
 *
 * @typedef {object} TargetResult
 * @property {string} branch Branch name.
 * @property {string} sha Commit the job checked.
 * @property {string} target Target identifier.
 * @property {number | null} exitCode Exit code the Docker stage recorded, `null` when it recorded none.
 * @property {boolean} hasJunit Whether the suite wrote its JUnit report.
 */

/**
 * What the TestOPS upload of a target leaves for the report.
 *
 * @typedef {object} TargetLaunch
 * @property {string} branch Branch name.
 * @property {string} sha Commit the results belong to.
 * @property {string} target Target identifier.
 * @property {string} launchUrl Address of the TestOPS launch.
 */

/**
 * Environment of the report step.
 *
 * @typedef {object} ReportEnv
 * @property {string} BRANCHES JSON list of the planned branches.
 * @property {string} FULL_RUN `true` for a full run.
 * @property {string} [NIGHTLY_TARGET] `all` or the one target of the run.
 * @property {string} RESULTS_DIR Directory with the result files of the targets.
 * @property {string} LAUNCHES_DIR Directory with the launch files of the targets.
 * @property {string} RUN_URL Address of the workflow run.
 */

/**
 * Reads the JSON files the jobs of the run left in a directory.
 *
 * @param {string} directory Directory the artifacts were downloaded to.
 *
 * @returns {any[]} Contents of the files; none when no job got as far as
 * uploading one and the directory was never created.
 */
export const readJsonFiles = (directory) => {
    if (!fs.existsSync(directory)) {
        return [];
    }

    return fs.readdirSync(directory)
        .filter((fileName) => fileName.endsWith(JSON_FILE_EXTENSION))
        .map((fileName) => JSON.parse(fs.readFileSync(path.join(directory, fileName), 'utf8')));
};

/**
 * Returns the state the notification of a green branch is compared with.
 *
 * @param {import('./github-api.mjs').GitHubApi} api GitHub API client.
 * @param {PlannedBranch} branch Branch of the run.
 * @param {(line: string) => void} log Writes a line to the step log.
 *
 * @returns {Promise<'success' | 'failure' | null>} The status the checked
 * commit has right now, otherwise the state the plan step found. The commit
 * gets a status after the plan step when only the failed jobs of a red run are
 * run again: the plan step is not repeated then.
 */
const getPreviousState = async (api, branch, log) => {
    try {
        return await api.getStatusState(branch.sha, STATUS_CONTEXT) ?? branch.previousState;
    } catch (error) {
        // The report must not stop here: the summary, the notification and
        // the statuses are still to come.
        log(`::warning::${branch.name}: the current commit status was not read: ${error.message}`);

        return branch.previousState;
    }
};

/**
 * Sums the run up: writes the run summary and the notification outputs and,
 * for a full run, sets the commit status of every branch.
 *
 * @param {object} dependencies What the step works with.
 * @param {ReportEnv} dependencies.env Environment of the step.
 * @param {import('./github-api.mjs').GitHubApi} dependencies.api GitHub API client.
 * @param {(directory: string) => any[]} dependencies.readFiles Reads the JSON files of a directory.
 * @param {(name: string, value: string) => void} dependencies.writeOutput Writes a step output.
 * @param {(markdown: string) => void} dependencies.writeSummary Appends to the run summary.
 * @param {(line: string) => void} [dependencies.log] Writes a line to the step log.
 *
 * @returns {Promise<{ failed: boolean }>} Whether any branch of the run is red.
 *
 * @throws Error if a commit status cannot be set.
 */
export const runReport = async ({
    env,
    api,
    readFiles,
    writeOutput,
    writeSummary,
    log = logLine,
}) => {
    /** @type {PlannedBranch[]} */
    const branches = JSON.parse(env.BRANCHES);
    const fullRun = env.FULL_RUN === 'true';
    const targets = selectTargets((env.NIGHTLY_TARGET ?? '').trim());
    /** @type {TargetResult[]} */
    const results = readFiles(env.RESULTS_DIR);
    /** @type {TargetLaunch[]} */
    const launches = readFiles(env.LAUNCHES_DIR);
    const runLink = `<${env.RUN_URL}|run>`;

    const summaries = [];
    const messages = [];
    const rows = [];
    const notes = [];
    let color = MessageColor.Good;

    for (const branch of branches) {
        /**
         * Tells whether a file of a target job belongs to this branch. A file
         * of an earlier attempt can be about another commit of the branch.
         *
         * @param {{ branch: string, sha: string }} file Result or launch file.
         *
         * @returns {boolean} True for a file about the checked commit of the branch.
         */
        const isOfBranch = (file) => file.branch === branch.name && file.sha === branch.sha;

        const {
            state,
            failedTargets,
            description,
            outcomes,
        } = summarizeBranch(
            targets,
            results.filter(isOfBranch).map((result) => ({ target: result.target, outcome: classifyResult(result) })),
        );
        const branchLaunches = launches.filter(isOfBranch);
        const shortSha = toShortSha(branch.sha);

        /**
         * Returns the address of the TestOPS launch of a target.
         *
         * @param {string} target Target identifier.
         *
         * @returns {string} The address, empty when the target has no launch.
         */
        const getLaunchUrl = (target) => branchLaunches.find((launch) => launch.target === target)?.launchUrl ?? '';

        for (const { target, outcome } of outcomes) {
            const launchUrl = getLaunchUrl(target);
            const launch = launchUrl === '' ? '—' : `[launch](${launchUrl})`;

            rows.push(`| \`${branch.name}\` | \`${shortSha}\` | ${target} | ${OUTCOME_LABELS[outcome]} | ${launch} |`);
        }

        summaries.push({ branch, state, description });

        if (!fullRun) {
            continue;
        }

        notes.push(`- \`${branch.name}\`: commit status \`${STATUS_CONTEXT}\` is \`${state}\` — ${description}`);

        // Only the branches of the scheduled run are reported to the channel.
        if (!branch.isNightlyBranch) {
            continue;
        }

        // A red branch is reported whatever came before it, so only a green
        // one needs the previous state.
        const notification = state === CommitState.Failure
            ? Notification.Failure
            : decideNotification(state, await getPreviousState(api, branch, log));

        if (notification === Notification.Failure) {
            const launchLinks = failedTargets
                .filter((target) => getLaunchUrl(target) !== '')
                .map((target) => `<${getLaunchUrl(target)}|TestOPS ${target}>`);

            color = MessageColor.Danger;
            messages.push(
                `:cross-mark: *browser-extension* nightly E2E failed on \`${branch.name}\` (${shortSha}): `
                + `${failedTargets.join(', ')} — ${[runLink, ...launchLinks].join(', ')}`,
            );
        }

        if (notification === Notification.Recovery) {
            messages.push(
                `:white_check_mark: *browser-extension* nightly E2E is green again on \`${branch.name}\` `
                + `(${shortSha}) — ${runLink}`,
            );
        }
    }

    if (!fullRun) {
        notes.push('Partial run: the commit status and the notifications are left as they are.');
    }

    const summary = [
        '## E2E nightly: results',
        '',
        '| Branch | Commit | Target | Result | TestOPS |',
        '| --- | --- | --- | --- | --- |',
        ...rows,
        '',
        ...notes,
        '',
        '',
    ].join('\n');

    writeSummary(summary);
    // The summary is not available through the API, so the log repeats it.
    log(summary);

    // The outputs go first: if setting a status fails, the notification about
    // a red run still has to leave.
    writeOutput('notify', String(messages.length > 0));
    writeOutput('color', color);
    writeOutput('message', messages.join('\n'));

    if (fullRun) {
        const errors = [];

        // One failed request must not leave the other branches without a status.
        for (const { branch, state, description } of summaries) {
            try {
                await api.setStatus(branch.sha, {
                    state,
                    context: STATUS_CONTEXT,
                    description,
                    targetUrl: env.RUN_URL,
                });
            } catch (error) {
                errors.push(`Commit status not set for ${branch.name}: ${error.message}`);
            }
        }

        if (errors.length > 0) {
            throw new Error(errors.join('; '));
        }
    }

    return { failed: summaries.some(({ state }) => state === CommitState.Failure) };
};

await runAsScript(import.meta.url, async () => {
    const { env } = process;

    const { failed } = await runReport({
        env,
        api: createGitHubApi({ token: env.GITHUB_TOKEN, repository: env.GITHUB_REPOSITORY }),
        readFiles: readJsonFiles,
        ...createWorkflowWriters(env),
    });

    // A red branch makes the run red.
    if (failed) {
        process.exitCode = 1;
    }
});
