/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Tests of the thank-you page switches: phishing and malware protection and
 * the Block trackers toggle.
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

import { WELCOME_PAGE_URL, WELCOME_PAGE_URL_FIREFOX } from '../data/constants';
import { waitForBlockTrackersEnabled } from '../helpers/blocker-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { testForTargets } from '../helpers/test-for-targets';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerTrackingProtectionPage } from '../pages/blocker/blocker-tracking-protection-page';
import { E2ENightlyTargetId, isFirefoxTarget } from '../targets';
import { logger } from '../utils/logger';
import { clickForTarget } from '../utils/safe-click';
import {
    sleep,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_LONG_MS,
    WAIT_LONG_WAIT_MS,
    WAIT_MEDIUM_MS,
    WAIT_SHORT_MS,
} from '../utils/time-utils';
import { waitForCheckboxState } from '../utils/wait-utils';

const isFirefox = isFirefoxTarget();

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    testForTargets(
        [E2ENightlyTargetId.ChromeMv2, E2ENightlyTargetId.FirefoxMv2],
        'Phishing and malware protection is not available in the Manifest V3 build',
    )('Block phishing and malicious websites @allure.id:2858', async () => {
        if (isFirefox) {
            await allure.epic('Thank you page');
            await allure.label('tag', 'MV2');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const welcomePageUrl = isFirefox ? WELCOME_PAGE_URL_FIREFOX : WELCOME_PAGE_URL;
            const phishingSwitch = page.locator('#safebrowsingEnabledCheckbox');

            await allure.step("Turn switch 'Block phishing and malicious websites' on", async () => {
                logger.info(`[ext.thank-you-page.vitest]: Step 1: Opening ${welcomePageUrl}`);
                await page.goto(welcomePageUrl);
                await sleep(isFirefox ? WAIT_EXTRA_LONG_MS : WAIT_MEDIUM_MS);

                if (isFirefox) {
                    logger.info('[ext.thank-you-page.vitest]: Dismissing Pin extension overlay on welcome page');
                    await page.mouse.click(5, 5);
                    await sleep(WAIT_SHORT_MS);
                }

                logger.info('[ext.thank-you-page.vitest]: Turning on the Block phishing and malicious websites switch');
                await clickForTarget(page.getByText('Block phishing and malicious websites', { exact: true }));
                await sleep(WAIT_SHORT_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('The switch turned green', async () => {
                        const isOn = await phishingSwitch.isChecked();
                        logger.info(`[ext.thank-you-page.vitest]: Phishing switch on the thank-you page: ${isOn ? 'on' : 'off'}`);
                        expect(isOn).toBe(true);
                    });
                });
            });

            await allure.step("Open settings -> General and check 'Phishing and malware protection'"
                + ' option', async () => {
                logger.info('[ext.thank-you-page.vitest]: Step 2: Opening General settings');
                await optionsPage.navigateToGeneral();
                await optionsPage.waitForPhishingProtectionStored(true);
                await optionsPage.reload();

                await allure.step('Expected Result', async () => {
                    await allure.step('The switch is enabled', async () => {
                        const isEnabled = await optionsPage.isPhishingProtectionEnabled();
                        expect(isEnabled).toBe(true);
                    });
                });
            });

            await allure.step("Go back to 'Thank you' page and disable 'Block phishing and malicious"
                + " websites'", async () => {
                logger.info(`[ext.thank-you-page.vitest]: Step 3: Opening ${welcomePageUrl} and turning the switch off`);
                await page.goto(welcomePageUrl);
                await sleep(isFirefox ? WAIT_EXTRA_LONG_MS : WAIT_MEDIUM_MS);

                if (isFirefox) {
                    logger.info('[ext.thank-you-page.vitest]: Dismissing Pin extension overlay on welcome page');
                    await page.mouse.click(5, 5);
                    await sleep(WAIT_SHORT_MS);
                }

                await waitForCheckboxState(
                    phishingSwitch,
                    true,
                    WAIT_LONG_MS,
                    'Phishing and malware protection on the thank-you page',
                );

                logger.info('[ext.thank-you-page.vitest]: Turning off the Block phishing and malicious websites switch');
                await clickForTarget(page.getByText('Block phishing and malicious websites', { exact: true }));
                await sleep(WAIT_SHORT_MS);

                await optionsPage.navigateToGeneral();
                await optionsPage.waitForPhishingProtectionStored(false);
                await optionsPage.reload();

                await allure.step('Expected Result', async () => {
                    await allure.step("'Phishing and malware protection' is disabled", async () => {
                        const isEnabled = await optionsPage.isPhishingProtectionEnabled();
                        expect(isEnabled).toBe(false);
                    });
                });
            });

            await optionsPage.close();
        } else {
            await allure.epic('Thank you page');
            await allure.label('tag', 'MV2');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const phishingSwitch = page.locator('#safebrowsingEnabledCheckbox');

            await allure.step("Turn switch 'Block phishing and malicious websites' on", async () => {
                logger.info(`[ext.thank-you-page.vitest]: Step 1: Opening ${WELCOME_PAGE_URL}`);
                await page.goto(WELCOME_PAGE_URL);
                await sleep(WAIT_MEDIUM_MS);

                logger.info('[ext.thank-you-page.vitest]: Turning on the Block phishing and malicious websites switch');
                await clickForTarget(page.getByText('Block phishing and malicious websites', { exact: true }));
                await sleep(WAIT_SHORT_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('The switch turned green', async () => {
                        const isOn = await phishingSwitch.isChecked();
                        logger.info(`[ext.thank-you-page.vitest]: Phishing switch on the thank-you page: ${isOn ? 'on' : 'off'}`);
                        expect(isOn).toBe(true);
                    });
                });
            });

            await allure.step("Open settings -> General and check 'Phishing and malware protection'"
                + ' option', async () => {
                logger.info('[ext.thank-you-page.vitest]: Step 2: Opening General settings');
                await optionsPage.navigateToGeneral();
                await optionsPage.waitForPhishingProtectionStored(true);
                await optionsPage.reload();

                await allure.step('Expected Result', async () => {
                    await allure.step('The switch is enabled', async () => {
                        const isEnabled = await optionsPage.isPhishingProtectionEnabled();
                        expect(isEnabled).toBe(true);
                    });
                });
            });

            await allure.step("Go back to 'Thank you' page and disable 'Block phishing and malicious"
                + " websites'", async () => {
                logger.info(`[ext.thank-you-page.vitest]: Step 3: Opening ${WELCOME_PAGE_URL} and turning the switch off`);
                await page.goto(WELCOME_PAGE_URL);
                await sleep(WAIT_MEDIUM_MS);

                await waitForCheckboxState(
                    phishingSwitch,
                    true,
                    WAIT_LONG_MS,
                    'Phishing and malware protection on the thank-you page',
                );

                logger.info('[ext.thank-you-page.vitest]: Turning off the Block phishing and malicious websites switch');
                await clickForTarget(page.getByText('Block phishing and malicious websites', { exact: true }));
                await sleep(WAIT_SHORT_MS);

                await optionsPage.navigateToGeneral();
                await optionsPage.waitForPhishingProtectionStored(false);
                await optionsPage.reload();

                await allure.step('Expected Result', async () => {
                    await allure.step("'Phishing and malware protection' is disabled", async () => {
                        const isEnabled = await optionsPage.isPhishingProtectionEnabled();
                        expect(isEnabled).toBe(false);
                    });
                });
            });

            await optionsPage.close();
        }
    }, WAIT_LONG_WAIT_MS);

    test('Block trackers @allure.id:9291', async () => {
        if (isFirefox) {
            await allure.epic('Thank you page');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const trackingProtectionPage = new BlockerTrackingProtectionPage(page);

            await allure.step('Open welcome page and enable Block trackers', async () => {
                const welcomePageUrl = isFirefox ? WELCOME_PAGE_URL_FIREFOX : WELCOME_PAGE_URL;
                logger.info(`[ext.thank-you-page.vitest]: Step 1: Opening ${welcomePageUrl}`);
                await page.goto(welcomePageUrl);
                await sleep(isFirefox ? WAIT_EXTRA_LONG_MS : WAIT_MEDIUM_MS);

                if (isFirefox) {
                    logger.info('[ext.thank-you-page.vitest]: Dismissing Pin extension overlay on welcome page');
                    await page.mouse.click(5, 5);
                    await sleep(WAIT_SHORT_MS);
                }

                logger.info('[ext.thank-you-page.vitest]: Step 2: Turning on Block trackers switch');
                const blockTrackersToggle = page.getByText('Block trackers', { exact: true });
                await clickForTarget(blockTrackersToggle);
                await sleep(WAIT_SHORT_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('Block trackers switch is turned on', async () => {
                        logger.info('[ext.thank-you-page.vitest]: Block trackers enabled from welcome page');
                    });
                });
            });

            await allure.step('Verify Block trackers in Tracking Protection settings', async () => {
                logger.info('[ext.thank-you-page.vitest]: Step 3: Navigating to Tracking Protection tab');
                await optionsPage.navigateToStealth();
                await trackingProtectionPage.verifyPageLoaded();

                if (isFirefox) {
                    await waitForBlockTrackersEnabled(optionsPage, trackingProtectionPage);
                }

                const isEnabled = await trackingProtectionPage.isBlockTrackersEnabled();

                await allure.step('Expected Result', async () => {
                    await allure.step('Block trackers switch is turned on in settings', async () => {
                        logger.info(`[ext.thank-you-page.vitest]: Block trackers verification: ${isEnabled ? 'enabled' : 'disabled'}`);
                        expect(isEnabled).toBe(true);
                    });
                });
            });

            await optionsPage.close();
        } else {
            await allure.epic('Thank you page');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const trackingProtectionPage = new BlockerTrackingProtectionPage(page);

            await allure.step('Open welcome page and enable Block trackers', async () => {
                logger.info('[ext.thank-you-page.vitest]: Step 1: Opening https://welcome.adguard.com/v2/thankyou.html');
                await page.goto(WELCOME_PAGE_URL);
                await sleep(WAIT_MEDIUM_MS);

                logger.info('[ext.thank-you-page.vitest]: Step 2: Turning on Block trackers switch');
                const blockTrackersToggle = page.getByText('Block trackers', { exact: true });
                await clickForTarget(blockTrackersToggle);
                await sleep(WAIT_SHORT_MS);

                await allure.step('Expected Result', async () => {
                    await allure.step('Block trackers switch is turned on', async () => {
                        logger.info('[ext.thank-you-page.vitest]: Block trackers enabled from welcome page');
                    });
                });
            });

            await allure.step('Verify Block trackers in Tracking Protection settings', async () => {
                logger.info('[ext.thank-you-page.vitest]: Step 3: Navigating to Tracking Protection tab');
                await optionsPage.navigateToStealth();
                await trackingProtectionPage.verifyPageLoaded();

                const isEnabled = await trackingProtectionPage.isBlockTrackersEnabled();

                await allure.step('Expected Result', async () => {
                    await allure.step('Block trackers switch is turned on in settings', async () => {
                        logger.info(`[ext.thank-you-page.vitest]: Block trackers verification: ${isEnabled ? 'enabled' : 'disabled'}`);
                        expect(isEnabled).toBe(true);
                    });
                });
            });

            await optionsPage.close();
        }
    }, WAIT_BLOCKER_TOGGLE_MS);
});
