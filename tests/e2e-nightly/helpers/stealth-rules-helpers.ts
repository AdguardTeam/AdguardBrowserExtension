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
import { expect } from 'vitest';

import { type BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { type BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { type BlockerAllowlistPage } from '../pages/blocker/blocker-allowlist-page';
import { type StealthRulesTestPage } from '../pages/common/stealth-rules-test-page';
import { STEALTH_RULES_CASES } from '../data/stealth-rules-cases';
import { logger } from '../utils/logger';

import { waitForFilterUpdate } from './filter-update-helpers';

/**
 * Page objects the `$stealth` rules scenario works with.
 */
export interface StealthRulesScenario {
    /** Settings page */
    optionsPage: BlockerOptionsPage;
    /** Test page of the `$stealth` rules case */
    testPage: StealthRulesTestPage;
    /** User rules editor of the settings page */
    userRulesPage: BlockerUserRulesPage;
    /** Allowlist editor of the settings page */
    allowlistPage: BlockerAllowlistPage;
}

/**
 * Turn on Tracking protection and Block fingerprinting and check that the
 * extension does not ask for anything else.
 *
 * Turning on Tracking protection queues a debounced engine rebuild on MV2, and
 * Block fingerprinting is applied by a direct engine call that reads the engine
 * configuration of that rebuild, so before the rebuild is done the call is
 * silently ignored. The toggle therefore waits until the rebuild finishes.
 *
 * @param optionsPage Settings page of the extension
 */
export async function enableCanvasProtection(optionsPage: BlockerOptionsPage): Promise<void> {
    await optionsPage.navigateToStealth();
    const page = optionsPage.getPage();

    const trackingProtectionCheckbox = page.locator(optionsPage.trackingProtectionCheckboxLocator);
    if (!(await trackingProtectionCheckbox.isChecked())) {
        await waitForFilterUpdate(
            page,
            () => optionsPage.enableTrackingProtection(),
            'Tracking protection change',
        );
    }

    await optionsPage.enableBlockFingerprinting();
    await optionsPage.waitForBlockFingerprintingState(true);
    expect(
        await optionsPage.isBlockFingerprintingWarningVisible(),
        'Block fingerprinting needs no browser permission, but the settings page shows a warning',
    ).toBe(false);
}

/**
 * Replace the user rules and the allowlist with the ones of a case, reload the
 * test page and check the canvas readout the case expects.
 *
 * @param scenario Page objects of the scenario
 */
export async function verifyStealthRulesCases(scenario: StealthRulesScenario): Promise<void> {
    const {
        optionsPage,
        testPage,
        userRulesPage,
        allowlistPage,
    } = scenario;

    await STEALTH_RULES_CASES.reduce<Promise<void>>(
        async (previous, rulesCase) => {
            await previous;
            await allure.step(rulesCase.title, async () => {
                await allure.step('Replace the user rules with the rules of the case.', async () => {
                    await optionsPage.navigateToUserFilter();
                    if (rulesCase.userRules.length > 0) {
                        await userRulesPage.addRules(rulesCase.userRules);
                    } else {
                        await userRulesPage.clearAllRules();
                    }
                });

                await allure.step('Replace the allowlist entries with the ones of the case.', async () => {
                    await optionsPage.navigateToAllowlist();
                    await allowlistPage.enableAllowlist();
                    if (rulesCase.allowlistDomains.length > 0) {
                        await allowlistPage.addDomains(rulesCase.allowlistDomains);
                    } else {
                        await allowlistPage.clearAllDomains();
                    }
                });

                await allure.step('Reload the test page, the rules apply to pages loaded afterwards.', async () => {
                    await testPage.reload();
                });

                await allure.step(`Expected Result: Canvas readout is ${rulesCase.expectedReadout}.`, async () => {
                    const readouts = await testPage.getReadouts();
                    const details = JSON.stringify(readouts);
                    logger.info(`[ext.stealth-rules-helpers]: ${rulesCase.title} readouts: ${details}`);
                    expect(
                        readouts.summary,
                        `${rulesCase.title} expects "${rulesCase.expectedReadout}", readouts: ${details}`,
                    ).toBe(rulesCase.expectedReadout);
                });
            });
        },
        Promise.resolve(),
    );
}

/**
 * Restore the settings the scenario changed: clear the user rules and the
 * allowlist and turn Block fingerprinting off.
 *
 * @param scenario Page objects of the scenario
 */
export async function resetStealthRulesState(scenario: StealthRulesScenario): Promise<void> {
    const {
        optionsPage,
        userRulesPage,
        allowlistPage,
    } = scenario;

    await optionsPage.navigateToUserFilter();
    await userRulesPage.clearAllRules();
    await optionsPage.navigateToAllowlist();
    await allowlistPage.clearAllDomains();
    await optionsPage.navigateToStealth();
    await optionsPage.disableBlockFingerprinting();
    await optionsPage.waitForBlockFingerprintingState(false);
}
