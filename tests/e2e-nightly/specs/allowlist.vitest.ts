/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Allowlist tests of the nightly E2E blocker suite: adding, editing,
 * importing, exporting and disabling the allowlist.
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

import * as allure from 'allure-js-commons';
import { type BrowserContext } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    BLOCKER_STARTUP_MAX_ATTEMPTS,
    FIXTURE_ADS_PAGE_URL,
    FIXTURE_PAGES_HOST,
} from '../data/constants';
import { setAllureOwner } from '../helpers/allure-owner';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { BlockerAllowlistPage } from '../pages/blocker/blocker-allowlist-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { AdguardTestPage } from '../pages/common/adguard-test-page';
import { isMv3Target } from '../targets';
import { logger } from '../utils/logger';
import { getAttachmentPath } from '../utils/test-utils';
import {
    sleep,
    TEST_TIMEOUT_MS,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_LONG_WAIT_MS,
    WAIT_MEDIUM_MS,
    WAIT_STANDARD_MS,
} from '../utils/time-utils';

const isMv3 = isMv3Target();

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    test('Add a site to Allowlist @allure.id:9260', async () => {
        if (isMv3) {
            await allure.epic('Allowlist');
            await allure.feature('Adding');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const allowlistPage = new BlockerAllowlistPage(page);

            await allure.step('Verify that the Extension is working', async () => {
                await allure.step('Go to https://adguard.com/en/test.html and verify the extension status', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 1: Checking ad filtering is enabled');
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isRunning = await testPage.waitForBlockerStatus(true, BLOCKER_STARTUP_MAX_ATTEMPTS);
                    expect(isRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: ✓ Ad filtering is working (AdBlocker is running)');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The Extension is running', async () => {});
                    });
                });
            });

            await allure.step('Add adguard.com to allowlist and verify the Extension status', async () => {
                await allure.step('Go to Settings -> Allowlist', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 2: Navigating to allowlist');
                    await optionsPage.navigateToAllowlist();
                    await allure.step('Expected Result', async () => {
                        await allure.step('Allowlist page is opened', async () => {});
                    });
                });
                await allure.step('Add adguard.com  and click Save', async () => {
                    await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.addDomains('adguard.com'));

                    const domainsPresent = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                    expect(domainsPresent['adguard.com']).toBe(true);
                    logger.info('[ext.allowlist.vitest]: ✓ adguard.com added to allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The URL is saved', async () => {});
                    });
                });
                await allure.step('Go to https://adguard.com/en/test.html and verify the extension status', async () => {
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isNotRunning = await testPage.waitForBlockerStatus(false);
                    expect(isNotRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: ✓ Ad filtering is disabled on allowlisted site');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The Extension isnt running', async () => {});
                    });
                });
            });

            await allure.step('Remove adguard.com from allowlist and verify the Extension status', async () => {
                await allure.step('Go to Settings -> Allowlist', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 4: Navigating to allowlist');
                    await optionsPage.navigateToAllowlist();
                    await allure.step('Expected Result', async () => {
                        await allure.step('Allowlist page is opened', async () => {});
                    });
                });
                await allure.step('Delete adguard.com from Allowlist list and click Save', async () => {
                    await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.clearAllDomains());

                    const domainsPresent = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                    expect(domainsPresent['adguard.com']).toBe(false);
                    logger.info('[ext.allowlist.vitest]: ✓ adguard.com removed from allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The adguard.com deleted', async () => {});
                    });
                });
                await allure.step('Go to https://adguard.com/en/test.html and verify the extension status', async () => {
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isRunning = await testPage.waitForBlockerStatus(true);
                    const adBlockerStatus = await testPage.getAdBlockerStatus();
                    logger.info(`[ext.allowlist.vitest]: AdBlocker status after removing from allowlist: ${adBlockerStatus}`);
                    expect(isRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: ✓ Ad filtering is working again after removing from allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The Extensions is running', async () => {});
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Add a site to Allowlist');
        } else {
            await allure.epic('Allowlist');
            await allure.feature('Adding');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const allowlistPage = new BlockerAllowlistPage(page);

            await allure.step('Verify that the Extension is working', async () => {
                await allure.step('Go to https://adguard.com/en/test.html and verify the extension status', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 1: Checking ad filtering is enabled');
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isRunning = await testPage.waitForBlockerStatus(true, BLOCKER_STARTUP_MAX_ATTEMPTS);
                    expect(isRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: ✓ Ad filtering is working (AdBlocker is running)');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The Extension is running', async () => {});
                    });
                });
            });

            await allure.step('Add adguard.com to allowlist and verify the Extension status', async () => {
                await allure.step('Go to Settings -> Allowlist', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 2: Navigating to allowlist');
                    await optionsPage.navigateToSection('allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('Allowlist page is opened', async () => {});
                    });
                });
                await allure.step('Add adguard.com  and click Save', async () => {
                    await allowlistPage.addDomains('adguard.com');

                    const domainsPresent = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                    expect(domainsPresent['adguard.com']).toBe(true);
                    logger.info('[ext.allowlist.vitest]: ✓ adguard.com added to allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The URL is saved', async () => {});
                    });
                });
                await allure.step('Go to https://adguard.com/en/test.html and verify the extension status', async () => {
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isNotRunning = await testPage.waitForBlockerStatus(false);
                    expect(isNotRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: ✓ Ad filtering is disabled on allowlisted site');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The Extension isnt running', async () => {});
                    });
                });
            });

            await allure.step('Remove adguard.com from allowlist and verify the Extension status', async () => {
                await allure.step('Go to Settings -> Allowlist', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 4: Navigating to allowlist');
                    await optionsPage.navigateToSection('allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('Allowlist page is opened', async () => {});
                    });
                });
                await allure.step('Delete adguard.com from Allowlist list and click Save', async () => {
                    await allowlistPage.clearAllDomains();

                    const domainsPresent = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                    expect(domainsPresent['adguard.com']).toBe(false);
                    logger.info('[ext.allowlist.vitest]: ✓ adguard.com removed from allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The adguard.com deleted', async () => {});
                    });
                });
                await allure.step('Go to https://adguard.com/en/test.html and verify the extension status', async () => {
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isRunning = await testPage.waitForBlockerStatus(true);
                    expect(isRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: ✓ Ad filtering is working again after removing from allowlist');
                    await allure.step('Expected Result', async () => {
                        await allure.step('The Extensions is running', async () => {});
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Add a site to Allowlist');
        }
    }, isMv3 ? WAIT_LONG_WAIT_MS : WAIT_BLOCKER_TOGGLE_MS);

    test('Editing the domain name in Allowlist @allure.id:9309', async () => {
        if (isMv3) {
            await allure.epic('Allowlist');
            await allure.feature('Editing');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const allowlistPage = new BlockerAllowlistPage(page);

            await allure.step('Edit the allowlist domain', async () => {
                await allure.step('Enter adguard.com in the allowlist and click Save', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 1: Adding adguard.com to the allowlist');
                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.addDomains('adguard.com'));

                    const domainsPresent = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                    expect(domainsPresent['adguard.com']).toBe(true);
                    logger.info('[ext.allowlist.vitest]: adguard.com saved to the allowlist');

                    await allure.step('Expected Result', async () => {
                        await allure.step('The domain is saved to the allowlist', async () => {});
                    });
                });
                await allure.step('Open https://adguard.com/en/test.html', async () => {
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isNotRunning = await testPage.waitForBlockerStatus(false);
                    expect(isNotRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: Ad filtering is disabled on the allowlisted site');

                    await allure.step('Expected Result', async () => {
                        await allure.step('Adblocker status is not running', async () => {});
                    });
                });
                await allure.step(`Go to the Allowlist section and change adguard.com to ${FIXTURE_PAGES_HOST}, then click Save`, async () => {
                    logger.info('[ext.allowlist.vitest]: Step 3: Editing the allowlist domain');
                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.editDomains(FIXTURE_PAGES_HOST);

                    const editedPresent = await allowlistPage.verifyDomainsPresent([FIXTURE_PAGES_HOST]);
                    expect(editedPresent[FIXTURE_PAGES_HOST]).toBe(true);
                    const oldDomainCount = await allowlistPage.countDomainOccurrences(['adguard.com']);
                    expect(oldDomainCount['adguard.com']).toBe(0);
                    logger.info(`[ext.allowlist.vitest]: adguard.com replaced with ${FIXTURE_PAGES_HOST}`);

                    await allure.step('Expected Result', async () => {
                        await allure.step('All changes are saved', async () => {});
                    });
                });
                await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                    const adsPage = await context.newPage();
                    await adsPage.goto(FIXTURE_ADS_PAGE_URL, { waitUntil: 'domcontentloaded' });

                    const adsElement = adsPage.locator('ins.adsbygoogle').first();
                    const deadline = Date.now() + WAIT_EXTENSION_LOAD_MS;
                    let isVisible = await adsElement.isVisible().catch(() => false);
                    while (!isVisible && Date.now() < deadline) {
                        await sleep(WAIT_STANDARD_MS);
                        await adsPage.reload({ waitUntil: 'domcontentloaded' });
                        isVisible = await adsElement.isVisible().catch(() => false);
                    }
                    expect(isVisible).toBe(true);
                    logger.info('[ext.allowlist.vitest]: ins.adsbygoogle element is visible');

                    await adsPage.close();

                    await allure.step('Expected Result', async () => {
                        await allure.step('ins.adsbygoogle element is visible', async () => {});
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Editing the domain name in Allowlist');
        } else {
            await allure.epic('Allowlist');
            await allure.feature('Editing');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const allowlistPage = new BlockerAllowlistPage(page);

            await allure.step('Edit the allowlist domain', async () => {
                await allure.step('Enter adguard.com in the allowlist and click Save', async () => {
                    logger.info('[ext.allowlist.vitest]: Step 1: Adding adguard.com to the allowlist');
                    await optionsPage.navigateToSection('allowlist');
                    await allowlistPage.addDomains('adguard.com');

                    const domainsPresent = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                    expect(domainsPresent['adguard.com']).toBe(true);
                    logger.info('[ext.allowlist.vitest]: adguard.com saved to the allowlist');

                    await allure.step('Expected Result', async () => {
                        await allure.step('The domain is saved to the allowlist', async () => {});
                    });
                });
                await allure.step('Open https://adguard.com/en/test.html', async () => {
                    const testPage = new AdguardTestPage(await context.newPage());

                    const isNotRunning = await testPage.waitForBlockerStatus(false);
                    expect(isNotRunning).toBe(true);

                    await testPage.close();
                    logger.info('[ext.allowlist.vitest]: Ad filtering is disabled on the allowlisted site');

                    await allure.step('Expected Result', async () => {
                        await allure.step('Adblocker status is not running', async () => {});
                    });
                });
                await allure.step(`Go to the Allowlist section and change adguard.com to ${FIXTURE_PAGES_HOST}, then click Save`, async () => {
                    logger.info('[ext.allowlist.vitest]: Step 3: Editing the allowlist domain');
                    await optionsPage.navigateToSection('allowlist');
                    await allowlistPage.editDomains(FIXTURE_PAGES_HOST);

                    const editedPresent = await allowlistPage.verifyDomainsPresent([FIXTURE_PAGES_HOST]);
                    expect(editedPresent[FIXTURE_PAGES_HOST]).toBe(true);
                    const oldDomainCount = await allowlistPage.countDomainOccurrences(['adguard.com']);
                    expect(oldDomainCount['adguard.com']).toBe(0);
                    logger.info(`[ext.allowlist.vitest]: adguard.com replaced with ${FIXTURE_PAGES_HOST}`);

                    await allure.step('Expected Result', async () => {
                        await allure.step('All changes are saved', async () => {});
                    });
                });
                await allure.step(`Open ${FIXTURE_ADS_PAGE_URL}`, async () => {
                    const adsPage = await context.newPage();
                    await adsPage.goto(FIXTURE_ADS_PAGE_URL, { waitUntil: 'domcontentloaded' });

                    const adsElement = adsPage.locator('ins.adsbygoogle').first();
                    const deadline = Date.now() + WAIT_EXTENSION_LOAD_MS;
                    let isVisible = await adsElement.isVisible().catch(() => false);
                    while (!isVisible && Date.now() < deadline) {
                        await sleep(WAIT_STANDARD_MS);
                        await adsPage.reload({ waitUntil: 'domcontentloaded' });
                        isVisible = await adsElement.isVisible().catch(() => false);
                    }
                    expect(isVisible).toBe(true);
                    logger.info('[ext.allowlist.vitest]: ins.adsbygoogle element is visible');

                    await adsPage.close();

                    await allure.step('Expected Result', async () => {
                        await allure.step('ins.adsbygoogle element is visible', async () => {});
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Editing the domain name in Allowlist');
        }
    }, WAIT_LONG_WAIT_MS);

    test('Import .txt file @allure.id:9267', async () => {
        await setAllureOwner();
        await allure.epic('Allowlist');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const importFilePath = getAttachmentPath('allowlist_example.txt');
        const EXPECTED_DOMAINS = ['vk.com', '2ip.ru', 'example.org', 'adguard.com'];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await optionsPage.navigateToAllowlist();
        await allowlistPage.verifyPageLoaded();
        await allowlistPage.clearAllDomains();
        logger.info('[ext.allowlist.vitest]: Allowlist cleared before import test');

        await allure.step('Click Import', async () => {
            await allowlistPage.importFromFile(importFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('A window for choosing file is opened', async () => {});
            });
        });

        await allure.step('Choose .txt file and click Open', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The list was successfully uploaded', async () => {
                    const results = await allowlistPage.verifyDomainsPresent(EXPECTED_DOMAINS);
                    EXPECTED_DOMAINS.forEach((domain) => {
                        expect(results[domain]).toBe(true);
                    });
                    logger.info('[ext.allowlist.vitest]: All expected domains found in allowlist after import');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.allowlist.vitest]: Test completed: Import .txt file');
    }, TEST_TIMEOUT_MS);

    test('Importing domain list with already existing list @allure.id:2980', async () => {
        await setAllureOwner();
        await allure.epic('Allowlist');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const importFilePath = getAttachmentPath('allowlist_example.txt');
        const PRE_EXISTING_DOMAIN = 'preexisting.com';
        const EXPECTED_DOMAINS = ['vk.com', '2ip.ru', 'example.org', 'adguard.com'];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await allure.step('Create a .txt file consisting of different domains', async () => {
            await optionsPage.navigateToAllowlist();
            await allowlistPage.verifyPageLoaded();
            await allowlistPage.clearAllDomains();
            await allowlistPage.addDomains(PRE_EXISTING_DOMAIN);
            logger.info(`[ext.allowlist.vitest]: Pre-existing domain ${PRE_EXISTING_DOMAIN} added`);
        });

        await allure.step('Click Import', async () => {
            await allowlistPage.importFromFile(importFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('A window for choosing a file should be opened', async () => {});
            });
        });

        await allure.step('Choose .txt file and click Open', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The list was successfully uploaded', async () => {
                    const results = await allowlistPage.verifyDomainsPresent(EXPECTED_DOMAINS);
                    EXPECTED_DOMAINS.forEach((domain) => {
                        expect(results[domain]).toBe(true);
                    });
                    logger.info('[ext.allowlist.vitest]: All imported domains found in allowlist');
                });
                await allure.step('Previously added domains were not deleted', async () => {
                    const preExistingResults = await allowlistPage.verifyDomainsPresent([PRE_EXISTING_DOMAIN]);
                    expect(preExistingResults[PRE_EXISTING_DOMAIN]).toBe(true);
                    logger.info(`[ext.allowlist.vitest]: Pre-existing domain ${PRE_EXISTING_DOMAIN} was preserved after import`);
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.allowlist.vitest]: Test completed: Importing domain list with already existing list');
    }, TEST_TIMEOUT_MS);

    test('Importing domain list duplicating the existing domains @allure.id:9314', async () => {
        await setAllureOwner();
        await allure.epic('Allowlist');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const importFilePath = getAttachmentPath('allowlist_example.txt');
        const EXPECTED_DOMAINS = ['vk.com', '2ip.ru', 'example.org', 'adguard.com'];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await optionsPage.navigateToAllowlist();
        await allowlistPage.verifyPageLoaded();
        await allowlistPage.clearAllDomains();

        await allowlistPage.importFromFile(importFilePath);
        logger.info('[ext.allowlist.vitest]: First import completed');

        await allure.step('Import .txt file which was already imported', async () => {
            await allowlistPage.importFromFile(importFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('Domains should not be duplicated', async () => {
                    const counts = await allowlistPage.countDomainOccurrences(EXPECTED_DOMAINS);
                    EXPECTED_DOMAINS.forEach((domain) => {
                        expect(counts[domain]).toBe(1);
                    });
                    logger.info('[ext.allowlist.vitest]: No duplicate domains found after double import');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.allowlist.vitest]: Test completed: Importing domain list duplicating the existing domains');
    }, TEST_TIMEOUT_MS);

    test('Importing an empty .txt file @allure.id:9316', async () => {
        await setAllureOwner();
        await allure.epic('Allowlist');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const emptyFilePath = getAttachmentPath('empty.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await optionsPage.navigateToAllowlist();
        await allowlistPage.verifyPageLoaded();
        await allowlistPage.clearAllDomains();

        await allure.step('Click Import', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('A window for choosing a file is opened', async () => {
                    logger.info('[ext.allowlist.vitest]: File chooser dialog will open via importFromFile');
                });
            });
        });

        await allure.step('Choose the empty file and click Open', async () => {
            await allowlistPage.importFromFile(emptyFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('Nothing is expected to appear', async () => {
                    const counts = await allowlistPage.countDomainOccurrences(
                        ['vk.com', '2ip.ru', 'example.org', 'adguard.com'],
                    );
                    Object.values(counts).forEach((count) => {
                        expect(count).toBe(0);
                    });
                    logger.info('[ext.allowlist.vitest]: No domains appeared after importing empty file');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.allowlist.vitest]: Test completed: Importing an empty .txt file');
    }, TEST_TIMEOUT_MS);

    test('Export Settings @allure.id:12134', async () => {
        await setAllureOwner();
        await allure.epic('Allowlist');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const TEST_DOMAINS = [
            'example.com',
            'example.org',
            'example.net',
            'test.com',
            'test.org',
            'test.net',
            'adguard.com',
            'adguard.org',
            'github.com',
            'google.com',
        ];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await optionsPage.navigateToAllowlist();
        await allowlistPage.verifyPageLoaded();
        await allowlistPage.clearAllDomains();
        await allowlistPage.addDomains(TEST_DOMAINS);
        logger.info(`[ext.allowlist.vitest]: Added ${TEST_DOMAINS.length} domains to allowlist`);

        let exportedFilePath = '';

        await allure.step('Click Export', async () => {
            exportedFilePath = await allowlistPage.exportAllowlist();

            await allure.step('Expected Result', async () => {
                await allure.step('A window for choosing saving directory is opened (in Firefox) Downloading '
                    + 'start immediately (in Chrome)', async () => {
                    expect(exportedFilePath).toBeTruthy();
                    logger.info(`[ext.allowlist.vitest]: Exported to: ${exportedFilePath}`);
                });
            });
        });

        await allure.step('Choose the directory and click Save', async () => {
            await sleep(WAIT_MEDIUM_MS);

            await allure.step('Expected Result', async () => {
                await allure.step('.txt file should be saved in the chosen directory', async () => {
                    const content = fs.readFileSync(exportedFilePath, 'utf-8');
                    TEST_DOMAINS.forEach((domain) => {
                        expect(content).toContain(domain);
                    });
                    logger.info('[ext.allowlist.vitest]: Exported file contains all 10 domains');
                });
            });
        });

        await optionsPage.close();
        if (isMv3) {
            if (fs.existsSync(exportedFilePath)) {
                fs.unlinkSync(exportedFilePath);
                logger.info(`[ext.allowlist.vitest]: Deleted exported file: ${exportedFilePath}`);
            }
        }
        logger.info('[ext.allowlist.vitest]: Test completed: Export Settings');
    }, TEST_TIMEOUT_MS);

    test('Disable Allowlist @allure.id:2972', async () => {
        if (isMv3) {
            await allure.epic('Allowlist');
            await allure.feature('Disabling');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const allowlistPage = new BlockerAllowlistPage(page);

            await optionsPage.navigateToAllowlist();
            await allowlistPage.verifyPageLoaded();
            await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.addDomains('adguard.com'));
            logger.info('[ext.allowlist.vitest]: adguard.com added to allowlist for test setup');

            await allure.step('Turn Allowlist the main switch off', async () => {
                await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.disableAllowlist());
                const isEnabled = await allowlistPage.isAllowlistSwitchEnabled();
                await allure.step('Expected Result', async () => {
                    await allure.step('The switch should disabled', async () => {
                        expect(isEnabled).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Allowlist switch is disabled');
                    });
                });
            });

            await allure.step('Open https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());
                const isRunning = await testPage.waitForBlockerStatus(true);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The protection is enabled', async () => {
                        expect(isRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is running (allowlist is off, adguard.com no longer excluded)');
                    });
                });
            });

            await allure.step('Turn the main switch on and check https://adguard.com/en/test.html again', async () => {
                await optionsPage.bringToFront();
                await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.enableAllowlist());
                const testPage = new AdguardTestPage(await context.newPage());
                const isNotRunning = await testPage.waitForBlockerStatus(false);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The protection should be disabled', async () => {
                        expect(isNotRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is not running (allowlist is on, adguard.com is excluded)');
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Disable Allowlist');
        } else {
            await allure.epic('Allowlist');
            await allure.feature('Disabling');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const allowlistPage = new BlockerAllowlistPage(page);

            await optionsPage.navigateToAllowlist();
            await allowlistPage.verifyPageLoaded();
            await allowlistPage.addDomains('adguard.com');
            logger.info('[ext.allowlist.vitest]: adguard.com added to allowlist for test setup');

            await allure.step('Turn Allowlist the main switch off', async () => {
                await allowlistPage.disableAllowlist();
                await sleep(WAIT_STANDARD_MS);
                const isEnabled = await allowlistPage.isAllowlistSwitchEnabled();
                await allure.step('Expected Result', async () => {
                    await allure.step('The switch should disabled', async () => {
                        expect(isEnabled).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Allowlist switch is disabled');
                    });
                });
            });

            await allure.step('Open https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());
                const isRunning = await testPage.waitForBlockerStatus(true);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The protection is enabled', async () => {
                        expect(isRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is running (allowlist is off, adguard.com no longer excluded)');
                    });
                });
            });

            await allure.step('Turn the main switch on and check https://adguard.com/en/test.html again', async () => {
                await optionsPage.bringToFront();
                await allowlistPage.enableAllowlist();
                await sleep(WAIT_STANDARD_MS);
                const testPage = new AdguardTestPage(await context.newPage());
                const isNotRunning = await testPage.waitForBlockerStatus(false);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The protection should be disabled', async () => {
                        expect(isNotRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is not running (allowlist is on, adguard.com is excluded)');
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Disable Allowlist');
        }
    }, isMv3 ? WAIT_LONG_WAIT_MS : WAIT_BLOCKER_TOGGLE_MS);

    test('Invert Allowlist mode filtering @allure.id:2974', async () => {
        if (isMv3) {
            await allure.epic('Allowlist');
            await allure.feature('Invert Allowlist');
            await allure.label('tag', 'both');

            await allure.step('Go Settings -> Additional settings and enable Invert Allowlist', async () => {
                const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await optionsPage.navigateToMiscellaneous();
                await allowlistPage.applyAndWaitForFilterUpdate(() => optionsPage.enableInvertedAllowlist());

                const isEnabled = await optionsPage.isInvertedAllowlistEnabled();

                await optionsPage.navigateToAllowlist();
                await allowlistPage.verifyPageLoaded();

                const isAlertVisible = await allowlistPage.isInvertedAllowlistAlertVisible();

                await allure.step('Expected Result', async () => {
                    await allure.step('Invert Allowlist enabled', async () => {
                        expect(isEnabled).toBe(true);
                        expect(isAlertVisible).toBe(true);
                    });
                });

                await optionsPage.close();
            });

            await allure.step('Open https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());

                await allure.step('Expected Result', async () => {
                    await allure.step('- Shield icon has grey color\n- Filtering is disabled', async () => {
                        const notRunning = await testPage.waitForBlockerStatus(false);
                        expect(notRunning).toBe(true);
                    });
                });

                await testPage.close();
            });

            await allure.step('Add https://adguard.com/en/test.html in the list\nClick Save', async () => {
                const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
                await optionsPage.navigateToAllowlist();
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.verifyPageLoaded();
                await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.addDomains('adguard.com'));

                await allure.step('Expected Result', async () => {
                    await allure.step('The domain should be saved', async () => {
                        const verification = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                        expect(verification['adguard.com']).toBe(true);
                    });
                });

                await optionsPage.close();
            });

            await allure.step('Open https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());

                await allure.step('Expected Result', async () => {
                    await allure.step('- Shield icon has green color\n- Filtering is enabled', async () => {
                        const running = await testPage.waitForBlockerStatus(true);
                        expect(running).toBe(true);
                    });
                });

                await testPage.close();
            });
        } else {
            await allure.epic('Allowlist');
            await allure.feature('Invert Allowlist');
            await allure.label('tag', 'both');

            await allure.step('Go Settings -> Additional settings and enable Invert Allowlist', async () => {
                const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.enableInvertedAllowlist();

                const isEnabled = await optionsPage.isInvertedAllowlistEnabled();

                await optionsPage.navigateToSection('allowlist');
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.verifyPageLoaded();

                const isAlertVisible = await allowlistPage.isInvertedAllowlistAlertVisible();

                await allure.step('Expected Result', async () => {
                    await allure.step('Invert Allowlist enabled', async () => {
                        expect(isEnabled).toBe(true);
                        expect(isAlertVisible).toBe(true);
                    });
                });

                await optionsPage.close();
            });

            await allure.step('Open https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());

                await allure.step('Expected Result', async () => {
                    await allure.step('- Shield icon has grey color\n- Filtering is disabled', async () => {
                        const notRunning = await testPage.waitForBlockerStatus(false);
                        expect(notRunning).toBe(true);
                    });
                });

                await testPage.close();
            });

            await allure.step('Add https://adguard.com/en/test.html in the list\nClick Save', async () => {
                const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
                await optionsPage.navigateToSection('allowlist');
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.verifyPageLoaded();
                await allowlistPage.addDomains('adguard.com');

                await allure.step('Expected Result', async () => {
                    await allure.step('The domain should be saved', async () => {
                        const verification = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                        expect(verification['adguard.com']).toBe(true);
                    });
                });

                await optionsPage.close();
            });

            await allure.step('Open https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());

                await allure.step('Expected Result', async () => {
                    await allure.step('- Shield icon has green color\n- Filtering is enabled', async () => {
                        const running = await testPage.waitForBlockerStatus(true);
                        expect(running).toBe(true);
                    });
                });

                await testPage.close();
            });
        }
    }, TEST_TIMEOUT_MS);

    test('Disable inversion @allure.id:2977', async () => {
        if (isMv3) {
            await allure.epic('Allowlist');
            await allure.feature('Invert Allowlist');
            await allure.label('tag', 'both');

            const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
            await optionsPage.navigateToMiscellaneous();

            await allure.step('Go to Additional settings and enable Invert allowlist', async () => {
                await optionsPage.openInvertModal();
                const isModalVisible = await optionsPage.isInvertModalVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal window is visible', async () => {
                        expect(isModalVisible).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Invert allowlist modal is visible');
                    });
                });
            });

            await allure.step('Click Cancel', async () => {
                await optionsPage.clickCancelOnInvertModal();
                const isModalVisible = await optionsPage.isInvertModalVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal window is closed', async () => {
                        expect(isModalVisible).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Modal closed after clicking Cancel');
                    });
                });
            });

            await allure.step('Repeat step 1 and click X', async () => {
                await optionsPage.openInvertModal();
                await optionsPage.closeInvertModal();
                const isModalVisible = await optionsPage.isInvertModalVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal window is closed', async () => {
                        expect(isModalVisible).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Modal closed after clicking X');
                    });
                });
            });

            await allure.step('Repeat step 1 and click Invert', async () => {
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.applyAndWaitForFilterUpdate(() => optionsPage.enableInvertedAllowlist());
                const isEnabled = await optionsPage.isInvertedAllowlistEnabled();
                await optionsPage.navigateToAllowlist();
                await allowlistPage.verifyPageLoaded();
                const isAlertVisible = await allowlistPage.isInvertedAllowlistAlertVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The toggle is enabled', async () => {
                        expect(isEnabled).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Invert allowlist toggle is enabled');
                    });
                    await allure.step('Allowlist is inverted. Ads are blocked only on websites added to it. '
                        + 'Disable\nmessage is visible', async () => {
                        expect(isAlertVisible).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Inverted allowlist alert with Disable link is visible');
                    });
                });
            });

            await allure.step('Add adguard.com to Allowlist', async () => {
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.applyAndWaitForFilterUpdate(() => allowlistPage.addDomains('adguard.com'));
                const verification = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                await allure.step('Expected Result', async () => {
                    await allure.step('adguard.com added', async () => {
                        expect(verification['adguard.com']).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ adguard.com added to allowlist');
                    });
                });
            });

            await allure.step('Go to https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());
                const isRunning = await testPage.waitForBlockerStatus(true);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The extension is running', async () => {
                        expect(isRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is running on adguard.com (inverted mode, site is in list)');
                    });
                });
            });

            await allure.step('Click Disable link under the title', async () => {
                await optionsPage.bringToFront();
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.clickDisableInversionLink();
                await allure.step('Expected Result', async () => {
                    await allure.step('You should be redirected to Additional settings', async () => {
                        const url = optionsPage.getPage().url();
                        expect(url).toContain('miscellaneous');
                        logger.info('[ext.allowlist.vitest]: ✓ Redirected to Additional settings (miscellaneous)');
                    });
                });
            });

            await allure.step('Disable Invert allowlist switch', async () => {
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.applyAndWaitForFilterUpdate(() => optionsPage.disableInvertedAllowlist());
                const isEnabled = await optionsPage.isInvertedAllowlistEnabled();
                await allure.step('Expected Result', async () => {
                    await allure.step('Switch should become grey', async () => {
                        expect(isEnabled).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Invert allowlist toggle is disabled');
                    });
                });
            });

            await allure.step('Return to Allowlist section', async () => {
                await optionsPage.navigateToAllowlist();
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.verifyPageLoaded();
                const isAlertVisible = await allowlistPage.isInvertedAllowlistAlertVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The red text Allowlist is inverted. Ads are blocked only on '
                        + 'websites added to it. Disable is absent.', async () => {
                        expect(isAlertVisible).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Inverted allowlist alert is not visible');
                    });
                });
            });

            await allure.step('Go to  https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());
                const reachedRunning = await testPage.waitForBlockerStatus(true);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The extension is running', async () => {
                        expect(reachedRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is running on adguard.com (allowlist is empty, inversion disabled)');
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Disable inversion');
        } else {
            await allure.epic('Allowlist');
            await allure.feature('Invert Allowlist');
            await allure.label('tag', 'both');

            const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
            await optionsPage.navigateToMiscellaneous();

            await allure.step('Go to Additional settings and enable Invert allowlist', async () => {
                await optionsPage.openInvertModal();
                const isModalVisible = await optionsPage.isInvertModalVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal window is visible', async () => {
                        expect(isModalVisible).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Invert allowlist modal is visible');
                    });
                });
            });

            await allure.step('Click Cancel', async () => {
                await optionsPage.clickCancelOnInvertModal();
                const isModalVisible = await optionsPage.isInvertModalVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal window is closed', async () => {
                        expect(isModalVisible).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Modal closed after clicking Cancel');
                    });
                });
            });

            await allure.step('Repeat step 1 and click X', async () => {
                await optionsPage.openInvertModal();
                await optionsPage.closeInvertModal();
                const isModalVisible = await optionsPage.isInvertModalVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The modal window is closed', async () => {
                        expect(isModalVisible).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Modal closed after clicking X');
                    });
                });
            });

            await allure.step('Repeat step 1 and click Invert', async () => {
                await optionsPage.enableInvertedAllowlist();
                const isEnabled = await optionsPage.isInvertedAllowlistEnabled();
                await optionsPage.navigateToAllowlist();
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.verifyPageLoaded();
                const isAlertVisible = await allowlistPage.isInvertedAllowlistAlertVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The toggle is enabled', async () => {
                        expect(isEnabled).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Invert allowlist toggle is enabled');
                    });
                    await allure.step('Allowlist is inverted. Ads are blocked only on websites added to it. '
                        + 'Disable\nmessage is visible', async () => {
                        expect(isAlertVisible).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Inverted allowlist alert with Disable link is visible');
                    });
                });
            });

            await allure.step('Add adguard.com to Allowlist', async () => {
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.addDomains('adguard.com');
                const verification = await allowlistPage.verifyDomainsPresent(['adguard.com']);
                await allure.step('Expected Result', async () => {
                    await allure.step('adguard.com added', async () => {
                        expect(verification['adguard.com']).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ adguard.com added to allowlist');
                    });
                });
            });

            await allure.step('Go to https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());
                const isRunning = await testPage.waitForBlockerStatus(true);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The extension is running', async () => {
                        expect(isRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is running on adguard.com (inverted mode, site is in list)');
                    });
                });
            });

            await allure.step('Click Disable link under the title', async () => {
                await optionsPage.bringToFront();
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.clickDisableInversionLink();
                await allure.step('Expected Result', async () => {
                    await allure.step('You should be redirected to Additional settings', async () => {
                        const url = optionsPage.getPage().url();
                        expect(url).toContain('miscellaneous');
                        logger.info('[ext.allowlist.vitest]: ✓ Redirected to Additional settings (miscellaneous)');
                    });
                });
            });

            await allure.step('Disable Invert allowlist switch', async () => {
                await optionsPage.disableInvertedAllowlist();
                const isEnabled = await optionsPage.isInvertedAllowlistEnabled();
                await allure.step('Expected Result', async () => {
                    await allure.step('Switch should become grey', async () => {
                        expect(isEnabled).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Invert allowlist toggle is disabled');
                    });
                });
            });

            await allure.step('Return to Allowlist section', async () => {
                await optionsPage.navigateToAllowlist();
                const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
                await allowlistPage.verifyPageLoaded();
                const isAlertVisible = await allowlistPage.isInvertedAllowlistAlertVisible();
                await allure.step('Expected Result', async () => {
                    await allure.step('The red text Allowlist is inverted. Ads are blocked only on '
                        + 'websites added to it. Disable is absent.', async () => {
                        expect(isAlertVisible).toBe(false);
                        logger.info('[ext.allowlist.vitest]: ✓ Inverted allowlist alert is not visible');
                    });
                });
            });

            await allure.step('Go to  https://adguard.com/en/test.html', async () => {
                const testPage = new AdguardTestPage(await context.newPage());
                const isRunning = await testPage.waitForBlockerStatus(true);
                await testPage.close();
                await allure.step('Expected Result', async () => {
                    await allure.step('The extension is running', async () => {
                        expect(isRunning).toBe(true);
                        logger.info('[ext.allowlist.vitest]: ✓ Blocker is running on adguard.com (allowlist is empty, inversion disabled)');
                    });
                });
            });

            await optionsPage.close();
            logger.info('[ext.allowlist.vitest]: Test completed: Disable inversion');
        }
    }, TEST_TIMEOUT_MS);

    test('Trying to import other format: only .txt is selectable @allure.id:3006', async () => {
        await allure.epic('Allowlist');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const EXISTING_DOMAIN = 'existing.com';

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await optionsPage.navigateToAllowlist();
        await allowlistPage.verifyPageLoaded();
        await allowlistPage.clearAllDomains();
        await allowlistPage.addDomains(EXISTING_DOMAIN);

        await allure.step('Click Import', async () => {
            const accept = await allowlistPage.getImportFileChooserAccept();

            await allure.step('Expected Result', async () => {
                await allure.step('A window for choosing a file is opened', async () => {
                    expect(accept).not.toBeNull();
                    logger.info(`[ext.allowlist.vitest]: ✓ File chooser opened, it accepts: ${accept}`);
                });
                await allure.step('Other formats are inactive', async () => {
                    expect(accept).toBe('text/plain');
                    logger.info('[ext.allowlist.vitest]: ✓ The chooser lists .txt files only');
                });
            });
        });

        await allure.step('Verify that the allowlist is unchanged', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Nothing is imported', async () => {
                    const results = await allowlistPage.verifyDomainsPresent([EXISTING_DOMAIN]);
                    expect(results[EXISTING_DOMAIN]).toBe(true);
                    logger.info('[ext.allowlist.vitest]: ✓ Allowlist unchanged');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.allowlist.vitest]: Test completed: Trying to import other format');
    }, TEST_TIMEOUT_MS);

    test('Adding https URL to allowlist stores domain only @allure.id:12041', async () => {
        await setAllureOwner();
        await allure.epic('Allowlist');
        await allure.feature('Adding');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const allowlistPage = new BlockerAllowlistPage(page);

        await optionsPage.navigateToSection('allowlist');
        await allowlistPage.verifyPageLoaded();

        await allure.step('URL Normalization', async () => {
            await allure.step('Paste https://www.investing.com/news/commodities-news/ and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('https://www.investing.com/news/commodities-news/');
                const counts = await allowlistPage.countDomainOccurrences(['investing.com']);
                await allure.step('Expected Result', async () => {
                    await allure.step('investing.com should be preserved', async () => {
                        expect(counts['investing.com']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: investing.com preserved after URL normalization');
                    });
                });
            });

            await allure.step('Paste http://example.com:8080/path and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('http://example.com:8080/path');
                const counts = await allowlistPage.countDomainOccurrences(['example.com']);
                await allure.step('Expected Result', async () => {
                    await allure.step('example.com should be preserved', async () => {
                        expect(counts['example.com']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: example.com preserved after URL normalization');
                    });
                });
            });

            await allure.step('Paste https://news.mail.ru/ and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('https://news.mail.ru/');
                const counts = await allowlistPage.countDomainOccurrences(['news.mail.ru']);
                await allure.step('Expected Result', async () => {
                    await allure.step('news.mail.ru should be preserved', async () => {
                        expect(counts['news.mail.ru']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: news.mail.ru preserved after URL normalization');
                    });
                });
            });

            await allure.step('Paste https:/*.mail.ru/ and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('https:/*.mail.ru/');
                const notificationText = await allowlistPage.getNotificationText();
                logger.info(`[ext.allowlist.vitest]: Notification for https:/*.mail.ru/: ${notificationText}`);
                await allure.step('Expected Result', async () => {
                    await allure.step('An error notification occurred', async () => {
                        expect(notificationText).not.toBeNull();
                    });
                    await allure.step('Attachment [22908]', async () => {
                        const screenshot = await page.screenshot();
                        await allure.attachment('error_notification_https_wildcard', screenshot, 'image/png');
                    });
                });
                await allowlistPage.closeNotification();
            });
        });

        await allure.step('Test wildcard validation', async () => {
            await allure.step('Paste *.example.com and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('*.example.com');
                const counts = await allowlistPage.countDomainOccurrences(['*.example.com']);
                await allure.step('Expected Result', async () => {
                    await allure.step('*.example.com should be preserved', async () => {
                        expect(counts['*.example.com']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: *.example.com preserved');
                    });
                });
            });

            await allure.step('Paste example.* and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('example.*');
                const counts = await allowlistPage.countDomainOccurrences(['example.*']);
                await allure.step('Expected Result', async () => {
                    await allure.step('example.* should be preserved', async () => {
                        expect(counts['example.*']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: example.* preserved');
                    });
                });
            });

            await allure.step('Paste *.* and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('*.*');
                const counts = await allowlistPage.countDomainOccurrences(['*.*']);
                await allure.step('Expected Result', async () => {
                    await allure.step('*.* should be preserved', async () => {
                        expect(counts['*.*']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: *.* preserved');
                    });
                });
            });

            await allure.step('Paste * and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('*');
                const notificationText = await allowlistPage.getNotificationText();
                logger.info(`[ext.allowlist.vitest]: Notification for *: ${notificationText}`);
                await allure.step('Expected Result', async () => {
                    await allure.step('An error notification occurred', async () => {
                        expect(notificationText).not.toBeNull();
                    });
                    await allure.step('Attachment [22907]', async () => {
                        const screenshot = await page.screenshot();
                        await allure.attachment('error_notification_wildcard_only', screenshot, 'image/png');
                    });
                });
                await allowlistPage.closeNotification();
            });

            await allure.step('Paste not a domain!!! and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('not a domain!!!');
                const notificationText = await allowlistPage.getNotificationText();
                logger.info(`[ext.allowlist.vitest]: Notification for "not a domain!!!": ${notificationText}`);
                await allure.step('Expected Result', async () => {
                    await allure.step('An error notification occurred', async () => {
                        expect(notificationText).not.toBeNull();
                    });
                    await allure.step('Attachment [22910]', async () => {
                        const screenshot = await page.screenshot();
                        await allure.attachment('error_notification_not_a_domain', screenshot, 'image/png');
                    });
                });
                await allowlistPage.closeNotification();
            });

            await allure.step('Paste localhost and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('localhost');
                const counts = await allowlistPage.countDomainOccurrences(['localhost']);
                await allure.step('Expected Result', async () => {
                    await allure.step('localhost should be preserved', async () => {
                        expect(counts.localhost).toBe(1);
                        logger.info('[ext.allowlist.vitest]: localhost preserved');
                    });
                });
            });

            await allure.step('Paste any word (e.g Cat) and click Save', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('Cat');
                const notificationText = await allowlistPage.getNotificationText();
                logger.info(`[ext.allowlist.vitest]: Notification for "Cat": ${notificationText}`);
                await allure.step('Expected Result', async () => {
                    await allure.step('An error notification occurred', async () => {
                        expect(notificationText).not.toBeNull();
                    });
                    await allure.step('Attachment [22909]', async () => {
                        const screenshot = await page.screenshot();
                        await allure.attachment('error_notification_single_word', screenshot, 'image/png');
                    });
                });
                await allowlistPage.closeNotification();
            });
        });

        await allure.step('Compound suffix and normalization', async () => {
            await allure.step('Add gov.br, co.uk, and com.au, then save the list', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains(['gov.br', 'co.uk', 'com.au']);
                const counts = await allowlistPage.countDomainOccurrences(['gov.br', 'co.uk', 'com.au']);
                await allure.step('Expected Result', async () => {
                    await allure.step('No validation error appears and the entries are preserved', async () => {
                        expect(counts['gov.br']).toBe(1);
                        expect(counts['co.uk']).toBe(1);
                        expect(counts['com.au']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: Compound suffixes gov.br, co.uk, com.au preserved');
                    });
                });
            });

            await allure.step('Add uppercase variants such as GOV.BR and verify '
                + 'normalization to lowercase', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('GOV.BR');
                const counts = await allowlistPage.countDomainOccurrences(['gov.br']);
                await allure.step('Expected Result', async () => {
                    await allure.step('GOV.BR is normalized to lowercase gov.br', async () => {
                        expect(counts['gov.br']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: GOV.BR normalized to gov.br');
                    });
                });
            });

            await allure.step('Verify that single-label TLDs such as br and com are rejected', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('br');
                const notificationText = await allowlistPage.getNotificationText();
                logger.info(`[ext.allowlist.vitest]: Notification for br: ${notificationText}`);
                await allure.step('Expected Result', async () => {
                    await allure.step('An error notification occurred', async () => {
                        expect(notificationText).not.toBeNull();
                    });
                });
                await allowlistPage.closeNotification();

                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('com');
                const notificationTextCom = await allowlistPage.getNotificationText();
                logger.info(`[ext.allowlist.vitest]: Notification for com: ${notificationTextCom}`);
                await allure.step('Expected Result', async () => {
                    await allure.step('An error notification occurred', async () => {
                        expect(notificationTextCom).not.toBeNull();
                    });
                });
                await allowlistPage.closeNotification();
            });

            await allure.step('Verify that trailing-dot compound suffixes such as gov.br. are accepted '
                + 'and normalized to gov.br', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('gov.br.');
                const counts = await allowlistPage.countDomainOccurrences(['gov.br']);
                await allure.step('Expected Result', async () => {
                    await allure.step('gov.br. is accepted and normalized to gov.br', async () => {
                        expect(counts['gov.br']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: gov.br. normalized to gov.br');
                    });
                });
            });

            await allure.step('Verify that existing wildcard entries such as *.gov.br. remain accepted '
                + 'and normalized to *.gov.br', async () => {
                await allowlistPage.clearAllDomains();
                await allowlistPage.addDomains('*.gov.br.');
                const counts = await allowlistPage.countDomainOccurrences(['*.gov.br']);
                await allure.step('Expected Result', async () => {
                    await allure.step('*.gov.br. is accepted and normalized to *.gov.br', async () => {
                        expect(counts['*.gov.br']).toBe(1);
                        logger.info('[ext.allowlist.vitest]: *.gov.br. normalized to *.gov.br');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.allowlist.vitest]: Test completed: Adding https URL to allowlist stores domain only');
    }, WAIT_LONG_WAIT_MS);
});
