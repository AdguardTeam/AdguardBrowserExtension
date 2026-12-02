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

import * as allure from 'allure-js-commons';
import {
    type BrowserContext,
    type Dialog,
    type Page,
} from 'playwright';

import { logger } from '../utils/logger';
import {
    sleep,
    WAIT_SHORT_MS,
    WAIT_STANDARD_MS,
    WAIT_LONG_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_EXTENDED_STANDARD_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_BLOCKER_TOGGLE_MS,
} from '../utils/time-utils';
import { waitForCheckboxState } from '../utils/wait-utils';
import { clickWithFallback } from '../utils/safe-click';
import { AdguardTestCases } from '../pages/common/adguard-test-cases';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { buildExtensionUrl } from '../utils/extension-url';
import { FIXTURE_DETECTOR_PAGE_URL } from '../data/constants';
import type { TestFailDataEntry } from '../data/filter-test-cases';
import { isFirefoxTarget } from '../targets';

import { waitForFilterUpdate } from './filter-update-helpers';

const isFirefox = isFirefoxTarget();

const ANCESTOR_LABEL_LOCATOR = 'xpath=ancestor::label[1]';

/**
 * Any element React has rendered into the options page root.
 */
const OPTIONS_PAGE_RENDERED_CONTENT_LOCATOR = '#root > *';

/**
 * How many times a subscription tab that stayed empty is reloaded.
 */
const SUBSCRIPTION_PAGE_MAX_RELOADS = 3;

/**
 * Returns true when the page is a Firefox extension page. Used to pick
 * Firefox-safe interaction strategies — Playwright's click() can hang on
 * Firefox for some elements (the action never completes).
 *
 * @param page Playwright page
 *
 * @returns True when the page is a Firefox extension page
 */
const isFirefoxExtensionPage = (page: Page): boolean => page.url().startsWith('moz-extension://');

/**
 * Disables all enabled filters except trusted ones.
 *
 * @param context Browser context
 * @param extensionId Extension ID
 */
export async function disableAllFilters(context: BrowserContext, extensionId: string): Promise<void> {
    logger.info('[ext.filter-helpers]: Opening filters page to disable other filters');
    const filtersPage = await context.newPage();
    await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters'));
    await filtersPage.waitForLoadState('domcontentloaded');
    await filtersPage.waitForSelector('input[type="checkbox"]', { timeout: WAIT_EXTRA_LONG_MS });

    let disabledCount = 0;
    let hasMoreFilters = true;
    while (hasMoreFilters) {
        const enabledToggles = filtersPage
            .locator('input[type="checkbox"]:checked')
            .filter({ hasNot: filtersPage.locator('[id="trusted"]') });
        const count = await enabledToggles.count();

        if (count === 0) {
            hasMoreFilters = false;
            break;
        }

        logger.info(`[ext.filter-helpers]: Disabling filter (${disabledCount + 1}/${count + disabledCount})`);
        const firstToggle = enabledToggles.first();
        const toggleId = await firstToggle.getAttribute('id');
        const domCountBefore = await filtersPage.locator('input[type="checkbox"]:checked').count();
        const label = firstToggle.locator(ANCESTOR_LABEL_LOCATOR);
        if (isFirefox) {
            // Click the visible ancestor <label> when available — React controlled
            // checkboxes revert force-clicked state on the next render.
            if (await label.count() > 0) {
                // Label may be disabled (pointer-events:none) when parent toggle is off.
                // force:true bypasses Playwright's actionability check; the browser still
                // dispatches a native click on the label, which forwards to the input
                // via the for= attribute — React's onChange picks this up correctly.
                await clickWithFallback(label, { force: true });
            } else {
                // No label wrapper: Playwright's click() can hang on Firefox for
                // these inputs, so dispatch a native DOM click instead (still fires
                // React's onChange).
                await firstToggle.evaluate((el: HTMLInputElement) => el.click());
            }
        } else {
            const switchLabel = toggleId ? filtersPage.locator(`label[for="${toggleId}"]`) : null;
            if (switchLabel && (await switchLabel.count()) > 0) {
                await switchLabel.last().click();
            } else if ((await label.count()) > 0) {
                await label.click();
            } else {
                await firstToggle.click({ force: true });
            }
        }
        if (isFirefox) {
            if (toggleId) {
                await waitForCheckboxState(
                    filtersPage.locator(`input[id="${toggleId}"]`),
                    false,
                    WAIT_LONG_MS,
                    'filter toggle',
                );
            } else {
                await filtersPage.waitForFunction(
                    (prev: number) => document.querySelectorAll('input[type="checkbox"]:checked').length < prev,
                    domCountBefore,
                    { timeout: WAIT_LONG_MS },
                );
            }
        } else if (toggleId) {
            await waitForCheckboxState(
                filtersPage.locator(`input[id="${toggleId}"]`),
                false,
                WAIT_BLOCKER_TOGGLE_MS,
                'filter toggle',
            );
        } else {
            await filtersPage.waitForFunction(
                (prev: number) => document.querySelectorAll('input[type="checkbox"]:checked').length < prev,
                domCountBefore,
                { timeout: WAIT_BLOCKER_TOGGLE_MS },
            );
        }
        disabledCount += 1;
    }

    logger.info(`[ext.filter-helpers]: All ${disabledCount} filters turned off`);
    await filtersPage.close();
}

/**
 * Re-enables default filter groups (Ad blocking and Social widgets).
 *
 * @param context Browser context
 * @param extensionId Extension ID
 */
export async function enableDefaultFilters(context: BrowserContext, extensionId: string): Promise<void> {
    logger.info('[ext.filter-helpers]: Opening filters page to re-enable Ad blocking and Social widgets');
    const filtersPage = await context.newPage();
    await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters'));
    await filtersPage.waitForLoadState('domcontentloaded');
    await filtersPage.waitForSelector('input[type="checkbox"]', { timeout: WAIT_EXTRA_LONG_MS });

    const filterGroups = ['Ad blocking', 'Social widgets'];
    for (const groupName of filterGroups) {
        logger.info(`[ext.filter-helpers]: Looking for ${groupName} group`);
        const groupHeader = filtersPage.getByText(groupName, { exact: true });
        const isVisible = await groupHeader.isVisible().catch(() => false);

        if (isVisible) {
            await groupHeader.click();
            await sleep(WAIT_SHORT_MS); // group content re-render has no reliable DOM signal

            const uncheckedToggles = filtersPage
                .locator('input[type="checkbox"]:not(:checked)')
                .filter({ hasNot: filtersPage.locator('[id="trusted"]') });
            const count = await uncheckedToggles.count();

            if (count > 0) {
                logger.info(`[ext.filter-helpers]: Enabling ${count} filters in ${groupName}`);
                for (let i = 0; i < count; i += 1) {
                    const domCountBefore = await filtersPage
                        .locator('input[type="checkbox"]:not(:checked)')
                        .count();
                    await uncheckedToggles.first().click({ force: true });
                    await filtersPage.waitForFunction(
                        (prev: number) => document
                            .querySelectorAll('input[type="checkbox"]:not(:checked)').length < prev,
                        domCountBefore,
                        { timeout: WAIT_LONG_MS },
                    );
                }
            }
            logger.info(`[ext.filter-helpers]: ${groupName} filters re-enabled`);
        }
    }

    await filtersPage.close();
}

/**
 * Click the Next button of the subscription dialog when present.
 *
 * Chromium shows a "Next" step before the Add form; Firefox opens the dialog
 * directly in the Add form (no Next button). Clicking Next unconditionally
 * would time out on Firefox, so it is clicked only when visible.
 *
 * @param subscribePage Subscription page
 */
export async function clickNextIfPresent(subscribePage: Page): Promise<void> {
    const nextButton = subscribePage.getByRole('button', { name: 'Next', exact: true });
    const isVisible = await nextButton
        .waitFor({ state: 'visible', timeout: WAIT_STANDARD_MS })
        .then(() => true)
        .catch(() => false);
    if (isVisible) {
        logger.info('[ext.filter-helpers]: Clicking Next button');
        if (isFirefoxExtensionPage(subscribePage)) {
            // Playwright's click() can hang on Firefox here; a native DOM click
            // still toggles the step and fires React's handler.
            await nextButton.evaluate((el: HTMLElement) => el.click());
        } else {
            await nextButton.click();
        }
    } else {
        logger.info('[ext.filter-helpers]: Next button not present, subscription dialog is already in the Add form');
    }
}

/**
 * Waits for the options page to render in the tab the extension opened for a
 * subscription.
 *
 * The background page creates the tab and reloads it right away. In Playwright
 * Firefox the tab then sometimes holds an empty document at the options page
 * URL, so the dialog never renders. The cause is not known, and neither is
 * whether a regular Firefox build does the same. Such a tab is reloaded, and
 * every reload is recorded as an Allure step, so the report shows how often
 * the tab came up empty.
 *
 * @param subscribePage Tab the extension opened for the subscription
 */
export async function waitForSubscriptionPageRendered(subscribePage: Page): Promise<void> {
    const renderedContent = subscribePage.locator(OPTIONS_PAGE_RENDERED_CONTENT_LOCATOR).first();

    for (let reloads = 0; reloads <= SUBSCRIPTION_PAGE_MAX_RELOADS; reloads += 1) {
        const isRendered = await renderedContent
            .waitFor({ state: 'attached', timeout: WAIT_LONG_MS })
            .then(() => true)
            .catch(() => false);
        if (isRendered) {
            return;
        }
        if (reloads === SUBSCRIPTION_PAGE_MAX_RELOADS) {
            break;
        }

        logger.warn(`[ext.filter-helpers]: The subscription tab stayed empty, reloading it (${reloads + 1}/${SUBSCRIPTION_PAGE_MAX_RELOADS})`);
        await allure.step('The subscription tab stayed empty and was reloaded', async () => {
            try {
                await subscribePage.reload({ waitUntil: 'domcontentloaded', timeout: WAIT_EXTENSION_LOAD_MS });
            } catch (e) {
                logger.warn(`[ext.filter-helpers]: The subscription tab did not finish reloading: ${(e as Error).message}`);
            }
        });
    }

    throw new Error(`The subscription tab stayed empty after ${SUBSCRIPTION_PAGE_MAX_RELOADS} reloads`);
}

/**
 * Opens subscription dialog for a test case filter.
 *
 * @param context Browser context
 * @param testCasesPage AdguardTestCases page object
 * @param testCaseName Name of the test case to subscribe to
 *
 * @returns Subscription page
 */
export async function openFilterSubscriptionDialog(
    context: BrowserContext,
    testCasesPage: AdguardTestCases,
    testCaseName: string,
): Promise<Page> {
    await testCasesPage.goto();

    logger.info(`[ext.filter-helpers]: Opening subscription dialog for ${testCaseName}`);
    const newPagePromise = context.waitForEvent('page');
    await testCasesPage.clickSubscribeByTitle(testCaseName);
    const subscribePage = await newPagePromise;
    await subscribePage.waitForLoadState('domcontentloaded');
    await waitForSubscriptionPageRendered(subscribePage);
    if (isFirefox) {
        await Promise.race([
            subscribePage
                .getByRole('button', { name: 'Next', exact: true })
                .waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS }),
            subscribePage
                .getByRole('button', { name: 'Add', exact: true })
                .waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS }),
        ]);
    } else {
        await subscribePage
            .getByRole('button', { name: 'Next', exact: true })
            .waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
    }
    logger.info('[ext.filter-helpers]: Subscription dialog opened');

    return subscribePage;
}

/**
 * Completes filter subscription flow (Next -> Trusted -> Add).
 *
 * @param subscribePage Subscription page
 */
export async function completeFilterSubscription(subscribePage: Page): Promise<void> {
    if (isFirefox) {
        await clickNextIfPresent(subscribePage);

        logger.info('[ext.filter-helpers]: Checking Trusted checkbox');
        const trustedLabel = subscribePage.locator('label[for="trusted"]');
        await trustedLabel.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        if (isFirefoxExtensionPage(subscribePage)) {
            // Playwright's click() can hang on Firefox here; a native DOM click on
            // the label still toggles the input and fires React's onChange.
            await trustedLabel.evaluate((el: HTMLElement) => el.click());
        } else {
            await trustedLabel.click();
        }
        await waitForCheckboxState(subscribePage.locator('input#trusted'), true, WAIT_LONG_MS, 'Trusted');

        logger.info('[ext.filter-helpers]: Clicking Add button');
        const addButton = subscribePage.getByRole('button', { name: 'Add', exact: true });
        if (isFirefoxExtensionPage(subscribePage)) {
            await addButton.evaluate((el: HTMLElement) => el.click());
        } else {
            await addButton.click();
        }
        await sleep(WAIT_LONG_MS); // filter installation has no reliable DOM signal
        logger.info('[ext.filter-helpers]: Filter subscription completed');
    } else {
        logger.info('[ext.filter-helpers]: Clicking Next button');
        const nextButton = subscribePage.getByRole('button', { name: 'Next', exact: true });
        await nextButton.click();

        logger.info('[ext.filter-helpers]: Checking Trusted checkbox');
        const trustedLabel = subscribePage.locator('label[for="trusted"]');
        await trustedLabel.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await trustedLabel.click();
        await waitForCheckboxState(subscribePage.locator('input#trusted'), true, WAIT_LONG_MS, 'Trusted');

        logger.info('[ext.filter-helpers]: Clicking Add button');
        const addButton = subscribePage.getByRole('button', { name: 'Add', exact: true });
        await addButton.click();
        await sleep(WAIT_LONG_MS); // filter installation has no reliable DOM signal
        logger.info('[ext.filter-helpers]: Filter subscription completed');
    }
}

/**
 * Completes filter subscription flow WITHOUT checking Trusted (Next -> Add).
 *
 * @param subscribePage Subscription page
 */
export async function completeFilterSubscriptionWithoutTrusted(subscribePage: Page): Promise<void> {
    if (isFirefox) {
        await clickNextIfPresent(subscribePage);

        logger.info('[ext.filter-helpers]: Clicking Add button (without Trusted)');
        const addButton = subscribePage.getByRole('button', { name: 'Add', exact: true });
        await addButton.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        if (isFirefoxExtensionPage(subscribePage)) {
            await addButton.evaluate((el: HTMLElement) => el.click());
        } else {
            await addButton.click();
        }
        await sleep(WAIT_EXTENDED_STANDARD_MS); // filter installation has no reliable DOM signal
        logger.info('[ext.filter-helpers]: Filter subscription completed (without Trusted)');
    } else {
        logger.info('[ext.filter-helpers]: Clicking Next button (without Trusted)');
        const nextButton = subscribePage.getByRole('button', { name: 'Next', exact: true });
        await nextButton.click();

        logger.info('[ext.filter-helpers]: Clicking Add button (without Trusted)');
        const addButton = subscribePage.getByRole('button', { name: 'Add', exact: true });
        await addButton.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await addButton.click();
        await sleep(WAIT_EXTENDED_STANDARD_MS); // filter installation has no reliable DOM signal
        logger.info('[ext.filter-helpers]: Filter subscription completed (without Trusted)');
    }
}

/**
 * Subscribes to a filter by opening dialog and completing subscription flow.
 *
 * @param context Browser context
 * @param testCasesPage AdguardTestCases page object
 * @param testCaseName Name of the test case to subscribe to
 */
export async function subscribeToFilter(
    context: BrowserContext,
    testCasesPage: AdguardTestCases,
    testCaseName: string,
): Promise<void> {
    const subscribePage = await openFilterSubscriptionDialog(context, testCasesPage, testCaseName);
    await completeFilterSubscription(subscribePage);
    await subscribePage.close();
}

/**
 * Test results from QUnit test page.
 */
export interface TestResults {
    passed: string;
    failed: string;
    total: string;
}

/**
 * Gets test results from QUnit results page.
 *
 * @param testResultsPage Test results page
 *
 * @returns Test results object
 */
export async function getTestResults(testResultsPage: Page): Promise<TestResults> {
    const passed = await testResultsPage.locator('#qunit-testresult-display .passed').textContent();
    const failed = await testResultsPage.locator('#qunit-testresult-display .failed').textContent();
    const total = await testResultsPage.locator('#qunit-testresult-display .total').textContent();

    return {
        passed: passed || '0',
        failed: failed || '0',
        total: total || '0',
    };
}

/**
 * Wait for QUnit to finish running all tests on the results page.
 * QUnit writes the `.total` count only into the summary it shows when the
 * run ends, so a non-zero total means the run has completed.
 *
 * @param page QUnit results page
 */
export async function waitForQUnitCompletion(page: Page): Promise<void> {
    await page.waitForFunction(
        () => {
            const totalEl = document.querySelector('#qunit-testresult-display .total');
            const total = parseInt(totalEl?.textContent?.trim() || '0', 10);
            if (total <= 0) {
                return false;
            }
            return document.querySelectorAll('#qunit-tests li').length >= total;
        },
        undefined,
        { timeout: WAIT_BLOCKER_TOGGLE_MS },
    ).catch(() => {
        logger.warn('[ext.filter-helpers]: QUnit did not finish within timeout');
    });
}

/**
 * Results of a filter test case run.
 */
export interface FilterTestCaseRun {
    passed: string;
    failed: string;
    total: string;
    actualFailures: number[];
    expectedFailures: number[];
    unexpectedFailures: number[];
    missingExpectedFailures: number[];
    /** Number of failed QUnit tests, numbered test cases or not */
    failedTests: number;
    /** Number of runs performed: 2 when the first run was retried */
    attempts: number;
}

/**
 * Tell whether a filter test case run can be trusted and matches the expected
 * failures: QUnit ran the tests and finished, every failed test is a numbered
 * test case, and the failed cases are the expected ones.
 *
 * @param run Results of a filter test case run
 *
 * @returns True when the run is complete and matches the expectations
 */
function isFilterTestCaseRunAccepted(run: Omit<FilterTestCaseRun, 'attempts'>): boolean {
    return parseInt(run.total, 10) > 0
        && run.failedTests === run.actualFailures.length
        && run.unexpectedFailures.length === 0
        && run.missingExpectedFailures.length === 0;
}

/**
 * Run a filter test case once and parse its QUnit results.
 *
 * @param context Browser context
 * @param testCasesPage Test cases page object
 * @param testCaseName Test case title
 * @param testFailData Known expected failures
 *
 * @returns Parsed results of the run
 */
async function runFilterTestCaseOnce(
    context: BrowserContext,
    testCasesPage: AdguardTestCases,
    testCaseName: string,
    testFailData: TestFailDataEntry[],
): Promise<Omit<FilterTestCaseRun, 'attempts'>> {
    await testCasesPage.goto();
    await sleep(WAIT_STANDARD_MS);

    const newTabPromise = context.waitForEvent('page');
    await testCasesPage.clickStartTestByTitle(testCaseName);
    const testResultsPage = await newTabPromise;
    await testResultsPage.waitForLoadState('domcontentloaded');
    await waitForQUnitCompletion(testResultsPage);

    const { passed, failed, total } = await getTestResults(testResultsPage);

    const actualFailures = await AdguardTestCases.getFailedTestCaseNumbers(testResultsPage);
    const failedTests = await AdguardTestCases.getFailedTestCount(testResultsPage);
    const expectedFailures = AdguardTestCases.getExpectedFailures(testCaseName, testFailData);
    const failuresAreOptional = AdguardTestCases.failuresAreOptional(testCaseName, testFailData);

    const unexpectedFailures = actualFailures.filter((n) => !expectedFailures.includes(n));
    const missingExpectedFailures = failuresAreOptional
        ? []
        : expectedFailures.filter((n) => !actualFailures.includes(n));

    const optionalNote = failuresAreOptional ? ' (allowed, not required)' : '';
    logger.info(`[ext.filter-helpers]: ${testCaseName} results: Passed=${passed}, Failed=${failed}, Total=${total}`);
    logger.info(`[ext.filter-helpers]: Actual failures: [${actualFailures.join(', ')}], Expected failures: [${expectedFailures.join(', ')}]${optionalNote}`);
    logger.info(`[ext.filter-helpers]: Failed tests: ${failedTests}`);

    await testResultsPage.close();

    return {
        passed,
        failed,
        total,
        actualFailures,
        expectedFailures,
        unexpectedFailures,
        missingExpectedFailures,
        failedTests,
    };
}

/**
 * Run a filter test case on the test cases page and compare the failed cases
 * with the expected ones. A run that is incomplete or whose failures do not
 * match the expectations is repeated once, because the QUnit page occasionally
 * reports a failing case that does not reproduce on the next run.
 *
 * @param context Browser context
 * @param testCasesPage Test cases page object
 * @param testCaseName Test case title
 * @param testFailData Known expected failures
 *
 * @returns Results of the last run
 */
export async function runFilterTestCase(
    context: BrowserContext,
    testCasesPage: AdguardTestCases,
    testCaseName: string,
    testFailData: TestFailDataEntry[],
): Promise<FilterTestCaseRun> {
    const firstRun = await runFilterTestCaseOnce(context, testCasesPage, testCaseName, testFailData);
    if (isFilterTestCaseRunAccepted(firstRun)) {
        return { ...firstRun, attempts: 1 };
    }

    logger.warn(`[ext.filter-helpers]: ${testCaseName} run is incomplete or its failures do not match the expected ones, re-running the test case once`);
    const retry = await runFilterTestCaseOnce(context, testCasesPage, testCaseName, testFailData);
    return { ...retry, attempts: 2 };
}

/**
 * Wait for the DNT header to be applied on xhaus.com/headers. The DNT header
 * is applied asynchronously after the stealth mode toggle, so the page is
 * reloaded and retried until the header value reads "1".
 *
 * @param page Playwright page used to load xhaus.com/headers
 * @param maxRetries Number of reload retries before giving up
 *
 * @returns DNT header value ("1") or null if it never appeared
 */
export async function waitForDntHeader(page: Page, maxRetries = 2): Promise<string | null> {
    const dntRow = page.locator('tr:has(td.title:text-is("Dnt"))');
    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
        if (attempt === 0) {
            await page.goto('http://www.xhaus.com/headers', { waitUntil: 'domcontentloaded' });
        } else {
            await page.reload({ waitUntil: 'domcontentloaded' });
        }
        try {
            await dntRow.waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
            const value = (await dntRow.locator('td.middle b').textContent())?.trim() ?? null;
            if (value === '1') {
                return value;
            }
            logger.warn(`[ext.filter-helpers]: DNT value is "${value}", expected "1" (attempt ${attempt + 1}/${maxRetries + 1})`);
        } catch {
            logger.warn(`[ext.filter-helpers]: Dnt row not present (attempt ${attempt + 1}/${maxRetries + 1})`);
        }
    }
    return null;
}

/**
 * Text of the detector page status while its check of the request headers is
 * running.
 */
const DETECTOR_CHECKING_STATUS = 'Checking…';

/**
 * Time given to one check of the detector page, in milliseconds. The page
 * tries three echo services, four seconds each, so the check ends on its own
 * before this timeout.
 */
const DETECTOR_CHECK_TIMEOUT_MS = 20_000;

/**
 * Time the extension is given to start sending a signal after the setting is
 * switched on, in milliseconds. The extension applies the setting
 * asynchronously, so the first loads of the page can still go without it.
 */
const DETECTOR_SIGNAL_TIMEOUT_MS = 30_000;

/**
 * Wait for a signal value on the detector page. The page fetches the request
 * headers from an echo service on load: the helper waits until the page
 * finishes that check, and reloads the page until the raw value reads the
 * expected value or the time for the extension to apply the setting is over.
 *
 * @param page Playwright page used to load the detector page
 * @param signalId Element id of the raw value (dnt-raw or gpc-raw)
 * @param expected Expected header value (e.g., "1")
 *
 * @returns The header value or null if it never appeared
 */
export async function waitForDetectorSignal(
    page: Page,
    signalId: string,
    expected: string,
): Promise<string | null> {
    const raw = page.locator(`#${signalId}`);
    const deadline = Date.now() + DETECTOR_SIGNAL_TIMEOUT_MS;
    let isFirstLoad = true;

    while (isFirstLoad || Date.now() < deadline) {
        if (isFirstLoad) {
            await page.goto(FIXTURE_DETECTOR_PAGE_URL, { waitUntil: 'domcontentloaded' });
            isFirstLoad = false;
        } else {
            await sleep(WAIT_STANDARD_MS);
            await page.reload({ waitUntil: 'domcontentloaded' });
        }
        await page.waitForFunction(
            (checkingStatus) => document.querySelector('#check-status')?.textContent !== checkingStatus,
            DETECTOR_CHECKING_STATUS,
            { timeout: DETECTOR_CHECK_TIMEOUT_MS },
        ).catch(() => {
            logger.warn('[ext.filter-helpers]: The detector page did not finish its check within the timeout');
        });
        const value = (await raw.textContent()) ?? '';
        if (value === expected) {
            return value;
        }
        logger.warn(`[ext.filter-helpers]: Detector signal "${signalId}" is "${value}", expected "${expected}", reloading the page`);
    }
    return null;
}

/**
 * Expands Custom filters group in filters page.
 *
 * @param filtersPage Filters page
 */
export async function expandCustomFiltersGroup(filtersPage: Page): Promise<void> {
    logger.info('[ext.filter-helpers]: Expanding Custom filters group');
    const customGroup = filtersPage.getByRole('link', { name: 'Custom', exact: true });
    await customGroup.click();
    await filtersPage.waitForFunction(
        () => window.location.hash.includes('group=0'),
        undefined,
        { timeout: WAIT_LONG_MS },
    );
}

/**
 * Normalizes rules text for comparison.
 * The user rules editor exposes its content as plain text without line breaks,
 * so all whitespace is ignored when the pasted rules are checked.
 *
 * @param rules Rules text to normalize
 *
 * @returns Rules text without any whitespace
 */
const normalizeRules = (rules: string): string => rules.replace(/\s+/g, '');

/**
 * Adds the rules of a test case to the extension's user rules.
 *
 * The Firefox AMO build does not apply the rules of a filter subscribed via
 * `abp:subscribe`, so the test-case rules are copied on the testcases page
 * ("Copy rules") and pasted into the user rules editor, as the test-case
 * READMEs require for Firefox AMO.
 *
 * The "Copy rules" button fetches the rules file asynchronously and alerts
 * unconditionally, so on a slow fetch the clipboard still holds the previous test
 * case's rules. The pasted rules are therefore compared with the rules of the
 * test case, and the copy and paste are both retried on a mismatch.
 *
 * @param context Browser context
 * @param extensionId Extension ID
 * @param testCasesPage AdguardTestCases page object
 * @param testCaseName Name of the test case whose rules should be added
 */
export async function addTestCaseRulesToUserRules(
    context: BrowserContext,
    extensionId: string,
    testCasesPage: AdguardTestCases,
    testCaseName: string,
): Promise<void> {
    await testCasesPage.goto();

    const rulesUrl = await testCasesPage.getRulesUrlByTitle(testCaseName);
    const expectedRules = normalizeRules(await testCasesPage.fetchRules(rulesUrl));
    if (!expectedRules) {
        throw new Error(`Rules of test case "${testCaseName}" are empty`);
    }

    const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
    const userRulesPage = new BlockerUserRulesPage(optionsPage.getPage());

    try {
        await optionsPage.navigateToSection('user-filter');

        for (let attempt = 0; attempt < 2; attempt += 1) {
            logger.info(`[ext.filter-helpers]: Copying rules of ${testCaseName} to the clipboard (attempt ${attempt + 1})`);
            // The alert blocks the click until it is dismissed, so it is accepted
            // from a listener registered before the click.
            const dialogPromise = testCasesPage.page.waitForEvent('dialog').then(async (dialog) => {
                logger.info(`[ext.filter-helpers]: Copy dialog: ${dialog.message()}`);
                await dialog.accept();
            });
            await testCasesPage.clickCopyRulesByTitle(testCaseName);
            await dialogPromise;

            await userRulesPage.switchToEditorView();
            const existingRules = (await userRulesPage.getEditorArea().textContent() ?? '').trim();
            if (existingRules.length === 0) {
                logger.info('[ext.filter-helpers]: User rules already empty');
            } else {
                // A list that is not empty is cleared with its own save, whose
                // engine rebuild can land after the baseline of the paste wait and
                // satisfy it, so the clear is awaited on its own: the update the
                // paste waits for has to belong to the paste.
                await waitForFilterUpdate(
                    optionsPage.getPage(),
                    () => userRulesPage.clearAllRules(),
                    `clearing the rules of the previous attempt of ${testCaseName}`,
                );
            }

            // The engine rebuilds asynchronously after the save, and the test case
            // page is loaded right after this helper returns: loaded in between, it
            // runs against the previous rules. The event marks the rebuilt engine,
            // that is, the rules the case has to be executed with.
            const pastedRules = await waitForFilterUpdate(
                optionsPage.getPage(),
                () => userRulesPage.pasteRulesFromClipboard(),
                `saving the ${testCaseName} rules`,
            );
            const isPasted = normalizeRules(pastedRules) === expectedRules;
            let isPersisted = false;

            if (isPasted) {
                // A save that did not reach the extension leaves the editor dirty,
                // and the user filter page arms a beforeunload dialog for unsaved
                // changes; accept it so the reload proceeds and the stored rules
                // can be read back.
                const onDialog = (dialog: Dialog): Promise<void> => dialog.accept();
                optionsPage.getPage().once('dialog', onDialog);
                try {
                    await optionsPage.reload();
                } finally {
                    optionsPage.getPage().off('dialog', onDialog);
                }
                await userRulesPage.switchToEditorView();
                const persistedRules = await userRulesPage.getEditorArea().textContent();
                isPersisted = normalizeRules(persistedRules ?? '') === expectedRules;
            }

            if (isPasted && isPersisted) {
                logger.info(`[ext.filter-helpers]: Rules of ${testCaseName} added to user rules`);
                return;
            }

            if (isPasted) {
                logger.warn(`[ext.filter-helpers]: The ${testCaseName} rules did not persist after saving (attempt ${attempt + 1})`);
            } else {
                logger.warn(`[ext.filter-helpers]: User rules do not match the ${testCaseName} rules (attempt ${attempt + 1})`);
            }
        }

        throw new Error(`Could not add the rules of ${testCaseName} to the user rules`);
    } finally {
        await optionsPage.close();
    }
}
