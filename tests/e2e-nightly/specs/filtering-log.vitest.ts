/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Filtering log tests of the nightly E2E blocker suite: the log page,
 * its toolbar, filters and the request details actions.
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

import * as allure from 'allure-js-commons';
import { type BrowserContext } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    FILTERING_LOG_EVENT_TYPE_FILTERS,
    FILTERING_LOG_LONG_RULE_MIN_LENGTH,
    FILTERING_LOG_LONG_URL_MIN_LENGTH,
    FILTERING_LOG_MODIFICATION_LABELS,
    FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH,
    FIXTURE_ADS_PAGE_URL,
    FIXTURE_PAGES_HOST,
    MIN_EXPECTED_FILTER_BUTTONS,
} from '../data/constants';
import { pasteClipboardIntoTextarea } from '../helpers/clipboard-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { testForTargets } from '../helpers/test-for-targets';
import { BlockerFilteringLogPage } from '../pages/blocker/blocker-filtering-log-page';
import { BlockerFiltersPage } from '../pages/blocker/blocker-filters-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerPopupPage } from '../pages/blocker/blocker-popup-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { AdguardTestPage } from '../pages/common/adguard-test-page';
import {
    E2ENightlyTargetId,
    isFirefoxTarget,
    isMv3Target,
} from '../targets';
import { buildExtensionUrl } from '../utils/extension-url';
import { logger } from '../utils/logger';
import {
    sleep,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_LONG_MS,
    WAIT_LONG_WAIT_MS,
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

    test('AdGuard Filtering Log button @allure.id:2878', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        await allure.step('Click on AdGuard extension button and open Filtering log', async () => {
            const popupPage = await BlockerPopupPage.create(context, extensionId);
            const testPage = new AdguardTestPage(await context.newPage());
            await testPage.goto();
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: Visited test page to generate filtering activity');

            logger.info('[ext.filtering-log.vitest]: Opening filtering log with the popup button');
            const testPageTabId = await popupPage.getTabId(testPage.url);
            const filteringLogPage = await popupPage.clickOpenFilteringLog();
            await filteringLogPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: ✓ Filtering log page opened with the popup button');

            const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
            const actualUrl = await filteringLog.getPageUrl();
            const [actualUrlWithoutHash, selectedTabId] = actualUrl.split('#');
            const expectedUrl = buildExtensionUrl(extensionId, 'pages/filtering-log.html');
            expect(actualUrlWithoutHash).toBe(expectedUrl);
            expect(testPageTabId).not.toBeNull();
            expect(selectedTabId, 'The log must be opened for the tab of the test page').toBe(String(testPageTabId));
            expect(await popupPage.isCloseRequested(), 'The popup must close itself').toBe(true);

            const isLoaded = await filteringLog.isLoaded();
            expect(isLoaded).toBe(true);
            await filteringLog.refreshButton.waitFor({ state: 'visible' });

            const filterButtons = await filteringLogPage.locator('button, [role="button"]').all();
            logger.info(`[ext.filtering-log.vitest]: Found ${filterButtons.length} filter buttons on filtering log page`);
            expect(filterButtons.length).toBeGreaterThan(MIN_EXPECTED_FILTER_BUTTONS);

            const isEmptyBefore = await filteringLog.isEmptyState();
            const logCountBefore = await filteringLog.getLogEntryCount();
            logger.info(`[ext.filtering-log.vitest]: Initial log state - Empty: ${isEmptyBefore}, Entries: ${logCountBefore}`);

            await sleep(WAIT_EXTRA_LONG_MS);
            await testPage.goto();
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: Revisited test page to generate more filtering activity');

            await filteringLog.bringToFront();
            await filteringLog.refresh();
            await sleep(WAIT_EXTRA_LONG_MS);
            logger.info('[ext.filtering-log.vitest]: Refreshed filtering log to capture any filtering activity');

            const filteringLogPageObj = filteringLog.getPage();
            const allTableRows = await filteringLogPageObj.locator('table tr').count();
            const tableVisible = await filteringLogPageObj.locator('table').isVisible();
            const emptyMessageVisible = await filteringLog.emptyStateMessage.isVisible();
            logger.info(`[ext.filtering-log.vitest]: Table visible: ${tableVisible}, Total rows: ${allTableRows}, `
                + `Empty message visible: ${emptyMessageVisible}`);

            const isEmptyAfter = await filteringLog.isEmptyState();
            const logCountAfter = await filteringLog.getLogEntryCount();
            logger.info(`[ext.filtering-log.vitest]: Log state after refresh - Empty: ${isEmptyAfter}, Entries: ${logCountAfter}`);

            expect(logCountAfter).toBeGreaterThan(0);
            expect(isEmptyAfter).toBe(false);
            logger.info(`[ext.filtering-log.vitest]: ✓ Filtering log populated with ${logCountAfter} entries after refresh`);
            await allure.step('Expected Result', async () => {
                await allure.step('- The extension pop-up menu is closed\n- Filtering log is opened in a new '
                    + 'window\n- The page from which was the filtering log opened is chosen\n'
                    + '- Filtering log shows the events already collected for the chosen page and is populated '
                    + 'after Refresh', async () => {});
            });
            await testPage.close();
            await filteringLog.close();
            await popupPage.close();
        });
    });

    test('Refresh  page button @allure.id:3026', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const examplePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

        await allure.step('Open https://example.com/', async () => {
            await examplePage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
            await sleep(WAIT_LONG_MS);
            logger.info('[ext.filtering-log.vitest]: Opened example.com');
        });

        await allure.step('Click extension icon and the open filtering log', async () => {
            await filteringLog.bringToFront();
            await filteringLog.selectSourceTab('Example Domain');
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: Selected Example Domain tab in filtering log');

            await allure.step('Expected Result', async () => {
                await allure.step('A new window with filtering log is expected to be opened', async () => {
                    const isLoaded = await filteringLog.isLoaded();
                    expect(isLoaded).toBe(true);
                    logger.info('[ext.filtering-log.vitest]: ✓ Filtering log page is opened');
                });
            });
        });

        await allure.step('Click Refresh page button and watch the requests list', async () => {
            const pageReload = examplePage.waitForEvent('load', { timeout: WAIT_EXTRA_LONG_MS })
                .then(() => true)
                .catch(() => false);
            await filteringLog.refresh();
            const isPageReloaded = await pageReload;
            await sleep(WAIT_LONG_MS);
            logger.info(`[ext.filtering-log.vitest]: Filtering log refreshed, the page reloaded: ${isPageReloaded}`);

            await allure.step('Expected Result', async () => {
                await allure.step('All requests updated with new information', async () => {
                    expect(isPageReloaded, 'Refresh page must reload the selected tab').toBe(true);
                    const logCount = await filteringLog.getLogEntryCount();
                    logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);
                    expect(logCount).toBeGreaterThan(0);
                    logger.info('[ext.filtering-log.vitest]: ✓ Requests are displayed in the filtering log after refresh');
                });
            });
        });

        await filteringLog.close();
        await examplePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Refresh page button');
    });

    test('Search @allure.id:3028', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const sitePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        const searchQuery = 'adguardcdn.com';
        const noMatchQuery = 'ЫФПФВПФРРВФРВФ';
        let expectedUrls: string[] = [];

        await allure.step('Search in the filtering log', async () => {
            await allure.step('Open https://adguard.com/en/test.html', async () => {
                await sitePage.goto('https://adguard.com/en/test.html', { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_EXTRA_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Opened adguard.com/en/test.html');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is opened', async () => {
                        const openedUrl = new URL(sitePage.url());
                        expect(openedUrl.hostname).toBe('adguard.com');
                        expect(openedUrl.pathname).toBe('/en/test.html');
                        expect(await sitePage.title()).not.toBe('');
                    });
                });
            });

            await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
                await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
                await filteringLogPage.waitForLoadState('domcontentloaded');
                await sleep(WAIT_STANDARD_MS);
                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab(
                    (await sitePage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
                );
                await sleep(WAIT_STANDARD_MS);
                logger.info('[ext.filtering-log.vitest]: Opened the filtering log for the adguard.com tab');

                await allure.step('Expected Result', async () => {
                    await allure.step('The filtering log window is opened', async () => {
                        expect(await filteringLog.isLoaded()).toBe(true);
                    });
                });
            });

            await allure.step('Click Refresh page', async () => {
                const reloadPromise = sitePage.waitForEvent('load', { timeout: WAIT_EXTENSION_LOAD_MS });
                await filteringLog.refresh();
                await reloadPromise;
                logger.info('[ext.filtering-log.vitest]: adguard.com test page reloaded');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is reloaded', async () => {
                        const navigationType = await sitePage.evaluate(() => {
                            const [navigation] = performance
                                .getEntriesByType('navigation') as PerformanceNavigationTiming[];
                            return navigation?.type ?? '';
                        });
                        expect(navigationType).toBe('reload');
                    });
                });
            });

            await allure.step(`In the Search field type ${searchQuery}`, async () => {
                await filteringLog.waitForLogEntries();
                const logUrls = await filteringLog.getDisplayedRequestUrls();
                expectedUrls = logUrls.filter((url) => url.toLowerCase().includes(searchQuery));
                logger.info(`[ext.filtering-log.vitest]: Requests with "${searchQuery}" in the log: ${expectedUrls.length}`);

                await filteringLog.fillEventsSearch(searchQuery);
                const displayedUrls = await filteringLog.getDisplayedRequestUrls();
                const missingUrls = expectedUrls.filter((url) => !displayedUrls.includes(url));
                const unexpectedUrls = displayedUrls.filter((url) => !url.toLowerCase().includes(searchQuery));
                logger.info(`[ext.filtering-log.vitest]: Search "${searchQuery}": ${displayedUrls.length} requests displayed`);

                await allure.step('Expected Result', async () => {
                    await allure.step('All requests containing the search word are displayed '
                        + 'in the URL table', async () => {
                        expect(expectedUrls.length).toBeGreaterThan(0);
                        expect(displayedUrls.length).toBeGreaterThan(0);
                        expect(missingUrls).toEqual([]);
                        expect(unexpectedUrls).toEqual([]);
                    });
                });
            });

            await allure.step(`In the Search field type ${searchQuery.toUpperCase()}`, async () => {
                await filteringLog.fillEventsSearch(searchQuery.toUpperCase());
                const displayedUrls = await filteringLog.getDisplayedRequestUrls();
                const missingUrls = expectedUrls.filter((url) => !displayedUrls.includes(url));
                const unexpectedUrls = displayedUrls.filter((url) => !url.toLowerCase().includes(searchQuery));
                logger.info(`[ext.filtering-log.vitest]: Search "${searchQuery.toUpperCase()}": ${displayedUrls.length} requests displayed`);

                await allure.step('Expected Result', async () => {
                    await allure.step('All requests containing the search word are displayed '
                        + 'in the URL table', async () => {
                        expect(displayedUrls.length).toBeGreaterThan(0);
                        expect(missingUrls).toEqual([]);
                        expect(unexpectedUrls).toEqual([]);
                    });
                });
            });

            await allure.step(`In the Search field type ${noMatchQuery}`, async () => {
                await filteringLog.fillEventsSearch(noMatchQuery);
                const hasNoRequests = await filteringLog.waitForNoDisplayedRequests();
                const displayedCount = await filteringLog.getDisplayedRequestCount();
                logger.info(`[ext.filtering-log.vitest]: Search "${noMatchQuery}": ${displayedCount} requests displayed`);

                await allure.step('Expected Result', async () => {
                    await allure.step('No requests are displayed in the URL table', async () => {
                        expect(hasNoRequests).toBe(true);
                        expect(displayedCount).toBe(0);
                    });
                });
            });
        });

        await filteringLog.close();
        await sitePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Search in the filtering log');
    });

    test('Sort by type @allure.id:9303', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const sitePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        let logTypes: string[] = [];

        await allure.step('Open https://adguard.com/en/test.html', async () => {
            await sitePage.goto('https://adguard.com/en/test.html', { waitUntil: 'domcontentloaded' });
            await sleep(WAIT_EXTRA_LONG_MS);
            logger.info('[ext.filtering-log.vitest]: Opened adguard.com/en/test.html');

            await allure.step('Expected Result', async () => {
                await allure.step('The page is opened', async () => {
                    const openedUrl = new URL(sitePage.url());
                    expect(openedUrl.hostname).toBe('adguard.com');
                    expect(openedUrl.pathname).toBe('/en/test.html');
                    expect(await sitePage.title()).not.toBe('');
                });
            });
        });

        await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
            await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
            await filteringLogPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);
            await filteringLog.bringToFront();
            await filteringLog.selectSourceTab(
                (await sitePage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
            );
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: Opened the filtering log for the adguard.com tab');

            await allure.step('Expected Result', async () => {
                await allure.step('The filtering log window is opened', async () => {
                    expect(await filteringLog.isLoaded()).toBe(true);
                });
            });
        });

        await allure.step('Click Refresh page', async () => {
            const reloadPromise = sitePage.waitForEvent('load', { timeout: WAIT_EXTENSION_LOAD_MS });
            await filteringLog.refresh();
            await reloadPromise;
            await filteringLog.waitForLogEntries();
            logTypes = await filteringLog.getDisplayedRequestTypes();
            logger.info(`[ext.filtering-log.vitest]: Filtering log request types: ${[...new Set(logTypes)].join(', ')}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The requests are displayed', async () => {
                    expect(logTypes.length).toBeGreaterThan(0);
                });
            });
        });

        await FILTERING_LOG_EVENT_TYPE_FILTERS.reduce(async (previousFilter, { title, tagId, types }) => {
            await previousFilter;

            await allure.step(`Click ${title} under the Refresh page button`, async () => {
                await filteringLog.selectEventTypeFilter(tagId);
                const displayedTypes = await filteringLog.getDisplayedRequestTypes();
                const expectedCount = logTypes.filter((type) => types.includes(type)).length;
                const unexpectedTypes = displayedTypes.filter(
                    (type) => !types.includes(type) && !FILTERING_LOG_MODIFICATION_LABELS.includes(type),
                );
                logger.info(`[ext.filtering-log.vitest]: Filter "${title}": ${displayedTypes.length} requests displayed, ${expectedCount} in the log before filtering`);

                await allure.step('Expected Result', async () => {
                    await allure.step(`Only ${title} requests are displayed`, async () => {
                        expect(displayedTypes.length).toBeGreaterThanOrEqual(expectedCount);
                        expect(unexpectedTypes).toEqual([]);

                        if (expectedCount > 0) {
                            expect(displayedTypes.length).toBeGreaterThan(0);
                        }
                    });
                });
            });
        }, Promise.resolve());

        await filteringLog.close();
        await sitePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Sort by type');
    });

    test('Search by Third party/ Blocked/ Allowlisted @allure.id:9362', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const siteUrl = 'https://github.com/resources/articles';
        const cosmeticRule = 'github.com##footer';
        const blockedRule = '||github.githubassets.com/favicons/';
        const allowedRule = '@@||collector.github.com^';
        const userRules = [cosmeticRule, blockedRule, allowedRule];

        const rulesPage = await context.newPage();
        const optionsPage = new BlockerOptionsPage(rulesPage, extensionId);
        const userRulesPage = new BlockerUserRulesPage(rulesPage);
        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.addRules(userRules);
        await rulesPage.close();
        logger.info(`[ext.filtering-log.vitest]: Added user rules: ${userRules.join(', ')}`);

        const filtersPage = await context.newPage();
        const filtersOptionsPage = new BlockerOptionsPage(filtersPage, extensionId);
        await filtersOptionsPage.navigateToFilters();
        const blockerFiltersPage = new BlockerFiltersPage(filtersPage);
        const rulesCountBefore = isMv3 ? 0 : await blockerFiltersPage.getEngineRulesCount();
        await blockerFiltersPage.enableGroupSwitch('Privacy');
        await blockerFiltersPage.enableGroupSwitch('Social widgets');
        if (isMv3) {
            await filtersPage.close();
        }

        const sitePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        let previousUrls: string[] = [];

        await allure.step('Open https://github.com/resources/articles', async () => {
            await sitePage.goto(siteUrl, { waitUntil: 'domcontentloaded' });
            await sitePage.waitForLoadState('load');
            logger.info('[ext.filtering-log.vitest]: Opened github.com/resources/articles');

            await allure.step('Expected Result', async () => {
                await allure.step('The website is opened', async () => {
                    const openedUrl = new URL(sitePage.url());
                    expect(openedUrl.hostname).toBe('github.com');
                    expect(openedUrl.pathname).toBe('/resources/articles');
                    expect(await sitePage.title()).not.toBe('');
                });
            });
        });

        await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
            await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
            await filteringLogPage.waitForLoadState('domcontentloaded');
            await filteringLog.bringToFront();
            await filteringLog.tabsSelectorInput.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
            await filteringLog.selectSourceTab(
                (await sitePage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
            );
            await filteringLogPage.locator(filteringLog.logListLocator)
                .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
            if (!isMv3) {
                await blockerFiltersPage.waitForEngineRulesCountChange(rulesCountBefore);
                await filtersPage.close();
            }
            logger.info('[ext.filtering-log.vitest]: Opened the filtering log for the github tab');

            await allure.step('Expected Result', async () => {
                await allure.step('The filtering log window is opened', async () => {
                    expect(await filteringLog.isLoaded()).toBe(true);
                });
            });

            await allure.step('Reload the page to fill the log with requests', async () => {
                const reloadPromise = sitePage.waitForEvent('load', { timeout: WAIT_EXTENSION_LOAD_MS });
                await filteringLog.refresh();
                await reloadPromise;
                await filteringLog.waitForLogEntries();
                const logRows = await filteringLog.waitForDisplayedRows(
                    (rows) => rows.some((row) => row.rule.includes(allowedRule)),
                );
                logger.debug(`[ext.filtering-log.vitest]: Filtering log rows: ${logRows.map((row) => `${row.status} ${row.url} [${row.rule}]`).join(' | ')}`);
                previousUrls = logRows.map((row) => row.url);
                logger.info(`[ext.filtering-log.vitest]: Filtering log requests: ${logRows.length}`);
                expect(logRows.length).toBeGreaterThan(0);
            });
        });

        await allure.step('Choose the 1P type of requests', async () => {
            await filteringLog.selectFilterTag('1P');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: 1P requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('No third-party requests are displayed in the log', async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => row.isThirdParty)).toEqual([]);
                });
            });
        });

        await allure.step('Choose the 3P type of requests', async () => {
            await filteringLog.selectFilterTag('3P');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: 3P requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Only third-party requests are displayed', async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => !row.isThirdParty)).toEqual([]);
                });
            });
        });

        await allure.step('Choose the Regular type of requests', async () => {
            await filteringLog.selectFilterTag('All', 'Request origin');
            previousUrls = (await filteringLog.waitForRowsChanged(previousUrls)).map((row) => row.url);
            await filteringLog.selectFilterTag('Regular');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: Regular requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Only unfiltered requests are displayed (gray color)', async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => row.status !== 'regular')).toEqual([]);
                });
            });
        });

        await allure.step('Choose the Allowed type of requests', async () => {
            await filteringLog.selectFilterTag('Allowed');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: Allowed requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Only allowed requests are displayed (green color)', async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => row.status !== 'allowed' && row.status !== 'allowed-stealth'))
                        .toEqual([]);
                });
            });
        });

        await allure.step('Choose the Blocked type of requests', async () => {
            await filteringLog.selectFilterTag('Blocked');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: Blocked requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Only blocked requests are displayed (red color)', async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => row.status !== 'blocked')).toEqual([]);
                });
            });
        });

        await allure.step('Choose the Modified type of requests', async () => {
            await filteringLog.selectFilterTag('Modified');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: Modified requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Only modified requests are displayed (yellow color)', async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => row.status !== 'modified')).toEqual([]);
                });
            });
        });

        await allure.step('Remove the Blocked checkbox and check the Allowlisted checkbox', async () => {
            await filteringLog.selectFilterTag('Allowed');
            const isBlockedSelected = await filteringLog.isFilterTagSelected('Blocked');
            const isAllowedSelected = await filteringLog.isFilterTagSelected('Allowed');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            previousUrls = rows.map((row) => row.url);
            logger.info(`[ext.filtering-log.vitest]: Blocked selected: ${isBlockedSelected}, Allowed selected: ${isAllowedSelected}, requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Only allowlisted requests are displayed', async () => {
                    expect(isBlockedSelected).toBe(false);
                    expect(isAllowedSelected).toBe(true);
                    expect(rows.length).toBeGreaterThan(0);
                    expect(rows.filter((row) => row.status !== 'allowed' && row.status !== 'allowed-stealth'))
                        .toEqual([]);
                });
            });
        });

        await allure.step('Choose the User rules type of requests', async () => {
            await filteringLog.selectFilterTag('User rules');
            const rows = await filteringLog.waitForRowsChanged(previousUrls);
            const notUserRuleRows = rows.filter((row) => !userRules.some((rule) => row.rule.includes(rule)));
            const blockedRuleRows = rows.filter((row) => row.rule.includes(blockedRule));
            const allowedRuleRows = rows.filter((row) => row.rule.includes(allowedRule));
            logger.info(`[ext.filtering-log.vitest]: User rules requests displayed: ${rows.length}`);

            await allure.step('Expected Result', async () => {
                await allure.step(`Only the requests affected by the ${userRules.length} user rules are displayed`, async () => {
                    expect(rows.length).toBeGreaterThan(0);
                    expect(notUserRuleRows).toEqual([]);
                    expect(blockedRuleRows.length).toBeGreaterThan(0);
                    expect(allowedRuleRows.length).toBeGreaterThan(0);
                });
            });
        });

        await filteringLog.close();
        await sitePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Search by Third party/ Blocked/ Allowlisted');
    });

    test('Preserve log button @allure.id:9270', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const adsPage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

        await allure.step('Enable Preserve log', async () => {
            await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                await adsPage.goto(FIXTURE_ADS_PAGE_URL, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Ads page opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is opened', async () => {});
                });
            });
            await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab('Ad block example');
                await sleep(WAIT_STANDARD_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('The filtering log window is opened', async () => {
                        const isLoaded = await filteringLog.isLoaded();
                        expect(isLoaded).toBe(true);
                    });
                });
            });
            await allure.step('Click Refresh page', async () => {
                await filteringLog.refresh();
                await sleep(WAIT_LONG_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('Requests appear in the log', async () => {
                        const logCount = await filteringLog.getLogEntryCount();
                        expect(logCount).toBeGreaterThan(0);
                    });
                });
            });
            await allure.step('Click Preserve log', async () => {
                await filteringLog.clickPreserveLog();

                await allure.step('Expected Result', async () => {
                    await allure.step('The Preserve log modal is shown (first time);', async () => {
                        await filteringLog.waitForPreserveLogModalVisible();
                    });
                });
            });
            await allure.step('Verify the Preserve log confirmation modal', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal with the confirmation question, Cancel and Yes, '
                        + 'preserve buttons is shown', async () => {
                        expect(await filteringLog.isPreserveLogModalVisible()).toBe(true);
                        expect(await filteringLog.isPreserveLogCancelButtonVisible()).toBe(true);
                        expect(await filteringLog.isPreserveLogConfirmButtonVisible()).toBe(true);
                    });
                });
            });
            await allure.step('Click Cancel in the Preserve log modal', async () => {
                await filteringLog.cancelPreserveLogModal();

                await allure.step('Expected Result', async () => {
                    await allure.step('The modal is closed and Preserve log is not enabled', async () => {
                        expect(await filteringLog.isPreserveLogEnabled()).toBe(false);
                    });
                });
            });
            await allure.step('Click Preserve log and close the modal via X', async () => {
                await filteringLog.clickPreserveLog();
                await filteringLog.waitForPreserveLogModalVisible();
                await filteringLog.closePreserveLogModal();

                await allure.step('Expected Result', async () => {
                    await allure.step('The modal is closed and Preserve log is not enabled', async () => {
                        expect(await filteringLog.isPreserveLogEnabled()).toBe(false);
                    });
                });
            });
            await allure.step('Click Preserve log and check the "Don\'t show again" checkbox', async () => {
                await filteringLog.clickPreserveLog();
                await filteringLog.waitForPreserveLogModalVisible();
                await filteringLog.checkPreserveLogDontShowAgain();

                await allure.step('Expected Result', async () => {
                    await allure.step('The checkbox is checked', async () => {
                        expect(await filteringLog.isPreserveLogDontShowAgainChecked()).toBe(true);
                    });
                });
            });
            await allure.step('Click Yes, preserve', async () => {
                await filteringLog.confirmPreserveLogModal();

                await allure.step('Expected Result', async () => {
                    await allure.step('After confirmation Preserve log is enabled', async () => {
                        expect(await filteringLog.isPreserveLogEnabled()).toBe(true);
                    });
                });
            });
            await allure.step('Disable Preserve log', async () => {
                await filteringLog.clickPreserveLog();

                await allure.step('Expected Result', async () => {
                    await allure.step('Preserve log is not enabled', async () => {
                        expect(await filteringLog.isPreserveLogEnabled()).toBe(false);
                    });
                });
            });
            await allure.step('Enable Preserve log again', async () => {
                await filteringLog.clickPreserveLog();

                await allure.step('Expected Result', async () => {
                    await allure.step('Preserve log is enabled without showing the modal again', async () => {
                        expect(await filteringLog.isPreserveLogModalVisible()).toBe(false);
                        expect(await filteringLog.isPreserveLogEnabled()).toBe(true);
                    });
                });
            });
            await allure.step('Click Refresh page', async () => {
                // The page itself is requested once per load, so the number
                // of its rows tells the loads the log keeps: a log that is
                // cleared on refresh shows one row again.
                const countPageRequests = async (): Promise<number> => {
                    const urls = await filteringLog.getDisplayedRequestUrls();
                    return urls.filter((url) => url === FIXTURE_ADS_PAGE_URL).length;
                };
                const countBefore = await countPageRequests();
                await filteringLog.refresh();
                const deadline = Date.now() + WAIT_EXTRA_LONG_MS;
                let countAfter = await countPageRequests();
                while (countAfter <= countBefore && Date.now() < deadline) {
                    await sleep(WAIT_STANDARD_MS);
                    countAfter = await countPageRequests();
                }
                logger.info(`[ext.filtering-log.vitest]: Requests of the page in the log: ${countBefore} before the refresh, ${countAfter} after`);

                await allure.step('Expected Result', async () => {
                    await allure.step('New requests appear in the log along with the old ones', async () => {
                        expect(countBefore).toBeGreaterThan(0);
                        expect(countAfter).toBeGreaterThan(countBefore);
                    });
                });
            });
        });

        await filteringLog.close();
        await adsPage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Preserve log button');
    }, WAIT_LONG_WAIT_MS);

    testForTargets(
        [E2ENightlyTargetId.FirefoxMv2],
        'The scenario is written for Firefox only',
    )('Filtering log is opening in a new window @allure.id:3058', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'MV2');

        const popupPage = await BlockerPopupPage.create(context, extensionId);
        const adsPage = await context.newPage();

        await allure.step('Open the filtering log', async () => {
            await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                await adsPage.goto(FIXTURE_ADS_PAGE_URL, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Ads page opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is opened', async () => {});
                });
            });
            await allure.step('Open the AdGuard extension and click Open filtering log', async () => {
                const filteringLogPage = await popupPage.clickOpenFilteringLog();
                await filteringLogPage.waitForLoadState('domcontentloaded');
                await sleep(WAIT_STANDARD_MS);
                const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

                await allure.step('Expected Result', async () => {
                    await allure.step('The filtering log is opened in a new window', async () => {
                        expect(
                            filteringLogPage.url()
                                .startsWith(buildExtensionUrl(extensionId, 'pages/filtering-log.html')),
                        ).toBe(true);
                        expect(await filteringLog.isLoaded()).toBe(true);
                    });
                });

                await allure.step('Click the Refresh page button', async () => {
                    await filteringLog.refresh();
                    const deadline = Date.now() + WAIT_EXTRA_LONG_MS;
                    let logCount = await filteringLog.getLogEntryCount();
                    while (logCount === 0 && Date.now() < deadline) {
                        await sleep(WAIT_STANDARD_MS);
                        logCount = await filteringLog.getLogEntryCount();
                    }

                    await allure.step('Expected Result', async () => {
                        await allure.step('The list of requests is displayed', async () => {
                            expect(logCount).toBeGreaterThan(0);
                        });
                    });
                });

                await filteringLog.close();
            });
        });

        await popupPage.close();
        await adsPage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Filtering log is opening in a new window');
    });

    test('Block again button in request @allure.id:9275', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const adsPage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        let unblockingRule = '';

        await allure.step('Unblock and block again', async () => {
            await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                await adsPage.goto(FIXTURE_ADS_PAGE_URL, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Ads page opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is opened', async () => {});
                });
            });
            await allure.step('Open the filtering log and refresh it', async () => {
                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab('Ad block example');
                await sleep(WAIT_STANDARD_MS);
                logger.info('[ext.filtering-log.vitest]: Selected Ad block example tab in filtering log');
                await filteringLog.refresh();
                const deadline = Date.now() + WAIT_EXTRA_LONG_MS;
                let logCount = await filteringLog.getLogEntryCount();
                while (logCount === 0 && Date.now() < deadline) {
                    await sleep(WAIT_STANDARD_MS);
                    logCount = await filteringLog.getLogEntryCount();
                }
                logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);
                expect(logCount).toBeGreaterThan(0);
            });
            await allure.step('Click Unblock in the request details', async () => {
                await filteringLog.openRequestDetailsByUrl('pagead2.googlesyndication.com');
                logger.info('[ext.filtering-log.vitest]: Request details opened for the blocked request');
                expect(await filteringLog.isUnblockButtonVisible()).toBe(true);
                await filteringLog.clickUnblockButton();
                logger.info('[ext.filtering-log.vitest]: Unblock button clicked');
                unblockingRule = await filteringLog.getRequestRuleText();
                logger.info(`[ext.filtering-log.vitest]: Unblocking rule: ${unblockingRule}`);
                await filteringLog.clickAddRuleButton();
                logger.info('[ext.filtering-log.vitest]: Unblocking rule added to User rules');

                await allure.step('Expected Result', async () => {
                    await allure.step('The Unblock button changes to Block again; the unblocking '
                        + 'rule appears in User rules', async () => {
                        expect(await filteringLog.isBlockAgainButtonVisible()).toBe(true);

                        const userRulesPage = await context.newPage();
                        const optionsPage = new BlockerOptionsPage(userRulesPage, extensionId);
                        await optionsPage.navigateToUserFilter();
                        await sleep(WAIT_STANDARD_MS);
                        const userRules = new BlockerUserRulesPage(userRulesPage);
                        const ruleInList = await userRules.isRuleInList(unblockingRule);
                        logger.info(`[ext.filtering-log.vitest]: Unblocking rule in User rules: ${ruleInList}`);
                        expect(ruleInList).toBe(true);
                        await userRulesPage.close();
                    });
                });
            });
            await allure.step('Click Block again', async () => {
                await filteringLog.clickBlockAgainButton();
                logger.info('[ext.filtering-log.vitest]: Block again button clicked');

                await allure.step('Expected Result', async () => {
                    await allure.step('The unblocking rule is deleted from User rules; the Block again '
                        + 'button changes back to Unblock', async () => {
                        const userRulesPage = await context.newPage();
                        const optionsPage = new BlockerOptionsPage(userRulesPage, extensionId);
                        await optionsPage.navigateToUserFilter();
                        await sleep(WAIT_STANDARD_MS);
                        const userRules = new BlockerUserRulesPage(userRulesPage);
                        const ruleInList = await userRules.isRuleInList(unblockingRule);
                        logger.info(`[ext.filtering-log.vitest]: Unblocking rule in User rules after Block again: ${ruleInList}`);
                        expect(ruleInList).toBe(false);
                        await userRulesPage.close();

                        await filteringLog.openRequestDetailsByUrl('pagead2.googlesyndication.com');
                        logger.info('[ext.filtering-log.vitest]: Request details reopened after Block again');
                        expect(await filteringLog.isUnblockButtonVisible()).toBe(true);
                        expect(await filteringLog.isBlockAgainButtonVisible()).toBe(false);
                    });
                });
            });
        });

        await filteringLog.close();
        await adsPage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Block again button in request');
    }, WAIT_LONG_WAIT_MS);

    test('Block button in request @allure.id:9276', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const adsPageUrl = FIXTURE_ADS_PAGE_URL;
        const adRequestUrlPart = 'pagead2.googlesyndication.com';
        const allowlistRule = '@@||pagead2.googlesyndication.com^';

        const adsPage = await context.newPage();
        const filteringLogPage = await context.newPage();
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        let requestUrl = '';
        let blockingRule = '';

        try {
            await allure.step('Precondition: the site has an allowlisted request', async () => {
                const rulesPage = await context.newPage();
                try {
                    const optionsPage = new BlockerOptionsPage(rulesPage, extensionId);
                    const userRules = new BlockerUserRulesPage(rulesPage);
                    await optionsPage.navigateToUserFilter();
                    await sleep(WAIT_STANDARD_MS);
                    await userRules.verifyPageLoaded();
                    await userRules.switchToListView();
                    await userRules.clickCreateRule();
                    await userRules.typeInEditorAndSave(allowlistRule);
                    const ruleInList = await userRules.isRuleInList(allowlistRule);
                    logger.info(`[ext.filtering-log.vitest]: Allowlist rule in User rules: ${ruleInList}`);
                    expect(ruleInList).toBe(true);
                } finally {
                    await rulesPage.close();
                }
            });

            await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                await adsPage.goto(adsPageUrl, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Ads page opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is opened', async () => {
                        expect(await adsPage.title()).not.toBe('');
                    });
                });
            });

            await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
                await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
                await filteringLogPage.waitForLoadState('domcontentloaded');
                await sleep(WAIT_STANDARD_MS);
                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab('Ad block example');
                await sleep(WAIT_STANDARD_MS);
                logger.info('[ext.filtering-log.vitest]: Selected Ad block example tab in filtering log');

                await allure.step('Expected Result', async () => {
                    await allure.step('The filtering log is opened', async () => {
                        expect(await filteringLog.isLoaded()).toBe(true);
                    });
                });
            });

            await allure.step('Click Refresh page', async () => {
                await filteringLog.refresh();
                const logCount = await filteringLog.waitForLogEntries();
                logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The requests are displayed', async () => {
                        expect(logCount).toBeGreaterThan(0);
                    });
                });
            });

            await allure.step('Choose any Allowlisted request', async () => {
                const isAllowed = await filteringLog.refreshAndWaitForRequestAllowed(adRequestUrlPart);
                logger.info(`[ext.filtering-log.vitest]: The ad request is allowlisted: ${isAllowed}`);
                expect(isAllowed, `The request to ${adRequestUrlPart} is not shown as allowed in the filtering log`).toBe(true);

                await filteringLog.clearLog();
                await filteringLog.refresh();
                const rows = await filteringLog.waitForDisplayedRows(
                    (displayed) => displayed.some(
                        (row) => row.status === 'allowed' && row.url.includes(adRequestUrlPart),
                    ),
                );
                const allowedRow = rows.find((row) => row.status === 'allowed' && row.url.includes(adRequestUrlPart));
                if (!allowedRow) {
                    throw new Error(`No allowlisted request is displayed in the filtering log: ${JSON.stringify(rows.map((row) => row.url))}`);
                }

                requestUrl = allowedRow.url;
                logger.info(`[ext.filtering-log.vitest]: The allowlisted request: ${requestUrl}`);
                await filteringLog.openRequestDetailsByUrl(requestUrl);

                await allure.step('Expected Result', async () => {
                    await allure.step('The detailed information is opened; the Block button is available', async () => {
                        expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                        expect(await filteringLog.isBlockButtonVisible()).toBe(true);
                    });
                });
            });

            await allure.step('Click Block', async () => {
                await filteringLog.clickBlockButton();
                blockingRule = await filteringLog.getRequestRuleText();
                logger.info(`[ext.filtering-log.vitest]: Blocking rule: ${blockingRule}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The rule adding window is opened; the user can choose '
                        + 'options for the new rule', async () => {
                        expect(blockingRule.length).toBeGreaterThan(0);
                        expect(await filteringLog.isRuleOptionsVisible()).toBe(true);
                    });
                });
            });

            await allure.step('Click Add', async () => {
                await filteringLog.clickAddBlockingRuleButton();
                logger.info('[ext.filtering-log.vitest]: Blocking rule added to User rules');

                await allure.step('Expected Result', async () => {
                    await allure.step('The new rule is saved', async () => {
                        expect(await filteringLog.isDeleteRuleButtonVisible()).toBe(true);

                        const rulesPage = await context.newPage();
                        try {
                            const optionsPage = new BlockerOptionsPage(rulesPage, extensionId);
                            const userRules = new BlockerUserRulesPage(rulesPage);
                            await optionsPage.navigateToUserFilter();
                            await sleep(WAIT_STANDARD_MS);
                            const ruleInList = await userRules.isRuleInList(blockingRule);
                            logger.info(`[ext.filtering-log.vitest]: Blocking rule in User rules: ${ruleInList}`);
                            expect(ruleInList).toBe(true);
                        } finally {
                            await rulesPage.close();
                        }
                    });
                });
            });

            await allure.step('Click Refresh page', async () => {
                await filteringLog.closeRequestDetails();
                await sleep(WAIT_STANDARD_MS);
                const isBlocked = await filteringLog.refreshAndWaitForRequestBlocked(requestUrl);
                logger.info(`[ext.filtering-log.vitest]: Request blocked after refresh: ${isBlocked}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The previously selected request is red (blocked)', async () => {
                        expect(isBlocked, `The request ${requestUrl} is not blocked (red) in the filtering log after Refresh page`).toBe(true);
                    });
                });
            });
        } finally {
            const rulesPage = await context.newPage();
            try {
                const optionsPage = new BlockerOptionsPage(rulesPage, extensionId);
                const userRules = new BlockerUserRulesPage(rulesPage);
                await optionsPage.navigateToUserFilter();
                await sleep(WAIT_STANDARD_MS);
                if (blockingRule.length > 0 && await userRules.isRuleInList(blockingRule)) {
                    await userRules.deleteRuleInListByName(blockingRule);
                    logger.info(`[ext.filtering-log.vitest]: Deleted from User rules: ${blockingRule}`);
                }
                if (await userRules.isRuleInList(allowlistRule)) {
                    await userRules.deleteRuleInListByName(allowlistRule);
                    logger.info(`[ext.filtering-log.vitest]: Deleted from User rules: ${allowlistRule}`);
                }
            } finally {
                await rulesPage.close();
                await filteringLog.close();
                await adsPage.close();
            }
        }

        logger.info('[ext.filtering-log.vitest]: Test completed: Block button in request');
    }, WAIT_LONG_WAIT_MS);

    test('Unblock button in request @allure.id:9363', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const adsPage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

        await allure.step('Unblock a blocked request', async () => {
            await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                await adsPage.goto(FIXTURE_ADS_PAGE_URL, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Ads page opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The page is opened', async () => {});
                });
            });
            await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab('Ad block example');
                await sleep(WAIT_STANDARD_MS);
                logger.info('[ext.filtering-log.vitest]: Selected Ad block example tab in filtering log');

                await allure.step('Expected Result', async () => {
                    await allure.step('The filtering log window is opened', async () => {
                        expect(await filteringLog.isLoaded()).toBe(true);
                    });
                });
            });
            await allure.step('Select the site with ads tab and click Refresh page', async () => {
                await filteringLog.refresh();
                const deadline = Date.now() + WAIT_EXTRA_LONG_MS;
                let logCount = await filteringLog.getLogEntryCount();
                while (logCount === 0 && Date.now() < deadline) {
                    await sleep(WAIT_STANDARD_MS);
                    logCount = await filteringLog.getLogEntryCount();
                }
                logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The requests are displayed', async () => {
                        expect(logCount).toBeGreaterThan(0);
                    });
                });
            });
            await allure.step('Select any blocked (red) request', async () => {
                await filteringLog.openRequestDetailsByUrl('pagead2.googlesyndication.com');
                logger.info('[ext.filtering-log.vitest]: Request details opened for the blocked request');

                await allure.step('Expected Result', async () => {
                    await allure.step('The detailed information is opened', async () => {
                        expect(await filteringLog.isUnblockButtonVisible()).toBe(true);
                    });
                });
            });
            await allure.step('Click Unblock', async () => {
                await filteringLog.clickUnblockButton();
                logger.info('[ext.filtering-log.vitest]: Unblock button clicked');

                await allure.step('Expected Result', async () => {
                    await allure.step('The rule adding window is opened; the user can choose '
                        + 'options for the new rule', async () => {
                        expect((await filteringLog.getRequestRuleText()).length).toBeGreaterThan(0);
                        expect(await filteringLog.isRuleOptionsVisible()).toBe(true);
                    });
                });
            });
            await allure.step('Click Add', async () => {
                await filteringLog.clickAddRuleButton();
                logger.info('[ext.filtering-log.vitest]: Unblocking rule added to User rules');

                await allure.step('Expected Result', async () => {
                    await allure.step('The new rule is saved', async () => {
                        expect(await filteringLog.isBlockAgainButtonVisible()).toBe(true);
                    });
                });
            });
            await allure.step('Click Refresh page', async () => {
                await filteringLog.closeRequestDetails();
                await sleep(WAIT_STANDARD_MS);
                const isUnblocked = await filteringLog.refreshAndWaitForRequestAllowed('pagead2.googlesyndication.com');
                logger.info(`[ext.filtering-log.vitest]: Request unblocked after refresh: ${isUnblocked}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The previously selected request is white (unblocked)', async () => {
                        expect(isUnblocked).toBe(true);
                    });
                });
            });
        });

        await filteringLog.close();
        await adsPage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Unblock button in request');
    }, WAIT_LONG_WAIT_MS);

    test("Request's attributes @allure.id:9361", async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const adsPageUrl = FIXTURE_ADS_PAGE_URL;
        const adsSourceTabTitle = 'Ad block example';

        const adsPage = await context.newPage();
        const filteringLogPage = await context.newPage();
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

        try {
            await allure.step('Open the site with ads in a normal tab', async () => {
                await adsPage.goto(adsPageUrl, { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Ads page opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The website is opened', async () => {
                        expect(new URL(adsPage.url()).hostname).toBe(FIXTURE_PAGES_HOST);
                        expect(await adsPage.title()).not.toBe('');
                    });
                });
            });

            await allure.step('Click the AdGuard extension icon and open the filtering log', async () => {
                await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
                await filteringLogPage.waitForLoadState('domcontentloaded');
                await sleep(WAIT_STANDARD_MS);
                await filteringLog.bringToFront();
                logger.info('[ext.filtering-log.vitest]: Filtering log opened');

                await allure.step('Expected Result', async () => {
                    await allure.step('The filtering log opens in a separate window', async () => {
                        expect(await filteringLog.isLoaded()).toBe(true);
                    });
                });
            });

            await allure.step('Select the site tab and click Refresh page', async () => {
                await filteringLog.selectSourceTab(adsSourceTabTitle);
                await sleep(WAIT_STANDARD_MS);
                await filteringLog.refresh();
                const logCount = await filteringLog.waitForLogEntries();
                logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The requests of the site are displayed', async () => {
                        expect(logCount).toBeGreaterThan(0);
                    });
                });
            });

            await allure.step('Click any white request', async () => {
                const whiteRow = await filteringLog.openRequestDetailsByStatus('regular');
                logger.info(`[ext.filtering-log.vitest]: White (regular) request: ${whiteRow.url}`);
                const titles = await filteringLog.getRequestInfoTitles();
                logger.info(`[ext.filtering-log.vitest]: Request attributes: ${titles.join(', ')}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The request details show the URL, Type and Source attributes and '
                        + 'the Open in new tab and Block buttons', async () => {
                        expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                        expect(titles).toContain(filteringLog.requestUrlInfoTitle);
                        expect(titles).toContain(filteringLog.requestTypeInfoTitle);
                        expect(titles).toContain(filteringLog.requestSourceInfoTitle);
                        expect(await filteringLog.isOpenInNewTabButtonVisible()).toBe(true);
                        expect(await filteringLog.isBlockButtonVisible()).toBe(true);
                    });
                });

                await filteringLog.closeRequestDetails();
            });

            await allure.step('Click any yellow request', async () => {
                if (isFirefox) {
                    logger.info('[ext.filtering-log.vitest]: ✓ The yellow (modified) request is verified in the Chromium copies only, not on Firefox');
                } else {
                    const yellowRow = await filteringLog.openRequestDetailsByStatus('modified');
                    logger.info(`[ext.filtering-log.vitest]: Yellow (filtered) request: ${yellowRow.url}`);
                    const titles = await filteringLog.getRequestInfoTitles();
                    const ruleTitles = titles.filter((title) => filteringLog.ruleInfoTitle.test(title));
                    logger.info(`[ext.filtering-log.vitest]: Request attributes: ${titles.join(', ')}; rule attributes: ${ruleTitles.join(', ')}`);

                    await allure.step('Expected Result', async () => {
                        await allure.step('The request details show the Element, Type, Source, rule and '
                            + 'Filter attributes and the Unblock button', async () => {
                            expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                            expect(titles).toContain(filteringLog.requestElementInfoTitle);
                            expect(titles).toContain(filteringLog.requestTypeInfoTitle);
                            expect(titles).toContain(filteringLog.requestSourceInfoTitle);
                            expect(ruleTitles.length).toBeGreaterThan(0);
                            expect(titles).toContain(filteringLog.requestFilterInfoTitle);
                            expect(await filteringLog.isUnblockButtonVisible()).toBe(true);
                        });
                    });

                    await filteringLog.closeRequestDetails();
                }
            });

            await allure.step('Click any red request', async () => {
                const redRow = await filteringLog.openRequestDetailsByStatus('blocked');
                logger.info(`[ext.filtering-log.vitest]: Red (blocked) request: ${redRow.url}`);
                const titles = await filteringLog.getRequestInfoTitles();
                const ruleTitles = titles.filter((title) => filteringLog.ruleInfoTitle.test(title));
                logger.info(`[ext.filtering-log.vitest]: Request attributes: ${titles.join(', ')}; rule attributes: ${ruleTitles.join(', ')}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The request details show the URL, Type, Source, rule and Filter '
                        + 'attributes and the Open in new tab and Unblock buttons', async () => {
                        expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                        expect(titles).toContain(filteringLog.requestUrlInfoTitle);
                        expect(titles).toContain(filteringLog.requestTypeInfoTitle);
                        expect(titles).toContain(filteringLog.requestSourceInfoTitle);
                        expect(ruleTitles.length).toBeGreaterThan(0);
                        expect(titles).toContain(filteringLog.requestFilterInfoTitle);
                        expect(await filteringLog.isOpenInNewTabButtonVisible()).toBe(true);
                        expect(await filteringLog.isUnblockButtonVisible()).toBe(true);
                    });
                });

                await filteringLog.closeRequestDetails();
            });
        } finally {
            await filteringLog.close();
            await adsPage.close();
        }

        logger.info("[ext.filtering-log.vitest]: Test completed: Request's attributes");
    }, WAIT_LONG_WAIT_MS);

    test('Preview option @allure.id:9257', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const sitePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

        await sitePage.goto('https://adguard.com/en/test.html', { waitUntil: 'domcontentloaded' });
        await sleep(WAIT_LONG_MS);
        logger.info('[ext.filtering-log.vitest]: Opened the AdGuard test page');

        await filteringLog.bringToFront();
        await filteringLog.selectSourceTab((await sitePage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH));
        await sleep(WAIT_STANDARD_MS);
        await filteringLog.refresh();
        const logCount = await filteringLog.waitForLogEntries();
        logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);
        expect(logCount).toBeGreaterThan(0);

        await filteringLog.selectFilterTag('Regular');
        const requestUrls = await filteringLog.getDisplayedRequestUrls();
        const javascriptUrl = requestUrls.find((url) => /\.js(\?|$)/i.test(url));
        const imageUrl = requestUrls.find((url) => /\.(svg|png|jpe?g|webp)(\?|$)/i.test(url));
        logger.info(`[ext.filtering-log.vitest]: JavaScript request: ${javascriptUrl}`);
        logger.info(`[ext.filtering-log.vitest]: Image request: ${imageUrl}`);
        if (!javascriptUrl || !imageUrl) {
            throw new Error('The filtering log has no regular JavaScript or image request');
        }

        await allure.step('Click on any JavaScript request', async () => {
            await filteringLog.fillEventsSearch(javascriptUrl);
            await filteringLog.openRequestDetailsByUrl(javascriptUrl);
            logger.info('[ext.filtering-log.vitest]: Request details opened for the JavaScript request');

            await allure.step('Expected Result', async () => {
                await allure.step('Request details has opened', async () => {
                    expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                });
            });
        });
        await allure.step('Click Preview button.', async () => {
            expect(await filteringLog.isPreviewButtonVisible()).toBe(true);
            await filteringLog.clickPreviewButton();
            logger.info('[ext.filtering-log.vitest]: Preview button clicked for the JavaScript request');

            await allure.step('Expected Result', async () => {
                await allure.step('Response preview has opened.', async () => {
                    expect(await filteringLog.isPreviewOpened()).toBe(true);
                });
            });
        });
        await allure.step('Click Beautify', async () => {
            const textBefore = await filteringLog.getPreviewText();
            await filteringLog.clickBeautifyButton();
            const textAfter = await filteringLog.waitForPreviewTextChange(textBefore);
            logger.info(`[ext.filtering-log.vitest]: Preview text lines before Beautify: ${textBefore.split('\n').length}, after: ${textAfter.split('\n').length}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The function will be formatted to be more readable', async () => {
                    expect(textAfter).not.toBe(textBefore);
                    expect(textAfter.split('\n').length).toBeGreaterThan(textBefore.split('\n').length);
                });
            });
        });
        await allure.step('Click Back to request', async () => {
            await filteringLog.clickBackToRequestButton();
            logger.info('[ext.filtering-log.vitest]: Back to request button clicked');

            await allure.step('Expected Result', async () => {
                await allure.step('Request details has opened', async () => {
                    expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                });
            });
        });
        await allure.step('Choose any Image request from the filtering log', async () => {
            await filteringLog.closeRequestDetails();
            await filteringLog.fillEventsSearch(imageUrl);
            await filteringLog.openRequestDetailsByUrl(imageUrl);
            logger.info('[ext.filtering-log.vitest]: Request details opened for the image request');

            await allure.step('Expected Result', async () => {
                await allure.step('Request details has opened', async () => {
                    expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                });
            });
        });
        await allure.step('Click Preview button.', async () => {
            expect(await filteringLog.isPreviewButtonVisible()).toBe(true);
            await filteringLog.clickPreviewButton();
            logger.info('[ext.filtering-log.vitest]: Preview button clicked for the image request');

            await allure.step('Expected Result', async () => {
                await allure.step('The image is displayed on the Preview tab. Beautify button is '
                    + 'no longer displayed', async () => {
                    await filteringLog.waitForImagePreviewVisible();
                    expect(await filteringLog.isImagePreviewVisible()).toBe(true);
                    expect(await filteringLog.isBeautifyButtonVisible()).toBe(false);
                });
            });
        });

        await filteringLog.close();
        await sitePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Preview option');
    }, WAIT_LONG_WAIT_MS);

    test('"Open in new tab" button @allure.id:9304', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const sitePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        let requestUrl = '';

        await allure.step('Open any webpage and open the filtering log', async () => {
            await sitePage.goto('https://adguard.com/en/test.html', { waitUntil: 'domcontentloaded' });
            await sleep(WAIT_LONG_MS);
            logger.info('[ext.filtering-log.vitest]: Opened the AdGuard test page');

            await filteringLog.bringToFront();
            await filteringLog.selectSourceTab(
                (await sitePage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
            );
            await sleep(WAIT_STANDARD_MS);
            await filteringLog.refresh();
            const logCount = await filteringLog.waitForLogEntries();
            logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The requests are displayed', async () => {
                    expect(logCount).toBeGreaterThan(0);
                });
            });
        });

        await allure.step('Choose any request (e.g. an image)', async () => {
            await filteringLog.selectEventTypeFilter(filteringLog.imgFilterTagId);
            const imageRows = await filteringLog.waitForDisplayedRows(
                (rows) => rows.length > 0,
                WAIT_EXTENSION_LOAD_MS,
            );
            const imageRow = imageRows[0];
            logger.info(`[ext.filtering-log.vitest]: Image request: ${imageRow?.url}`);
            if (!imageRow) {
                throw new Error('The filtering log has no image request');
            }

            await filteringLog.openRequestDetailsByUrl(imageRow.url);
            logger.info('[ext.filtering-log.vitest]: Request details opened for the image request');

            await allure.step('Expected Result', async () => {
                await allure.step('The detailed information is opened', async () => {
                    expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                    requestUrl = await filteringLog.getRequestInfoText(filteringLog.requestUrlInfoTitle);
                    logger.info(`[ext.filtering-log.vitest]: URL in the details: ${requestUrl}`);
                });
            });
        });

        await allure.step('Click Open in new tab', async () => {
            expect(await filteringLog.isOpenInNewTabButtonVisible()).toBe(true);
            const openedPage = await filteringLog.openRequestInNewTab();
            const openedUrl = openedPage.url();
            logger.info(`[ext.filtering-log.vitest]: The request was opened at: ${openedUrl}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The request is opened in a new tab', async () => {
                    expect(openedUrl).toBe(requestUrl);
                });
            });

            await openedPage.close();
        });

        await filteringLog.close();
        await sitePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: "Open in new tab" button');
    }, WAIT_LONG_WAIT_MS);

    test('Show full URL option @allure.id:9256', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const mailRuPage = await context.newPage();
        const mentalFlossPage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);
        let requestUrl = '';
        let requestRule = '';
        let detailsRule = '';

        await allure.step('Check the Show full URL option', async () => {
            await allure.step('Open any webpage (e.g. mail.ru) and open the filtering log', async () => {
                await mailRuPage.goto('https://mail.ru/', { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_EXTRA_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Opened mail.ru');

                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab(
                    (await mailRuPage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
                );
                await sleep(WAIT_STANDARD_MS);
                await filteringLog.refresh();
                const logCount = await filteringLog.waitForLogEntries();
                logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The log contains blocked and modified requests', async () => {
                        expect(logCount).toBeGreaterThan(0);
                    });
                });
            });
            await allure.step('Go through the requests and find one with a long URL', async () => {
                const longUrlRow = await filteringLog.waitForRowWithLongUrl(FILTERING_LOG_LONG_URL_MIN_LENGTH);
                requestUrl = longUrlRow.text;
                logger.info(`[ext.filtering-log.vitest]: Request with a long URL: ${requestUrl} (${requestUrl.length} characters)`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The request with a long URL is found', async () => {
                        expect(requestUrl.length).toBeGreaterThan(FILTERING_LOG_LONG_URL_MIN_LENGTH);
                        await filteringLog.openRequestDetailsById(longUrlRow.id);
                        expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                        expect(await filteringLog.getRequestInfoText(filteringLog.requestUrlInfoTitle))
                            .toBe(requestUrl);
                    });
                });
            });
            await allure.step('Click Show full URL', async () => {
                expect(await filteringLog.isRequestInfoButtonVisible(
                    filteringLog.requestUrlInfoTitle,
                    filteringLog.showFullUrlButtonText,
                )).toBe(true);
                await filteringLog.clickRequestInfoButton(
                    filteringLog.requestUrlInfoTitle,
                    filteringLog.showFullUrlButtonText,
                );
                logger.info('[ext.filtering-log.vitest]: Show full URL clicked');

                await allure.step('Expected Result', async () => {
                    await allure.step('The full URL is displayed; the button changes to Hide full URL', async () => {
                        expect(await filteringLog.isRequestInfoCollapsed(filteringLog.requestUrlInfoTitle)).toBe(false);
                        expect(await filteringLog.isRequestInfoButtonVisible(
                            filteringLog.requestUrlInfoTitle,
                            filteringLog.hideFullUrlButtonText,
                        )).toBe(true);
                        expect(await filteringLog.getRequestInfoText(filteringLog.requestUrlInfoTitle))
                            .toBe(requestUrl);
                    });
                });
            });
            await allure.step('Click the link in the filtering log', async () => {
                await filteringLog.clickRequestInfoCopyButton(filteringLog.requestUrlInfoTitle);
                const copiedTooltipText = await filteringLog.waitForCopiedTooltip();
                logger.info(`[ext.filtering-log.vitest]: Tooltip shown after clicking the URL: ${copiedTooltipText}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The Copied message is displayed', async () => {
                        expect(copiedTooltipText).toBe(filteringLog.copiedTooltipText);
                    });
                });
            });
            await allure.step('Paste the link in the browser search bar', async () => {
                let pastedUrl = await pasteClipboardIntoTextarea(context);
                if (pastedUrl !== requestUrl) {
                    logger.warn('[ext.filtering-log.vitest]: The clipboard does not contain the request URL, copying it again');
                    await filteringLog.bringToFront();
                    await filteringLog.clickRequestInfoCopyButton(filteringLog.requestUrlInfoTitle);
                    await filteringLog.waitForCopiedTooltip();
                    pastedUrl = await pasteClipboardIntoTextarea(context);
                    await filteringLog.bringToFront();
                }
                logger.info(`[ext.filtering-log.vitest]: Pasted URL length: ${pastedUrl.length}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The link is identical to the one from the filtering log', async () => {
                        expect(pastedUrl).toBe(requestUrl);
                    });
                });
            });
        });

        await allure.step('Check the Show full rule option', async () => {
            await allure.step('Go to https://www.mentalfloss.com/ and sort requests by the Modified type; find a request with a long rule and click it', async () => {
                await filteringLog.closeRequestDetails();
                await mentalFlossPage.goto('https://www.mentalfloss.com/', { waitUntil: 'domcontentloaded' });
                await sleep(WAIT_EXTRA_LONG_MS);
                logger.info('[ext.filtering-log.vitest]: Opened mentalfloss.com');

                await filteringLog.bringToFront();
                await filteringLog.selectSourceTab(
                    (await mentalFlossPage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
                );
                await sleep(WAIT_STANDARD_MS);
                await filteringLog.refresh();
                await filteringLog.waitForLogEntries();
                await filteringLog.selectModifiedFilter();
                const longRuleRow = await filteringLog.waitForRowWithLongCosmeticRule(
                    FILTERING_LOG_LONG_RULE_MIN_LENGTH,
                );
                requestRule = longRuleRow.text;
                logger.info(`[ext.filtering-log.vitest]: Request with a long rule: ${requestRule.length} characters`);

                await allure.step('Expected Result', async () => {
                    await allure.step('The Request details tab is opened', async () => {
                        expect(requestRule.length).toBeGreaterThan(FILTERING_LOG_LONG_RULE_MIN_LENGTH);
                        await filteringLog.openRequestDetailsById(longRuleRow.id);
                        expect(await filteringLog.isRequestDetailsOpen()).toBe(true);
                        detailsRule = await filteringLog.getRuleInfoText();
                        logger.info(`[ext.filtering-log.vitest]: Rule in the details: ${detailsRule.length} characters`);
                        expect(detailsRule.length).toBeGreaterThan(0);
                        expect(requestRule).toContain(detailsRule);
                    });
                });
            });
            await allure.step('Click Show full rule', async () => {
                expect(await filteringLog.isRuleInfoButtonVisible(
                    filteringLog.showFullRuleButtonText,
                )).toBe(true);
                await filteringLog.clickRuleInfoButton(filteringLog.showFullRuleButtonText);
                logger.info('[ext.filtering-log.vitest]: Show full rule clicked');

                await allure.step('Expected Result', async () => {
                    await allure.step('The full rule is displayed', async () => {
                        expect(await filteringLog.isRuleInfoCollapsed()).toBe(false);
                        expect(await filteringLog.getRuleInfoText()).toBe(detailsRule);
                    });
                });
            });
            await allure.step('Click Hide full rule', async () => {
                expect(await filteringLog.isRuleInfoButtonVisible(
                    filteringLog.hideFullRuleButtonText,
                )).toBe(true);
                await filteringLog.clickRuleInfoButton(filteringLog.hideFullRuleButtonText);
                logger.info('[ext.filtering-log.vitest]: Hide full rule clicked');

                await allure.step('Expected Result', async () => {
                    await allure.step('The short version of the rule is displayed again; the Show full '
                        + 'rule button is displayed', async () => {
                        expect(await filteringLog.isRuleInfoCollapsed()).toBe(true);
                        expect(await filteringLog.isRuleInfoButtonVisible(
                            filteringLog.showFullRuleButtonText,
                        )).toBe(true);
                    });
                });
            });
        });

        await filteringLog.closeRequestDetails();
        await filteringLog.close();
        await mailRuPage.close();
        await mentalFlossPage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Show full URL option');
    }, WAIT_LONG_WAIT_MS);

    test('Clear button @allure.id:3030', async () => {
        await allure.epic('Filtering Log');
        await allure.label('tag', 'both');

        const examplePage = await context.newPage();
        const filteringLogPage = await context.newPage();
        await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
        await filteringLogPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);
        const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

        await allure.step('Open https://example.com/', async () => {
            await examplePage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
            await sleep(WAIT_LONG_MS);
            logger.info('[ext.filtering-log.vitest]: Opened example.com');
        });

        await allure.step('Click on AdGuard extension icon and open filtering log', async () => {
            await filteringLog.bringToFront();
            await filteringLog.selectSourceTab('Example Domain');
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: Selected Example Domain tab in filtering log');

            await allure.step('Expected Result', async () => {
                await allure.step('A window with filtering logs is expected to be opened', async () => {
                    const isLoaded = await filteringLog.isLoaded();
                    expect(isLoaded).toBe(true);
                    logger.info('[ext.filtering-log.vitest]: ✓ Filtering log page is opened');
                });
            });
        });

        await allure.step('Click Refresh page', async () => {
            await filteringLog.refresh();
            await sleep(WAIT_LONG_MS);
            logger.info('[ext.filtering-log.vitest]: Filtering log refreshed');

            await allure.step('Expected Result', async () => {
                await allure.step('Some requests are displayed in the list', async () => {
                    const logCount = await filteringLog.getLogEntryCount();
                    logger.info(`[ext.filtering-log.vitest]: Log entries after refresh: ${logCount}`);
                    expect(logCount).toBeGreaterThan(0);
                    logger.info('[ext.filtering-log.vitest]: ✓ Requests are displayed in the filtering log');
                });
            });
        });

        await allure.step('Press Clean button', async () => {
            const logCountBeforeClear = await filteringLog.getLogEntryCount();
            await filteringLog.clearLog();
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.filtering-log.vitest]: Clear log button clicked');

            await allure.step('Expected Result', async () => {
                await allure.step('The requests list should be cleared\n\nThe log should be empty until user '
                    + 'press Refresh page button', async () => {
                    const logCountAfterClear = await filteringLog.getLogEntryCount();
                    logger.info(`[ext.filtering-log.vitest]: Log entries after clear: ${logCountAfterClear} (was ${logCountBeforeClear} before clear)`);
                    expect(logCountAfterClear).toBe(0);
                    logger.info('[ext.filtering-log.vitest]: ✓ Filtering log is cleared');
                });
            });
        });

        await filteringLog.close();
        await examplePage.close();
        logger.info('[ext.filtering-log.vitest]: Test completed: Clear button');
    });
});
