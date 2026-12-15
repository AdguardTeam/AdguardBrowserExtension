/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the filter test cases of the selected nightly E2E target.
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
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId } from '../targets';

/**
 * Loads the module for a target, because the module reads the target on import.
 *
 * @param targetId Target identifier to select.
 *
 * @returns Imported filter test data.
 */
const loadFilterTestCases = async (targetId: E2ENightlyTargetId) => {
    vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, targetId);
    vi.resetModules();

    return import('./filter-test-cases');
};

describe('filter test cases of the selected target', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('selects the chrome-mv3 cases', async () => {
        const { FILTER_TEST_CASES, testFailData } = await loadFilterTestCases(E2ENightlyTargetId.ChromeMv3);

        expect(FILTER_TEST_CASES).toHaveLength(28);
        expect(FILTER_TEST_CASES).toContain('$permissions rules test for MV3');
        expect(FILTER_TEST_CASES).not.toContain('$replace rules');
        expect(testFailData).toHaveLength(3);
        expect(testFailData.map((entry) => entry.title)).toEqual([
            '$removeheader rules',
            'Advanced $domain modifier',
            '$cookie modifier tests',
        ]);
    });

    it('selects the chrome-mv2 cases', async () => {
        const { FILTER_TEST_CASES, testFailData } = await loadFilterTestCases(E2ENightlyTargetId.ChromeMv2);

        expect(FILTER_TEST_CASES).toHaveLength(28);
        expect(FILTER_TEST_CASES).toContain('$replace rules');
        expect(FILTER_TEST_CASES).toContain('$redirect rules');
        expect(FILTER_TEST_CASES).not.toContain('$permissions rules test for MV3');
        expect(testFailData).toEqual([{ title: '$replace rules', failedCases: [1, 3, 4, 6, 7] }]);
    });

    it('selects the firefox-mv2 cases', async () => {
        const { FILTER_TEST_CASES, testFailData } = await loadFilterTestCases(E2ENightlyTargetId.FirefoxMv2);

        expect(FILTER_TEST_CASES).toHaveLength(27);
        expect(FILTER_TEST_CASES).not.toContain('$redirect rules');
        expect(FILTER_TEST_CASES).not.toContain('$permissions rules test for MV3');
        expect(FILTER_TEST_CASES).toContain('$replace rules');
        expect(testFailData).toHaveLength(0);
    });

    it('maps every case of every target to a case id', async () => {
        const { FILTER_TEST_DATA_BY_TARGET } = await loadFilterTestCases(E2ENightlyTargetId.ChromeMv3);

        Object.entries(FILTER_TEST_DATA_BY_TARGET).forEach(([targetId, data]) => {
            expect(Object.keys(data.caseIds), targetId).toHaveLength(data.cases.length);
            data.cases.forEach((caseName) => {
                expect(data.caseIds[caseName], `${targetId}: ${caseName}`).toBeTruthy();
            });
        });
    });
});
