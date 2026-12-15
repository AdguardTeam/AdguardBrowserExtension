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

import {
    describe,
    expect,
    it,
} from 'vitest';

import {
    ALL_TARGETS,
    buildMatrix,
    classifyResult,
    decideNotification,
    findPreviousState,
    firstParentChain,
    isFullRun,
    parseBranchList,
    planBranch,
    selectTargets,
    SkipReason,
    SUITE_TIMEOUT_EXIT_CODE,
    summarizeBranch,
    TARGETS,
    toShortSha,
} from '../../../tools/ci/e2e-nightly/decisions.mjs';
import { E2ENightlyTargetId } from '../../e2e-nightly/targets';

const HEAD_SHA = '1111111111111111111111111111111111111111';

/**
 * Builds the branch facts `planBranch` decides on: a branch that exists, has
 * the suite and has no status on its HEAD.
 *
 * @param overrides Facts that differ from the default branch.
 *
 * @returns Branch facts.
 */
const branchFacts = (overrides: Partial<Parameters<typeof planBranch>[0]> = {}) => ({
    name: 'master',
    sha: HEAD_SHA,
    hasSuite: true,
    headState: null,
    duplicateOf: null,
    isExplicit: false,
    ...overrides,
});

describe('TARGETS', () => {
    it('lists the targets of the suite', () => {
        expect(TARGETS).toEqual(Object.values(E2ENightlyTargetId));
    });
});

describe('parseBranchList', () => {
    it('splits two names by a space', () => {
        expect(parseBranchList('master release-wip/v5.7')).toEqual(['master', 'release-wip/v5.7']);
    });

    it('ignores extra spaces and line breaks', () => {
        expect(parseBranchList('  master \n  release-wip/v5.7\n')).toEqual(['master', 'release-wip/v5.7']);
    });

    it('drops a repeated name and keeps the order', () => {
        expect(parseBranchList('release-wip/v5.7 master release-wip/v5.7')).toEqual(['release-wip/v5.7', 'master']);
    });

    it('returns an empty list for an empty string', () => {
        expect(parseBranchList('')).toEqual([]);
    });
});

describe('isFullRun', () => {
    it('is full for all targets without a filter', () => {
        expect(isFullRun(ALL_TARGETS, '')).toBe(true);
    });

    it('is full for an empty target without a filter', () => {
        expect(isFullRun('', '')).toBe(true);
    });

    it('is not full for one target', () => {
        expect(isFullRun('chrome-mv2', '')).toBe(false);
    });

    it('is not full for all targets with a filter', () => {
        expect(isFullRun(ALL_TARGETS, '12802')).toBe(false);
    });
});

describe('selectTargets', () => {
    it('returns every target for all', () => {
        expect(selectTargets(ALL_TARGETS)).toEqual(TARGETS);
    });

    it('returns one known target', () => {
        expect(selectTargets('firefox-mv2')).toEqual(['firefox-mv2']);
    });

    it('throws for an unknown target and lists the known ones', () => {
        expect(() => selectTargets('safari')).toThrow(
            'Unknown target "safari"; expected all, chrome-mv3, chrome-mv2 or firefox-mv2',
        );
    });
});

describe('planBranch', () => {
    it('skips a branch that does not exist', () => {
        expect(planBranch(branchFacts({ sha: null }), true)).toEqual({
            run: false,
            reason: SkipReason.BranchNotFound,
        });
    });

    it('skips a branch without the suite', () => {
        expect(planBranch(branchFacts({ hasSuite: false }), true)).toEqual({
            run: false,
            reason: SkipReason.NoSuite,
        });
    });

    it('skips a green HEAD in a full run', () => {
        expect(planBranch(branchFacts({ headState: 'success' }), true)).toEqual({
            run: false,
            reason: SkipReason.HeadVerified,
        });
    });

    it('skips a branch whose commit another branch of the run already checks', () => {
        expect(planBranch(branchFacts({ name: 'release-wip/v5.7', duplicateOf: 'master' }), true)).toEqual({
            run: false,
            reason: 'same commit as `master`',
        });
    });

    it('runs a green HEAD of an explicitly requested branch', () => {
        expect(planBranch(branchFacts({ headState: 'success', isExplicit: true }), true).run).toBe(true);
    });

    it('runs a green HEAD in a partial run', () => {
        expect(planBranch(branchFacts({ headState: 'success' }), false).run).toBe(true);
    });

    it('runs a red HEAD again', () => {
        expect(planBranch(branchFacts({ headState: 'failure' }), true).run).toBe(true);
    });

    it('runs a HEAD without a status', () => {
        expect(planBranch(branchFacts(), true).run).toBe(true);
    });
});

describe('toShortSha', () => {
    it('keeps the first seven characters', () => {
        expect(toShortSha(HEAD_SHA)).toBe('1111111');
    });
});

describe('buildMatrix', () => {
    const BRANCHES = [
        { name: 'master', sha: HEAD_SHA },
        { name: 'release-wip/v5.7', sha: '2222222222222222222222222222222222222222' },
    ];

    it('gives a row for every branch and target', () => {
        const matrix = buildMatrix(BRANCHES, TARGETS);

        expect(matrix).toHaveLength(6);
        expect(matrix[0]).toEqual({
            branch: 'master',
            sha: HEAD_SHA,
            slug: 'master',
            target: 'chrome-mv3',
        });
    });

    it('replaces slashes in the slug', () => {
        const matrix = buildMatrix(BRANCHES, ['chrome-mv2']);

        expect(matrix[1]?.slug).toBe('release-wip-v5.7');
    });
});

describe('classifyResult', () => {
    it('passes on the zero exit code', () => {
        expect(classifyResult({ exitCode: 0, hasJunit: true })).toBe('passed');
    });

    it('reports failed tests for a non-zero code with a JUnit report', () => {
        expect(classifyResult({ exitCode: 1, hasJunit: true })).toBe('tests');
    });

    it('reports a failure before the tests for a non-zero code without a JUnit report', () => {
        expect(classifyResult({ exitCode: 1, hasJunit: false })).toBe('before-tests');
    });

    it('reports a timeout for the timeout exit code', () => {
        expect(classifyResult({ exitCode: SUITE_TIMEOUT_EXIT_CODE, hasJunit: false })).toBe('timeout');
    });

    it('reports no result when the stage left no exit code', () => {
        expect(classifyResult({ exitCode: null, hasJunit: false })).toBe('no-result');
    });
});

describe('summarizeBranch', () => {
    it('is green when all three targets passed', () => {
        const summary = summarizeBranch(TARGETS, [
            { target: 'chrome-mv3', outcome: 'passed' },
            { target: 'chrome-mv2', outcome: 'passed' },
            { target: 'firefox-mv2', outcome: 'passed' },
        ]);

        expect(summary.state).toBe('success');
        expect(summary.failedTargets).toEqual([]);
        expect(summary.description).toBe('All 3 targets passed');
    });

    it('is red when one target failed', () => {
        const summary = summarizeBranch(TARGETS, [
            { target: 'chrome-mv3', outcome: 'passed' },
            { target: 'chrome-mv2', outcome: 'tests' },
            { target: 'firefox-mv2', outcome: 'passed' },
        ]);

        expect(summary.state).toBe('failure');
        expect(summary.failedTargets).toEqual(['chrome-mv2']);
    });

    it('counts a target without a record as having no result', () => {
        const summary = summarizeBranch(TARGETS, [
            { target: 'chrome-mv3', outcome: 'passed' },
            { target: 'chrome-mv2', outcome: 'passed' },
        ]);

        expect(summary.state).toBe('failure');
        expect(summary.outcomes).toEqual([
            { target: 'chrome-mv3', outcome: 'passed' },
            { target: 'chrome-mv2', outcome: 'passed' },
            { target: 'firefox-mv2', outcome: 'no-result' },
        ]);
    });

    it('lists the failed targets in the description', () => {
        const summary = summarizeBranch(TARGETS, [
            { target: 'chrome-mv3', outcome: 'before-tests' },
            { target: 'chrome-mv2', outcome: 'passed' },
            { target: 'firefox-mv2', outcome: 'timeout' },
        ]);

        expect(summary.description).toBe('Failed: chrome-mv3, firefox-mv2');
    });
});

describe('decideNotification', () => {
    it('reports a failure after a green run', () => {
        expect(decideNotification('failure', 'success')).toBe('failure');
    });

    it('reports a failure after a red run', () => {
        expect(decideNotification('failure', 'failure')).toBe('failure');
    });

    it('reports a failure of the first run', () => {
        expect(decideNotification('failure', null)).toBe('failure');
    });

    it('reports a recovery when a green run follows a red one', () => {
        expect(decideNotification('success', 'failure')).toBe('recovery');
    });

    it('stays silent when a green run follows a green one', () => {
        expect(decideNotification('success', 'success')).toBeNull();
    });

    it('stays silent when the first run is green', () => {
        expect(decideNotification('success', null)).toBeNull();
    });
});

describe('findPreviousState', () => {
    it('takes the status of the HEAD', () => {
        expect(findPreviousState(['failure', 'success'])).toBe('failure');
    });

    it('takes the status of the nearest ancestor that has one', () => {
        expect(findPreviousState([null, null, 'success', 'failure'])).toBe('success');
    });

    it('returns null when no commit has a status', () => {
        expect(findPreviousState([null, null])).toBeNull();
    });
});

describe('firstParentChain', () => {
    it('follows a linear history', () => {
        const commits = [
            { sha: 'd', parents: ['c'] },
            { sha: 'c', parents: ['b'] },
            { sha: 'b', parents: ['a'] },
            { sha: 'a', parents: [] },
        ];

        expect(firstParentChain('d', commits, 10)).toEqual(['c', 'b', 'a']);
    });

    it('follows only the first parent of a merge commit', () => {
        const commits = [
            { sha: 'merge', parents: ['own', 'foreign'] },
            { sha: 'foreign', parents: ['foreign-base'] },
            { sha: 'own', parents: ['base'] },
            { sha: 'foreign-base', parents: ['base'] },
            { sha: 'base', parents: [] },
        ];

        expect(firstParentChain('merge', commits, 10)).toEqual(['own', 'base']);
    });

    it('stops where the parent is outside the list', () => {
        const commits = [
            { sha: 'c', parents: ['b'] },
            { sha: 'b', parents: ['a'] },
        ];

        expect(firstParentChain('c', commits, 10)).toEqual(['b', 'a']);
    });

    it('returns at most the given number of ancestors', () => {
        const commits = [
            { sha: 'd', parents: ['c'] },
            { sha: 'c', parents: ['b'] },
            { sha: 'b', parents: ['a'] },
            { sha: 'a', parents: [] },
        ];

        expect(firstParentChain('d', commits, 2)).toEqual(['c', 'b']);
    });
});
