/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file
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

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { TARGETS } from '../../../tools/ci/e2e-nightly/decisions.mjs';
import { createGitHubApi } from '../../../tools/ci/e2e-nightly/github-api.mjs';
import { runPlan } from '../../../tools/ci/e2e-nightly/plan.mjs';
import { readJsonFiles, runReport } from '../../../tools/ci/e2e-nightly/report.mjs';
import { formatOutput } from '../../../tools/ci/e2e-nightly/workflow-io.mjs';

const MASTER = 'master';
const RELEASE = 'release-wip/v5.7';
const FEATURE = 'feature/some-work';

const MASTER_SHA = '1111111111111111111111111111111111111111';
const RELEASE_SHA = '2222222222222222222222222222222222222222';
const FEATURE_SHA = '3333333333333333333333333333333333333333';
const PARENT_SHA = '4444444444444444444444444444444444444444';
const MERGED_SHA = '5555555555555555555555555555555555555555';

const SUITE_PATH = 'tests/e2e-nightly';

const RESULTS_DIR = 'results';
const LAUNCHES_DIR = 'launches';

const RUN_URL = 'https://github.example/owner/repo/actions/runs/1';
const LAUNCH_URL = 'https://reports.example/launch/42';

const STATUS_ERROR = 'GitHub API failed with status 502';

type CommitState = 'success' | 'failure';

type Commit = {
    sha: string;
    parents: string[];
};

type FakeRepository = {
    /**
     * HEAD commits by branch name.
     */
    branches?: Record<string, string>;

    /**
     * Commits that have the nightly suite.
     */
    suites?: string[];

    /**
     * States of the nightly status by commit.
     */
    statuses?: Record<string, CommitState>;

    /**
     * Pages of the history the API returns for any commit.
     */
    commitPages?: Commit[][];
};

/**
 * Creates a GitHub API double that answers from the given repository state.
 *
 * @param repository Repository state.
 *
 * @returns API double; its methods record their calls.
 */
const createFakeApi = (repository: FakeRepository = {}) => ({
    getBranchSha: vi.fn(async (branch: string) => repository.branches?.[branch] ?? null),
    hasPath: vi.fn(async (sha: string) => repository.suites?.includes(sha) ?? false),
    getStatusState: vi.fn<(sha: string, context: string) => Promise<CommitState | null>>(
        async (sha) => repository.statuses?.[sha] ?? null),
    listCommits: vi.fn(async (sha: string, perPage: number, page: number) => repository.commitPages?.[page - 1] ?? []),
    setStatus: vi.fn<(sha: string) => Promise<void>>(async () => {}),
});

/**
 * Runs the plan script against a fake repository.
 *
 * @param env Workflow inputs that differ from a scheduled run.
 * @param repository Repository state.
 *
 * @returns Outputs by name, the summary, the log, the API double and the
 * error the script ended with, if any.
 */
const plan = async (env: Record<string, string>, repository: FakeRepository) => {
    const outputs = new Map<string, string>();
    const summary: string[] = [];
    const log: string[] = [];
    const api = createFakeApi(repository);
    let error: Error | null = null;

    try {
        await runPlan({
            env: {
                NIGHTLY_BRANCHES: `${MASTER} ${RELEASE}`,
                NIGHTLY_REF: '',
                NIGHTLY_TARGET: 'all',
                NIGHTLY_FILTER: '',
                ...env,
            },
            api,
            writeOutput: (name, value) => outputs.set(name, value),
            writeSummary: (markdown) => summary.push(markdown),
            log: (line) => log.push(line),
        });
    } catch (caught) {
        error = caught as Error;
    }

    return {
        matrix: JSON.parse(outputs.get('matrix')!) as Array<{ branch: string; target: string }>,
        branches: JSON.parse(outputs.get('branches')!) as Array<{
            name: string;
            sha: string;
            previousState: CommitState | null;
            isNightlyBranch: boolean;
        }>,
        fullRun: outputs.get('full-run'),
        hasWork: outputs.get('has-work'),
        summary: summary.join(''),
        log: log.join('\n'),
        api,
        error,
    };
};

type TargetResult = {
    branch: string;
    sha: string;
    target: string;
    exitCode: number | null;
    hasJunit: boolean;
};

type TargetLaunch = {
    branch: string;
    sha: string;
    target: string;
    launchUrl: string;
};

/**
 * Builds the result file of a target that passed.
 *
 * @param target Target identifier.
 * @param overrides Fields that differ from a passed target of `master`.
 *
 * @returns Result file content.
 */
const targetResult = (target: string, overrides: Partial<TargetResult> = {}): TargetResult => ({
    branch: MASTER,
    sha: MASTER_SHA,
    target,
    exitCode: 0,
    hasJunit: true,
    ...overrides,
});

/**
 * Builds the entry of the `branches` output for `master`.
 *
 * @param overrides Fields that differ.
 *
 * @returns Branch entry.
 */
const plannedBranch = (overrides: Record<string, unknown> = {}) => ({
    name: MASTER,
    sha: MASTER_SHA,
    previousState: null,
    isNightlyBranch: true,
    ...overrides,
});

/**
 * Runs the report script.
 *
 * @param options Planned branches, files of the target jobs and what differs
 * from a full run on a repository without statuses.
 * @param options.branches Planned branches.
 * @param options.results Result files.
 * @param options.launches Launch files.
 * @param options.env Inputs that differ from a full run.
 * @param options.repository Repository state.
 * @param options.getStatusState Replacement for reading a commit status.
 * @param options.setStatus Replacement for setting a commit status.
 *
 * @returns Outputs by name, the summary, the log, the API double, whether the
 * run failed and the error the script ended with, if any.
 */
const report = async ({
    branches = [plannedBranch()],
    results,
    launches = [],
    env = {},
    repository = {},
    getStatusState,
    setStatus,
}: {
    branches?: Array<ReturnType<typeof plannedBranch>>;
    results: TargetResult[];
    launches?: TargetLaunch[];
    env?: Record<string, string>;
    repository?: FakeRepository;
    getStatusState?: () => Promise<CommitState | null>;
    setStatus?: (sha: string) => Promise<void>;
}) => {
    const outputs = new Map<string, string>();
    const summary: string[] = [];
    const log: string[] = [];
    const api = createFakeApi(repository);
    let failed: boolean | null = null;
    let error: Error | null = null;

    if (getStatusState) {
        api.getStatusState.mockImplementation(getStatusState);
    }

    if (setStatus) {
        api.setStatus.mockImplementation(setStatus);
    }

    try {
        ({ failed } = await runReport({
            env: {
                BRANCHES: JSON.stringify(branches),
                FULL_RUN: 'true',
                NIGHTLY_TARGET: 'all',
                RESULTS_DIR,
                LAUNCHES_DIR,
                RUN_URL,
                ...env,
            },
            api,
            readFiles: (directory) => (directory === RESULTS_DIR ? results : launches),
            writeOutput: (name, value) => outputs.set(name, value),
            writeSummary: (markdown) => summary.push(markdown),
            log: (line) => log.push(line),
        }));
    } catch (caught) {
        error = caught as Error;
    }

    return {
        log: log.join('\n'),
        notify: outputs.get('notify'),
        color: outputs.get('color'),
        message: outputs.get('message'),
        summary: summary.join(''),
        api,
        failed,
        error,
    };
};

const ALL_PASSED = TARGETS.map((target) => targetResult(target));

describe('plan', () => {
    it('skips a branch without the suite and gives the reason in the summary', async () => {
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA, [RELEASE]: RELEASE_SHA },
            suites: [MASTER_SHA],
        });

        expect(result.branches.map(({ name }) => name)).toEqual([MASTER]);
        expect(result.summary).toContain(`| \`${RELEASE}\` | \`2222222\` | skip | no tests/e2e-nightly |`);
        expect(result.log).toContain(`::warning::${RELEASE}: no tests/e2e-nightly`);
        expect(result.error).toBeNull();
    });

    it('gives the reason in the summary when a branch does not exist', async () => {
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
        });

        expect(result.summary).toContain(`| \`${RELEASE}\` | — | skip | branch not found |`);
        expect(result.log).toContain(`::warning::${RELEASE}: branch not found`);
        expect(result.error).toBeNull();
    });

    it('skips a green HEAD', async () => {
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
            statuses: { [MASTER_SHA]: 'success' },
        });

        expect(result.branches).toEqual([]);
        expect(result.summary).toContain(`| \`${MASTER}\` | \`1111111\` | skip | HEAD already verified |`);
        expect(result.log).not.toContain(`::warning::${MASTER}`);
    });

    it('runs a red HEAD again with the failure as the previous state', async () => {
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
            statuses: { [MASTER_SHA]: 'failure' },
        });

        expect(result.branches).toEqual([{
            name: MASTER,
            sha: MASTER_SHA,
            previousState: 'failure',
            isNightlyBranch: true,
        }]);
    });

    it('takes the previous state along the first parent, not from the merged branch', async () => {
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
            statuses: { [MERGED_SHA]: 'failure', [PARENT_SHA]: 'success' },
            commitPages: [[
                { sha: MASTER_SHA, parents: [PARENT_SHA, MERGED_SHA] },
                { sha: MERGED_SHA, parents: [] },
                { sha: PARENT_SHA, parents: [] },
            ]],
        });

        expect(result.branches[0]?.previousState).toBe('success');
    });

    it('requests the next page of the history when the first one ends before the ancestors do', async () => {
        const mergedCommits = Array.from({ length: 98 }, (_, index) => ({
            sha: `merged-${index}`,
            parents: [`merged-${index + 1}`],
        }));
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
            statuses: { 'verified-ancestor': 'failure' },
            commitPages: [
                [
                    { sha: MASTER_SHA, parents: [PARENT_SHA, 'merged-0'] },
                    ...mergedCommits,
                    { sha: PARENT_SHA, parents: ['own-ancestor'] },
                ],
                [
                    { sha: 'own-ancestor', parents: ['verified-ancestor'] },
                ],
            ],
        });

        expect(result.api.listCommits).toHaveBeenCalledTimes(2);
        expect(result.branches[0]?.previousState).toBe('failure');
    });

    it('runs one of two branches that point at the same commit', async () => {
        const result = await plan({}, {
            branches: { [MASTER]: MASTER_SHA, [RELEASE]: MASTER_SHA },
            suites: [MASTER_SHA],
        });

        expect(result.branches.map(({ name }) => name)).toEqual([MASTER]);
        expect(result.matrix).toHaveLength(3);
        expect(result.summary).toContain(`| \`${RELEASE}\` | \`1111111\` | skip | same commit as \`${MASTER}\` |`);
    });

    it('runs the requested branch even when its HEAD is green', async () => {
        const result = await plan({ NIGHTLY_REF: FEATURE }, {
            branches: { [FEATURE]: FEATURE_SHA },
            suites: [FEATURE_SHA],
            statuses: { [FEATURE_SHA]: 'success' },
        });

        expect(result.branches.map(({ name }) => name)).toEqual([FEATURE]);
        expect(result.fullRun).toBe('true');
        expect(result.hasWork).toBe('true');
    });

    it('fails when the requested branch does not exist', async () => {
        const result = await plan({ NIGHTLY_REF: 'no-such-branch' }, {});

        expect(result.error?.message).toBe('no-such-branch: branch not found');
        expect(result.hasWork).toBe('false');
        expect(result.summary).toContain('| `no-such-branch` | — | skip | branch not found |');
    });

    it('fails when the requested branch has no suite', async () => {
        const result = await plan({ NIGHTLY_REF: FEATURE }, {
            branches: { [FEATURE]: FEATURE_SHA },
        });

        expect(result.error?.message).toBe(`${FEATURE}: no tests/e2e-nightly`);
    });

    it('marks a branch of the list as a nightly branch', async () => {
        const result = await plan({}, {
            branches: { [RELEASE]: RELEASE_SHA },
            suites: [RELEASE_SHA],
        });

        expect(result.branches[0]).toMatchObject({ name: RELEASE, isNightlyBranch: true });
    });

    it('marks a requested branch of the list as a nightly branch', async () => {
        const result = await plan({ NIGHTLY_REF: MASTER }, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
        });

        expect(result.branches[0]?.isNightlyBranch).toBe(true);
    });

    it('does not mark a requested branch outside the list as a nightly branch', async () => {
        const result = await plan({ NIGHTLY_REF: FEATURE }, {
            branches: { [FEATURE]: FEATURE_SHA },
            suites: [FEATURE_SHA],
        });

        expect(result.branches[0]?.isNightlyBranch).toBe(false);
    });

    it('gives one matrix row and a partial run for one target', async () => {
        const result = await plan({ NIGHTLY_TARGET: 'chrome-mv2' }, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
        });

        expect(result.matrix).toEqual([{
            branch: MASTER,
            sha: MASTER_SHA,
            slug: MASTER,
            target: 'chrome-mv2',
        }]);
        expect(result.fullRun).toBe('false');
    });

    it('runs a green HEAD when a filter is set', async () => {
        const result = await plan({ NIGHTLY_FILTER: '12802' }, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
            statuses: { [MASTER_SHA]: 'success' },
        });

        expect(result.matrix).toHaveLength(3);
        expect(result.fullRun).toBe('false');
    });

    it('reads no statuses and no history in a partial run', async () => {
        const result = await plan({ NIGHTLY_FILTER: '12802' }, {
            branches: { [MASTER]: MASTER_SHA },
            suites: [MASTER_SHA],
        });

        expect(result.api.getStatusState).not.toHaveBeenCalled();
        expect(result.api.listCommits).not.toHaveBeenCalled();
        expect(result.branches[0]?.previousState).toBeNull();
    });

    it('reports no work and an empty matrix when no branch runs', async () => {
        const result = await plan({}, {});

        expect(result.hasWork).toBe('false');
        expect(result.matrix).toEqual([]);
        expect(result.branches).toEqual([]);
    });

    it('puts the Node.js version into the summary', async () => {
        const result = await plan({}, {});

        expect(result.summary).toContain(`Node.js ${process.version}`);
    });

    it('repeats the summary in the log', async () => {
        const result = await plan({}, {});

        expect(result.log).toContain(result.summary.trim());
    });
});

describe('report', () => {
    it('sets a green status and stays silent when all targets passed', async () => {
        const result = await report({ results: ALL_PASSED });

        expect(result.api.setStatus).toHaveBeenCalledExactlyOnceWith(MASTER_SHA, {
            state: 'success',
            context: 'e2e-nightly',
            description: 'All 3 targets passed',
            targetUrl: RUN_URL,
        });
        expect(result.notify).toBe('false');
        expect(result.failed).toBe(false);
    });

    it('sets a red status and notifies with the branch and the target when one target failed', async () => {
        const result = await report({
            results: [
                targetResult('chrome-mv3'),
                targetResult('chrome-mv2', { exitCode: 1 }),
                targetResult('firefox-mv2'),
            ],
        });

        expect(result.api.setStatus).toHaveBeenCalledExactlyOnceWith(MASTER_SHA, {
            state: 'failure',
            context: 'e2e-nightly',
            description: 'Failed: chrome-mv2',
            targetUrl: RUN_URL,
        });
        expect(result.notify).toBe('true');
        expect(result.color).toBe('danger');
        expect(result.message).toBe(
            `:cross-mark: *browser-extension* nightly E2E failed on \`${MASTER}\` (1111111): chrome-mv2 — <${RUN_URL}|run>`,
        );
        expect(result.failed).toBe(true);
    });

    it('does not read the commit status for a red branch', async () => {
        const result = await report({ results: [] });

        expect(result.api.getStatusState).not.toHaveBeenCalled();
        expect(result.notify).toBe('true');
    });

    it('notifies about the recovery when a green run follows a red one', async () => {
        const result = await report({
            branches: [plannedBranch({ previousState: 'failure' })],
            results: ALL_PASSED,
        });

        expect(result.notify).toBe('true');
        expect(result.color).toBe('good');
        expect(result.message).toBe(
            `:white_check_mark: *browser-extension* nightly E2E is green again on \`${MASTER}\` (1111111) — <${RUN_URL}|run>`,
        );
    });

    it('notifies about the recovery when the commit itself was red before this attempt', async () => {
        const result = await report({
            results: ALL_PASSED,
            repository: { statuses: { [MASTER_SHA]: 'failure' } },
        });

        expect(result.notify).toBe('true');
        expect(result.message).toContain(`green again on \`${MASTER}\``);
    });

    it('falls back to the planned previous state when the commit status cannot be read', async () => {
        const result = await report({
            branches: [plannedBranch({ previousState: 'failure' })],
            results: ALL_PASSED,
            getStatusState: async () => {
                throw new Error(STATUS_ERROR);
            },
        });

        expect(result.error).toBeNull();
        expect(result.message).toContain(`green again on \`${MASTER}\``);
        expect(result.log).toContain(`::warning::${MASTER}: the current commit status was not read: ${STATUS_ERROR}`);
        expect(result.api.setStatus).toHaveBeenCalledTimes(1);
    });

    it('sets no status and stays silent in a partial run', async () => {
        const result = await report({
            results: [targetResult('chrome-mv2', { exitCode: 1 })],
            env: { FULL_RUN: 'false', NIGHTLY_TARGET: 'chrome-mv2' },
        });

        expect(result.api.setStatus).not.toHaveBeenCalled();
        expect(result.notify).toBe('false');
        expect(result.failed).toBe(true);
    });

    it('expects only the selected target in a partial run', async () => {
        const result = await report({
            results: [targetResult('chrome-mv2')],
            env: { FULL_RUN: 'false', NIGHTLY_TARGET: 'chrome-mv2' },
        });

        expect(result.failed).toBe(false);
        expect(result.summary).not.toContain('chrome-mv3');
    });

    it('sets the status and stays silent for a branch outside the list', async () => {
        const result = await report({
            branches: [plannedBranch({ name: FEATURE, sha: FEATURE_SHA, isNightlyBranch: false })],
            results: [
                targetResult('chrome-mv3', { branch: FEATURE, sha: FEATURE_SHA, exitCode: 1 }),
                targetResult('chrome-mv2', { branch: FEATURE, sha: FEATURE_SHA }),
                targetResult('firefox-mv2', { branch: FEATURE, sha: FEATURE_SHA }),
            ],
        });

        expect(result.api.setStatus).toHaveBeenCalledExactlyOnceWith(
            FEATURE_SHA,
            expect.objectContaining({ state: 'failure' }),
        );
        expect(result.notify).toBe('false');
    });

    it('counts a target without a result file as having no result', async () => {
        const result = await report({
            results: [targetResult('chrome-mv3'), targetResult('chrome-mv2')],
        });

        expect(result.summary).toContain(`| \`${MASTER}\` | \`1111111\` | firefox-mv2 | ❌ no result | — |`);
        expect(result.api.setStatus).toHaveBeenCalledExactlyOnceWith(
            MASTER_SHA,
            expect.objectContaining({ description: 'Failed: firefox-mv2' }),
        );
    });

    it('ignores a result file about another commit of the branch', async () => {
        const result = await report({
            results: [
                targetResult('chrome-mv3'),
                targetResult('chrome-mv2'),
                targetResult('firefox-mv2', { sha: PARENT_SHA }),
            ],
        });

        expect(result.summary).toContain(`| \`${MASTER}\` | \`1111111\` | firefox-mv2 | ❌ no result | — |`);
    });

    it('says that a target failed before the tests when it left no JUnit report', async () => {
        const result = await report({
            results: [
                targetResult('chrome-mv3', { exitCode: 1, hasJunit: false }),
                targetResult('chrome-mv2'),
                targetResult('firefox-mv2'),
            ],
        });

        expect(result.summary).toContain(
            `| \`${MASTER}\` | \`1111111\` | chrome-mv3 | ❌ failed before the tests | — |`,
        );
    });

    it('names the timeout as the reason when the suite ran out of time', async () => {
        const result = await report({
            results: [
                targetResult('chrome-mv3', { exitCode: 124, hasJunit: false }),
                targetResult('chrome-mv2'),
                targetResult('firefox-mv2'),
            ],
        });

        expect(result.summary).toContain(`| \`${MASTER}\` | \`1111111\` | chrome-mv3 | ❌ timeout | — |`);
    });

    it('links the TestOPS launch in the message and in the summary', async () => {
        const result = await report({
            results: [
                targetResult('chrome-mv3'),
                targetResult('chrome-mv2', { exitCode: 1 }),
                targetResult('firefox-mv2'),
            ],
            launches: [{
                branch: MASTER,
                sha: MASTER_SHA,
                target: 'chrome-mv2',
                launchUrl: LAUNCH_URL,
            }],
        });

        expect(result.message).toContain(`<${RUN_URL}|run>, <${LAUNCH_URL}|TestOPS chrome-mv2>`);
        expect(result.summary).toContain(`| chrome-mv2 | ❌ tests failed | [launch](${LAUNCH_URL}) |`);
    });

    it('counts every target as having no result when there are no result files', async () => {
        const result = await report({ results: [] });

        expect(result.api.setStatus).toHaveBeenCalledExactlyOnceWith(
            MASTER_SHA,
            expect.objectContaining({ description: 'Failed: chrome-mv3, chrome-mv2, firefox-mv2' }),
        );
    });

    it('sets the status of the other branches when one status cannot be set', async () => {
        const result = await report({
            branches: [
                plannedBranch(),
                plannedBranch({ name: RELEASE, sha: RELEASE_SHA }),
            ],
            results: [
                ...ALL_PASSED,
                ...TARGETS.map((target) => targetResult(target, { branch: RELEASE, sha: RELEASE_SHA })),
            ],
            setStatus: async (sha) => {
                if (sha === MASTER_SHA) {
                    throw new Error(STATUS_ERROR);
                }
            },
        });

        expect(result.error?.message).toBe(`Commit status not set for ${MASTER}: ${STATUS_ERROR}`);
        expect(result.api.setStatus).toHaveBeenCalledWith(RELEASE_SHA, expect.objectContaining({ state: 'success' }));
    });

    it('writes the notification before it sets the statuses', async () => {
        const result = await report({
            results: [],
            setStatus: async () => {
                throw new Error(STATUS_ERROR);
            },
        });

        expect(result.error?.message).toContain('Commit status not set');
        expect(result.notify).toBe('true');
    });

    it('repeats the summary in the log', async () => {
        const result = await report({ results: ALL_PASSED });

        expect(result.log).toContain(result.summary.trim());
    });

    it('writes one message line for every branch', async () => {
        const result = await report({
            branches: [
                plannedBranch(),
                plannedBranch({ name: RELEASE, sha: RELEASE_SHA, previousState: 'failure' }),
            ],
            results: [
                targetResult('chrome-mv3', { exitCode: 1 }),
                targetResult('chrome-mv2'),
                targetResult('firefox-mv2'),
                ...TARGETS.map((target) => targetResult(target, { branch: RELEASE, sha: RELEASE_SHA })),
            ],
        });

        const lines = result.message!.split('\n');

        expect(lines).toHaveLength(2);
        expect(lines[0]).toContain(`failed on \`${MASTER}\``);
        expect(lines[1]).toContain(`green again on \`${RELEASE}\``);
        expect(result.color).toBe('danger');
        expect(result.api.setStatus).toHaveBeenCalledTimes(2);
    });
});

describe('readJsonFiles', () => {
    it('returns nothing when the directory does not exist', () => {
        expect(readJsonFiles(path.join(os.tmpdir(), 'e2e-nightly-no-such-directory'))).toEqual([]);
    });

    it('reads every JSON file of the directory', () => {
        const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-nightly-results-'));

        try {
            TARGETS.forEach((target) => {
                fs.writeFileSync(path.join(directory, `master-${target}.json`), JSON.stringify(targetResult(target)));
            });

            expect(readJsonFiles(directory).map(({ target }) => target).sort()).toEqual([...TARGETS].sort());
        } finally {
            fs.rmSync(directory, { recursive: true, force: true });
        }
    });
});

describe('script entry point', () => {
    it('runs when the script is started through a symbolic link', () => {
        const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-nightly-entry-'));
        const scriptsLink = path.join(directory, 'scripts');
        const outputPath = path.join(directory, 'output.txt');

        try {
            fs.symlinkSync(path.resolve(__dirname, '../../../tools/ci/e2e-nightly'), scriptsLink);

            // No branch to check, so the script makes no request.
            const result = spawnSync(process.execPath, [path.join(scriptsLink, 'plan.mjs')], {
                env: {
                    PATH: process.env.PATH,
                    GITHUB_TOKEN: 'token',
                    GITHUB_REPOSITORY: 'owner/repo',
                    GITHUB_OUTPUT: outputPath,
                    GITHUB_STEP_SUMMARY: path.join(directory, 'summary.md'),
                    NIGHTLY_BRANCHES: '',
                },
                encoding: 'utf8',
            });

            expect(result.status).toBe(0);
            expect(fs.readFileSync(outputPath, 'utf8')).toContain('has-work=false\n');
        } finally {
            fs.rmSync(directory, { recursive: true, force: true });
        }
    });
});

describe('formatOutput', () => {
    it('writes a one-line value as a pair', () => {
        expect(formatOutput('notify', 'true')).toBe('notify=true\n');
    });

    it('writes a multi-line value between delimiter lines', () => {
        const lines = formatOutput('message', 'first\nsecond').split('\n');
        const delimiter = lines[3];

        expect(delimiter).toMatch(/^ghadelimiter_[0-9a-f-]+$/);
        expect(lines).toEqual([`message<<${delimiter}`, 'first', 'second', delimiter, '']);
    });
});

describe('github-api', () => {
    const REPOSITORY = 'owner/repo';
    const API_URL = 'https://api.github.com';

    type FakeResponse = {
        status: number;
        ok: boolean;
        json: () => Promise<unknown>;
        text: () => Promise<string>;
    };

    /**
     * Creates the API client over a `fetch` double with one canned response.
     *
     * @param status Response status.
     * @param body Response body.
     *
     * @returns The client and the `fetch` double.
     */
    const createApi = (status: number, body: unknown = {}) => {
        const fetchImpl = vi.fn<(url: string, init: { method: string; body?: string }) => Promise<FakeResponse>>(
            async () => ({
                status,
                ok: status >= 200 && status < 300,
                json: async () => body,
                text: async () => JSON.stringify(body),
            }));

        return {
            api: createGitHubApi({ token: 'token', repository: REPOSITORY, fetchImpl }),
            fetchImpl,
        };
    };

    it('returns null for a branch that does not exist', async () => {
        const { api } = createApi(404);

        await expect(api.getBranchSha('no-such-branch')).resolves.toBeNull();
    });

    it('returns the HEAD commit of a branch', async () => {
        const { api } = createApi(200, { commit: { sha: MASTER_SHA } });

        await expect(api.getBranchSha(MASTER)).resolves.toBe(MASTER_SHA);
    });

    it('keeps the slash of a branch name in the address', async () => {
        const { api, fetchImpl } = createApi(200, { commit: { sha: RELEASE_SHA } });

        await api.getBranchSha('release-wip/v5.7 #1');

        expect(fetchImpl.mock.calls[0]?.[0]).toBe(`${API_URL}/repos/${REPOSITORY}/branches/release-wip/v5.7%20%231`);
    });

    it('reports a missing path as absent', async () => {
        const { api } = createApi(404);

        await expect(api.hasPath(MASTER_SHA, SUITE_PATH)).resolves.toBe(false);
    });

    it('takes the newest status of the context', async () => {
        const { api } = createApi(200, [
            { context: 'other', state: 'failure' },
            { context: 'e2e-nightly', state: 'success' },
            { context: 'e2e-nightly', state: 'failure' },
        ]);

        await expect(api.getStatusState(MASTER_SHA, 'e2e-nightly')).resolves.toBe('success');
    });

    it('treats a pending status as no status', async () => {
        const { api } = createApi(200, [{ context: 'e2e-nightly', state: 'pending' }]);

        await expect(api.getStatusState(MASTER_SHA, 'e2e-nightly')).resolves.toBeNull();
    });

    it('treats an error status as a failure', async () => {
        const { api } = createApi(200, [{ context: 'e2e-nightly', state: 'error' }]);

        await expect(api.getStatusState(MASTER_SHA, 'e2e-nightly')).resolves.toBe('failure');
    });

    it('returns commits with the SHAs of their parents', async () => {
        const { api } = createApi(200, [
            { sha: MASTER_SHA, parents: [{ sha: PARENT_SHA }, { sha: MERGED_SHA }] },
        ]);

        await expect(api.listCommits(MASTER_SHA, 100, 1)).resolves.toEqual([
            { sha: MASTER_SHA, parents: [PARENT_SHA, MERGED_SHA] },
        ]);
    });

    it('requests the given page of the history', async () => {
        const { api, fetchImpl } = createApi(200, []);

        await api.listCommits(MASTER_SHA, 100, 2);

        expect(fetchImpl.mock.calls[0]?.[0]).toBe(
            `${API_URL}/repos/${REPOSITORY}/commits?sha=${MASTER_SHA}&per_page=100&page=2`,
        );
    });

    it('posts a commit status', async () => {
        const { api, fetchImpl } = createApi(201);

        await api.setStatus(MASTER_SHA, {
            state: 'failure',
            context: 'e2e-nightly',
            description: 'Failed: chrome-mv2',
            targetUrl: RUN_URL,
        });

        const [url, init] = fetchImpl.mock.calls[0]!;

        expect(url).toBe(`${API_URL}/repos/${REPOSITORY}/statuses/${MASTER_SHA}`);
        expect(init.method).toBe('POST');
        expect(JSON.parse(init.body!)).toEqual({
            state: 'failure',
            context: 'e2e-nightly',
            description: 'Failed: chrome-mv2',
            target_url: RUN_URL,
        });
    });

    it('throws with the method, the path, the status and the response body on an error', async () => {
        const { api } = createApi(403, { message: 'Resource not accessible by integration' });

        await expect(api.getBranchSha(MASTER)).rejects.toThrow(
            `GitHub API GET /repos/${REPOSITORY}/branches/${MASTER} failed with status 403: `
            + '{"message":"Resource not accessible by integration"}',
        );
    });

    it('asks for Node.js 18 when fetch is missing', () => {
        vi.stubGlobal('fetch', undefined);

        try {
            expect(() => createGitHubApi({ token: 'token', repository: REPOSITORY })).toThrow(
                'Node.js 18 or newer is required',
            );
        } finally {
            vi.unstubAllGlobals();
        }
    });
});
