/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Polling waits for checkbox, toggle, element text and hidden element
 * states.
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

import { type Locator, type Page } from 'playwright';

import { logger } from './logger';
import { sleep, WAIT_LONG_MS } from './time-utils';

const POLL_INTERVAL_MS = 100;

/**
 * Wait for a checkbox/switch to reach the desired checked state.
 * Polls the state and throws if it does not match within the timeout.
 *
 * @param checkbox Checkbox locator
 * @param desired Desired checked state
 * @param timeoutMs Maximum time to wait in milliseconds
 * @param featureName Optional name for logging
 */
export async function waitForCheckboxState(
    checkbox: Locator,
    desired: boolean,
    timeoutMs: number = WAIT_LONG_MS,
    featureName: string = 'checkbox',
): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (await checkbox.isChecked() === desired) {
            return;
        }
        await sleep(POLL_INTERVAL_MS);
    }
    const finalState = await checkbox.isChecked();
    throw new Error(`${featureName} state did not reach ${desired} within ${timeoutMs}ms (actual: ${finalState})`);
}

/**
 * Wait for a toggle element with aria-checked attribute to reach the desired state.
 * Polls the attribute and throws if it does not match within the timeout.
 *
 * @param toggle Toggle locator with aria-checked attribute
 * @param desired Desired state (true maps to aria-checked="true")
 * @param timeoutMs Maximum time to wait in milliseconds
 * @param featureName Optional name for logging
 */
export async function waitForAriaChecked(
    toggle: Locator,
    desired: boolean,
    timeoutMs: number = WAIT_LONG_MS,
    featureName: string = 'toggle',
): Promise<void> {
    const expected = desired ? 'true' : 'false';
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (await toggle.getAttribute('aria-checked') === expected) {
            return;
        }
        await sleep(POLL_INTERVAL_MS);
    }
    const finalState = await toggle.getAttribute('aria-checked');
    throw new Error(
        `${featureName} aria-checked did not reach ${expected} within ${timeoutMs}ms (actual: ${finalState})`,
    );
}

/**
 * Wait until the text content of an element matching the selector satisfies the predicate.
 *
 * @param page Playwright page
 * @param selector CSS selector of the element
 * @param predicate Function receiving the trimmed text content and returning true when satisfied
 * @param timeoutMs Maximum time to wait in milliseconds
 */
export async function waitForElementText(
    page: Page,
    selector: string,
    predicate: (text: string) => boolean,
    timeoutMs: number = WAIT_LONG_MS,
): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        const element = page.locator(selector).first();
        if (await element.count() > 0) {
            const text = ((await element.textContent()) ?? '').trim();
            if (predicate(text)) {
                return;
            }
        }
        await sleep(POLL_INTERVAL_MS);
    }
    logger.warn(`[ext.wait-utils]: Element ${selector} text did not satisfy predicate after ${timeoutMs}ms`);
}

/**
 * Wait until a locator is hidden (or detached). Does not throw on timeout, only warns.
 *
 * @param locator Locator expected to disappear
 * @param timeoutMs Maximum time to wait in milliseconds
 */
export async function waitForHidden(
    locator: Locator,
    timeoutMs: number = WAIT_LONG_MS,
): Promise<void> {
    try {
        await locator.waitFor({ state: 'hidden', timeout: timeoutMs });
    } catch {
        logger.warn(`[ext.wait-utils]: Element still visible after ${timeoutMs}ms`);
    }
}
