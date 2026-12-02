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

import fs from 'node:fs';

import * as allure from 'allure-js-commons';
import { type BrowserContext, type Page } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import { FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH, FIXTURE_DETECTOR_PAGE_URL } from '../data/constants';
import { setAllureOwner } from '../helpers/allure-owner';
import { waitForDetectorSignal } from '../helpers/filter-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { testForTargets } from '../helpers/test-for-targets';
import { setAllowUserScripts, setAllowUserScriptsOnPage } from '../helpers/user-scripts-helpers';
import { BlockerAllowlistPage } from '../pages/blocker/blocker-allowlist-page';
import { BlockerFilteringLogPage, type FilteringLogRowInfo } from '../pages/blocker/blocker-filtering-log-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerPopupPage } from '../pages/blocker/blocker-popup-page';
import { BlockerTrackingProtectionPage } from '../pages/blocker/blocker-tracking-protection-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { BrowserLeaksCanvasPage } from '../pages/common/browser-leaks-canvas-page';
import { E2ENightlyTargetId, isMv3Target } from '../targets';
import { logger } from '../utils/logger';
import {
    sleep,
    TEST_TIMEOUT_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_LONG_MS,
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

    test('Do-Not-Track and Global Privacy Control @allure.id:9352', async () => {
        await allure.epic('Tracking Protection');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);

        await allure.step('Enable Tracking Protection in settings', async () => {
            await optionsPage.navigateToStealth();
            await optionsPage.enableTrackingProtection();
            await optionsPage.enableDoNotTrack();
            logger.info('[ext.tracking-protection.vitest]: Tracking Protection enabled');
        });

        await allure.step(`Open ${FIXTURE_DETECTOR_PAGE_URL}`, async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Dnt parameter = 1 and present on the webpage', async () => {
                    const dntValue = await waitForDetectorSignal(page, 'dnt-raw', '1');
                    expect(dntValue).toBe('1');
                    logger.info(`[ext.tracking-protection.vitest]: DNT header value: ${dntValue}`);
                });
            });
        });

        await allure.step('Check the GPC signal on the detector page', async () => {
            const gpcValue = await waitForDetectorSignal(page, 'gpc-raw', '1');
            logger.info(`[ext.tracking-protection.vitest]: GPC header value: ${gpcValue}`);

            await allure.step('Expected Result', async () => {
                await allure.step('Page includes GPC signal detected message', async () => {
                    expect(gpcValue).toBe('1');
                });
            });
        });

        await optionsPage.close();
        await page.close();
    });

    testForTargets(
        [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
        'X-Client-Data is a Chrome-only header',
    )('Remove X-Client-Data header (only Chrome) @allure.id:9357', async () => {
        await allure.epic('Tracking Protection');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const trackingProtectionPage = new BlockerTrackingProtectionPage(page);

        await allure.step('Open google.com/', async () => {
            await page.goto('https://google.com/');
            await sleep(WAIT_MEDIUM_MS);
            logger.info('[ext.tracking-protection.vitest]: Opened google.com');
        });

        // A failed request rejects and fails the test: an answer without the
        // echoed headers would pass for a removed header.
        const fetchCode = `
            fetch('https://httpbingo.org/headers', {
                headers: {
                    'X-Client-Data': 'YourDataHere'
                }
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('httpbingo.org answered ' + response.status);
                }

                return response.json();
            })
            .then(data => data.headers);
        `;

        await allure.step('Open devtools (fn+f12) and enter this code in the console:\nfetch(https://httpbingo.org/headers, {   headers: {     X-Client-Data: YourDataHere   } }) .then(response => response.json()) .then(data => console.log(data)) .catch(error => console.error(Error:, error));', async () => {
            logger.info('[ext.tracking-protection.vitest]: Fetch code prepared for testing');
        });

        await allure.step('Enable Tracking Protection and Remove X-Client-Data header', async () => {
            logger.info('[ext.tracking-protection.vitest]: Enabling Tracking Protection');
            await optionsPage.navigateToStealth();
            await trackingProtectionPage.enableTrackingProtection();
            await trackingProtectionPage.enableRemoveXClientData();
            logger.info('[ext.tracking-protection.vitest]: ✓ Remove X-Client-Data header enabled');
        });

        await allure.step('Open Network tab and enter YourDataHere in the search bar.', async () => {
            await page.bringToFront();
            await page.reload();
            await sleep(WAIT_MEDIUM_MS);

            await allure.step('Expected Result', async () => {
                await allure.step('Attachment [17915]', async () => {});
                await allure.step('The header will NOT be found (removed)', async () => {
                    logger.info('[ext.tracking-protection.vitest]: Executing fetch and checking X-Client-Data header is removed');

                    const headers = await page.evaluate(fetchCode);
                    logger.info(`[ext.tracking-protection.vitest]: Headers received: ${JSON.stringify(headers)}`);

                    const hasXClientData = headers
                        && typeof headers === 'object'
                        && ('X-Client-Data' in headers || 'x-client-data' in headers);
                    expect(hasXClientData).toBe(false);
                    logger.info('[ext.tracking-protection.vitest]: ✓ X-Client-Data header is removed (checkbox enabled)');
                });
            });
        });

        await allure.step('Disable Remove X-Client-Data header and maintain the same check', async () => {
            await allure.step('Attachment [17916]', async () => {});

            await optionsPage.bringToFront();
            await trackingProtectionPage.disableRemoveXClientData();
            logger.info('[ext.tracking-protection.vitest]: ✓ Remove X-Client-Data header disabled');

            await page.bringToFront();
            await page.reload();
            await sleep(WAIT_MEDIUM_MS);

            await allure.step('Expected Result', async () => {
                await allure.step('YourDataHere search will find the header', async () => {
                    logger.info('[ext.tracking-protection.vitest]: Executing fetch and checking X-Client-Data header is present');

                    const headers = await page.evaluate(fetchCode);
                    logger.info(`[ext.tracking-protection.vitest]: Headers received after disabling removal: ${JSON.stringify(headers)}`);

                    const hasXClientData = headers
                        && typeof headers === 'object'
                        && ('X-Client-Data' in headers || 'x-client-data' in headers);
                    expect(hasXClientData).toBe(true);
                    logger.info('[ext.tracking-protection.vitest]: ✓ X-Client-Data header is present (checkbox disabled)');
                });
            });
        });

        await optionsPage.close();
        await page.close();
    });

    testForTargets(
        [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
        'browserleaks.com computes the canvas hash inside an about:blank iframe that no content '
        + 'script patches in Firefox, so the signature never changes',
    )('Fingerprint protection @allure.id:13889', async () => {
        await setAllureOwner();
        await allure.epic('Tracking Protection');
        await allure.label('tag', 'both');

        const fingerprintDescription = 'Prevents websites from identifying your browser and device by '
            + 'slightly changing hidden images';

        const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
        await optionsPage.goto();
        const canvasPage = await BrowserLeaksCanvasPage.create(context);
        const userRulesPage = new BlockerUserRulesPage(optionsPage.getPage());
        const allowlistPage = new BlockerAllowlistPage(optionsPage.getPage());
        let popupPage: BlockerPopupPage | undefined;
        let originalSignature = '';
        let protectedSignature = '';
        let exportedSettingsPath = '';

        await allure.step('Toggle availability', async () => {
            await allure.step('Go to Settings → Tracking protection → General.', async () => {
                await optionsPage.navigateToStealth();
                await allure.step('Expected Result', async () => {
                    await allure.step('"Block fingerprinting" is shown with the description "Prevents websites from '
                        + 'identifying your browser and device by slightly changing hidden images".', async () => {
                        expect(await optionsPage.isBlockFingerprintingToggleVisible(fingerprintDescription)).toBe(true);
                    });
                });
            });

            await allure.step('Check the Block fingerprinting checkbox.', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('The checkbox is off and disabled.', async () => {
                        expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(false);
                        expect(await optionsPage.isBlockFingerprintingCheckboxDisabled()).toBe(true);
                    });
                });
            });

            await allure.step('Turn on Tracking protection.', async () => {
                await optionsPage.enableTrackingProtection();
                await allure.step('Expected Result', async () => {
                    await allure.step('The Block fingerprinting checkbox becomes clickable and remains '
                        + 'off.', async () => {
                        expect(await optionsPage.isBlockFingerprintingCheckboxDisabled()).toBe(false);
                        expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(false);
                    });
                });
            });
        });

        await allure.step('Canvas protection', async () => {
            await allure.step('Open https://browserleaks.com/canvas and note the canvas signature.', async () => {
                await canvasPage.goto();
                originalSignature = await canvasPage.getSignature();
                await allure.step('Expected Result', async () => {
                    await allure.step('The page shows the canvas signature; this is the original '
                        + 'signature.', async () => {
                        expect(originalSignature).toMatch(BrowserLeaksCanvasPage.SIGNATURE_PATTERN);
                    });
                });
            });

            await allure.step('Go to Settings → Tracking protection and turn on Block fingerprinting.', async () => {
                await optionsPage.navigateToStealth();
                await optionsPage.enableBlockFingerprinting();
                await optionsPage.waitForBlockFingerprintingState(true);
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                protectedSignature = await canvasPage.getSignature();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(protectedSignature).not.toBe(originalSignature);
                    });
                });
            });

            await allure.step('Reload the page several times in a row, including a hard reload (Ctrl+Shift+R / '
                + 'Cmd+Shift+R).', async () => {
                const signatures: string[] = [];
                for (let reload = 0; reload < 3; reload += 1) {
                    await canvasPage.reload();
                    signatures.push(await canvasPage.getSignature());
                }
                await canvasPage.hardReload();
                signatures.push(await canvasPage.getSignature());
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature stays the same on every reload.', async () => {
                        signatures.forEach((signature) => {
                            expect(signature).toBe(protectedSignature);
                        });
                    });
                });
            });

            await allure.step('Go to Settings → Tracking protection and turn off Block fingerprinting.', async () => {
                await optionsPage.navigateToStealth();
                await optionsPage.disableBlockFingerprinting();
                await optionsPage.waitForBlockFingerprintingState(false);
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Tracking protection and turn on Block fingerprinting.', async () => {
                await optionsPage.navigateToStealth();
                await optionsPage.enableBlockFingerprinting();
                await optionsPage.waitForBlockFingerprintingState(true);
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the protected signature from step 3.', async () => {
                        expect(await canvasPage.getSignature()).toBe(protectedSignature);
                    });
                });
            });
        });

        await allure.step('Pause and Tracking protection off', async () => {
            await allure.step('Open the AdGuard popup and pause protection.', async () => {
                popupPage = await BlockerPopupPage.create(context, extensionId);
                await popupPage.disableProtection();
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Open the AdGuard popup and resume protection.', async () => {
                await popupPage!.enableProtection();
                await popupPage!.close();
                popupPage = undefined;
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Tracking protection and turn off Tracking protection.', async () => {
                await optionsPage.navigateToStealth();
                await optionsPage.disableTrackingProtection();
                await sleep(WAIT_LONG_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Tracking protection and turn on Tracking protection.', async () => {
                await optionsPage.enableTrackingProtection();
                await sleep(WAIT_LONG_MS);
                await allure.step('Expected Result', async () => {
                    await allure.step('Block fingerprinting is still on.', async () => {
                        expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(true);
                    });
                });
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                    });
                });
            });
        });

        await allure.step('Export and import', async () => {
            await allure.step('With Block fingerprinting on, go to Settings → General and click Export '
                + 'settings.', async () => {
                await optionsPage.navigateToGeneral();
                exportedSettingsPath = await optionsPage.exportSettings();
                await allure.step('Expected Result', async () => {
                    await allure.step('The exported file contains "stealth-block-fingerprinting": true.', async () => {
                        const exported = JSON.parse(fs.readFileSync(exportedSettingsPath, 'utf8')) as {
                            stealth: Record<string, unknown>;
                        };
                        expect(exported.stealth['stealth-block-fingerprinting']).toBe(true);
                    });
                });
            });

            await allure.step('Go to Settings → Additional settings, click Reset settings and confirm the '
                + 'reset.', async () => {
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.openResetSettingsModal();
                await optionsPage.confirmResetSettings();
                await optionsPage.navigateToStealth();
                await optionsPage.waitForBlockFingerprintingState(false);
                await allure.step('Expected Result', async () => {
                    await allure.step('Block fingerprinting is off.', async () => {
                        expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(false);
                    });
                });
            });

            await allure.step('Go to Settings → General and import the exported file.', async () => {
                await optionsPage.navigateToGeneral();
                await optionsPage.importSettings(exportedSettingsPath);
                await optionsPage.navigateToStealth();
                await optionsPage.waitForBlockFingerprintingState(true);
                await allure.step('Expected Result', async () => {
                    await allure.step('Block fingerprinting is on.', async () => {
                        expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(true);
                    });
                });
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                    });
                });
            });
        });

        await allure.step('Exceptions', async () => {
            const setUserRules = async (rules: string | string[]): Promise<void> => {
                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules(rules);
                await sleep(WAIT_STANDARD_MS);
            };

            await allure.step('Go to Settings → User rules and add '
                + '@@||browserleaks.com^$stealth=fingerprinting.', async () => {
                await setUserRules('@@||browserleaks.com^$stealth=fingerprinting');
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → User rules and replace the rule with '
                + '@@||browserleaks.com^$stealth.', async () => {
                await setUserRules('@@||browserleaks.com^$stealth');
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → User rules and replace the rule with '
                + '@@||browserleaks.com^$stealth=referrer.', async () => {
                await setUserRules('@@||browserleaks.com^$stealth=referrer');
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → User rules and replace the rule with '
                + '@@||browserleaks.com^$document.', async () => {
                await setUserRules('@@||browserleaks.com^$document');
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → User rules and replace the rule with '
                + '@@||browserleaks.com^$stealth=fingerprinting and '
                + '@@||browserleaks.com^$stealth=fingerprinting,badfilter.', async () => {
                await setUserRules([
                    '@@||browserleaks.com^$stealth=fingerprinting',
                    '@@||browserleaks.com^$stealth=fingerprinting,badfilter',
                ]);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → User rules and remove the rules.', async () => {
                await optionsPage.navigateToUserFilter();
                await userRulesPage.clearAllRules();
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Go to Settings → Allowlist, add browserleaks.com and save.', async () => {
                await optionsPage.navigateToAllowlist();
                await allowlistPage.addDomains('browserleaks.com');
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Additional settings, turn on Invert allowlist and confirm the '
                + 'change.', async () => {
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.enableInvertedAllowlist();
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Allowlist, remove browserleaks.com and keep Invert allowlist '
                + 'on.', async () => {
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.disableInvertedAllowlist();
                await sleep(WAIT_STANDARD_MS);
                await optionsPage.navigateToAllowlist();
                await allowlistPage.clearAllDomains();
                await sleep(WAIT_STANDARD_MS);
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.enableInvertedAllowlist();
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Allowlist, add *.browserleaks.com and save.', async () => {
                await optionsPage.navigateToAllowlist();
                await allowlistPage.addDomains('*.browserleaks.com');
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature equals the original.', async () => {
                        expect(await canvasPage.getSignature()).toBe(originalSignature);
                    });
                });
            });

            await allure.step('Go to Settings → Allowlist, remove *.browserleaks.com and save.', async () => {
                await optionsPage.navigateToAllowlist();
                await allowlistPage.clearAllDomains();
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Go to Settings → Additional settings and turn off Invert allowlist.', async () => {
                await optionsPage.navigateToMiscellaneous();
                await optionsPage.disableInvertedAllowlist();
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await allure.step('Expected Result', async () => {
                    await allure.step('The signature differs from the original.', async () => {
                        expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                    });
                });
            });
        });

        await allure.step('Filtering log', async () => {
            let filteringLogPage: BlockerFilteringLogPage | undefined;

            /**
             * Wait for the canvas document row matched by the given user rule.
             *
             * @param rule User rule the row must show
             *
             * @returns Displayed log rows once the match appears
             */
            const waitForCanvasRow = async (rule: string): Promise<FilteringLogRowInfo[]> => filteringLogPage!
                .waitForDisplayedRows(
                    (displayedRows) => displayedRows.some((row) => (
                        row.url.includes('browserleaks.com/canvas') && row.rule === rule
                    )),
                    WAIT_EXTENSION_LOAD_MS,
                );

            /**
             * Find the canvas document row matched by the given user rule.
             *
             * @param rows Displayed log rows
             * @param rule User rule the row must show
             *
             * @returns The matching row, or undefined when it is absent
             */
            const findCanvasRow = (rows: FilteringLogRowInfo[], rule: string) => rows.find((row) => (
                row.url.includes('browserleaks.com/canvas') && row.rule === rule
            ));

            await allure.step('Go to Settings → User rules and add '
                + '@@||browserleaks.com^$stealth=fingerprinting.', async () => {
                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules('@@||browserleaks.com^$stealth=fingerprinting');
                await sleep(WAIT_STANDARD_MS);
            });

            await allure.step('Go to Settings → Additional settings and click Open filtering log.', async () => {
                await optionsPage.navigateToMiscellaneous();
                const logPage = await optionsPage.clickOpenFilteringLog(context);
                filteringLogPage = new BlockerFilteringLogPage(logPage);
                await filteringLogPage.waitForLogEntries(WAIT_EXTENSION_LOAD_MS);
                await filteringLogPage.selectSourceTab(
                    (await canvasPage.getPage().title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
                );
                await filteringLogPage.selectFilterTag('Allowed');
                await filteringLogPage.clearLog();
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await filteringLogPage!.refresh();
                const rows = await waitForCanvasRow('@@||browserleaks.com^$stealth=fingerprinting');
                await allure.step('Expected Result', async () => {
                    await allure.step('The document request is a green "Processed" row under "Allowed", matched by the '
                        + 'user rule.', async () => {
                        const row = findCanvasRow(rows, '@@||browserleaks.com^$stealth=fingerprinting');
                        expect(row, `Displayed rows: ${JSON.stringify(rows)}`).toBeDefined();
                        expect(row?.status).toBe('allowed-stealth');
                    });
                });
            });

            await allure.step('Go to Settings → User rules and replace the rule with '
                + '@@||browserleaks.com^$stealth.', async () => {
                await optionsPage.navigateToUserFilter();
                await userRulesPage.addRules('@@||browserleaks.com^$stealth');
                await sleep(WAIT_STANDARD_MS);
                await filteringLogPage!.clearLog();
            });

            await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                await canvasPage.reload();
                await filteringLogPage!.refresh();
                const rows = await waitForCanvasRow('@@||browserleaks.com^$stealth');
                await allure.step('Expected Result', async () => {
                    await allure.step('The document request is a green "Processed" row under "Allowed", matched by the '
                        + 'user rule.', async () => {
                        const row = findCanvasRow(rows, '@@||browserleaks.com^$stealth');
                        expect(row, `Displayed rows: ${JSON.stringify(rows)}`).toBeDefined();
                        expect(row?.status).toBe('allowed-stealth');
                    });
                });
            });

            await allure.step('Go to Settings → User rules and remove the rule.', async () => {
                await optionsPage.navigateToUserFilter();
                await userRulesPage.clearAllRules();
                await allure.step('Expected Result', async () => {
                    await allure.step('No user rules are left.', async () => {
                        expect(await userRulesPage.isEmptyState()).toBe(true);
                    });
                });
            });

            await filteringLogPage?.close();
        });

        if (isMv3) {
            const fingerprintWarning = 'Enable Allow user scripts in your browser’s extension settings';

            await allure.step('Chrome MV3: user scripts warning', async () => {
                await allure.step('Go to Settings → Tracking protection and turn off Block '
                    + 'fingerprinting.', async () => {
                    // The options page checks the permission again when its tab regains
                    // the focus, so the tab has to hold the focus before the extension
                    // details page takes it, and to get it back afterwards.
                    await optionsPage.bringToFront();
                    await optionsPage.navigateToStealth();
                    await optionsPage.disableBlockFingerprinting();
                    await optionsPage.waitForBlockFingerprintingState(false);
                    await allure.step('Expected Result', async () => {
                        await allure.step('The checkbox is off.', async () => {
                            expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(false);
                        });
                    });
                });
                await allure.step('Go to the extension details page and turn off Allow user scripts.', async () => {
                    await setAllowUserScripts(context, extensionId, false);
                    await allure.step('Expected Result', async () => {
                        await allure.step('The permission is off.', async () => {});
                    });
                });
                await allure.step('Return to the options page and turn on Block fingerprinting.', async () => {
                    await optionsPage.bringToFront();
                    await optionsPage.navigateToStealth();
                    await optionsPage.enableBlockFingerprinting();
                    await optionsPage.waitForBlockFingerprintingState(true);
                    await allure.step('Expected Result', async () => {
                        await allure.step('The checkbox is on.', async () => {
                            expect(await optionsPage.isBlockFingerprintingEnabled()).toBe(true);
                        });
                    });
                });
                await allure.step('Check the area under the toggle.', async () => {
                    await allure.step('Expected Result', async () => {
                        await allure.step('A warning is shown: "Enable Allow user scripts in your browser’s '
                            + 'extension settings" with a link to the extension settings.', async () => {
                            expect(await optionsPage.isBlockFingerprintingWarningVisible()).toBe(true);
                            expect(await optionsPage.getBlockFingerprintingWarningText()).toContain(fingerprintWarning);
                            expect(await optionsPage.isBlockFingerprintingWarningLinkVisible()).toBe(true);
                        });
                    });
                });
                await allure.step('Open https://browserleaks.com/canvas.', async () => {
                    await canvasPage.reload();
                    await allure.step('Expected Result', async () => {
                        await allure.step('The signature equals the original.', async () => {
                            expect(await canvasPage.getSignature()).toBe(originalSignature);
                        });
                    });
                });
                let detailsPage: Page | undefined;
                await allure.step('Return to the options page and open the link in the warning.', async () => {
                    await optionsPage.bringToFront();
                    detailsPage = await optionsPage.clickBlockFingerprintingWarningLink(context);
                    expect(detailsPage.url()).toContain(`chrome://extensions/?id=${extensionId}`);
                });
                await allure.step('Turn on Allow user scripts.', async () => {
                    await setAllowUserScriptsOnPage(detailsPage!, true);
                    await detailsPage!.close();
                    await allure.step('Expected Result', async () => {
                        await allure.step('The permission is on.', async () => {});
                    });
                });
                await allure.step('Return to the options page.', async () => {
                    await optionsPage.bringToFront();
                    await optionsPage.waitForBlockFingerprintingWarningHidden(WAIT_EXTRA_LONG_MS);
                    await allure.step('Expected Result', async () => {
                        await allure.step('The warning disappears without toggling Block fingerprinting '
                            + 'again.', async () => {
                            expect(await optionsPage.isBlockFingerprintingWarningVisible()).toBe(false);
                        });
                    });
                });
                await allure.step('Reload https://browserleaks.com/canvas.', async () => {
                    await canvasPage.reload();
                    await allure.step('Expected Result', async () => {
                        await allure.step('The signature differs from the original.', async () => {
                            expect(await canvasPage.getSignature()).not.toBe(originalSignature);
                        });
                    });
                });
            });
        }

        await optionsPage.close();
        await canvasPage.close();
    }, TEST_TIMEOUT_MS);

    test('Remove tracking parameters @allure.id:2956', async () => {
        await allure.epic('Tracking Protection');
        await allure.label('tag', 'both');

        const trackedUrl = 'http://example.org/?utm_source=privet';

        const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);

        await allure.step('Go to Settings → Tracking protection and turn on Tracking protection, so the option becomes '
            + 'available.', async () => {
            await optionsPage.navigateToStealth();
            await optionsPage.enableTrackingProtectionAndWaitForEngine();
        });

        await allure.step('With "Remove tracking parameters from URLs" off, open '
            + 'http://example.org/?utm_source=privet.', async () => {
            const testPage = await context.newPage();
            await testPage.goto(trackedUrl);
            await allure.step('Expected Result', async () => {
                await allure.step('The option is off and the utm_source parameter is kept.', async () => {
                    expect(await optionsPage.isRemoveTrackingParametersEnabled()).toBe(false);
                    expect(new URL(testPage.url()).searchParams.get('utm_source')).toBe('privet');
                });
            });
            await testPage.close();
        });

        await allure.step('Turn on "Remove tracking parameters from URLs".', async () => {
            await optionsPage.enableRemoveTrackingParameters();
            await allure.step('Expected Result', async () => {
                await allure.step('The option is on.', async () => {
                    expect(await optionsPage.isRemoveTrackingParametersEnabled()).toBe(true);
                });
            });
        });

        await allure.step('Open http://example.org/?utm_source=privet.', async () => {
            const testPage = await context.newPage();
            await testPage.goto(trackedUrl);
            await allure.step('Expected Result', async () => {
                await allure.step('The utm_source parameter is cut off: the address is example.org/.', async () => {
                    const url = new URL(testPage.url());
                    expect(url.searchParams.has('utm_source')).toBe(false);
                    expect(url.hostname).toBe('example.org');
                    expect(url.pathname).toBe('/');
                });
            });
            await testPage.close();
        });

        await optionsPage.close();
    }, TEST_TIMEOUT_MS);
});
