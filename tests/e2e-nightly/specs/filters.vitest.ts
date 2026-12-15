/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Custom filters tests of the nightly E2E blocker suite: subscribing,
 * deleting, searching and updating filters.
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
import os from 'node:os';
import path from 'node:path';

import * as allure from 'allure-js-commons';
import { type BrowserContext } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    ELEMENT_HIDING_RULES_FILTER_URL,
    FIXTURE_INTERFERE_FILTER_URL,
    FIXTURE_PAGES_URL,
    GENERIC_HIDE_TEST_TITLE,
    TEST_CASES_SITE_URL,
} from '../data/constants';
import { openMaliciousUrlAndWaitForBlock } from '../helpers/blocker-helpers';
import {
    clickNextIfPresent,
    completeFilterSubscription,
    completeFilterSubscriptionWithoutTrusted,
    expandCustomFiltersGroup,
    getTestResults,
    openFilterSubscriptionDialog,
    subscribeToFilter,
    waitForQUnitCompletion,
    waitForSubscriptionPageRendered,
} from '../helpers/filter-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { testForTargets } from '../helpers/test-for-targets';
import { BlockerFiltersPage } from '../pages/blocker/blocker-filters-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerPopupPage } from '../pages/blocker/blocker-popup-page';
import { AdguardTestCases } from '../pages/common/adguard-test-cases';
import {
    E2ENightlyTargetId,
    isFirefoxTarget,
    isMv3Target,
} from '../targets';
import { buildExtensionUrl } from '../utils/extension-url';
import { logger } from '../utils/logger';
import { getAttachmentPath } from '../utils/test-utils';
import {
    sleep,
    TEST_TIMEOUT_MS,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_LONG_MS,
    WAIT_LONG_WAIT_MS,
    WAIT_MEDIUM_MS,
    WAIT_SHORT_MS,
    WAIT_STANDARD_MS,
} from '../utils/time-utils';

const isFirefox = isFirefoxTarget();
const isMv3 = isMv3Target();

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    test('Adding custom filter by Subscribe button @allure.id:9319', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const testCasesPage = new AdguardTestCases(await context.newPage());
        let subscribePage: Awaited<ReturnType<typeof context.newPage>>;

        await allure.step(`Go to ${TEST_CASES_SITE_URL} and click Subscribe next to Simple `
            + 'rules filterr', async () => {
            logger.info('[ext.filters.vitest]: Step 1: Opening testcases page and clicking Subscribe');
            subscribePage = await openFilterSubscriptionDialog(context, testCasesPage, GENERIC_HIDE_TEST_TITLE);
            const filterUrl = await testCasesPage.getRulesUrlByTitle(GENERIC_HIDE_TEST_TITLE);
            logger.info(`[ext.filters.vitest]: Filter URL: ${filterUrl}`);
            logger.info(`[ext.filters.vitest]: Subscription dialog URL: ${subscribePage.url()}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Custom filters section should be opened with the link automatically inserted to Add '
                    + 'custom filter window', async () => {
                    expect(decodeURIComponent(subscribePage.url())).toContain(filterUrl);
                });
            });
        });

        await allure.step('Click Next\n\nDelete the default filter title and make sure the placeholder of filters '
            + 'title is presented', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Its possible to delete symbols from the title\n\nThe placeholder is '
                    + 'present', async () => {});
            });
            logger.info('[ext.filters.vitest]: Step 2: Clicking Next button');

            if (isFirefox) {
                await clickNextIfPresent(subscribePage);
            } else {
                const nextButton = subscribePage.getByRole('button', { name: 'Next', exact: true });
                await nextButton.click();
            }
            await sleep(WAIT_MEDIUM_MS);
            logger.info('[ext.filters.vitest]: ✓ Next button clicked, Add custom filter dialog opened');

            logger.info('[ext.filters.vitest]: Step 3: Changing filter name');

            const titleInput = subscribePage.locator('input.add-custom-input__input');
            await titleInput.waitFor({ state: 'visible' });

            const defaultTitle = await titleInput.inputValue();
            logger.info(`[ext.filters.vitest]: Default filter title: ${defaultTitle}`);

            await titleInput.clear();
            await sleep(WAIT_SHORT_MS);

            const placeholder = await titleInput.getAttribute('placeholder');
            logger.info(`[ext.filters.vitest]: Placeholder text: ${placeholder}`);
            expect(placeholder).toBeTruthy();
            logger.info('[ext.filters.vitest]: ✓ Default title cleared and placeholder is visible');

            await titleInput.fill('Test Filterrr');
            await sleep(WAIT_SHORT_MS);
            logger.info('[ext.filters.vitest]: ✓ Entered "Test Filterrr" as title');
        });

        await allure.step('Enter Test as a title\n\nCheck Trusted\n\nClick Subscribe', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('A new filter now appeared in Custom section\n\nThe title of the filter is '
                    + 'Test', async () => {});
            });
            logger.info('[ext.filters.vitest]: Step 4: Checking Trusted checkbox');
            const trustedLabel = subscribePage.locator('label[for="trusted"]');
            await trustedLabel.click();
            await sleep(WAIT_SHORT_MS);
            logger.info('[ext.filters.vitest]: ✓ Trusted checkbox checked');

            logger.info('[ext.filters.vitest]: Step 5: Clicking Add button');
            const addButton = subscribePage.getByRole('button', { name: 'Add', exact: true });
            await addButton.click();
            await sleep(WAIT_LONG_MS);
            logger.info('[ext.filters.vitest]: ✓ Filter added successfully');

            logger.info('[ext.filters.vitest]: Step 6: Verifying filter in Custom section');
            const filtersPage = await context.newPage();
            await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters'));
            await filtersPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);

            await expandCustomFiltersGroup(filtersPage);

            logger.info('[ext.filters.vitest]: Searching for "Test Filterrr" in Custom section');
            const filterText = await filtersPage.getByText('Test Filterrr', { exact: true }).first().isVisible();
            expect(filterText).toBe(true);
            logger.info('[ext.filters.vitest]: ✓ "Test Filterrr" filter found in Custom section');
            await filtersPage.close();
        });

        await allure.step(`Reload ${TEST_CASES_SITE_URL} and click Start test near the chosen `
            + 'filter', async () => {
            logger.info('[ext.filters.vitest]: Step 7: Verifying filter functionality');
            await testCasesPage.goto();
            await sleep(WAIT_STANDARD_MS);

            const newTabPromise = context.waitForEvent('page');
            await testCasesPage.clickStartTestByTitle(GENERIC_HIDE_TEST_TITLE);
            const testResultsPage = await newTabPromise;
            await testResultsPage.waitForLoadState('domcontentloaded');
            await waitForQUnitCompletion(testResultsPage);

            const { passed, failed, total } = await getTestResults(testResultsPage);

            logger.info(`[ext.filters.vitest]: Test results: Passed=${passed}, Failed=${failed}, Total=${total}`);

            await allure.step('Expected Result', async () => {
                await allure.step('There are no errors, all tests passed', async () => {
                    expect(parseInt(total, 10), 'QUnit must report the tests it ran').toBeGreaterThan(0);
                    expect(parseInt(failed, 10)).toBe(0);
                });
            });

            await testResultsPage.close();
            logger.info('[ext.filters.vitest]: ✓ Filter functionality verified');
        });

        await testCasesPage.close();
        logger.info('[ext.filters.vitest]: Test completed: Adding custom filter by Subscribe button');
    }, WAIT_BLOCKER_TOGGLE_MS);

    test('Adding custom filter without #trusted tag @allure.id:9254', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const testCasesPage = new AdguardTestCases(await context.newPage());
        const filterTitle = 'Scriptlet rules';

        logger.info(`[ext.filters.vitest]: Opening subscription dialog for ${filterTitle}`);
        const subscribePage = await openFilterSubscriptionDialog(context, testCasesPage, filterTitle);
        await sleep(WAIT_STANDARD_MS);

        await allure.step(`Open ${TEST_CASES_SITE_URL} and click Subscribe next to `
            + 'Scriptlet rules filter', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Options page is opened with window for adding a filter\n\n\nFilters link is already '
                    + 'pasted', async () => {});
            });
            const nextButton = subscribePage.getByRole('button', { name: 'Next', exact: true });
            if (isFirefox) {
                const addButton = subscribePage.getByRole('button', { name: 'Add', exact: true });
                const dialogReady = (await nextButton.isVisible()) || (await addButton.isVisible());
                expect(dialogReady).toBe(true);
            } else {
                expect(await nextButton.isVisible()).toBe(true);
            }
            logger.info('[ext.filters.vitest]: Subscription dialog opened with filter link pre-filled');
        });

        await allure.step('Click the Subscribe button', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Scriptlet rules filter appeared in the list\n\n\nThe filter doesnt have #trusted '
                    + 'tag', async () => {});
            });
            logger.info('[ext.filters.vitest]: Completing subscription without checking Trusted');
            await completeFilterSubscriptionWithoutTrusted(subscribePage);
            await subscribePage.close();

            logger.info('[ext.filters.vitest]: Verifying filter in Custom section without #trusted tag');
            const filtersPage = await context.newPage();
            await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters?group=0'));
            await filtersPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);

            const filtersPom = new BlockerFiltersPage(filtersPage);
            expect(await filtersPom.isFilterVisible(filterTitle)).toBe(true);
            expect(await filtersPom.hasTrustedTag(filterTitle)).toBe(false);

            await filtersPage.close();
        });

        await allure.step(`Go back to ${TEST_CASES_SITE_URL} and click Start test next to Scriptlet `
            + 'rules', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Some tests fail because trusted tag wasnt applied', async () => {});
            });
            logger.info('[ext.filters.vitest]: Starting QUnit test for Scriptlet rules filter');
            await testCasesPage.goto();
            await sleep(WAIT_MEDIUM_MS);

            const newTabPromise = context.waitForEvent('page');
            await testCasesPage.clickStartTestByTitle(filterTitle);
            const testResultsPage = await newTabPromise;
            await testResultsPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_MEDIUM_MS);

            const { passed, failed, total } = await getTestResults(testResultsPage);
            logger.info(`[ext.filters.vitest]: Scriptlet rules (no trusted) results: Passed=${passed}, Failed=${failed}, Total=${total}`);

            expect(
                parseInt(failed, 10),
                'Some tests should fail because trusted tag wasnt applied',
            ).toBeGreaterThan(0);

            await testResultsPage.close();
        });

        await testCasesPage.close();
        logger.info('[ext.filters.vitest]: Test completed: Adding custom filter without #trusted tag');
    }, WAIT_BLOCKER_TOGGLE_MS);

    test('Disabling custom filter @allure.id:2941', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const testCasesPage = new AdguardTestCases(await context.newPage());
        const filterTitle = 'Scriptlet rules';

        logger.info(`[ext.filters.vitest]: Subscribing to ${filterTitle} with Trusted`);
        const filtersPage = await openFilterSubscriptionDialog(context, testCasesPage, filterTitle);
        await completeFilterSubscription(filtersPage);
        await sleep(WAIT_STANDARD_MS);

        await allure.step('Turn the filters toggle off', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The toggle is now in deactivated position', async () => {});
            });
            const filtersPom = new BlockerFiltersPage(filtersPage);
            await filtersPom.disableFilterByName(filterTitle);
            expect(await filtersPom.isFilterEnabled(filterTitle)).toBe(false);
            logger.info(`[ext.filters.vitest]: ${filterTitle} filter is disabled`);
            await filtersPage.close();
        });

        await allure.step(`Open ${TEST_CASES_SITE_URL} and click Start test near the chosen `
            + 'filter', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('- A new tab for tests is opened\n- There are some errors in tests', async () => {});
            });
            await testCasesPage.goto();
            await sleep(WAIT_MEDIUM_MS);

            const newTabPromise = context.waitForEvent('page');
            await testCasesPage.clickStartTestByTitle(filterTitle);
            const testResultsPage = await newTabPromise;
            await testResultsPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_MEDIUM_MS);

            if (isMv3) {
                const { passed, failed, total } = await getTestResults(testResultsPage);
                logger.info(`[ext.filters.vitest]: ${filterTitle} (disabled) results: Passed=${passed}, Failed=${failed}, Total=${total}`);

                expect(
                    parseInt(failed, 10),
                    'Some tests should fail because the filter is disabled',
                ).toBeGreaterThan(0);
            } else {
                const deadline = Date.now() + WAIT_BLOCKER_TOGGLE_MS;
                await waitForQUnitCompletion(testResultsPage);
                let { passed, failed, total } = await getTestResults(testResultsPage);

                while (parseInt(failed, 10) === 0 && Date.now() < deadline) {
                    logger.info(`[ext.filters.vitest]: ${filterTitle} (disabled) results: Passed=${passed}, Failed=${failed}, Total=${total} — rerunning`);
                    await sleep(WAIT_STANDARD_MS);
                    await testResultsPage.reload();
                    await waitForQUnitCompletion(testResultsPage);
                    ({ passed, failed, total } = await getTestResults(testResultsPage));
                }

                logger.info(`[ext.filters.vitest]: ${filterTitle} (disabled) results: Passed=${passed}, Failed=${failed}, Total=${total}`);

                expect(
                    parseInt(failed, 10),
                    'Some tests should fail because the filter is disabled',
                ).toBeGreaterThan(0);
            }

            await testResultsPage.close();
        });

        await testCasesPage.close();
        logger.info('[ext.filters.vitest]: Test completed: Disabling custom filter');
    }, isMv3 ? WAIT_BLOCKER_TOGGLE_MS : TEST_TIMEOUT_MS);

    test('Adding filter rules that can interfere with a site work @allure.id:9330', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const filterUrl = FIXTURE_INTERFERE_FILTER_URL;
        const siteExceptionMessage = "Filtering is disabled because it can interfere with this website's operation.";

        const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);

        try {
            await allure.step('Go to Filters -> Custom filters and add the filter by its URL', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('The filter is added', async () => {});
                });
                await optionsPage.navigateToFilters();
                const filtersPom = new BlockerFiltersPage(optionsPage.getPage());
                await filtersPom.addCustomFilterByUrl(filterUrl);
                expect(await filtersPom.isFilterVisible(filterUrl)).toBe(true);
                logger.info(`[ext.filters.vitest]: Custom filter is listed in the Custom filters group: ${filterUrl}`);
            });

            await allure.step('Go to example.com and open the popup', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step(`The message "${siteExceptionMessage}" is visible`, async () => {});
                });
                const examplePage = await context.newPage();
                try {
                    await examplePage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
                    await examplePage.bringToFront();

                    const popupPage = await BlockerPopupPage.create(context, extensionId);
                    try {
                        const sitePopupPage = await popupPage.openForTab(extensionId, 'example.com');
                        try {
                            await sitePopupPage.waitForCurrentSite('example.com');
                            await sitePopupPage.waitForSiteException(siteExceptionMessage);
                            expect(await sitePopupPage.isSiteExceptionVisible()).toBe(true);
                            const siteExceptionText = await sitePopupPage.getSiteExceptionText();
                            logger.info(`[ext.filters.vitest]: Popup site-exception text: ${siteExceptionText}`);
                            expect(siteExceptionText).toBe(siteExceptionMessage);
                        } finally {
                            await sitePopupPage.close();
                        }
                    } finally {
                        await popupPage.close();
                    }
                } finally {
                    await examplePage.close();
                }
            });
        } finally {
            await optionsPage.close();
        }

        logger.info('[ext.filters.vitest]: Test completed: Adding filter rules that can interfere with a site work');
    }, WAIT_LONG_WAIT_MS);

    test('Opening filter rules in a new tab @allure.id:2944', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const testCasesPage = new AdguardTestCases(await context.newPage());
        const filterTitle = 'Element hiding rules';

        logger.info(`[ext.filters.vitest]: Subscribing to ${filterTitle} with Trusted`);
        const subscribePage = await openFilterSubscriptionDialog(context, testCasesPage, filterTitle);
        await completeFilterSubscription(subscribePage);
        await sleep(WAIT_STANDARD_MS);

        await allure.step('Сlick on Go to homepage button', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step(`${ELEMENT_HIDING_RULES_FILTER_URL} is opened in a new window\n\nThis page contains rules of Element hiding rules`, async () => {});
            });
            const filtersPage = await context.newPage();
            await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters?group=0'));
            await filtersPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);

            const newTabPromise = context.waitForEvent('page');
            const filtersPom = new BlockerFiltersPage(filtersPage);
            await filtersPom.clickFilterHomepageLink(filterTitle);
            const homepagePage = await newTabPromise;
            await homepagePage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_MEDIUM_MS);

            const pageUrl = homepagePage.url();
            expect(pageUrl).toContain(ELEMENT_HIDING_RULES_FILTER_URL);
            logger.info(`[ext.filters.vitest]: ✓ Homepage URL: ${pageUrl}`);

            const pageContent = await homepagePage.content();
            expect(pageContent.length).toBeGreaterThan(0);
            logger.info('[ext.filters.vitest]: ✓ Filter rules page content is loaded');

            await homepagePage.close();
            await filtersPage.close();
        });

        await testCasesPage.close();
        logger.info('[ext.filters.vitest]: Test completed: Opening filter rules in a new tab');
    }, WAIT_BLOCKER_TOGGLE_MS);

    test('Search @allure.id:2939', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const testCasesPage = new AdguardTestCases(await context.newPage());
        const filtersWithTrusted = [
            'Element hiding rules',
            'CSS rules',
        ];
        const filtersWithoutTrusted = [
            'Generic hide rules',
            'Scriptlet rules',
        ];

        logger.info('[ext.filters.vitest]: Subscribing to filters with Trusted');
        for (let i = 0; i < filtersWithTrusted.length; i += 1) {
            const filterName = filtersWithTrusted[i]!;
            const subscribePage = await openFilterSubscriptionDialog(context, testCasesPage, filterName);
            await completeFilterSubscription(subscribePage);
            await subscribePage.close();
        }

        logger.info('[ext.filters.vitest]: Subscribing to filters without Trusted');
        for (let i = 0; i < filtersWithoutTrusted.length; i += 1) {
            const filterName = filtersWithoutTrusted[i]!;
            const subscribePage = await openFilterSubscriptionDialog(context, testCasesPage, filterName);
            await completeFilterSubscriptionWithoutTrusted(subscribePage);
            await subscribePage.close();
        }

        const filtersPage = await context.newPage();
        await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters?group=0'));
        await filtersPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_MEDIUM_MS);
        const filtersPom = new BlockerFiltersPage(filtersPage);

        await allure.step('In the search field enter hid', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Simple rules subscription displayed', async () => {});
            });
            await filtersPom.searchFilters('hid');
            expect(await filtersPom.getVisibleFilterCount()).toBe(2);
            logger.info('[ext.filters.vitest]: ✓ Only filters matching "hid" are displayed');
        });

        await allure.step('In search field enter 6', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The search result window is empty', async () => {});
            });
            await filtersPom.searchFilters('6');
            expect(await filtersPom.isNothingFoundVisible()).toBe(true);
            logger.info('[ext.filters.vitest]: ✓ Nothing found for search "6"');
        });

        await allure.step('Enter smth in search field\nPress X to delete', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Search results are clear', async () => {});
            });
            await filtersPom.clearSearch();
            expect(await filtersPom.getVisibleFilterCount()).toBe(4);
            logger.info('[ext.filters.vitest]: ✓ Search cleared, all filters visible');
        });

        await allure.step('Search for #trusted', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Only #trusted filters are displayed', async () => {});
            });
            await filtersPom.searchFilters('#trusted');
            expect(await filtersPom.getVisibleFilterCount()).toBe(2);
            logger.info('[ext.filters.vitest]: ✓ Only #trusted filters displayed');
        });

        await filtersPage.close();
        await testCasesPage.close();
        logger.info('[ext.filters.vitest]: Test completed: Search');
    }, TEST_TIMEOUT_MS);

    test('Adding the same filter for the second time @allure.id:9327', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', 'both');

        const testCasesPage = new AdguardTestCases(await context.newPage());
        const filterTitle = 'Element hiding rules';
        let subscribePage: Awaited<ReturnType<typeof context.newPage>>;

        await allure.step('Open testcases page and subscribe to Element hiding rules filter for the first '
            + 'time', async () => {
            logger.info('[ext.filters.vitest]: Step 1: Initial subscription for Element hiding rules');
            await subscribeToFilter(context, testCasesPage, filterTitle);
        });

        await allure.step('Attempt to add the same custom filter again', async () => {
            await testCasesPage.goto();
            await sleep(WAIT_STANDARD_MS);

            const newPagePromise = context.waitForEvent('page');
            await testCasesPage.clickSubscribeByTitle(filterTitle);
            subscribePage = await newPagePromise;
            await subscribePage.waitForLoadState('domcontentloaded');
            await waitForSubscriptionPageRendered(subscribePage);
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filters.vitest]: Step 2: Re-opening subscription dialog for duplicate attempt');

            await allure.step('Click Next', async () => {
                logger.info('[ext.filters.vitest]: Clicking Next for duplicate subscription flow');
                if (isFirefox) {
                    await clickNextIfPresent(subscribePage);
                } else {
                    const nextButton = subscribePage.getByRole('button', { name: 'Next', exact: true });
                    await nextButton.click();
                }
                await sleep(WAIT_MEDIUM_MS);
            });

            await allure.step('Expected Result', async () => {
                await allure.step('Error This custom filter has already been added is displayed\n\nTry again button '
                    + 'has appeared', async () => {
                    logger.info('[ext.filters.vitest]: Verifying duplicate subscription error banner');
                    const errorText = subscribePage
                        .getByText('This custom filter has already been added', { exact: true });
                    expect(await errorText.isVisible()).toBe(true);

                    const tryAgainButton = subscribePage
                        .getByRole('button', { name: 'Try again', exact: true });
                    expect(await tryAgainButton.isVisible()).toBe(true);
                });
            });
        });

        await allure.step('Click Try again button and verify new subscription window', async () => {
            logger.info('[ext.filters.vitest]: Clicking Try again to reopen subscription window');
            const tryAgainButton = subscribePage.getByRole('button', { name: 'Try again', exact: true });
            await tryAgainButton.click();
            await sleep(WAIT_MEDIUM_MS);

            await allure.step('Expected Result', async () => {
                await allure.step('New filter subscription window has appeared', async () => {
                    logger.info('[ext.filters.vitest]: Checking new subscription form visibility after Try again');
                    const nextButtonAfterRetry = subscribePage.getByRole('button', { name: 'Next', exact: true });
                    if (isFirefox) {
                        const addButtonAfterRetry = subscribePage.getByRole('button', { name: 'Add', exact: true });
                        const retryDialogReady = (await nextButtonAfterRetry.isVisible())
                            || (await addButtonAfterRetry.isVisible());
                        expect(retryDialogReady).toBe(true);
                    } else {
                        expect(await nextButtonAfterRetry.isVisible()).toBe(true);
                    }
                });
            });

            await subscribePage.close();
        });

        await testCasesPage.close();
    });

    test('Deleting filter @allure.id:9299', async () => {
        if (isMv3) {
            await allure.epic('Filters');
            await allure.feature('Custom Filters');
            await allure.label('tag', 'both');

            const filterTitle = 'Rules for element hiding rules test';
            const testCasesPage = new AdguardTestCases(await context.newPage());
            let filtersPage: Awaited<ReturnType<typeof context.newPage>>;

            const getFilterRow = () => filtersPage.locator('li').filter({ has: filtersPage.getByText(filterTitle) });

            logger.info('[ext.filters.vitest]: Preparing filter via subscription flow');
            await subscribeToFilter(context, testCasesPage, 'Element hiding rules');
            logger.info('[ext.filters.vitest]: Custom filter successfully prepared');

            filtersPage = await context.newPage();
            await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters'));
            await filtersPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);

            await expandCustomFiltersGroup(filtersPage);
            expect(await getFilterRow().isVisible()).toBe(true);

            await allure.step('Click on the trash can', async () => {
                logger.info('[ext.filters.vitest]: Clicking trash button');
                const filterRow = getFilterRow();
                await filterRow.waitFor();
                const deleteButton = filterRow.locator('button.filter__remove');
                await deleteButton.click();
                await sleep(WAIT_SHORT_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('Are you sure you want to delete this filter? notification appears', async () => {
                        const dialog = filtersPage.getByText('Remove this filter?', { exact: true });
                        const visible = await dialog.isVisible();
                        logger.info(`[ext.filters.vitest]: Delete confirmation visible: ${visible}`);
                        expect(visible).toBe(true);
                    });
                });
            });

            await allure.step('Click Cancel or close Remove this filter? window', async () => {
                logger.info('[ext.filters.vitest]: Closing deletion dialog');
                const closeButton = filtersPage.getByRole('button', { name: 'Close', exact: true });
                await closeButton.click();
                await sleep(WAIT_SHORT_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules for element hiding rules test is still displayed in the custom filters '
                        + 'list.', async () => {
                        const visible = await getFilterRow().isVisible();
                        logger.info(`[ext.filters.vitest]: Filter still present: ${visible}`);
                        expect(visible).toBe(true);
                    });
                });
            });

            await allure.step('Click on the trash can again.\n___\nClick Remove', async () => {
                logger.info('[ext.filters.vitest]: Deleting filter for real');
                await getFilterRow().locator('button.filter__remove').click();
                await sleep(WAIT_SHORT_MS);
                const removeButton = filtersPage.getByRole('button', { name: 'Remove', exact: true });
                await removeButton.click();
                await getFilterRow().waitFor({ state: 'hidden', timeout: WAIT_LONG_MS })
                    .catch(() => {
                        logger.warn('[ext.filters.vitest]: Filter row did not disappear after Remove click');
                    });

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules for element hiding rules test is no longer displayed in the custom '
                        + 'filters list.', async () => {
                        const present = await getFilterRow().isVisible().catch(() => false);
                        logger.info(`[ext.filters.vitest]: Filter present after removal: ${present}`);
                        expect(present).toBe(false);
                    });
                });
            });

            await allure.step(
                `Open ${TEST_CASES_SITE_URL} and click Start test next to Rules for element hiding rules test`,
                async () => {
                    const tcPage = new AdguardTestCases(await context.newPage());
                    logger.info('[ext.filters.vitest]: Opening testcases page');
                    await tcPage.goto();
                    await sleep(WAIT_STANDARD_MS);

                    const resultsPromise = context.waitForEvent('page');
                    await tcPage.clickStartTestByTitle('Element hiding rules');
                    const resultsPage = await resultsPromise;
                    await resultsPage.waitForLoadState('domcontentloaded');
                    await sleep(WAIT_STANDARD_MS);

                    await allure.step('Expected Result', async () => {
                        await allure.step('Test should pass with errors', async () => {
                            const actualFailures = await AdguardTestCases.getFailedTestCaseNumbers(resultsPage);
                            logger.info(`[ext.filters.vitest]: Actual failures after filter deletion: [${actualFailures.join(', ')}]`);
                            expect(actualFailures.length).toBeGreaterThan(0);
                        });
                    });

                    await resultsPage.close();
                    await tcPage.close();
                },
            );

            await testCasesPage.close();
            await filtersPage.close();
        } else {
            await allure.epic('Filters');
            await allure.feature('Custom Filters');
            await allure.label('tag', 'both');

            const filterTitle = 'Rules for element hiding rules test';
            const testCasesPage = new AdguardTestCases(await context.newPage());
            const filtersUrl = buildExtensionUrl(extensionId, 'pages/options.html#/filters?group=0');

            const probePage = await context.newPage();
            const probePom = new BlockerFiltersPage(probePage);
            await probePage.goto(filtersUrl);
            await probePage.waitForLoadState('domcontentloaded');
            await probePom.openCustomFiltersGroup();
            const isFilterListed = await probePom.waitForCustomFilterVisible(filterTitle);
            await probePage.close();

            if (!isFilterListed) {
                logger.info(`[ext.filters.vitest]: Preparing "${filterTitle}" via the subscription flow`);
                await subscribeToFilter(context, testCasesPage, 'Element hiding rules');
            }

            const filtersPage = await context.newPage();
            const filtersPom = new BlockerFiltersPage(filtersPage);
            await filtersPage.goto(filtersUrl);
            await filtersPage.waitForLoadState('domcontentloaded');
            await filtersPom.openCustomFiltersGroup();
            expect(await filtersPom.waitForCustomFilterVisible(filterTitle)).toBe(true);

            await allure.step('Click on the trash can', async () => {
                await filtersPom.openRemoveFilterDialog(filterTitle);

                await allure.step('Expected Result', async () => {
                    await allure.step('Are you sure you want to delete this filter? notification appears', async () => {
                        const visible = await filtersPom.isRemoveFilterDialogVisible();
                        expect(visible).toBe(true);
                    });
                });
            });

            await allure.step('Click Cancel or close Remove this filter? window', async () => {
                await filtersPom.closeRemoveFilterDialog();

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules for element hiding rules test is still displayed in the custom filters '
                        + 'list.', async () => {
                        const visible = await filtersPom.isFilterVisible(filterTitle);
                        expect(visible).toBe(true);
                    });
                });
            });

            await allure.step('Click on the trash can again.\n___\nClick Remove', async () => {
                await filtersPom.removeFilterByName(filterTitle);

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules for element hiding rules test is no longer displayed in the custom '
                        + 'filters list.', async () => {
                        const visible = await filtersPom.isFilterVisible(filterTitle);
                        expect(visible).toBe(false);
                    });
                });
            });

            await allure.step(
                `Open ${TEST_CASES_SITE_URL} and click Start test next to Rules for element hiding rules test`,
                async () => {
                    const tcPage = new AdguardTestCases(await context.newPage());
                    logger.info('[ext.filters.vitest]: Opening the testcases page');
                    await tcPage.goto();
                    await sleep(WAIT_STANDARD_MS);

                    const resultsPromise = context.waitForEvent('page');
                    await tcPage.clickStartTestByTitle('Element hiding rules');
                    const resultsPage = await resultsPromise;
                    await resultsPage.waitForLoadState('domcontentloaded');
                    await waitForQUnitCompletion(resultsPage);

                    await allure.step('Expected Result', async () => {
                        await allure.step('Test should pass with errors', async () => {
                            const { total } = await getTestResults(resultsPage);
                            expect(parseInt(total, 10), 'QUnit must report the tests it ran').toBeGreaterThan(0);
                            const actualFailures = await AdguardTestCases.getFailedTestCaseNumbers(resultsPage);
                            logger.info(`[ext.filters.vitest]: Actual failures after filter deletion: [${actualFailures.join(', ')}]`);
                            expect(actualFailures.length).toBeGreaterThan(0);
                        });
                    });

                    await resultsPage.close();
                    await tcPage.close();
                },
            );

            await testCasesPage.close();
            await filtersPage.close();
        }
    });

    testForTargets(
        [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
        'The extension cannot read the local file:// filter in Firefox, so the subscription dialog '
            + 'stops at its error step and no Trusted checkbox appears',
    )('Filter updates @allure.id:2917', async () => {
        await allure.epic('Filters');
        await allure.feature('Custom Filters');
        await allure.label('tag', isMv3 ? '2917' : 'both');

        const sourceFilterPath = getAttachmentPath('filter.txt');
        const filterFilePath = path.join(os.tmpdir(), `filter-2917-${Date.now()}.txt`);
        const originalContent = '! Title: 2917\n\nexample.com##p\n';
        fs.copyFileSync(sourceFilterPath, filterFilePath);
        const filterFileUrl = `file://${filterFilePath}`;

        await allure.step('- Add the link of the created filter and click Next\n- Check Trusted and click '
            + 'Subscribe', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The filter should be added to the list', async () => {});
            });

            logger.info(`[ext.filters.vitest]: Subscribing to filter from path: ${filterFileUrl}`);
            const subscribeUrl = `${buildExtensionUrl(extensionId, 'pages/options.html#filters')}?group=0&subscribe=${encodeURIComponent(filterFileUrl)}`;

            const subscribePage = await context.newPage();
            await subscribePage.goto(subscribeUrl);
            await subscribePage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);

            await completeFilterSubscription(subscribePage);

            logger.info('[ext.filters.vitest]: Filter subscribed, verifying it appears in custom filters list');
            const filtersVerifyPage = await context.newPage();
            await filtersVerifyPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters'));
            await filtersVerifyPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);
            await expandCustomFiltersGroup(filtersVerifyPage);

            const filterVisible = await filtersVerifyPage
                .locator('span.filter__title-in', { hasText: '2917' }).isVisible();
            expect(filterVisible).toBe(true);
            logger.info('[ext.filters.vitest]: ✓ Filter added to custom filters list');

            await filtersVerifyPage.close();
            await subscribePage.close();

            logger.info('[ext.filters.vitest]: Verifying p element is hidden by the filter rule example.com##p');
            const examplePage = await context.newPage();
            await examplePage.goto('https://www.example.com', { waitUntil: 'load' });
            await sleep(WAIT_STANDARD_MS);

            const pVisible = await examplePage.locator('p').first().isVisible().catch(() => false);
            logger.info(`[ext.filters.vitest]: p element visibility after filter: ${pVisible}`);
            expect(pVisible).toBe(false);
            logger.info('[ext.filters.vitest]: ✓ p element is hidden by filter rule');

            await examplePage.close();
        });

        try {
            await allure.step('Make some changes in the original filter on gist.github.com', async () => {
                logger.info('[ext.filters.vitest]: Adding example.com##h1 rule to filter file');
                fs.writeFileSync(filterFilePath, `${originalContent}\nexample.com##h1`, 'utf-8');
                logger.info('[ext.filters.vitest]: filter.txt updated with h1 rule');
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Wait around 10 minutes and click refresh button in Filters section', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('- There is green notification about your custom filter was updated\n'
                        + '- Updated filters have changed the date of the last update\n'
                        + '- Filters updated successfully', async () => {});
                });

                const filtersPage = await context.newPage();
                await filtersPage.goto(buildExtensionUrl(extensionId, 'pages/options.html#/filters'));
                await filtersPage.waitForLoadState('domcontentloaded');
                await sleep(WAIT_STANDARD_MS);

                logger.info('[ext.filters.vitest]: Clicking Check for updates button');
                if (isMv3) {
                    await filtersPage.getByTitle('Check for updates', { exact: true }).click();
                } else {
                    await filtersPage.getByRole('button', { name: 'Check for updates', exact: true }).click();
                }
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filters.vitest]: ✓ Check for updates clicked');

                await filtersPage.close();
            });

            logger.info('[ext.filters.vitest]: Verifying h1 is hidden after filter update');
            const examplePage = await context.newPage();
            await examplePage.goto('https://www.example.com', { waitUntil: 'load' });
            await sleep(WAIT_STANDARD_MS);

            const h1Visible = await examplePage.locator('h1').isVisible().catch(() => false);
            logger.info(`[ext.filters.vitest]: h1 visibility after filter update: ${h1Visible}`);
            expect(h1Visible).toBe(false);
            logger.info('[ext.filters.vitest]: ✓ h1 is hidden after filter update');

            await examplePage.close();
        } finally {
            fs.rmSync(filterFilePath, { force: true });
            logger.info('[ext.filters.vitest]: Temp filter file deleted');
        }
    }, TEST_TIMEOUT_MS);

    testForTargets(
        [E2ENightlyTargetId.ChromeMv2, E2ENightlyTargetId.FirefoxMv2],
        'Phishing and malware protection is not available in the Manifest V3 build',
    )('Phishing and malware protection switch @allure.id:2915', async () => {
        await allure.epic('Filters');
        await allure.feature('Phishing and malicious protection');
        await allure.label('tag', 'MV2');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const maliciousUrl = 'http://wmconvirus.narod.ru/';

        await allure.step('Open http://wmconvirus.narod.ru/', async () => {
            await page.goto(maliciousUrl, { waitUntil: 'domcontentloaded' });
            const currentUrl = page.url();
            logger.info(`[ext.filters.vitest]: Page URL after navigation (safebrowsing off): ${currentUrl}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The page opened and no warning from AdGuard is displayed.', async () => {
                    expect(currentUrl).not.toContain('safebrowsing');
                });
            });
        });

        await allure.step('Enable Phishing and malware protection', async () => {
            await optionsPage.enablePhishingProtection();
        });

        await allure.step('Open http://wmconvirus.narod.ru/', async () => {
            if (isFirefox) {
                const currentUrl = await openMaliciousUrlAndWaitForBlock(page, maliciousUrl);
                logger.info(`[ext.filters.vitest]: Page URL after navigation (safebrowsing on): ${currentUrl}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('Adguard blocks access to this site and shows a warning', async () => {
                        expect(currentUrl).toContain('safebrowsing');
                    });
                    await allure.step('Attachment [6646]', async () => {
                        const screenshot = await page.screenshot();
                        await allure.attachment('safebrowsing_warning', screenshot, 'image/png');
                    });
                });
            } else {
                await page.goto(maliciousUrl, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                const currentUrl = page.url();
                logger.info(`[ext.filters.vitest]: Page URL after navigation (safebrowsing on): ${currentUrl}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('Adguard blocks access to this site and shows a warning', async () => {
                        expect(currentUrl).toContain('safebrowsing');
                    });
                    await allure.step('Attachment [6646]', async () => {
                        const screenshot = await page.screenshot();
                        await allure.attachment('safebrowsing_warning', screenshot, 'image/png');
                    });
                });
            }
        });

        await allure.step('Click Go back', async () => {
            await page.goto(FIXTURE_PAGES_URL, { waitUntil: 'domcontentloaded' });
            await page.locator('a[href="http://wmconvirus.narod.ru/"]').click();
            await sleep(WAIT_LONG_MS);
            logger.info(`[ext.filters.vitest]: On safebrowsing page before Go back: ${page.url()}`);

            const goBackBtn = page.locator('#safebrowsingPageBackBtn');
            await goBackBtn.click();
            await page.waitForURL((url) => !url.href.includes('safebrowsing'), { timeout: WAIT_EXTRA_LONG_MS });
            const currentUrl = page.url();
            logger.info(`[ext.filters.vitest]: Page URL after clicking Go back: ${currentUrl}`);

            await allure.step('Expected Result', async () => {
                await allure.step('A blank page should be opened', async () => {
                    expect(currentUrl).not.toContain('safebrowsing');
                });
            });
        });

        await allure.step('Click the marked as unsafe link', async () => {
            await page.goto(FIXTURE_PAGES_URL, { waitUntil: 'domcontentloaded' });
            await page.locator('a[href="http://wmconvirus.narod.ru/"]').click();
            await sleep(WAIT_LONG_MS);
            logger.info(`[ext.filters.vitest]: Navigated back to safebrowsing warning page: ${page.url()}`);

            const unsafeLink = page.locator('#adgSafebrowsingUnsafeLink');
            const newPagePromise = context.waitForEvent('page');
            await unsafeLink.click();
            const reportPage = await newPagePromise;
            await reportPage.waitForLoadState('domcontentloaded');
            const reportUrl = reportPage.url();
            logger.info(`[ext.filters.vitest]: Report page URL: ${reportUrl}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Report page is opened', async () => {
                    expect(reportUrl).toContain('reports.adguard.com');
                });
            });

            await reportPage.close();
        });

        await allure.step('Click Proceed anyway', async () => {
            await page.goto(FIXTURE_PAGES_URL, { waitUntil: 'domcontentloaded' });
            await page.locator('a[href="http://wmconvirus.narod.ru/"]').click();
            await sleep(WAIT_LONG_MS);
            logger.info(`[ext.filters.vitest]: Navigated back to safebrowsing warning page: ${page.url()}`);

            const proceedBtn = page.locator('#adblockerSafebrowsingProceed');
            await proceedBtn.click();
            await sleep(WAIT_LONG_MS);
            const currentUrl = page.url();
            logger.info(`[ext.filters.vitest]: Page URL after proceeding: ${currentUrl}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Site report page is opened\n\nPage translated into the language selected in the '
                    + 'browser', async () => {
                    expect(currentUrl).toContain('wmconvirus.narod.ru');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.filters.vitest]: Test completed: Phishing and malware protection switch');
    });
});
