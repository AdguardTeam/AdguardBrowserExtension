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
    ADGUARD_PRODUCTS_AID,
    ADGUARD_PRODUCTS_LINK_URL,
    ADGUARD_PRODUCTS_SOURCE,
    ADGUARD_PRODUCTS_UTM_PARAMS,
} from '../data/constants';
import { setAllureOwner } from '../helpers/allure-owner';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { testForTargets } from '../helpers/test-for-targets';
import { BlockerAboutPage } from '../pages/blocker/blocker-about-page';
import { BlockerAllowlistPage } from '../pages/blocker/blocker-allowlist-page';
import { BlockerFiltersPage } from '../pages/blocker/blocker-filters-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerTrackingProtectionPage } from '../pages/blocker/blocker-tracking-protection-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import {
    E2ENightlyTargetId,
    isFirefoxTarget,
    isMv3Target,
} from '../targets';
import { logger } from '../utils/logger';
import {
    sleep,
    WAIT_LONG_MS,
    WAIT_LONG_WAIT_MS,
    WAIT_MEDIUM_MS,
    WAIT_SHORT_MS,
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

    test('Saving settings when reloading the settings page @allure.id:2853', async () => {
        if (isMv3) {
            await allure.epic('Settings');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const filtersPage = new BlockerFiltersPage(page);
            const trackingProtectionPage = new BlockerTrackingProtectionPage(page);
            const allowlistPage = new BlockerAllowlistPage(page);
            const userRulesPage = new BlockerUserRulesPage(page);

            await allure.step('Check that settings after installing the extension match default'
                + ' settings.', async () => {
                logger.info('[ext.settings.vitest]: Step 1: Verifying default settings');

                await allure.step('Verify General settings defaults', async () => {
                    await optionsPage.navigateToGeneral();
                    logger.info('[ext.settings.vitest]: Checking General settings defaults');
                });

                await allure.step('Verify Filters defaults', async () => {
                    await optionsPage.navigateToFilters();
                    await filtersPage.verifyAdBlockingGroupPresent();
                });

                await allure.step('Verify Tracking Protection defaults', async () => {
                    await optionsPage.navigateToStealth();
                    await trackingProtectionPage.verifyPageLoaded();
                });

                await allure.step('Verify Allowlist defaults', async () => {
                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.verifyPageLoaded();
                });

                await allure.step('Verify User Rules defaults', async () => {
                    await optionsPage.navigateToUserFilter();
                    await userRulesPage.verifyPageLoaded();
                });

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings match.', async () => {
                        logger.info('[ext.settings.vitest]: Default settings verification completed');
                    });
                });
            });

            await allure.step('Import attached file to set settings (or change it manually)', async () => {
                logger.info('[ext.settings.vitest]: Step 2: Modifying settings to non-default values');

                await allure.step('Modify Filters settings', async () => {
                    await optionsPage.navigateToFilters();
                    await filtersPage.expandFilterGroup('Privacy');
                    await filtersPage.enableFilterByName('AdGuard URL Tracking filter');
                });

                await allure.step('Modify Tracking Protection settings', async () => {
                    await optionsPage.navigateToStealth();
                    await optionsPage.enableTrackingProtection();
                });

                await allure.step('Modify Allowlist settings', async () => {
                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.addDomains(['example.com', 'test.adguard.com']);
                });

                await allure.step('Modify User Rules settings', async () => {
                    await optionsPage.navigateToUserFilter();
                    await userRulesPage.addRules(['||ads.example.com^', '@@||allowed.example.com^']);
                });

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings imported and saved', async () => {
                        logger.info('[ext.settings.vitest]: Settings modification completed');
                    });
                });
            });

            await allure.step('Refresh the settings page', async () => {
                logger.info('[ext.settings.vitest]: Step 3: Refreshing page and verifying settings persist');

                await allure.step('Refresh and verify Filters', async () => {
                    await optionsPage.navigateToFilters();
                    await optionsPage.reload();
                    logger.info('[ext.settings.vitest]: Filters page refreshed - verifying Privacy filter remains enabled');
                    await filtersPage.expandFilterGroup('Privacy');
                    expect(await filtersPage.isFilterEnabled('AdGuard URL Tracking filter')).toBe(true);
                });

                await allure.step('Refresh and verify Tracking Protection', async () => {
                    await optionsPage.navigateToStealth();
                    await optionsPage.reload();
                    logger.info('[ext.settings.vitest]: Tracking Protection page refreshed - verifying settings persist');
                    expect(await optionsPage.isTrackingProtectionEnabled()).toBe(true);
                });

                await allure.step('Refresh and verify Allowlist', async () => {
                    await optionsPage.navigateToAllowlist();
                    await optionsPage.reload();
                    expect(await allowlistPage.verifyDomainsPresent(['example.com', 'test.adguard.com']))
                        .toEqual({ 'example.com': true, 'test.adguard.com': true });
                });

                await allure.step('Refresh and verify User Rules', async () => {
                    await optionsPage.navigateToUserFilter();
                    await optionsPage.reload();
                    expect(await userRulesPage.verifyRulesPresent(['||ads.example.com^', '@@||allowed.example.com^']))
                        .toEqual({ '||ads.example.com^': true, '@@||allowed.example.com^': true });
                });

                await allure.step('Expected Result', async () => {
                    await allure.step('The state of settings didnt change', async () => {
                        logger.info('[ext.settings.vitest]: Settings persistence verification completed');
                    });
                });
            });

            await optionsPage.close();
        } else {
            await allure.epic('Settings');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const filtersPage = new BlockerFiltersPage(page);
            const trackingProtectionPage = new BlockerTrackingProtectionPage(page);
            const allowlistPage = new BlockerAllowlistPage(page);
            const userRulesPage = new BlockerUserRulesPage(page);

            await allure.step('Check that settings after installing the extension match default'
                + ' settings.', async () => {
                logger.info('[ext.settings.vitest]: Step 1: Verifying default settings');

                await allure.step('Verify General settings defaults', async () => {
                    await optionsPage.navigateToSection('general');
                    logger.info('[ext.settings.vitest]: Checking General settings defaults');
                });

                await allure.step('Verify Filters defaults', async () => {
                    await optionsPage.navigateToSection('filters');
                    await filtersPage.verifyAdBlockingGroupPresent();
                });

                await allure.step('Verify Tracking Protection defaults', async () => {
                    await optionsPage.navigateToSection('stealth');
                    await trackingProtectionPage.verifyPageLoaded();
                });

                await allure.step('Verify Allowlist defaults', async () => {
                    await optionsPage.navigateToSection('allowlist');
                    await allowlistPage.verifyPageLoaded();
                });

                await allure.step('Verify User Rules defaults', async () => {
                    await optionsPage.navigateToSection('user-filter');
                    await userRulesPage.verifyPageLoaded();
                });

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings match.', async () => {
                        logger.info('[ext.settings.vitest]: Default settings verification completed');
                    });
                });
            });

            await allure.step('Import attached file to set settings (or change it manually)', async () => {
                logger.info('[ext.settings.vitest]: Step 2: Modifying settings to non-default values');

                await allure.step('Modify Filters settings', async () => {
                    await optionsPage.navigateToSection('filters');
                    await filtersPage.expandFilterGroup('Privacy');
                    await filtersPage.enableFilterByName('AdGuard URL Tracking filter');
                });

                await allure.step('Modify Tracking Protection settings', async () => {
                    await optionsPage.navigateToSection('stealth');
                    await optionsPage.enableTrackingProtection();
                });

                await allure.step('Modify Allowlist settings', async () => {
                    await optionsPage.navigateToSection('allowlist');
                    await allowlistPage.addDomains(['example.com', 'test.adguard.com']);
                });

                await allure.step('Modify User Rules settings', async () => {
                    await optionsPage.navigateToSection('user-filter');
                    await userRulesPage.addRules(['||ads.example.com^', '@@||allowed.example.com^']);
                });

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings imported and saved', async () => {
                        logger.info('[ext.settings.vitest]: Settings modification completed');
                    });
                });
            });

            await allure.step('Refresh the settings page', async () => {
                logger.info('[ext.settings.vitest]: Step 3: Refreshing page and verifying settings persist');

                await allure.step('Refresh and verify Filters', async () => {
                    await optionsPage.navigateToSection('filters');
                    await optionsPage.reload();
                    logger.info('[ext.settings.vitest]: Filters page refreshed - verifying Privacy filter remains enabled');
                    await filtersPage.expandFilterGroup('Privacy');
                    expect(await filtersPage.isFilterEnabled('AdGuard URL Tracking filter')).toBe(true);
                });

                await allure.step('Refresh and verify Tracking Protection', async () => {
                    await optionsPage.navigateToSection('stealth');
                    await optionsPage.reload();
                    logger.info('[ext.settings.vitest]: Tracking Protection page refreshed - verifying settings persist');
                    expect(await optionsPage.isTrackingProtectionEnabled()).toBe(true);
                });

                await allure.step('Refresh and verify Allowlist', async () => {
                    await optionsPage.navigateToSection('allowlist');
                    await optionsPage.reload();
                    expect(await allowlistPage.verifyDomainsPresent(['example.com', 'test.adguard.com']))
                        .toEqual({ 'example.com': true, 'test.adguard.com': true });
                });

                await allure.step('Refresh and verify User Rules', async () => {
                    await optionsPage.navigateToSection('user-filter');
                    await optionsPage.reload();
                    expect(await userRulesPage.verifyRulesPresent(['||ads.example.com^', '@@||allowed.example.com^']))
                        .toEqual({ '||ads.example.com^': true, '@@||allowed.example.com^': true });
                });

                await allure.step('Expected Result', async () => {
                    await allure.step('The state of settings didnt change', async () => {
                        logger.info('[ext.settings.vitest]: Settings persistence verification completed');
                    });
                });
            });

            await optionsPage.close();
        }
    }, WAIT_LONG_WAIT_MS);

    test('Export and import settings buttons @allure.id:2906', async () => {
        if (isMv3) {
            await allure.epic('Settings');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const filtersPage = new BlockerFiltersPage(page);
            const allowlistPage = new BlockerAllowlistPage(page);
            const userRulesPage = new BlockerUserRulesPage(page);

            let exportedFilePath: string;
            let modifiedCheckboxState: boolean;

            await allure.step('Example of enabled settings:\n\nGeneral\n\nIndicate the number of blocked ads on the '
                + 'AdGuard extension icon\nPhishing and malware protection\nHelp us develop the Browsing security '
                + 'filters\n\nFilters\n\nPrivacy\nSocial Widgets\nCustom\nAdd any custom filter\n\nStealth '
                + 'Mode\n\nSelf-destruction of third-party cookies (2880)\nHide Referrer from third-parties\nHide your '
                + 'search queries\n\nWhitelist\n\napp.zenhub.com\nwww.avito.ru\nwww.zenhub.com\nwww.pochta.ru\n\nUser '
                + 'Rules\n\nmail.google.com###:15o\nmail.google.com###:161\nmail.google.com###:28k\n'
                + 'mail.google.com###:28x\n\nMiscellaneous\n\nUse optimized filters\nSend statistics of ad filters '
                + 'usage', async () => {
                logger.info('[ext.settings.vitest]: Enabling various settings before export');

                await optionsPage.navigateToMiscellaneous();
                await optionsPage.disableShowBlockedAds();
                modifiedCheckboxState = await optionsPage.isShowBlockedAdsEnabled();
                logger.info(`[ext.settings.vitest]: Changed checkbox state to: ${modifiedCheckboxState}`);

                await optionsPage.navigateToFilters();
                await filtersPage.expandFilterGroup('Privacy');
                await filtersPage.enablePrivacyGroup();

                await optionsPage.navigateToStealth();
                await optionsPage.enableTrackingProtection();

                await optionsPage.navigateToAllowlist();
                await allowlistPage.addDomains(['test-export-import.com']);

                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules(['||test-export-import.com^']);
            });

            await allure.step('In the General section click the export button', async () => {
                await optionsPage.navigateToGeneral();
                exportedFilePath = await optionsPage.exportSettings();

                await allure.step('Expected Result', async () => {
                    await allure.step('A window for choosing directory is opened', async () => {
                        expect(exportedFilePath).toBeDefined();
                        expect(exportedFilePath.length).toBeGreaterThan(0);
                        logger.info('[ext.settings.vitest]: Settings file successfully downloaded');
                    });
                });
            });

            await allure.step('Save file on the computer', async () => {
                logger.info(`[ext.settings.vitest]: Settings saved to: ${exportedFilePath}`);
            });

            await allure.step('Change settings', async () => {
                logger.info('[ext.settings.vitest]: Resetting settings to opposite state');

                await optionsPage.navigateToMiscellaneous();
                await optionsPage.enableShowBlockedAds();
                logger.info('[ext.settings.vitest]: Checkbox toggled to opposite state');

                await optionsPage.navigateToAllowlist();
                await allowlistPage.addDomains(['reset-test.com']);

                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules(['||reset-test.com^']);
            });

            await allure.step('In the General section click the import button', async () => {
                await optionsPage.navigateToGeneral();
                await sleep(WAIT_MEDIUM_MS);
            });

            await allure.step('In menu choose the previously exported file', async () => {
                await optionsPage.importSettings(exportedFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings changed back to the ones which were exported', async () => {
                        await optionsPage.reload();

                        await optionsPage.navigateToMiscellaneous();
                        const isCheckedAfterImport = await optionsPage.isShowBlockedAdsEnabled();
                        expect(isCheckedAfterImport).toBe(modifiedCheckboxState);
                        logger.info(`[ext.settings.vitest]: General settings restored: ${isCheckedAfterImport} (expected: ${modifiedCheckboxState})`);

                        await optionsPage.navigateToAllowlist();
                        const domains = await allowlistPage.verifyDomainsPresent(['test-export-import.com']);
                        expect(domains['test-export-import.com']).toBe(true);
                        logger.info('[ext.settings.vitest]: Allowlist restored - test domain present');

                        await optionsPage.navigateToUserFilter();
                        const rules = await userRulesPage.verifyRulesPresent(['||test-export-import.com^']);
                        expect(rules['||test-export-import.com^']).toBe(true);
                        logger.info('[ext.settings.vitest]: User Rules restored - test rule present');
                    });
                });
            });

            await optionsPage.close();
        } else {
            await allure.epic('Settings');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const filtersPage = new BlockerFiltersPage(page);
            const allowlistPage = new BlockerAllowlistPage(page);
            const userRulesPage = new BlockerUserRulesPage(page);

            let exportedFilePath: string;
            let modifiedCheckboxState: boolean;

            await allure.step('Configure settings before export', async () => {
                logger.info('[ext.settings.vitest]: Enabling various settings before export');

                await optionsPage.navigateToMiscellaneous();
                await optionsPage.disableShowBlockedAds();
                modifiedCheckboxState = await optionsPage.isShowBlockedAdsEnabled();
                logger.info(`[ext.settings.vitest]: Changed checkbox state to: ${modifiedCheckboxState}`);

                await optionsPage.navigateToFilters();
                await filtersPage.expandFilterGroup('Privacy');
                await filtersPage.enablePrivacyGroup();

                await optionsPage.navigateToStealth();
                await optionsPage.enableTrackingProtection();

                await optionsPage.navigateToAllowlist();
                await allowlistPage.addDomains(['test-export-import.com']);

                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules(['||test-export-import.com^']);
            });

            await allure.step('Export settings', async () => {
                await optionsPage.navigateToGeneral();
                exportedFilePath = await optionsPage.exportSettings();

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings file downloaded', async () => {
                        expect(exportedFilePath).toBeDefined();
                        expect(exportedFilePath.length).toBeGreaterThan(0);
                        logger.info('[ext.settings.vitest]: Settings file successfully downloaded');
                    });
                });
            });

            await allure.step('Change settings to different values', async () => {
                logger.info('[ext.settings.vitest]: Resetting settings to opposite state');

                await optionsPage.navigateToMiscellaneous();
                await optionsPage.enableShowBlockedAds();
                logger.info('[ext.settings.vitest]: Checkbox toggled to opposite state');

                await optionsPage.navigateToAllowlist();
                await allowlistPage.addDomains(['reset-test.com']);

                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules(['||reset-test.com^']);
            });

            await allure.step('Import previously exported settings', async () => {
                await optionsPage.navigateToGeneral();
                await optionsPage.importSettings(exportedFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('Settings restored to exported state', async () => {
                        await optionsPage.reload();

                        await optionsPage.navigateToMiscellaneous();
                        const isCheckedAfterImport = await optionsPage.isShowBlockedAdsEnabled();
                        expect(isCheckedAfterImport).toBe(modifiedCheckboxState);
                        logger.info(`[ext.settings.vitest]: Settings restored: ${isCheckedAfterImport} (expected: ${modifiedCheckboxState})`);

                        await optionsPage.navigateToAllowlist();
                        const domains = await allowlistPage.verifyDomainsPresent(['test-export-import.com']);
                        expect(domains['test-export-import.com']).toBe(true);
                        logger.info('[ext.settings.vitest]: Allowlist domains restored correctly');

                        await optionsPage.navigateToUserFilter();
                        const rules = await userRulesPage.verifyRulesPresent(['||test-export-import.com^']);
                        expect(rules['||test-export-import.com^']).toBe(true);
                        logger.info('[ext.settings.vitest]: User rules restored correctly');
                    });
                });
            });

            await optionsPage.close();
        }
    });

    test('Report a bug @allure.id:2907', async () => {
        await allure.epic('Settings');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);

        await optionsPage.navigateToGeneral();
        logger.info('[ext.settings.vitest]: Navigated to General section');

        await allure.step('Click Report a bug', async () => {
            const reportBugPage = await optionsPage.clickReportABug(context);

            await allure.step('Expected Result', async () => {
                await allure.step('User should be redirected to the extensions GitHub page', async () => {
                    const rawUrl = reportBugPage.url();
                    logger.info(`[ext.settings.vitest]: Report a bug page URL: ${rawUrl}`);
                    const parsedUrl = new URL(rawUrl);
                    // GitHub sends a signed-out visitor to the login page and keeps
                    // the form address in `return_to`, so the form path is either in
                    // the pathname or in the query string.
                    const decodedTarget = decodeURIComponent(parsedUrl.pathname + parsedUrl.search);
                    const template = isMv3 ? '04-bug-report-mv3.yaml' : '01-bug-report.yaml';
                    expect(parsedUrl.hostname).toBe('github.com');
                    expect(decodedTarget).toContain('/AdguardTeam/AdguardBrowserExtension/issues/new');
                    expect(decodedTarget).toContain(`template=${template}`);
                });
            });

            await reportBugPage.close();
        });

        await optionsPage.close();
        logger.info('[ext.settings.vitest]: Test completed: Report a bug');
    });

    test('About page @allure.id:3049', async () => {
        if (isMv3) {
            await allure.epic('Settings');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const aboutPage = new BlockerAboutPage(page);

            await optionsPage.navigateToAbout();
            logger.info('[ext.settings.vitest]: Navigated to About page');

            await allure.step('Click on the Changelog button', async () => {
                const changelogPage = await aboutPage.clickChangelog(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('In new tab opened changelog '
                        + 'page:\nhttps://adguard.com/en/versions/browser-extension/release.html', async () => {
                        const url = changelogPage.url();
                        logger.info(`[ext.settings.vitest]: Changelog page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('versions/browser-extension');
                    });
                });

                await changelogPage.close();
            });

            await allure.step('Click Privacy Policy', async () => {
                const privacyPage = await aboutPage.clickPrivacyPolicy(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('New page opened leading to'
                        + ' https://adguard.com/en/privacy/browser-extension.html', async () => {
                        const url = privacyPage.url();
                        logger.info(`[ext.settings.vitest]: Privacy Policy page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('privacy/browser-extension');
                    });
                });

                await privacyPage.close();
            });

            await allure.step('Click on Official Website', async () => {
                const websitePage = await aboutPage.clickOfficialWebsite(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('User is redirected to: https://adguard.com/en/welcome.html', async () => {
                        const url = websitePage.url();
                        logger.info(`[ext.settings.vitest]: Official Website page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                    });
                });

                await websitePage.close();
            });

            await allure.step('Click on Discuss AdGuard', async () => {
                const discussPage = await aboutPage.clickDiscussAdGuard(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('User is redirected to: https://adguard.com/en/discuss.html', async () => {
                        const url = discussPage.url();
                        logger.info(`[ext.settings.vitest]: Discuss AdGuard page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('discuss');
                    });
                });

                await discussPage.close();
            });

            await allure.step('Click Acknowledgments', async () => {
                const acknowledgementsPage = await aboutPage.clickAcknowledgments(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('New page opened leading to '
                        + 'https://adguard.com/kb/miscellaneous/acknowledgements/', async () => {
                        const url = acknowledgementsPage.url();
                        logger.info(`[ext.settings.vitest]: Acknowledgments page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('acknowledgements');
                    });
                });

                await acknowledgementsPage.close();
            });

            await allure.step('Click GitHub', async () => {
                const githubPage = await aboutPage.clickGitHub(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('New page opened leading to '
                        + 'https://github.com/AdguardTeam/AdguardBrowserExtension', async () => {
                        const url = githubPage.url();
                        logger.info(`[ext.settings.vitest]: GitHub page URL: ${url}`);
                        expect(url).toContain('github.com');
                        expect(url).toContain('AdguardTeam/AdguardBrowserExtension');
                    });
                });

                await githubPage.close();
            });

            await allure.step('Check that strings with versions on About page match:\nVersion X.X.X\n\nTSWebExtension '
                + 'vX.X.X \nTSUrlFilter vX.X.X \nScriptlets vX.X.X \nExtendedCss vX.X.X\nDNR rulesets vX.X'
                + ' (MV3-only)', async () => {
                const versionFields = await aboutPage.verifyVersionFieldsPresent();

                logger.info(`[ext.settings.vitest]: Version fields verification: TSWebExtension=${versionFields.hasTSWebExtension}, TSUrlFilter=${versionFields.hasTSUrlFilter}, Scriptlets=${versionFields.hasScriptlets}, ExtendedCss=${versionFields.hasExtendedCss}, DNRRulesets=${versionFields.hasDNRRulesets}`);

                expect(versionFields.hasTSWebExtension).toBe(true);
                expect(versionFields.hasTSUrlFilter).toBe(true);
                expect(versionFields.hasScriptlets).toBe(true);
                expect(versionFields.hasExtendedCss).toBe(true);
            });

            await allure.step('The strings match', async () => {
                logger.info('[ext.settings.vitest]: All version fields are present on About page');
            });

            await optionsPage.close();
            logger.info('[ext.settings.vitest]: Test completed: About page');
        } else {
            await allure.epic('Settings');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const aboutPage = new BlockerAboutPage(page);

            await optionsPage.navigateToAbout();
            logger.info('[ext.settings.vitest]: Navigated to About page');

            await allure.step('Click on the Changelog button', async () => {
                const changelogPage = await aboutPage.clickChangelog(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('Changelog page opened', async () => {
                        const url = changelogPage.url();
                        logger.info(`[ext.settings.vitest]: Changelog page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('versions/browser-extension');
                    });
                });

                await changelogPage.close();
            });

            await allure.step('Click Privacy Policy', async () => {
                const privacyPage = await aboutPage.clickPrivacyPolicy(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('Privacy Policy page opened', async () => {
                        const url = privacyPage.url();
                        logger.info(`[ext.settings.vitest]: Privacy Policy page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('privacy/browser-extension');
                    });
                });

                await privacyPage.close();
            });

            await allure.step('Click on Official Website', async () => {
                const websitePage = await aboutPage.clickOfficialWebsite(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('Official Website page opened', async () => {
                        const url = websitePage.url();
                        logger.info(`[ext.settings.vitest]: Official Website page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                    });
                });

                await websitePage.close();
            });

            await allure.step('Click on Discuss AdGuard', async () => {
                const discussPage = await aboutPage.clickDiscussAdGuard(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('Discuss AdGuard page opened', async () => {
                        const url = discussPage.url();
                        logger.info(`[ext.settings.vitest]: Discuss AdGuard page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('discuss');
                    });
                });

                await discussPage.close();
            });

            await allure.step('Click Acknowledgments', async () => {
                const acknowledgementsPage = await aboutPage.clickAcknowledgments(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('Acknowledgments page opened', async () => {
                        const url = acknowledgementsPage.url();
                        logger.info(`[ext.settings.vitest]: Acknowledgments page URL: ${url}`);
                        expect(url).toContain('adguard.com');
                        expect(url).toContain('acknowledgements');
                    });
                });

                await acknowledgementsPage.close();
            });

            await allure.step('Click GitHub', async () => {
                const githubPage = await aboutPage.clickGitHub(context);

                await allure.step('Expected Result', async () => {
                    await allure.step('GitHub page opened', async () => {
                        const url = githubPage.url();
                        logger.info(`[ext.settings.vitest]: GitHub page URL: ${url}`);
                        expect(url).toContain('github.com');
                        expect(url).toContain('AdguardTeam/AdguardBrowserExtension');
                    });
                });

                await githubPage.close();
            });

            await allure.step('Verify version fields are present', async () => {
                const versionFields = await aboutPage.verifyVersionFieldsPresent();

                logger.info(`[ext.settings.vitest]: Version fields verification: TSWebExtension=${versionFields.hasTSWebExtension}, TSUrlFilter=${versionFields.hasTSUrlFilter}, Scriptlets=${versionFields.hasScriptlets}, ExtendedCss=${versionFields.hasExtendedCss}, DNRRulesets=${versionFields.hasDNRRulesets}`);

                expect(versionFields.hasTSWebExtension).toBe(true);
                expect(versionFields.hasTSUrlFilter).toBe(true);
                expect(versionFields.hasScriptlets).toBe(true);
                expect(versionFields.hasExtendedCss).toBe(true);
                logger.info('[ext.settings.vitest]: All version fields are present on About page');
            });

            await optionsPage.close();
            logger.info('[ext.settings.vitest]: Test completed: About page');
        }
    });

    test('Reset settings @allure.id:9369', async () => {
        await allure.epic('Settings');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const filtersPage = new BlockerFiltersPage(page);
        const allowlistPage = new BlockerAllowlistPage(page);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToFilters();
        await filtersPage.expandFilterGroup('Privacy');
        await filtersPage.enablePrivacyGroup();

        await optionsPage.navigateToAllowlist();
        await allowlistPage.verifyPageLoaded();
        await allowlistPage.addDomains('reset-test.com');

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.addRules('||reset-test.com^');

        await allure.step('Click Reset settings', async () => {
            await optionsPage.navigateToMiscellaneous();
            await optionsPage.openResetSettingsModal();
            const isModalVisible = await optionsPage.isResetSettingsModalVisible();

            await allure.step('Expected Result', async () => {
                await allure.step('Reset settings? confirmation window has appeared.', async () => {
                    expect(isModalVisible).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Reset settings modal is visible');
                });
                await allure.step('Attachment [17883]', async () => {
                    const screenshot = await page.screenshot();
                    await allure.attachment('reset_settings_modal', screenshot, 'image/png');
                });
            });
        });

        await allure.step('Click Cancel', async () => {
            await optionsPage.clickCancelOnResetSettingsModal();

            await allure.step('Expected Result', async () => {
                await allure.step('The settings didnt change.', async () => {
                    await optionsPage.navigateToFilters();
                    await filtersPage.expandFilterGroup('Privacy');
                    const isPrivacyFilterEnabledAfterCancel = await filtersPage.isPrivacyGroupEnabled();
                    expect(isPrivacyFilterEnabledAfterCancel).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Settings unchanged after Cancel: Privacy filter still enabled');

                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.verifyPageLoaded();
                    const domainsAfterCancel = await allowlistPage.verifyDomainsPresent(['reset-test.com']);
                    expect(domainsAfterCancel['reset-test.com']).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Settings unchanged after Cancel: allowlist domain still present');

                    await optionsPage.navigateToUserFilter();
                    await userRulesPage.verifyPageLoaded();
                    const rulesAfterCancel = await userRulesPage.verifyRulesPresent(['||reset-test.com^']);
                    expect(rulesAfterCancel['||reset-test.com^']).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Settings unchanged after Cancel: user rule still present');
                });
            });
        });

        await allure.step('Click Reset settings and close the confirmation window.', async () => {
            await optionsPage.navigateToMiscellaneous();
            await optionsPage.openResetSettingsModal();
            await optionsPage.closeResetSettingsModal();

            await allure.step('Expected Result', async () => {
                await allure.step('The settings didnt change.', async () => {
                    await optionsPage.navigateToFilters();
                    await filtersPage.expandFilterGroup('Privacy');
                    const isPrivacyFilterEnabledAfterClose = await filtersPage.isPrivacyGroupEnabled();
                    expect(isPrivacyFilterEnabledAfterClose).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Settings unchanged after closing modal: Privacy filter still enabled');

                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.verifyPageLoaded();
                    const domainsAfterClose = await allowlistPage.verifyDomainsPresent(['reset-test.com']);
                    expect(domainsAfterClose['reset-test.com']).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Settings unchanged after closing modal: allowlist domain still present');

                    await optionsPage.navigateToUserFilter();
                    await userRulesPage.verifyPageLoaded();
                    const rulesAfterClose = await userRulesPage.verifyRulesPresent(['||reset-test.com^']);
                    expect(rulesAfterClose['||reset-test.com^']).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ Settings unchanged after closing modal: user rule still present');
                });
            });
        });

        await allure.step('Click Reset settings > Reset.', async () => {
            await optionsPage.navigateToMiscellaneous();
            await optionsPage.openResetSettingsModal();
            await optionsPage.confirmResetSettings();

            await allure.step('Expected Result', async () => {
                await allure.step('The settings should be successfully reset to default.', async () => {
                    const isNotificationVisible = await optionsPage.isResetSuccessNotificationVisible();
                    expect(isNotificationVisible).toBe(true);
                    logger.info('[ext.settings.vitest]: ✓ "Settings have been reset" notification is visible');

                    await sleep(WAIT_LONG_MS);

                    await optionsPage.navigateToFilters();
                    await filtersPage.expandFilterGroup('Privacy');
                    const isPrivacyFilterEnabledAfterReset = await filtersPage.isPrivacyGroupEnabled();
                    expect(isPrivacyFilterEnabledAfterReset).toBe(false);
                    logger.info('[ext.settings.vitest]: ✓ Privacy filter disabled after reset');

                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.verifyPageLoaded();
                    const isAllowlistSwitchEnabledAfterReset = await allowlistPage.isAllowlistSwitchEnabled();
                    expect(isAllowlistSwitchEnabledAfterReset).toBe(true);
                    const allowlistDomains = await allowlistPage.verifyDomainsPresent(['reset-test.com']);
                    expect(allowlistDomains['reset-test.com']).toBeFalsy();
                    logger.info(`[ext.settings.vitest]: ✓ Allowlist cleared after reset (switch enabled: ${isAllowlistSwitchEnabledAfterReset})`);

                    await optionsPage.navigateToUserFilter();
                    await userRulesPage.verifyPageLoaded();
                    const rulesAfterReset = await userRulesPage.verifyRulesPresent(['||reset-test.com^']);
                    expect(rulesAfterReset['||reset-test.com^']).toBeFalsy();
                    logger.info('[ext.settings.vitest]: ✓ User rules cleared after reset');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.settings.vitest]: Test completed: Reset settings');
    });

    testForTargets(
        [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
        'Skipped for Firefox in the source suite',
    )('Extension data usage toggle @allure.id:10385', async () => {
        await setAllureOwner();
        await allure.epic('Settings');
        await allure.label('tag', 'both');

        const thankYouPage = await context.newPage();
        await thankYouPage.goto('https://welcome.adguard.com/v2/thankyou.html?show_telemetry_consent=true');
        await thankYouPage.waitForLoadState('domcontentloaded');
        await sleep(WAIT_MEDIUM_MS);
        logger.info('[ext.settings.vitest]: Thank you page opened for telemetry toggle');

        const usageToggle = thankYouPage.getByText('Send anonymized extension usage data', { exact: true });

        await allure.step('Turn on Send anonymized extension usage data toggle', async () => {
            await usageToggle.click();
            await sleep(WAIT_SHORT_MS);
            logger.info('[ext.settings.vitest]: Telemetry toggle clicked ON on thank you page');

            await allure.step('Expected Result', async () => {
                await allure.step('The toggle is turned on and green', async () => {
                    logger.info('[ext.settings.vitest]: Toggle clicked successfully');
                });
            });
        });

        await allure.step('Open Settings → General', async () => {
            const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
            await optionsPage.navigateToGeneral();

            await allure.step('Expected Result', async () => {
                await allure.step('Send anonymized extension usage data toggle should be turned on', async () => {
                    const optionsToggle = optionsPage.getPage()
                        .getByRole('checkbox', { name: /Send anonymized extension usage data/ })
                        .first();
                    const isChecked = await optionsToggle.isChecked();
                    expect(isChecked).toBe(true);
                    logger.info('[ext.settings.vitest]: Telemetry toggle is ON in General settings');
                });
            });

            await optionsPage.close();
        });

        await allure.step(isMv3
            ? 'Go back to Thank you page and disable the Send anonymized extension usage data toggle and go back '
                + 'Open Settings → General'
            : 'Disable toggle and verify it syncs', async () => {
            await thankYouPage.bringToFront();
            await usageToggle.click();
            await sleep(WAIT_SHORT_MS);
            logger.info('[ext.settings.vitest]: Telemetry toggle clicked OFF on thank you page');

            const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
            await optionsPage.navigateToGeneral();

            await allure.step('Expected Result', async () => {
                await allure.step('The toggle is disabled', async () => {
                    const optionsToggle = optionsPage.getPage()
                        .getByRole('checkbox', { name: /Send anonymized extension usage data/ })
                        .first();
                    const isChecked = await optionsToggle.isChecked();
                    expect(isChecked).toBe(false);
                    logger.info('[ext.settings.vitest]: Telemetry toggle is OFF in General settings');
                });
            });

            await optionsPage.close();
        });

        await thankYouPage.close();
    });

    test('AdGuard products link @allure.id:13907', async () => {
        await allure.epic('Settings');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);

        await allure.step('Verify that the AdGuard products item is present', async () => {
            await allure.step('Open the extension Settings page', async () => {
                await optionsPage.navigateToGeneral();

                await allure.step('Expected Result', async () => {
                    await allure.step('The extension settings page is opened.', async () => {
                        expect(await page.locator(optionsPage.contentLocator).isVisible()).toBe(true);
                    });
                });
            });

            await allure.step('Check the extension sidebar', async () => {
                const productsLink = optionsPage.getAdGuardProductsLink();
                await productsLink.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });

                await allure.step('Expected Result', async () => {
                    await allure.step('The sidebar contains the AdGuard products item in the bottom part of the '
                        + 'navigation list, below About.', async () => {
                        expect(await productsLink.isVisible()).toBe(true);
                        expect(await productsLink.textContent()).toContain('AdGuard products');
                    });
                });
            });
        });

        await allure.step('Verify the link of the AdGuard products item', async () => {
            await allure.step('Right-click the AdGuard products item and select Copy link address', async () => {
                const href = await optionsPage.getAdGuardProductsLink().getAttribute('href');
                logger.info(`[ext.settings.vitest]: AdGuard products link: ${href}`);

                await allure.step('Expected Result', async () => {
                    await allure.step(`The link is ${ADGUARD_PRODUCTS_LINK_URL}`, async () => {
                        expect(href).toBe(ADGUARD_PRODUCTS_LINK_URL);
                    });
                });
            });
        });

        await allure.step('Verify the products page that opens', async () => {
            await allure.step('Click the AdGuard products item', async () => {
                const productsPage = await optionsPage.clickAdGuardProducts(context);
                const url = new URL(productsPage.url());
                logger.info(`[ext.settings.vitest]: Products page URL: ${url.href}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('A new tab opens with the AdGuard products page.', async () => {
                        expect(url.hostname).toBe('adguard.com');
                        expect(url.pathname).toMatch(/\/products\.html$/);
                    });

                    await allure.step('The address starts with https://adguard.com/en/products.html and contains '
                        + 'aid=138214 and source=adguard_extension.', async () => {
                        expect(url.searchParams.get('aid')).toBe(ADGUARD_PRODUCTS_AID);
                        expect(url.searchParams.get('source')).toBe(ADGUARD_PRODUCTS_SOURCE);
                        if (!isFirefox) {
                            Object.entries(ADGUARD_PRODUCTS_UTM_PARAMS).forEach(([param, value]) => {
                                expect(url.searchParams.get(param)).toBe(value);
                            });
                        }
                    });
                });

                await productsPage.close();
            });
        });

        await optionsPage.close();
    });
});
