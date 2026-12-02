/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Plan step of the nightly E2E workflow: picks the branches and the
 * targets of the run and passes them to the next jobs.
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

import {
    buildMatrix,
    findPreviousState,
    firstParentChain,
    isFullRun,
    parseBranchList,
    planBranch,
    selectTargets,
    SkipReason,
    STATUS_CONTEXT,
    toShortSha,
} from './decisions.mjs';
import { createGitHubApi } from './github-api.mjs';
import {
    createWorkflowWriters,
    logLine,
    runAsScript,
} from './workflow-io.mjs';

/**
 * Directory whose presence tells that a commit has the nightly suite.
 */
const SUITE_PATH = 'tests/e2e-nightly';

/**
 * How many ancestors of the HEAD are searched for the previous status.
 */
const PREVIOUS_STATE_LOOKBACK = 30;

/**
 * How many commits one page of the history holds.
 */
const COMMITS_PAGE_SIZE = 100;

/**
 * The most pages of the history requested to find those ancestors. A merge
 * brings the commits of the merged branch into the page, so one page does not
 * always hold enough first-parent steps.
 */
const COMMITS_MAX_PAGES = 5;

/**
 * Skip reasons that deserve a warning: the branch list or the branch itself
 * needs attention. A verified HEAD is the expected reason to skip a branch.
 */
const WARNING_REASONS = [SkipReason.BranchNotFound, SkipReason.NoSuite];

/**
 * Environment of the plan step.
 *
 * @typedef {object} PlanEnv
 * @property {string} [NIGHTLY_BRANCHES] Branches of a scheduled run, separated by whitespace.
 * @property {string} [NIGHTLY_REF] Branch requested for this run; empty runs the branch list.
 * @property {string} [NIGHTLY_TARGET] `all` or one target.
 * @property {string} [NIGHTLY_FILTER] Test name filter; empty runs every test.
 */

/**
 * Collects the first-parent ancestors of a commit, requesting more of the
 * history while the chain is shorter than needed.
 *
 * @param {import('./github-api.mjs').GitHubApi} api GitHub API client.
 * @param {string} sha Commit to start from.
 *
 * @returns {Promise<string[]>} Ancestors from the nearest one.
 */
const getAncestors = async (api, sha) => {
    const commits = [];
    let chain = [];

    for (let page = 1; page <= COMMITS_MAX_PAGES; page += 1) {
        const pageCommits = await api.listCommits(sha, COMMITS_PAGE_SIZE, page);

        commits.push(...pageCommits);
        chain = firstParentChain(sha, commits, PREVIOUS_STATE_LOOKBACK);

        if (chain.length >= PREVIOUS_STATE_LOOKBACK || pageCommits.length < COMMITS_PAGE_SIZE) {
            break;
        }
    }

    return chain;
};

/**
 * Finds the state of the previous verified commit of a branch: the status of
 * the HEAD if it has one, otherwise of its nearest first-parent ancestor.
 *
 * @param {import('./github-api.mjs').GitHubApi} api GitHub API client.
 * @param {string} sha HEAD commit of the branch.
 * @param {'success' | 'failure' | null} headState State of the status on the HEAD.
 *
 * @returns {Promise<'success' | 'failure' | null>} The previous state, `null`
 * when neither the HEAD nor the searched ancestors have a status.
 */
const getPreviousState = async (api, sha, headState) => {
    const history = [headState];

    if (headState === null) {
        for (const ancestor of await getAncestors(api, sha)) {
            const state = await api.getStatusState(ancestor, STATUS_CONTEXT);

            history.push(state);

            if (state !== null) {
                break;
            }
        }
    }

    return findPreviousState(history);
};

/**
 * Plans the run and writes the plan to the step outputs and the run summary.
 *
 * @param {object} dependencies What the step works with.
 * @param {PlanEnv} dependencies.env Environment of the step.
 * @param {import('./github-api.mjs').GitHubApi} dependencies.api GitHub API client.
 * @param {(name: string, value: string) => void} dependencies.writeOutput Writes a step output.
 * @param {(markdown: string) => void} dependencies.writeSummary Appends to the run summary.
 * @param {(line: string) => void} [dependencies.log] Writes a line to the step log.
 *
 * @throws Error if the branch requested for the run cannot be checked.
 */
export const runPlan = async ({
    env,
    api,
    writeOutput,
    writeSummary,
    log = logLine,
}) => {
    const requestedBranch = (env.NIGHTLY_REF ?? '').trim();
    const target = (env.NIGHTLY_TARGET ?? '').trim();
    const nightlyBranches = parseBranchList(env.NIGHTLY_BRANCHES ?? '');

    const targets = selectTargets(target);
    const fullRun = isFullRun(target, env.NIGHTLY_FILTER ?? '');
    const isExplicit = requestedBranch !== '';
    const names = isExplicit ? [requestedBranch] : nightlyBranches;

    const branches = [];
    const rows = [];
    const errors = [];

    for (const name of names) {
        const isNightlyBranch = nightlyBranches.includes(name);
        const sha = await api.getBranchSha(name);
        const hasSuite = sha !== null && await api.hasPath(sha, SUITE_PATH);
        // Only a full run sets the status, so only a full run reads it.
        const headState = hasSuite && fullRun ? await api.getStatusState(sha, STATUS_CONTEXT) : null;
        const { run, reason } = planBranch({
            name,
            sha,
            hasSuite,
            headState,
            duplicateOf: branches.find((branch) => branch.sha === sha)?.name ?? null,
            isExplicit,
        }, fullRun);

        const commit = sha === null ? '—' : `\`${toShortSha(sha)}\``;

        rows.push(`| \`${name}\` | ${commit} | ${run ? 'run' : 'skip'} | ${reason} |`);

        if (!run && isExplicit) {
            // A branch asked for by name that cannot be checked is a mistake
            // in the request, not a branch to skip.
            errors.push(`${name}: ${reason}`);
        } else if (WARNING_REASONS.includes(reason)) {
            log(`::warning::${name}: ${reason}`);
        }

        if (run) {
            branches.push({
                name,
                sha,
                // Only a full run of a nightly branch can notify, and only
                // the notification needs the previous state.
                previousState: fullRun && isNightlyBranch ? await getPreviousState(api, sha, headState) : null,
                isNightlyBranch,
            });
        }
    }

    writeOutput('matrix', JSON.stringify(buildMatrix(branches, targets)));
    writeOutput('branches', JSON.stringify(branches));
    writeOutput('full-run', String(fullRun));
    writeOutput('has-work', String(branches.length > 0));

    const summary = [
        '## E2E nightly: plan',
        '',
        `${fullRun ? 'Full' : 'Partial'} run on ${targets.join(', ')}. Node.js ${process.version}.`,
        '',
        '| Branch | Commit | Decision | Reason |',
        '| --- | --- | --- | --- |',
        ...rows,
        '',
        '',
    ].join('\n');

    writeSummary(summary);
    // The summary is not available through the API, so the log repeats it.
    log(summary);

    if (errors.length > 0) {
        throw new Error(errors.join('; '));
    }
};

await runAsScript(import.meta.url, async () => {
    const { env } = process;

    await runPlan({
        env,
        api: createGitHubApi({ token: env.GITHUB_TOKEN, repository: env.GITHUB_REPOSITORY }),
        ...createWorkflowWriters(env),
    });
});
