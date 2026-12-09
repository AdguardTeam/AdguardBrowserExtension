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

import { errors, type Page } from 'playwright';

import { TEST_CASES_SITE_URL } from '../../data/constants';
import type { TestFailDataEntry } from '../../data/filter-test-cases';
import { isFirefoxTarget } from '../../targets';
import { cancelExternalProtocolNavigation } from '../../utils/external-protocol-links';
import { clickForTarget, clickWithFallback } from '../../utils/safe-click';
import { WAIT_BLOCKER_TOGGLE_MS, WAIT_STANDARD_MS } from '../../utils/time-utils';

const isFirefox = isFirefoxTarget();

export class AdguardTestCases {
    public page: Page;

    private readonly url = TEST_CASES_SITE_URL;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(): Promise<void> {
        // The load event also waits for every subresource of the site, not just the page.
        await this.page.goto(this.url, {
            timeout: WAIT_BLOCKER_TOGGLE_MS,
            waitUntil: 'domcontentloaded',
        });
    }

    async waitForTestRow(testTitle: string) {
        const row = this.getTestRow(testTitle);
        await row.waitFor({ state: 'visible', timeout: WAIT_BLOCKER_TOGGLE_MS });
        return row;
    }

    getTestRow(testTitle: string) {
        return this.page.locator('.testItem-container')
            .filter({ has: this.page.locator(`a.test-title:text-is("${testTitle}")`) });
    }

    async clickStartTestByTitle(testTitle: string): Promise<void> {
        const row = await this.waitForTestRow(testTitle);
        await clickForTarget(row.locator('a.btn.startTest'));
    }

    async clickSubscribeByTitle(testTitle: string): Promise<void> {
        const row = await this.waitForTestRow(testTitle);
        const link = row.locator('a.btn.subscribe');

        // The extension handles the link on pointerdown; the click itself must
        // not reach an application registered for abp: links.
        await this.page.evaluate(cancelExternalProtocolNavigation);

        if (!isFirefox) {
            await link.click();

            return;
        }

        // The extension reacts only to the user's press, so the link needs a
        // real click. In Firefox, Playwright's click() does not resolve on this
        // link: the background opens the dialog in a new tab on pointerdown.
        // The trial click waits until the link can be clicked, so the timeout
        // of the real click covers only that hang and is not an error: the
        // caller waits for the dialog tab.
        await link.click({ trial: true });

        try {
            await link.click({ force: true, timeout: WAIT_STANDARD_MS });
        } catch (error) {
            if (!(error instanceof errors.TimeoutError)) {
                throw error;
            }
        }
    }

    async clickCopyRulesByTitle(testTitle: string): Promise<void> {
        const row = await this.waitForTestRow(testTitle);
        await clickWithFallback(row.locator('button.btn.copyRules'));
    }

    /**
     * Returns the absolute URL of the rules file of a test case.
     * The page builds its "Subscribe" link as
     * `abp:subscribe?location=<rulesUrl>&title=<title>`, so the rules URL is
     * taken from that link.
     *
     * @param testTitle Title of the test case
     *
     * @returns Absolute URL of the test case rules file
     */
    async getRulesUrlByTitle(testTitle: string): Promise<string> {
        const row = await this.waitForTestRow(testTitle);
        const href = await row.locator('a.btn.subscribe').getAttribute('href');
        const location = href ? new URLSearchParams(href.split('?')[1]).get('location') : null;
        if (!location) {
            throw new Error(`Rules URL of test case "${testTitle}" not found`);
        }
        return location;
    }

    /**
     * Fetches the rules file of a test case from the testcases site.
     * Used to check that the clipboard actually holds this test case's rules.
     *
     * @param rulesUrl Absolute URL of the test case rules file
     *
     * @returns Rules text of the test case
     */
    async fetchRules(rulesUrl: string): Promise<string> {
        return this.page.evaluate(async (url: string) => {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Failed to fetch rules: ${response.status} ${response.statusText}`);
            }
            return response.text();
        }, rulesUrl);
    }

    async close(): Promise<void> {
        await this.page.close();
    }

    /**
     * Extracts failed test case numbers from QUnit results page.
     *
     * @param page Playwright page with QUnit test results
     *
     * @returns Array of failed test case numbers
     */
    static async getFailedTestCaseNumbers(page: Page): Promise<number[]> {
        const failedItems = page.locator('#qunit-tests li.fail span.test-name');
        const count = await failedItems.count();
        const failedNumbers: number[] = [];

        for (let i = 0; i < count; i += 1) {
            const text = await failedItems.nth(i).textContent();
            const match = text?.match(/Testcase\s+(\d+)/i);
            if (match && match[1]) {
                failedNumbers.push(parseInt(match[1], 10));
            }
        }
        return failedNumbers;
    }

    /**
     * Counts the failed tests on the QUnit results page, including the ones
     * that are not numbered test cases, such as a QUnit global failure.
     *
     * @param page Playwright page with QUnit test results
     *
     * @returns Number of failed tests
     */
    static async getFailedTestCount(page: Page): Promise<number> {
        return page.locator('#qunit-tests > li.fail').count();
    }

    /**
     * Gets expected failures for a test case from testFailData.
     *
     * @param testCaseName Name of the test case
     * @param testFailData Array of test failure data entries
     *
     * @returns Array of expected failure numbers
     */
    static getExpectedFailures(
        testCaseName: string,
        testFailData: TestFailDataEntry[],
    ): number[] {
        const entry = testFailData.find((e) => e.title === testCaseName);
        return entry?.failedCases ?? [];
    }

    /**
     * Check whether the expected failures of a test case are allowed but not
     * required, i.e. a run without them is also valid
     *
     * @param testCaseName Test case title
     * @param testFailData Expected-failure entries
     *
     * @returns True when the listed failures may be absent
     */
    static failuresAreOptional(
        testCaseName: string,
        testFailData: TestFailDataEntry[],
    ): boolean {
        return testFailData.find((entry) => entry.title === testCaseName)?.optionalFailures ?? false;
    }
}
