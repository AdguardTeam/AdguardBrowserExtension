/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Pure decisions of the nightly E2E workflow: what to run, how a
 * target finished, the commit status of a branch and its notification.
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

/**
 * Context of the commit status the workflow sets.
 */
export const STATUS_CONTEXT = 'e2e-nightly';

/**
 * Targets of the nightly suite, in the order they are reported.
 */
export const TARGETS = ['chrome-mv3', 'chrome-mv2', 'firefox-mv2'];

/**
 * Value of the target input that selects every target.
 */
export const ALL_TARGETS = 'all';

/**
 * Exit code `tools/ci/timeout-wrapper.sh` ends with when the suite runs out of time.
 */
export const SUITE_TIMEOUT_EXIT_CODE = 124;

/**
 * States of the commit status.
 */
export const CommitState = Object.freeze({
    Success: 'success',
    Failure: 'failure',
});

/**
 * Outcomes of a target.
 */
export const Outcome = Object.freeze({
    Passed: 'passed',
    Tests: 'tests',
    Timeout: 'timeout',
    BeforeTests: 'before-tests',
    NoResult: 'no-result',
});

/**
 * Notifications about a finished branch.
 */
export const Notification = Object.freeze({
    Failure: 'failure',
    Recovery: 'recovery',
});

/**
 * Reasons a branch is left out of a run.
 */
export const SkipReason = Object.freeze({
    BranchNotFound: 'branch not found',
    NoSuite: 'no tests/e2e-nightly',
    HeadVerified: 'HEAD already verified',
    SameCommit: 'same commit as',
});

/**
 * Reasons a branch is taken into a run.
 */
export const RunReason = Object.freeze({
    Requested: 'requested branch',
    PartialRun: 'partial run',
    PreviousRunFailed: 'previous run of this commit failed',
    NotVerified: 'HEAD not verified yet',
});

/**
 * State of the `e2e-nightly` commit status the workflow tells apart.
 *
 * @typedef {'success' | 'failure'} CommitState
 */

/**
 * How one target of a branch finished.
 *
 * @typedef {'passed' | 'tests' | 'timeout' | 'before-tests' | 'no-result'} Outcome
 */

/**
 * Notification a finished branch is worth.
 *
 * @typedef {'failure' | 'recovery'} Notification
 */

/**
 * Facts about a branch the plan decision is made on.
 *
 * @typedef {object} BranchFacts
 * @property {string} name Branch name.
 * @property {string | null} sha HEAD commit, `null` when the branch does not exist.
 * @property {boolean} hasSuite Whether the commit has `tests/e2e-nightly`.
 * @property {CommitState | null} headState State of the status on the HEAD, `null` without one.
 * @property {string | null} duplicateOf Branch of this run that already checks the same commit.
 * @property {boolean} isExplicit Whether the branch was requested by name for this run.
 */

/**
 * Outcome of one target.
 *
 * @typedef {object} TargetOutcome
 * @property {string} target Target identifier.
 * @property {Outcome} outcome How the target finished.
 */

/**
 * Commit as the history walk needs it.
 *
 * @typedef {object} CommitNode
 * @property {string} sha Commit SHA.
 * @property {string[]} parents SHAs of the parents, the first parent first.
 */

const SHORT_SHA_LENGTH = 7;

/**
 * The longest description GitHub accepts for a commit status.
 */
const STATUS_DESCRIPTION_MAX_LENGTH = 140;

/**
 * Splits the branch list of the workflow into names.
 *
 * @param {string} value Branch names separated by whitespace.
 *
 * @returns {string[]} Unique names in their original order.
 */
export const parseBranchList = (value) => {
    return [...new Set(value.split(/\s+/).filter((name) => name !== ''))];
};

/**
 * Tells a full run from a partial one. Only a full run sets the commit status
 * and can notify.
 *
 * @param {string} target Value of the target input.
 * @param {string} filter Test name filter.
 *
 * @returns {boolean} True when every target runs without a filter.
 */
export const isFullRun = (target, filter) => {
    return (target === ALL_TARGETS || target === '') && filter === '';
};

/**
 * Resolves the target input to the targets to run.
 *
 * @param {string} target Value of the target input.
 *
 * @returns {string[]} Targets to run.
 *
 * @throws Error if the target is not known.
 */
export const selectTargets = (target) => {
    if (target === ALL_TARGETS || target === '') {
        return TARGETS;
    }

    if (!TARGETS.includes(target)) {
        const known = `${ALL_TARGETS}, ${TARGETS.slice(0, -1).join(', ')} or ${TARGETS.at(-1)}`;

        throw new Error(`Unknown target "${target}"; expected ${known}`);
    }

    return [target];
};

/**
 * Decides whether a branch takes part in the run.
 *
 * @param {BranchFacts} branch Facts about the branch.
 * @param {boolean} fullRun Whether the run is full.
 *
 * @returns {{ run: boolean, reason: string }} The decision and its reason.
 */
export const planBranch = (branch, fullRun) => {
    if (branch.sha === null) {
        return { run: false, reason: SkipReason.BranchNotFound };
    }

    if (!branch.hasSuite) {
        return { run: false, reason: SkipReason.NoSuite };
    }

    // Two branches on one commit would run the suite twice and set two
    // statuses on it, the last one overwriting the first.
    if (branch.duplicateOf !== null) {
        return { run: false, reason: `${SkipReason.SameCommit} \`${branch.duplicateOf}\`` };
    }

    if (branch.isExplicit) {
        return { run: true, reason: RunReason.Requested };
    }

    // A partial run sets no status, so the status on the HEAD says nothing about it.
    if (!fullRun) {
        return { run: true, reason: RunReason.PartialRun };
    }

    if (branch.headState === CommitState.Success) {
        return { run: false, reason: SkipReason.HeadVerified };
    }

    // A red HEAD runs again: the failure could come from the environment.
    if (branch.headState === CommitState.Failure) {
        return { run: true, reason: RunReason.PreviousRunFailed };
    }

    return { run: true, reason: RunReason.NotVerified };
};

/**
 * Shortens a commit SHA the way the summaries and the messages show it.
 *
 * @param {string} sha Commit SHA.
 *
 * @returns {string} The first characters of the SHA.
 */
export const toShortSha = (sha) => sha.slice(0, SHORT_SHA_LENGTH);

/**
 * Turns a branch name into a string that is safe in artifact and file names.
 *
 * @param {string} branch Branch name.
 *
 * @returns {string} Branch name with slashes replaced by dashes.
 */
export const toSlug = (branch) => branch.replaceAll('/', '-');

/**
 * Builds the job matrix: one row for every branch and target.
 *
 * @param {Array<{ name: string, sha: string }>} branches Branches to run.
 * @param {string[]} targets Targets to run.
 *
 * @returns {Array<{ branch: string, sha: string, slug: string, target: string }>} Matrix rows.
 */
export const buildMatrix = (branches, targets) => {
    return branches.flatMap(({ name, sha }) => targets.map((target) => ({
        branch: name,
        sha,
        slug: toSlug(name),
        target,
    })));
};

/**
 * Classifies what the Docker stage left behind for a target.
 *
 * @param {{ exitCode: number | null, hasJunit: boolean }} result Exit code the
 * stage recorded, `null` when it recorded none, and whether the suite wrote
 * its JUnit report.
 *
 * @returns {Outcome} How the target finished.
 */
export const classifyResult = ({ exitCode, hasJunit }) => {
    if (exitCode === null) {
        return Outcome.NoResult;
    }

    if (exitCode === 0) {
        return Outcome.Passed;
    }

    if (exitCode === SUITE_TIMEOUT_EXIT_CODE) {
        return Outcome.Timeout;
    }

    // The suite writes the report when it finishes, so a failure without one
    // happened before the tests: an unknown target, a failed extension build
    // or a suite that could not start.
    return hasJunit ? Outcome.Tests : Outcome.BeforeTests;
};

/**
 * Sums the targets of a branch up into a commit status.
 *
 * @param {string[]} targets Targets the branch ran on.
 * @param {TargetOutcome[]} results Outcomes of the targets that left a result.
 *
 * @returns {{
 *     state: CommitState,
 *     failedTargets: string[],
 *     description: string,
 *     outcomes: TargetOutcome[],
 * }} State and description of the status, the targets that did not pass and
 * the outcome of every target; a target without a result counts as `no-result`.
 */
export const summarizeBranch = (targets, results) => {
    const outcomes = targets.map((target) => ({
        target,
        outcome: results.find((result) => result.target === target)?.outcome ?? Outcome.NoResult,
    }));
    const failedTargets = outcomes
        .filter(({ outcome }) => outcome !== Outcome.Passed)
        .map(({ target }) => target);

    if (failedTargets.length === 0) {
        return {
            state: CommitState.Success,
            failedTargets,
            description: `All ${targets.length} targets passed`,
            outcomes,
        };
    }

    return {
        state: CommitState.Failure,
        failedTargets,
        description: `Failed: ${failedTargets.join(', ')}`.slice(0, STATUS_DESCRIPTION_MAX_LENGTH),
        outcomes,
    };
};

/**
 * Decides whether a finished branch is worth a notification.
 *
 * @param {CommitState} state State of the finished run.
 * @param {CommitState | null} previousState State of the previous verified
 * commit of the branch, `null` when there is none.
 *
 * @returns {Notification | null} Notification to send, `null` for none.
 */
export const decideNotification = (state, previousState) => {
    if (state === CommitState.Failure) {
        return Notification.Failure;
    }

    return previousState === CommitState.Failure ? Notification.Recovery : null;
};

/**
 * Finds the state of the previous verified commit of a branch.
 *
 * @param {Array<CommitState | null>} history States of the status on the HEAD
 * and its ancestors from the newest to the oldest, `null` where a commit has
 * no status.
 *
 * @returns {CommitState | null} The newest state, `null` when no commit has one.
 */
export const findPreviousState = (history) => {
    return history.find((state) => state !== null) ?? null;
};

/**
 * Walks the history of a commit along the first parents. A merge commit is
 * followed into the branch it was merged into, not into the merged one.
 *
 * @param {string} sha Commit to start from.
 * @param {CommitNode[]} commits Known part of the history.
 * @param {number} limit The most ancestors to return.
 *
 * @returns {string[]} Ancestors from the nearest one, without the commit
 * itself. The walk ends at an ancestor whose own parents are not known.
 */
export const firstParentChain = (sha, commits, limit) => {
    const parentsBySha = new Map(commits.map((commit) => [commit.sha, commit.parents]));
    const chain = [];
    let current = sha;

    while (chain.length < limit) {
        const [firstParent] = parentsBySha.get(current) ?? [];

        if (firstParent === undefined) {
            break;
        }

        chain.push(firstParent);
        current = firstParent;
    }

    return chain;
};
