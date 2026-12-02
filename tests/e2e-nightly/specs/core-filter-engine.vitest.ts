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

import { BLOCKER_STARTUP_MAX_ATTEMPTS, POPUP_GREEN_STATUS_COLOR } from '../data/constants';
import { FILTER_TEST_CASE_IDS, testFailData } from '../data/filter-test-cases';
import { setAllureOwner } from '../helpers/allure-owner';
import {
    addTestCaseRulesToUserRules,
    disableAllFilters,
    enableDefaultFilters,
    runFilterTestCase,
    subscribeToFilter,
} from '../helpers/filter-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import {
    type StealthRulesScenario,
    enableCanvasProtection,
    resetStealthRulesState,
    verifyStealthRulesCases,
} from '../helpers/stealth-rules-helpers';
import { testForTargets } from '../helpers/test-for-targets';
import { BlockerAllowlistPage } from '../pages/blocker/blocker-allowlist-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerPopupPage } from '../pages/blocker/blocker-popup-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { AdguardTestCases } from '../pages/common/adguard-test-cases';
import { AdguardTestPage } from '../pages/common/adguard-test-page';
import { StealthRulesTestPage } from '../pages/common/stealth-rules-test-page';
import {
    E2ENightlyTargetId,
    isFirefoxTarget,
    isMv3Target,
} from '../targets';
import { logger } from '../utils/logger';
import {
    sleep,
    TEST_TIMEOUT_MS,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_LONG_WAIT_MS,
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

    test('Connect function validation @allure.id:12139', async () => {
        await setAllureOwner();
        await allure.epic('02 Core Filter Engine');
        await allure.feature('Functional tests');
        await allure.label('tag', 'both');

        const popupPage = await BlockerPopupPage.create(context, extensionId);
        const testPage = new AdguardTestPage(await context.newPage());
        let isRunningAtStart = false;
        let isRunningAfterDisable = true;
        let isRunningAfterEnable = false;

        await allure.step('Check the Extension status after installation', async () => {
            await allure.step('Go to https://adguard.com/en/test.html and check status', async () => {
                if (isMv3) {
                    isRunningAtStart = await testPage.waitForBlockerStatus(true, BLOCKER_STARTUP_MAX_ATTEMPTS);
                } else {
                    isRunningAtStart = await testPage.waitForBlockerStatus(true);
                }
                expect(isRunningAtStart).toBe(true);
                logger.info(`[ext.core-filter-engine.vitest]: Initial AdBlocker state: running=${isRunningAtStart}`);
            });
        });

        await allure.step('Check the extension status after disabling', async () => {
            await allure.step('Disable the extension', async () => {
                await popupPage.bringToFront();
                await popupPage.disableProtection();
            });
            await allure.step('Go to https://adguard.com/en/test.html and check status', async () => {
                const isNotRunning = await testPage.waitForBlockerStatus(false);
                expect(isNotRunning).toBe(true);
                isRunningAfterDisable = !isNotRunning;
                logger.info(`[ext.core-filter-engine.vitest]: AdBlocker state after disabling: running=${isRunningAfterDisable}`);
            });
        });

        await allure.step('Enable the extension again', async () => {
            await allure.step('Enable the extension', async () => {
                await popupPage.bringToFront();
                await popupPage.enableProtection();
            });
            await allure.step('Go to https://adguard.com/en/test.html and check status', async () => {
                isRunningAfterEnable = await testPage.waitForBlockerStatus(true);
                expect(isRunningAfterEnable).toBe(true);
                logger.info(`[ext.core-filter-engine.vitest]: AdBlocker state after enabling: running=${isRunningAfterEnable}`);
            });
        });

        await allure.step('Check that extension works correct', async () => {
            await allure.step('Status of 1 step should not be equal to step 2', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('True', async () => {
                        expect(isRunningAfterDisable).not.toBe(isRunningAtStart);
                    });
                });
            });
            await allure.step('Status of 1 step should be equal to step 3', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('True', async () => {
                        expect(isRunningAfterEnable).toBe(isRunningAtStart);
                    });
                });
            });
        });

        await testPage.close();
        await popupPage.close();
    });

    test('Unavailable AdGuard extension on specific pages @allure.id:2886', async () => {
        await allure.epic('02 Core Filter Engine');
        await allure.feature('Specific pages and exceptions');
        await allure.label('tag', 'both');

        const popupPage = await BlockerPopupPage.create(context, extensionId);
        const testPage = await context.newPage();

        try {
            await allure.step('Open https://example.com/', async () => {
                await testPage.goto('https://example.com/', { waitUntil: 'domcontentloaded' });
                await testPage.bringToFront();
                await sleep(WAIT_STANDARD_MS);
                logger.info(`[ext.core-filter-engine.vitest]: Opened ${testPage.url()}`);

                await allure.step('Expected Result', async () => {
                    await allure.step('Extension icon on browser toolbar is green', async () => {
                        const title = await popupPage.waitForToolbarActionTitle('example.com', 'Protection enabled');
                        logger.info(`[ext.core-filter-engine.vitest]: Toolbar action title for example.com: ${title}`);
                        expect(title).toContain('Protection enabled');
                    });
                });
            });

            await allure.step('Open new tab and click on AdGuard extension icon', async () => {
                const newTab = await context.newPage();
                try {
                    await newTab.bringToFront();
                    await sleep(WAIT_STANDARD_MS);
                    logger.info(`[ext.core-filter-engine.vitest]: Opened a new tab: ${newTab.url()}`);

                    const sitePopupPage = await popupPage.openForTab(extensionId, 'about:blank');
                    try {
                        await sitePopupPage.waitForCurrentSite('about:blank');
                        await sleep(WAIT_STANDARD_MS);
                        logger.info('[ext.core-filter-engine.vitest]: Extension popup opened for the new tab');

                        await allure.step('Expected Result', async () => {
                            await allure.step('Extension icon on browser toolbar is green', async () => {
                                const title = await sitePopupPage.waitForToolbarActionTitle(
                                    'about:blank',
                                    'Protection enabled',
                                );
                                logger.info(`[ext.core-filter-engine.vitest]: Toolbar action title for the new tab: ${title}`);
                                expect(title).toContain('Protection enabled');
                            });
                            await allure.step('Extension menu background color is green', async () => {
                                const statusIconColor = await sitePopupPage.getStatusIconColor();
                                logger.info(`[ext.core-filter-engine.vitest]: Popup status icon color: ${statusIconColor}`);
                                expect(statusIconColor).toBe(POPUP_GREEN_STATUS_COLOR);
                            });
                            await allure.step('All buttons are inactive except for Open filtering log', async () => {
                                const actions = await sitePopupPage.getActionStates();
                                logger.info(`[ext.core-filter-engine.vitest]: Popup actions: ${JSON.stringify(actions)}`);
                                const enabledActions = actions
                                    .filter((action) => !action.disabled)
                                    .map((action) => action.name);
                                expect(actions.length).toBeGreaterThan(0);
                                expect(enabledActions).toEqual(['Open filtering log']);
                            });
                        });
                    } finally {
                        await sitePopupPage.close();
                    }
                } finally {
                    await newTab.close();
                }
            });
        } finally {
            await popupPage.close();
            await testPage.close();
        }
    }, WAIT_LONG_WAIT_MS);

    testForTargets(
        [E2ENightlyTargetId.ChromeMv3],
        'The scenario is written for the Manifest V3 build only',
    )('Check that all filters turned off after the extension turned off @allure.id:10007', async () => {
        await setAllureOwner();
        await allure.epic('02 Core Filter Engine');
        await allure.feature('Functional tests');
        await allure.label('tag', 'MV3');

        const popupPage = await BlockerPopupPage.create(context, extensionId);

        const serviceWorker = context.serviceWorkers()[0];
        expect(serviceWorker, 'Service worker must be running').toBeDefined();

        await allure.step('Turn on all filters', async () => {
            await enableDefaultFilters(context, extensionId);

            const getEnabledRulesets = () => serviceWorker!.evaluate(
                async () => chrome.declarativeNetRequest.getEnabledRulesets(),
            );
            const enableStart = Date.now();
            let rulesetsReady = false;
            while (Date.now() - enableStart < WAIT_BLOCKER_TOGGLE_MS) {
                const rulesets = await getEnabledRulesets();
                if (rulesets.length > 0) {
                    rulesetsReady = true;
                    break;
                }
                await sleep(WAIT_SHORT_MS);
            }
            logger.info(`[ext.core-filter-engine.vitest]: DNR rulesets registered in ${Date.now() - enableStart}ms`);
            expect(rulesetsReady).toBe(true);
        });

        const setupPage = await context.newPage();
        const setupOptionsPage = new BlockerOptionsPage(setupPage, extensionId);
        const setupUserRulesPage = new BlockerUserRulesPage(setupPage);
        const setupAllowlistPage = new BlockerAllowlistPage(setupPage);
        await setupOptionsPage.navigateToUserFilter();
        await setupUserRulesPage.verifyPageLoaded();
        await setupUserRulesPage.addRules('||example.com^$document');
        await setupOptionsPage.navigateToAllowlist();
        await setupAllowlistPage.verifyPageLoaded();
        await setupAllowlistPage.addDomains('example.com');
        await sleep(WAIT_STANDARD_MS);
        await setupPage.close();
        logger.info('[ext.core-filter-engine.vitest]: User rule and allowlist domain added to populate dynamic and session rules');

        await allure.step('Open service worker', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Service worker is opened', async () => {
                    logger.info(`[ext.core-filter-engine.vitest]: Service worker URL: ${serviceWorker!.url()}`);
                });
            });
        });

        await allure.step('Paste chrome.declarativeNetRequest.getDynamicRules().then(console.log)', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Result shouldnt be empty', async () => {
                    const dynamicRules = await serviceWorker!.evaluate(
                        async () => chrome.declarativeNetRequest.getDynamicRules(),
                    );
                    logger.info(`[ext.core-filter-engine.vitest]: Dynamic rules count (enabled): ${dynamicRules.length}`);
                    expect(dynamicRules.length).toBeGreaterThan(0);
                });
            });
        });

        await allure.step('Paste chrome.declarativeNetRequest.getSessionRules().then(console.log)', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Result shouldnt be empty', async () => {
                    const sessionRules = await serviceWorker!.evaluate(
                        async () => chrome.declarativeNetRequest.getSessionRules(),
                    );
                    logger.info(`[ext.core-filter-engine.vitest]: Session rules count (enabled): ${sessionRules.length}`);
                    expect(sessionRules.length).toBeGreaterThan(0);
                });
            });
        });

        await allure.step('Paste chrome.declarativeNetRequest.getEnabledRulesets().then(console.log)', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Result shouldnt be empty', async () => {
                    const enabledRulesets = await serviceWorker!.evaluate(
                        async () => chrome.declarativeNetRequest.getEnabledRulesets(),
                    );
                    logger.info(`[ext.core-filter-engine.vitest]: Enabled rulesets (enabled): ${JSON.stringify(enabledRulesets)}`);
                    expect(enabledRulesets.length).toBeGreaterThan(0);
                });
            });
        });

        await allure.step('Turn off the extension in the popup and repeat steps 3 - 5', async () => {
            await popupPage.bringToFront();

            if (await popupPage.isProtectionEnabled()) {
                await popupPage.protectionToggle.click();
            }

            const getDnrState = () => Promise.all([
                serviceWorker!.evaluate(async () => chrome.declarativeNetRequest.getDynamicRules()),
                serviceWorker!.evaluate(async () => chrome.declarativeNetRequest.getSessionRules()),
                serviceWorker!.evaluate(async () => chrome.declarativeNetRequest.getEnabledRulesets()),
            ]);
            const disableStart = Date.now();
            let rulesCleared = false;
            while (Date.now() - disableStart < WAIT_BLOCKER_TOGGLE_MS) {
                try {
                    const [dynamicRules, sessionRules, enabledRulesets] = await getDnrState();
                    if (dynamicRules.length === 0
                        && sessionRules.length === 0
                        && enabledRulesets.length === 0) {
                        rulesCleared = true;
                        break;
                    }
                } catch (e) {
                    logger.warn(`[ext.core-filter-engine.vitest]: DNR state check failed, retrying: ${(e as Error).message}`);
                }
                await sleep(WAIT_SHORT_MS);
            }
            logger.info(`[ext.core-filter-engine.vitest]: DNR rules cleared in ${Date.now() - disableStart}ms`);
            expect(rulesCleared).toBe(true);

            await allure.step('Expected Result', async () => {
                await allure.step('Result should be empty', async () => {
                    const dynamicRulesAfter = await serviceWorker!.evaluate(
                        async () => chrome.declarativeNetRequest.getDynamicRules(),
                    );
                    logger.info(`[ext.core-filter-engine.vitest]: Dynamic rules count (disabled): ${dynamicRulesAfter.length}`);
                    expect(dynamicRulesAfter.length).toBe(0);

                    const sessionRulesAfter = await serviceWorker!.evaluate(
                        async () => chrome.declarativeNetRequest.getSessionRules(),
                    );
                    logger.info(`[ext.core-filter-engine.vitest]: Session rules count (disabled): ${sessionRulesAfter.length}`);
                    expect(sessionRulesAfter.length).toBe(0);

                    const enabledRulesetsAfter = await serviceWorker!.evaluate(
                        async () => chrome.declarativeNetRequest.getEnabledRulesets(),
                    );
                    logger.info(`[ext.core-filter-engine.vitest]: Enabled rulesets (disabled): ${JSON.stringify(enabledRulesetsAfter)}`);
                    expect(enabledRulesetsAfter.length).toBe(0);
                });
            });
        });

        await popupPage.close();
    });

    describe('Testcases work correctly @allure.id:9318', () => {
        const runFilterCase = async (testCaseName: string): Promise<void> => {
            await allure.epic('Core Filter Engine');
            await allure.allureId(FILTER_TEST_CASE_IDS[testCaseName] ?? '');
            await allure.displayName(testCaseName);
            if (isMv3) {
                await allure.label('tag', testCaseName === '$permissions rules test for MV3' ? 'MV3' : 'both');
            } else {
                await allure.label('tag', 'both');
            }

            await allure.step('Turn off all filters', async () => {
                await disableAllFilters(context, extensionId);
            });

            const testCasesPage = new AdguardTestCases(await context.newPage());

            if (isFirefox) {
                await allure.step(`Add ${testCaseName} rules to user rules`, async () => {
                    await addTestCaseRulesToUserRules(context, extensionId, testCasesPage, testCaseName);
                });
            } else {
                await allure.step(`Subscribe to ${testCaseName} filter`, async () => {
                    await subscribeToFilter(context, testCasesPage, testCaseName);
                });
            }

            await allure.step(`Start test and verify results for ${testCaseName}`, async () => {
                const results = await runFilterTestCase(context, testCasesPage, testCaseName, testFailData);

                await allure.step('Test Results', async () => {
                    await allure.step(`Passed: ${results.passed}`, async () => {});
                    await allure.step(`Failed: ${results.failed}`, async () => {});
                    await allure.step(`Total: ${results.total}`, async () => {});
                    await allure.step(`Expected failures: [${results.expectedFailures.join(', ')}]`, async () => {});
                    await allure.step(`Actual failures: [${results.actualFailures.join(', ')}]`, async () => {});
                    await allure.step(`Attempts: ${results.attempts}`, async () => {});
                });

                expect(parseInt(results.total, 10), 'QUnit must report the tests it ran').toBeGreaterThan(0);
                expect(
                    results.failedTests,
                    'Every failed QUnit test must be a numbered test case',
                ).toBe(results.actualFailures.length);
                expect(
                    results.unexpectedFailures.length,
                    `Unexpected test failures: [${results.unexpectedFailures.join(', ')}]`,
                ).toBe(0);
                expect(
                    results.missingExpectedFailures.length,
                    `Expected failures not seen (test fixed?): [${results.missingExpectedFailures.join(', ')}]`,
                ).toBe(0);
            });

            await testCasesPage.close();
        };

        test('Filter: Element hiding rules', async () => {
            await runFilterCase('Element hiding rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: Generic hide rules', async () => {
            await runFilterCase('Generic hide rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: CSS rules', async () => {
            await runFilterCase('CSS rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: Extended CSS rules', async () => {
            await runFilterCase('Extended CSS rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: Extended CSS rules injection into iframe created with js', async () => {
            await runFilterCase('Extended CSS rules injection into iframe created with js');
        }, TEST_TIMEOUT_MS);

        test('Filter: $important rules', async () => {
            await runFilterCase('$important rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $important rule vs $urlblock exception', async () => {
            await runFilterCase('$important rule vs $urlblock exception');
        }, TEST_TIMEOUT_MS);

        test('Filter: $replace rule vs $content exception', async () => {
            await runFilterCase('$replace rule vs $content exception');
        }, TEST_TIMEOUT_MS);

        test('Filter: $csp rules', async () => {
            await runFilterCase('$csp rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $csp global exception test', async () => {
            await runFilterCase('$csp global exception test');
        }, TEST_TIMEOUT_MS);

        test('Filter: Websocket blocking', async () => {
            await runFilterCase('Websocket blocking');
        }, TEST_TIMEOUT_MS);

        test('Filter: Script rules', async () => {
            await runFilterCase('Script rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: Scriptlet rules', async () => {
            await runFilterCase('Scriptlet rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $badfilter rules', async () => {
            await runFilterCase('$badfilter rules');
        }, TEST_TIMEOUT_MS);

        testForTargets(
            [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
            'The extension redirects the fixture scripts of the test page to noop resources on Firefox, '
        + 'which stalls the page before QUnit can produce results',
        )('Filter: $redirect rules', async () => {
            await runFilterCase('$redirect rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $specifichide rules', async () => {
            await runFilterCase('$specifichide rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $removeheader rules', async () => {
            await runFilterCase('$removeheader rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $ping, $websocket, $xmlhttprequest rules', async () => {
            await runFilterCase('$ping, $websocket, $xmlhttprequest rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: Non-basic $path modifier', async () => {
            await runFilterCase('Non-basic $path modifier');
        }, TEST_TIMEOUT_MS);

        test('Filter: Advanced $domain modifier', async () => {
            await runFilterCase('Advanced $domain modifier');
        }, TEST_TIMEOUT_MS);

        test('Filter: $to modifier tests', async () => {
            await runFilterCase('$to modifier tests');
        }, TEST_TIMEOUT_MS);

        test('Filter: $match-case modifier tests', async () => {
            await runFilterCase('$match-case modifier tests');
        }, TEST_TIMEOUT_MS);

        test('Filter: Scriptlet allowlist specific rules', async () => {
            await runFilterCase('Scriptlet allowlist specific rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: Scriptlet allowlist general rules', async () => {
            await runFilterCase('Scriptlet allowlist general rules');
        }, TEST_TIMEOUT_MS);

        testForTargets(
            [E2ENightlyTargetId.ChromeMv3],
            'The case is written for the Manifest V3 build only',
        )('Filter: $permissions rules test for MV3', async () => {
            await runFilterCase('$permissions rules test for MV3');
        }, TEST_TIMEOUT_MS);

        test('Filter: CSP reports tests', async () => {
            await runFilterCase('CSP reports tests');
        }, TEST_TIMEOUT_MS);

        test('Filter: $denyallow rules', async () => {
            await runFilterCase('$denyallow rules');
        }, TEST_TIMEOUT_MS);

        test('Filter: $cookie modifier tests', async () => {
            await runFilterCase('$cookie modifier tests');
        }, TEST_TIMEOUT_MS);

        testForTargets(
            [E2ENightlyTargetId.ChromeMv2, E2ENightlyTargetId.FirefoxMv2],
            'The Manifest V3 build does not support $replace rules',
        )('Filter: $replace rules', async () => {
            await runFilterCase('$replace rules');
        }, TEST_TIMEOUT_MS);
    });

    test('$stealth rules: canvas fingerprinting protection @allure.id:13883', async () => {
        await setAllureOwner();
        await allure.epic('02 Core Filter Engine');
        await allure.label('tag', 'both');

        const optionsPage = new BlockerOptionsPage(await context.newPage(), extensionId);
        const scenario: StealthRulesScenario = {
            optionsPage,
            testPage: new StealthRulesTestPage(await context.newPage()),
            userRulesPage: new BlockerUserRulesPage(optionsPage.getPage()),
            allowlistPage: new BlockerAllowlistPage(optionsPage.getPage()),
        };

        await allure.step(
            'Check that the browser keeps the canvas readouts native without the protection',
            async () => {
                await allure.step(
                    'Go to Settings → Tracking protection and turn off Block fingerprinting.',
                    async () => {
                        await optionsPage.navigateToStealth();
                        await optionsPage.disableBlockFingerprinting();
                        await optionsPage.waitForBlockFingerprintingState(false);
                    },
                );
                await allure.step('Open the $stealth rules test page.', async () => {
                    await scenario.testPage.goto();
                });
                await allure.step('Expected Result: Canvas readout is native.', async () => {
                    const readouts = await scenario.testPage.getReadouts();
                    expect(
                        readouts.summary,
                        `Without Block fingerprinting the browser must show the native readouts, but the readouts are ${JSON.stringify(readouts)}`,
                    ).toBe('native');
                });
            },
        );

        await allure.step('Turn on Tracking protection and Block fingerprinting', async () => {
            await allure.step(
                'Go to Settings → Tracking protection, turn on Tracking protection and '
                + 'Block fingerprinting. No warning is shown under Block fingerprinting.',
                async () => {
                    await enableCanvasProtection(optionsPage);
                },
            );
        });

        await verifyStealthRulesCases(scenario);

        await allure.step('Clean up the settings and the pages', async () => {
            await resetStealthRulesState(scenario);
            await scenario.testPage.close();
            await optionsPage.close();
        });
    }, TEST_TIMEOUT_MS);
});
