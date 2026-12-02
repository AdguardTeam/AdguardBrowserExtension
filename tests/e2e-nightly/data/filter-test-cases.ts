/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Filter test cases, their case ids and allowed failures for every
 * nightly E2E target.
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

import { E2ENightlyTargetId, getSelectedTarget } from '../targets';

const CHROME_MV3_FILTER_TEST_CASES = [
    'Element hiding rules',
    'Generic hide rules',
    'CSS rules',
    'Extended CSS rules',
    'Extended CSS rules injection into iframe created with js',
    '$important rules',
    '$important rule vs $urlblock exception',
    '$replace rule vs $content exception',
    '$csp rules',
    '$csp global exception test',
    'Websocket blocking',
    'Script rules',
    'Scriptlet rules',
    '$badfilter rules',
    '$redirect rules',
    '$specifichide rules',
    '$removeheader rules',
    '$ping, $websocket, $xmlhttprequest rules',
    'Non-basic $path modifier',
    'Advanced $domain modifier',
    '$to modifier tests',
    '$match-case modifier tests',
    'Scriptlet allowlist specific rules',
    'Scriptlet allowlist general rules',
    '$permissions rules test for MV3',
    'CSP reports tests',
    '$denyallow rules',
    '$cookie modifier tests',
    // The following filter cases does not work in current implementation. Work in progress
    // '$replace rule vs $generichide exception',
    // '$replace rule vs $elemhide exception',
] as const;

const CHROME_MV3_FILTER_TEST_CASE_IDS: Record<string, string> = {
    'Element hiding rules': '11399',
    'Generic hide rules': '11380',
    'CSS rules': '11346',
    'Extended CSS rules': '11385',
    'Extended CSS rules injection into iframe created with js': '11376',
    '$important rules': '11345',
    '$important rule vs $urlblock exception': '11356',
    '$replace rule vs $content exception': '11387',
    '$csp rules': '11404',
    '$csp global exception test': '11361',
    'Websocket blocking': '11405',
    'Script rules': '11403',
    'Scriptlet rules': '11406',
    '$badfilter rules': '11366',
    '$redirect rules': '11368',
    '$specifichide rules': '11395',
    '$removeheader rules': '11393',
    '$ping, $websocket, $xmlhttprequest rules': '11349',
    'Non-basic $path modifier': '11363',
    'Advanced $domain modifier': '11398',
    '$to modifier tests': '11354',
    '$match-case modifier tests': '11386',
    'Scriptlet allowlist specific rules': '11360',
    'Scriptlet allowlist general rules': '11351',
    '$permissions rules test for MV3': '11358',
    'CSP reports tests': '11389',
    '$denyallow rules': '11367',
    '$cookie modifier tests': '11377',

};

export type TestFailDataEntry = {
    title: string;
    failedCases?: number[];
    /**
     * When true, the listed cases are allowed to fail but are not required to:
     * a run in which every case passes is accepted too. Use it only for cases
     * whose outcome depends on the build or the environment.
     */
    optionalFailures?: boolean;
};

const CHROME_MV3_TEST_FAIL_DATA: TestFailDataEntry[] = [
    {
        title: '$removeheader rules',
        failedCases: [2, 4],
    },
    {
        title: 'Advanced $domain modifier',
        failedCases: [7],
    },
    {
        title: '$cookie modifier tests',
        // The build may or may not apply the `$cookie` modifier: all 12 cases
        // passing is a valid result, so the failures below are allowed but not
        // required.
        failedCases: [3, 4, 5, 6],
        optionalFailures: true,
    },
];

// Note: this list intentionally differs from the `chrome-mv3` list:
// '$permissions rules test for MV3' is excluded because it is MV3-only.
// The case ids and the known failures of `chrome-mv2` are kept separate for the same reason.
const CHROME_MV2_FILTER_TEST_CASES = [
    'Element hiding rules',
    'Generic hide rules',
    'CSS rules',
    'Extended CSS rules',
    'Extended CSS rules injection into iframe created with js',
    '$important rules',
    '$important rule vs $urlblock exception',
    '$replace rule vs $content exception',
    '$csp rules',
    '$csp global exception test',
    'Websocket blocking',
    'Script rules',
    'Scriptlet rules',
    '$badfilter rules',
    '$redirect rules',
    '$specifichide rules',
    '$removeheader rules',
    '$ping, $websocket, $xmlhttprequest rules',
    'Non-basic $path modifier',
    'Advanced $domain modifier',
    '$to modifier tests',
    '$match-case modifier tests',
    'Scriptlet allowlist specific rules',
    'Scriptlet allowlist general rules',
    'CSP reports tests',
    '$denyallow rules',
    '$cookie modifier tests',
    '$replace rules',
    // '$replace rule vs $generichide exception',
    // '$replace rule vs $elemhide exception',
] as const;

const CHROME_MV2_FILTER_TEST_CASE_IDS: Record<string, string> = {
    'Element hiding rules': '11399',
    'Generic hide rules': '11380',
    'CSS rules': '11346',
    'Extended CSS rules': '11385',
    'Extended CSS rules injection into iframe created with js': '11376',
    '$important rules': '11345',
    '$important rule vs $urlblock exception': '11356',
    '$replace rule vs $content exception': '11387',
    '$csp rules': '11404',
    '$csp global exception test': '11361',
    'Websocket blocking': '11405',
    'Script rules': '11403',
    'Scriptlet rules': '11406',
    '$badfilter rules': '11366',
    '$redirect rules': '11368',
    '$specifichide rules': '11395',
    '$removeheader rules': '11393',
    '$ping, $websocket, $xmlhttprequest rules': '11349',
    'Non-basic $path modifier': '11363',
    'Advanced $domain modifier': '11398',
    '$to modifier tests': '11354',
    '$match-case modifier tests': '11386',
    'Scriptlet allowlist specific rules': '11360',
    'Scriptlet allowlist general rules': '11351',
    'CSP reports tests': '11389',
    '$denyallow rules': '11367',
    '$cookie modifier tests': '11377',
    '$replace rules': '11383',
};

const CHROME_MV2_TEST_FAIL_DATA: TestFailDataEntry[] = [
    /**
     * If you have test cases with known failures, please add them here.
     * Example:
     * {
     *   title: 'Element hiding rules',
     *   failedCases: [6],
     * }
     */
    {
        title: '$replace rules',
        failedCases: [1, 3, 4, 6, 7],
    },
];

// Note: this list intentionally differs from the `chrome-mv2` list (Chromium):
// '$redirect rules' is excluded because the extension redirects the test page's own
// fixture scripts to noop resources on Firefox, which stalls the page before
// QUnit can produce results.
// The whole list is kept separate from the Chromium MV2 data so the two browsers
// can be tuned independently: the Firefox AMO build applies test-case rules only
// from the user rules filter (see the test-case READMEs), so its known failures
// do not match the Chromium ones.
const FIREFOX_MV2_FILTER_TEST_CASES = [
    'Element hiding rules',
    'Generic hide rules',
    'CSS rules',
    'Extended CSS rules',
    'Extended CSS rules injection into iframe created with js',
    '$important rules',
    '$important rule vs $urlblock exception',
    '$replace rule vs $content exception',
    '$csp rules',
    '$csp global exception test',
    'Websocket blocking',
    'Script rules',
    'Scriptlet rules',
    '$badfilter rules',
    '$specifichide rules',
    '$removeheader rules',
    '$ping, $websocket, $xmlhttprequest rules',
    'Non-basic $path modifier',
    'Advanced $domain modifier',
    '$to modifier tests',
    '$match-case modifier tests',
    'Scriptlet allowlist specific rules',
    'Scriptlet allowlist general rules',
    'CSP reports tests',
    '$denyallow rules',
    '$cookie modifier tests',
    '$replace rules',
    // '$replace rule vs $generichide exception',
    // '$replace rule vs $elemhide exception',
] as const;

const FIREFOX_MV2_FILTER_TEST_CASE_IDS: Record<string, string> = {
    'Element hiding rules': '11399',
    'Generic hide rules': '11380',
    'CSS rules': '11346',
    'Extended CSS rules': '11385',
    'Extended CSS rules injection into iframe created with js': '11376',
    '$important rules': '11345',
    '$important rule vs $urlblock exception': '11356',
    '$replace rule vs $content exception': '11387',
    '$csp rules': '11404',
    '$csp global exception test': '11361',
    'Websocket blocking': '11405',
    'Script rules': '11403',
    'Scriptlet rules': '11406',
    '$badfilter rules': '11366',
    '$specifichide rules': '11395',
    '$removeheader rules': '11393',
    '$ping, $websocket, $xmlhttprequest rules': '11349',
    'Non-basic $path modifier': '11363',
    'Advanced $domain modifier': '11398',
    '$to modifier tests': '11354',
    '$match-case modifier tests': '11386',
    'Scriptlet allowlist specific rules': '11360',
    'Scriptlet allowlist general rules': '11351',
    'CSP reports tests': '11389',
    '$denyallow rules': '11367',
    '$cookie modifier tests': '11377',
    '$replace rules': '11383',
};

/**
 * Known failures of the Firefox MV2 (AMO build) suite.
 *
 * Kept separate from the `chrome-mv2` known failures: on Firefox the test-case
 * rules are added to the user rules filter instead of a subscribed filter (see
 * `addTestCaseRulesToUserRules`), so the two browsers have their own lists.
 */
const FIREFOX_MV2_TEST_FAIL_DATA: TestFailDataEntry[] = [
    /**
     * If you have test cases with known failures, please add them here.
     * Example:
     * {
     *   title: 'Element hiding rules',
     *   failedCases: [6],
     * }
     */
];

/**
 * Filter test data of one nightly E2E target: the case titles in their run
 * order, the case id of every title and the cases allowed to fail.
 */
export type FilterTestData = {
    cases: readonly string[];
    caseIds: Record<string, string>;
    failData: TestFailDataEntry[];
};

/**
 * Filter test data of every nightly E2E target.
 */
export const FILTER_TEST_DATA_BY_TARGET: Record<E2ENightlyTargetId, FilterTestData> = {
    [E2ENightlyTargetId.ChromeMv3]: {
        cases: CHROME_MV3_FILTER_TEST_CASES,
        caseIds: CHROME_MV3_FILTER_TEST_CASE_IDS,
        failData: CHROME_MV3_TEST_FAIL_DATA,
    },
    [E2ENightlyTargetId.ChromeMv2]: {
        cases: CHROME_MV2_FILTER_TEST_CASES,
        caseIds: CHROME_MV2_FILTER_TEST_CASE_IDS,
        failData: CHROME_MV2_TEST_FAIL_DATA,
    },
    [E2ENightlyTargetId.FirefoxMv2]: {
        cases: FIREFOX_MV2_FILTER_TEST_CASES,
        caseIds: FIREFOX_MV2_FILTER_TEST_CASE_IDS,
        failData: FIREFOX_MV2_TEST_FAIL_DATA,
    },
};

const selectedFilterTestData = FILTER_TEST_DATA_BY_TARGET[getSelectedTarget().id];

/**
 * Filter test cases of the selected target in their run order.
 */
export const FILTER_TEST_CASES: readonly string[] = selectedFilterTestData.cases;

/**
 * Case id of every filter test case title of the selected target.
 */
export const FILTER_TEST_CASE_IDS: Record<string, string> = selectedFilterTestData.caseIds;

/**
 * Cases of the selected target that are allowed to fail.
 */
export const testFailData: TestFailDataEntry[] = selectedFilterTestData.failData;
