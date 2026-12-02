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

import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerPopupPage } from '../pages/blocker/blocker-popup-page';
import { BlockerTrackingProtectionPage } from '../pages/blocker/blocker-tracking-protection-page';
import { AdguardTestPage } from '../pages/common/adguard-test-page';
import { isFirefoxTarget } from '../targets';
import { logger } from '../utils/logger';
import {
    sleep,
    TEST_TIMEOUT_MS,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_LONG_WAIT_MS,
    WAIT_SHORT_MS,
    WAIT_STANDARD_MS,
} from '../utils/time-utils';

const REPORT_BROWSER_NAME = isFirefoxTarget() ? 'firefox' : 'chrome';

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    test('Pause/Resume AdGuard Protection button @allure.id:9243', async () => {
        await allure.epic('Popup');
        await allure.label('tag', 'both');

        const popupPage = await BlockerPopupPage.create(context, extensionId);
        const examplePage = await context.newPage();

        await allure.step('Open https://example.com/', async () => {
            await examplePage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
            await examplePage.bringToFront();
            logger.info(`[ext.popup.vitest]: Opened ${examplePage.url()}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The toolbar button title says that the protection is enabled', async () => {
                    const title = await popupPage.waitForToolbarActionTitle('example.com', 'Protection enabled');
                    logger.info(`[ext.popup.vitest]: Toolbar action title for example.com: ${title}`);
                    expect(title).toContain('Protection enabled');
                });
            });
        });

        const sitePopupPage = await popupPage.openForTab(extensionId, 'example.com');
        await sitePopupPage.waitForCurrentSite('example.com');
        logger.info('[ext.popup.vitest]: Extension popup opened for example.com');

        await allure.step('Pause the protection from the AdGuard popup', async () => {
            await allure.step('Click the pause button in the popup header', async () => {
                expect(await sitePopupPage.isProtectionEnabled()).toBe(true);
                await sitePopupPage.disableProtection();
                logger.info('[ext.popup.vitest]: AdGuard protection paused from the popup');
            });

            await allure.step('Expected Result', async () => {
                await allure.step('- The toolbar button title says that the protection is disabled\n'
                    + '- The popup shows the paused state with the Resume button', async () => {
                    expect(await sitePopupPage.isProtectionEnabled()).toBe(false);

                    const statusTitle = await sitePopupPage.waitForProtectionStatusTitle(
                        'Protection is paused',
                    );
                    const statusSubtitle = await sitePopupPage.getProtectionStatusSubtitle();
                    const isResumeVisible = await sitePopupPage.isResumeButtonVisible();
                    logger.info(`[ext.popup.vitest]: Popup state: "${statusTitle}" "${statusSubtitle}", Resume button visible: ${isResumeVisible}`);

                    expect(statusTitle).toBe('Protection is paused');
                    expect(statusSubtitle).toBe('for all websites');
                    expect(isResumeVisible).toBe(true);
                    await examplePage.bringToFront();
                    const title = await sitePopupPage.waitForToolbarActionTitle(
                        'example.com',
                        'Protection disabled',
                    );
                    logger.info(`[ext.popup.vitest]: Toolbar action title for example.com: ${title}`);
                    expect(title).toContain('Protection disabled');
                });
            });
        });

        await allure.step('Open the AdGuard test page', async () => {
            const testPage = new AdguardTestPage(await context.newPage());
            await allure.step('Expected Result', async () => {
                await allure.step('The page shows that the extension is not running', async () => {
                    const isNotRunning = await testPage.waitForBlockerStatus(false);
                    logger.info(`[ext.popup.vitest]: AdBlocker is not running while the protection is paused: ${isNotRunning}`);
                    expect(isNotRunning).toBe(true);
                });
            });
            await testPage.close();
        });

        await allure.step('Resume the protection from the AdGuard popup', async () => {
            await allure.step('Click the Resume button', async () => {
                await sitePopupPage.resumeProtection();
                logger.info('[ext.popup.vitest]: AdGuard protection resumed from the popup');
            });

            await allure.step('Expected Result', async () => {
                await allure.step('- The popup shows the working state\n'
                    + '- The toolbar button title says that the protection is enabled', async () => {
                    expect(await sitePopupPage.isProtectionEnabled()).toBe(true);
                    await examplePage.bringToFront();
                    const title = await sitePopupPage.waitForToolbarActionTitle(
                        'example.com',
                        'Protection enabled',
                    );
                    logger.info(`[ext.popup.vitest]: Toolbar action title for example.com: ${title}`);
                    expect(title).toContain('Protection enabled');
                });
            });
        });

        await allure.step('Open the AdGuard test page again', async () => {
            const testPage = new AdguardTestPage(await context.newPage());
            await allure.step('Expected Result', async () => {
                await allure.step('The page shows that the extension is running again', async () => {
                    const isRunning = await testPage.waitForBlockerStatus(true);
                    logger.info(`[ext.popup.vitest]: AdBlocker is running after resuming the protection: ${isRunning}`);
                    expect(isRunning).toBe(true);
                });
            });
            await testPage.close();
        });
    }, TEST_TIMEOUT_MS);

    test('Check website security button @allure.id:9244', async () => {
        await allure.epic('Popup');
        await allure.label('tag', 'both');

        const popupPage = await BlockerPopupPage.create(context, extensionId);
        const examplePage = await context.newPage();

        await allure.step('Open https://example.com', async () => {
            await examplePage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
            await examplePage.bringToFront();
            await sleep(WAIT_STANDARD_MS);
            logger.info(`[ext.popup.vitest]: Opened ${examplePage.url()}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The page is opened', async () => {
                    expect(new URL(examplePage.url()).hostname).toBe('example.com');
                    expect(await examplePage.title()).not.toBe('');
                });
            });
        });

        await allure.step('Open AdGuard popup Click on Website security report button', async () => {
            const sitePopupPage = await popupPage.openForTab(extensionId, 'example.com');
            await sitePopupPage.waitForCurrentSite('example.com');
            await sleep(WAIT_STANDARD_MS);
            logger.info('[ext.popup.vitest]: Extension popup opened for example.com');

            const reportPage = await sitePopupPage.clickCheckWebsiteSecurity();
            await reportPage.waitForURL(/reports\.adguard\.com/, { timeout: WAIT_BLOCKER_TOGGLE_MS });
            await reportPage.waitForLoadState('domcontentloaded');

            await allure.step('Expected Result', async () => {
                await allure.step('- You should be redirected on Adguard Report Page: https://reports.adguard.com/en/example.com/report.html\n- User should be redirected to a positive or a negative site report', async () => {
                    const report = reportPage.locator('.report--success, .report--danger').first();
                    await report.waitFor({ state: 'visible', timeout: WAIT_BLOCKER_TOGGLE_MS });

                    const reportUrl = new URL(reportPage.url());
                    logger.info(`[ext.popup.vitest]: Website security report page URL: ${reportUrl.href}`);
                    expect(reportUrl.hostname).toBe('reports.adguard.com');
                    expect(reportUrl.pathname).toContain('/example.com/report.html');

                    const reportClass = await report.getAttribute('class');
                    const reportTitle = await reportPage
                        .locator('.report__form-title')
                        .innerText({ timeout: WAIT_SHORT_MS })
                        .then((text) => text.trim())
                        .catch(() => '');
                    logger.info(`[ext.popup.vitest]: Website security report: ${reportClass}, title: ${reportTitle}`);
                    expect(reportClass).toMatch(/report--(success|danger)/);
                });
            });
        });
    }, WAIT_LONG_WAIT_MS);

    test('Report an issue @allure.id:9339', async () => {
        await allure.epic('Popup');
        await allure.label('tag', 'both');

        const popupPage = await BlockerPopupPage.create(context, extensionId);
        const settingsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
        const trackingProtectionPage = new BlockerTrackingProtectionPage(settingsPage.getPage());
        const sitePage = await context.newPage();
        let enabledFilterIds: number[] = [];

        await allure.step('Precondition: enable Tracking Protection and read the enabled filters', async () => {
            await settingsPage.navigateToStealth();
            await trackingProtectionPage.verifyPageLoaded();
            await settingsPage.enableTrackingProtectionAndWaitForEngine();
            await settingsPage.waitForTrackingProtectionEnabled();
            enabledFilterIds = await settingsPage.getEnabledFilterIds();
            logger.info(`[ext.popup.vitest]: Enabled filters: ${enabledFilterIds.join(', ')}`);
            expect(enabledFilterIds.length).toBeGreaterThan(0);
        });

        await allure.step('Open "https://example.com/"', async () => {
            await sitePage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
            await sitePage.bringToFront();
            await sleep(WAIT_STANDARD_MS);
            logger.info(`[ext.popup.vitest]: Opened ${sitePage.url()}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The page is opened', async () => {
                    expect(new URL(sitePage.url()).protocol).toBe('https:');
                    expect(await sitePage.title()).not.toBe('');
                });
            });
        });

        await allure.step('Click on AdGuard extension icon and choose "Report an issue"', async () => {
            const siteHost = new URL(sitePage.url()).hostname;
            const sitePopupPage = await popupPage.openForTab(extensionId, siteHost);
            await sitePopupPage.waitForCurrentSite(siteHost);
            await sleep(WAIT_STANDARD_MS);
            logger.info(`[ext.popup.vitest]: Extension popup opened for ${siteHost}`);

            const reportPage = await sitePopupPage.clickReportIssue();
            await reportPage.waitForURL(
                /reports\.adguard\.com\/.*new_issue\.html/,
                { timeout: WAIT_BLOCKER_TOGGLE_MS },
            );
            await reportPage.waitForLoadState('domcontentloaded');
            const manifest = await sitePopupPage.getManifestInfo();

            await allure.step('Expected Result', async () => {
                await allure.step('User is redirected to report page: Product, version and '
                    + 'enabled filters of extension were identified correctly', async () => {
                    const reportLink = new URL(reportPage.url());
                    logger.info(`[ext.popup.vitest]: Report page link: ${reportLink.href}`);

                    expect(reportLink.hostname).toBe('reports.adguard.com');
                    expect(reportLink.pathname).toContain('new_issue.html');

                    const params = reportLink.searchParams;
                    expect(params.get('scheme_version')).toBe('4');
                    expect(params.get('product_type')).toBe('ext');
                    expect([manifest.version, `${manifest.version}-beta`]).toContain(params.get('product_version'));
                    expect(params.get('ext.manifest_version')).toBe(String(manifest.manifestVersion));
                    expect(params.get('browser')).toBe(REPORT_BROWSER_NAME);
                    expect(params.get('url')).toBe(sitePage.url());
                    expect(params.get('stealth.enabled')).toBe('1');

                    const reportedFilterIds = (params.get('regular_filters') ?? '')
                        .split(',')
                        .filter(Boolean)
                        .map(Number)
                        .sort((first, second) => first - second);
                    expect(reportedFilterIds).toEqual(
                        [...enabledFilterIds].sort((first, second) => first - second),
                    );
                });
            });
        });
    }, WAIT_LONG_WAIT_MS);
});
