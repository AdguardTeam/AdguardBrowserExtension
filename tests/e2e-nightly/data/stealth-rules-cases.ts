/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Cases of the canvas fingerprinting protection test of the stealth
 * rules test page.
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

/*
 * Cases of the `$stealth rules: canvas fingerprinting protection` test case
 * (`@allure.id:13883`).
 *
 * The cases are taken from the README of the test page
 * (`https://testcases.agrd.dev/Filters/stealth-rules/README.md`): each case
 * replaces the user rules and the allowlist, reloads the page and expects the
 * canvas readout the rules produce.
 */

/** Host of the test page, the domain the allowlist case adds. */
const STEALTH_RULES_TEST_PAGE_HOST = 'testcases.agrd.dev';

/** Expected canvas readout of a case. */
export type StealthRulesExpectedReadout = 'native' | 'noised';

/**
 * One case of the test page README.
 */
export interface StealthRulesCase {
    /** Case title as it is written in the README */
    title: string;
    /** User rules the case sets, empty when the case uses none */
    userRules: string[];
    /** Allowlist domains the case adds, empty when the case uses none */
    allowlistDomains: string[];
    /** Canvas readout the rules produce */
    expectedReadout: StealthRulesExpectedReadout;
}

/**
 * The cases of the README in their order.
 *
 * The second rule of each case targets `pages.dev` because the same test cases
 * are also served from that domain.
 */
export const STEALTH_RULES_CASES: StealthRulesCase[] = [
    {
        title: 'Case 1: protection without exceptions',
        userRules: [],
        allowlistDomains: [],
        expectedReadout: 'noised',
    },
    {
        title: 'Case 2: $stealth=fingerprinting exception',
        userRules: [
            '@@||testcases.agrd.dev^$stealth=fingerprinting',
            '@@||pages.dev^$stealth=fingerprinting',
        ],
        allowlistDomains: [],
        expectedReadout: 'native',
    },
    {
        title: 'Case 3: $stealth exception',
        userRules: [
            '@@||testcases.agrd.dev^$stealth',
            '@@||pages.dev^$stealth',
        ],
        allowlistDomains: [],
        expectedReadout: 'native',
    },
    {
        title: 'Case 4: $document exception',
        userRules: [
            '@@||testcases.agrd.dev^$document',
            '@@||pages.dev^$document',
        ],
        allowlistDomains: [],
        expectedReadout: 'native',
    },
    {
        title: 'Case 5: allowlist',
        userRules: [],
        allowlistDomains: [STEALTH_RULES_TEST_PAGE_HOST],
        expectedReadout: 'native',
    },
    {
        title: 'Case 6: $stealth=fingerprinting exception cancelled by $badfilter',
        userRules: [
            '@@||testcases.agrd.dev^$stealth=fingerprinting',
            '@@||pages.dev^$stealth=fingerprinting',
            '@@||testcases.agrd.dev^$stealth=fingerprinting,badfilter',
            '@@||pages.dev^$stealth=fingerprinting,badfilter',
        ],
        allowlistDomains: [],
        expectedReadout: 'noised',
    },
];
