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
import { type BrowserContext } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    STATISTICS_ALL_CATEGORIES_NAME,
    STATISTICS_CATEGORY_FILTER_NAME,
    STATISTICS_CATEGORY_NAMES,
    STATISTICS_DEFAULT_PERIOD_NAME,
    STATISTICS_PERIOD_FILTER_NAME,
    STATISTICS_PERIOD_NAMES,
} from '../data/constants';
import { runBlockedRequests } from '../helpers/blocker-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerPopupPage } from '../pages/blocker/blocker-popup-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { logger } from '../utils/logger';
import {
    sleep,
    WAIT_EXTRA_LONG_MS,
    WAIT_LONG_WAIT_MS,
} from '../utils/time-utils';

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    test('Clear statistics button @allure.id:3022', async () => {
        await allure.epic('Statistics');
        await allure.feature('Additional settings');
        await allure.label('tag', 'both');

        const siteUrl = 'https://example.com/';
        const userRules = ['||1dmp.io^'];
        const blockedRequestUrls = ['https://1dmp.io'];

        const sitePage = await context.newPage();
        const settingsPage = await context.newPage();
        const optionsPage = new BlockerOptionsPage(settingsPage, extensionId);
        const userRulesPage = new BlockerUserRulesPage(settingsPage);

        const readStatisticsTotal = async (): Promise<number> => {
            const popup = await BlockerPopupPage.create(context, extensionId);
            await popup.openStatisticsTab();
            const total = await popup.getStatisticsTotal();
            logger.info(`[ext.statistics.vitest]: Blocked requests in statistics: ${total}`);
            await popup.close();
            return total;
        };

        await allure.step('Precondition: the statistics contain a blocked request', async () => {
            await optionsPage.navigateToMiscellaneous();
            await optionsPage.clearStatistics();

            await optionsPage.navigateToUserFilter();
            await userRulesPage.verifyPageLoaded();
            await userRulesPage.addRules(userRules);

            await sitePage.goto(siteUrl, { waitUntil: 'domcontentloaded' });
            expect(new URL(sitePage.url()).hostname).toBe('example.com');
            await runBlockedRequests(sitePage, blockedRequestUrls);
            await sleep(WAIT_EXTRA_LONG_MS);
        });

        await allure.step('Check that statistics exist', async () => {
            await allure.step('Click the AdGuard extension icon', async () => {});
            await allure.step("Click the 'Statistics' section of the extension menu", async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('The statistics contain the blocked requests', async () => {
                        expect(await readStatisticsTotal()).toBe(blockedRequestUrls.length);
                    });
                });
            });
        });

        await allure.step('Clear the statistics', async () => {
            await allure.step('Click the gear icon', async () => {});
            await allure.step("Go to the 'Additional settings' section", async () => {
                await optionsPage.navigateToMiscellaneous();
            });
            await allure.step("Click 'Clear statistics'", async () => {});
            await allure.step("Click 'Clear'", async () => {
                await optionsPage.clearStatistics();
                await allure.step('Expected Result', async () => {
                    await allure.step('The statistics are cleared', async () => {});
                });
            });
        });

        await allure.step('Check that statistics are empty', async () => {
            await allure.step('Click the AdGuard extension icon', async () => {});
            await allure.step("Click the 'Statistics' section of the extension menu", async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('The statistics are empty', async () => {
                        expect(await readStatisticsTotal()).toBe(0);
                    });
                });
            });
        });

        await optionsPage.close();
        await sitePage.close();
        logger.info('[ext.statistics.vitest]: Test completed: Clear statistics button');
    }, WAIT_LONG_WAIT_MS);

    test('Statistics general check @allure.id:13772', async () => {
        await allure.epic('Statistics');
        await allure.label('tag', 'both');

        const siteUrl = 'https://example.com/';
        const userRules = [
            '! advertising:',
            '||1dmp.io^',
            '! trackers:',
            '||acint.net^',
            '! social media:',
            '||betterttv.net^',
            '! cdn:',
            '||akstat.io^',
            '! other:',
            '||alibabacloud.com^',
        ];
        const blockedRequestUrls = [
            'https://1dmp.io',
            'https://acint.net',
            'https://betterttv.net',
            'https://akstat.io',
            'https://alibabacloud.com',
        ];

        const sitePage = await context.newPage();
        const settingsPage = await context.newPage();
        const optionsPage = new BlockerOptionsPage(settingsPage, extensionId);
        const userRulesPage = new BlockerUserRulesPage(settingsPage);

        await allure.step('Check the statistics categories', async () => {
            await allure.step('Go to AdGuard settings → Additional settings and clear the statistics', async () => {
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.clearStatistics();

                await allure.step('Expected Result', async () => {
                    await allure.step('The statistics are cleared', async () => {
                        logger.info('[ext.statistics.vitest]: Statistics cleared in Additional settings');
                    });
                });
            });

            await allure.step('Go to User rules and add the following rules:\n! advertising:\n||1dmp.io^\n! '
                + 'trackers:\n||acint.net^\n! social media:\n||betterttv.net^\n! cdn:\n||akstat.io^\n! '
                + 'other:\n||alibabacloud.com^', async () => {
                await optionsPage.navigateToUserFilter();
                await userRulesPage.verifyPageLoaded();
                await userRulesPage.addRules(userRules);
                await sleep(WAIT_EXTRA_LONG_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('The rules are saved', async () => {
                        const savedRules = await userRulesPage.verifyRulesPresent(userRules);
                        Object.values(savedRules).forEach((isPresent) => expect(isPresent).toBe(true));
                        logger.info(`[ext.statistics.vitest]: User rules added: ${userRules.join(' ')}`);
                    });
                });
            });

            await allure.step('Go to example.com and in the console of the page execute the following commands one by '
                + 'one: await fetch(https://1dmp.io); await fetch(https://acint.net); await '
                + 'fetch(https://betterttv.net); await fetch(https://akstat.io); await'
                + ' fetch(https://alibabacloud.com)', async () => {
                await sitePage.goto(siteUrl, { waitUntil: 'domcontentloaded' });
                expect(new URL(sitePage.url()).hostname).toBe('example.com');
                await runBlockedRequests(sitePage, blockedRequestUrls);
                await sleep(WAIT_EXTRA_LONG_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('All 5 categories in the Statistics tab have 1 rule counted', async () => {
                        const statisticsPopup = await BlockerPopupPage.create(context, extensionId);
                        await statisticsPopup.openStatisticsTab();
                        const categories = await statisticsPopup.getStatisticsTable();
                        logger.info(`[ext.statistics.vitest]: Statistics categories: ${JSON.stringify(categories)}`);

                        expect(categories).toHaveLength(STATISTICS_CATEGORY_NAMES.length);
                        expect(categories.map((row) => row.name).sort())
                            .toEqual([...STATISTICS_CATEGORY_NAMES].sort());
                        categories.forEach((row) => expect(row.value).toBe(1));
                        await statisticsPopup.close();
                    });
                });
            });
        });

        await allure.step('Check the statistics criteria', async () => {
            const popup = await BlockerPopupPage.create(context, extensionId);
            await popup.openStatisticsTab();

            await allure.step('In the first drop-down menu select Ad blocking / Total', async () => {
                await popup.openStatisticsFilter(STATISTICS_CATEGORY_FILTER_NAME);
                const categories = await popup.getStatisticsFilterOptions(STATISTICS_CATEGORY_FILTER_NAME);
                expect([...categories].sort())
                    .toEqual([STATISTICS_ALL_CATEGORIES_NAME, ...STATISTICS_CATEGORY_NAMES].sort());
                await popup.selectStatisticsFilterOption(
                    STATISTICS_CATEGORY_FILTER_NAME,
                    STATISTICS_ALL_CATEGORIES_NAME,
                );

                const totalValues = await popup.getStatisticsChartPointValues();
                const totalValue = Math.max(...totalValues);
                const pointIndex = totalValues.indexOf(totalValue);
                logger.info(`[ext.statistics.vitest]: Statistics chart total blocked: ${totalValue} in the point ${pointIndex}`);
                expect(totalValue).toBe(blockedRequestUrls.length);

                await categories
                    .filter((category) => category !== STATISTICS_ALL_CATEGORIES_NAME)
                    .reduce(async (previousStep, category) => {
                        await previousStep;
                        await popup.openStatisticsFilter(STATISTICS_CATEGORY_FILTER_NAME);
                        await popup.selectStatisticsFilterOption(STATISTICS_CATEGORY_FILTER_NAME, category);
                        const categoryValue = await popup.getStatisticsChartPointValue(pointIndex);
                        logger.info(`[ext.statistics.vitest]: Statistics chart value for ${category}: ${categoryValue}`);

                        await allure.step('Expected Result', async () => {
                            await allure.step('Depending on the criteria chosen in the drop-down menu, the graph '
                                + 'changes', async () => {
                                expect(categoryValue).toBe(1);
                                expect(categoryValue).toBeLessThan(totalValue);
                            });
                        });
                    }, Promise.resolve());

                await popup.openStatisticsFilter(STATISTICS_CATEGORY_FILTER_NAME);
                await popup.selectStatisticsFilterOption(
                    STATISTICS_CATEGORY_FILTER_NAME,
                    STATISTICS_ALL_CATEGORIES_NAME,
                );
            });

            await allure.step('In the second drop-down menu select 24 hours / 7 days / 30 days / 1 year', async () => {
                await popup.openStatisticsFilter(STATISTICS_PERIOD_FILTER_NAME);
                const periods = await popup.getStatisticsFilterOptions(STATISTICS_PERIOD_FILTER_NAME);
                expect([...periods].sort()).toEqual([...STATISTICS_PERIOD_NAMES].sort());
                await popup.selectStatisticsFilterOption(STATISTICS_PERIOD_FILTER_NAME, STATISTICS_DEFAULT_PERIOD_NAME);
                let previousPath = await popup.getStatisticsChartPath();

                await periods
                    .filter((period) => period !== STATISTICS_DEFAULT_PERIOD_NAME)
                    .reduce(async (previousStep, period) => {
                        await previousStep;
                        await popup.openStatisticsFilter(STATISTICS_PERIOD_FILTER_NAME);
                        await popup.selectStatisticsFilterOption(STATISTICS_PERIOD_FILTER_NAME, period);
                        const chartPath = await popup.getStatisticsChartPath();

                        await allure.step('Expected Result', async () => {
                            await allure.step('Depending on the criteria chosen in the drop-down menu, the graph '
                                + 'changes', async () => {
                                expect(chartPath).not.toBe(previousPath);
                            });
                        });

                        previousPath = chartPath;
                    }, Promise.resolve());
            });

            await popup.close();
        });

        await optionsPage.close();
        await sitePage.close();
        logger.info('[ext.statistics.vitest]: Test completed: Statistics general check');
    }, WAIT_LONG_WAIT_MS);
});
