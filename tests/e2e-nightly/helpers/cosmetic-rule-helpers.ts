/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Helpers that wait for cosmetic rules to hide or show elements of
 * a page.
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

import { type Page } from 'playwright';

import { logger } from '../utils/logger';
import { WAIT_EXTRA_LONG_MS } from '../utils/time-utils';

/**
 * Wait for an element matching the selector to become display:none via a cosmetic rule.
 * If the cosmetic CSS is not injected on the first page load (engine not ready yet),
 * reloads the page and retries.
 *
 * @param page Playwright page to check on
 * @param selector CSS selector for the target element
 * @param maxRetries Number of reload retries before giving up
 *
 * @returns Whether the element is hidden
 */
export async function isElementHiddenByCosmeticRule(
    page: Page,
    selector: string,
    maxRetries = 2,
): Promise<boolean> {
    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
        try {
            await page.waitForFunction(
                (sel) => {
                    const el = document.querySelector(sel);
                    return el !== null && window.getComputedStyle(el).display === 'none';
                },
                selector,
                { timeout: WAIT_EXTRA_LONG_MS },
            );
            const visible = await page.locator(selector).first().isVisible().catch(() => false);
            logger.info(`[ext.cosmetic-rule-helpers]: ✓ ${selector} is hidden by cosmetic rule`);
            return !visible;
        } catch (e) {
            if (attempt < maxRetries) {
                logger.warn(
                    `[ext.cosmetic-rule-helpers]: ${selector} not hidden (attempt ${attempt + 1}/${maxRetries}), reloading page...`,
                );
                await page.reload({ waitUntil: 'load' });
            } else {
                const diagnostics = await page.evaluate((sel) => {
                    const el = document.querySelector(sel);
                    if (!el) {
                        return { exists: false };
                    }
                    const style = window.getComputedStyle(el);
                    return {
                        exists: true,
                        display: style.display,
                        visibility: style.visibility,
                        opacity: style.opacity,
                        innerHTML: el.innerHTML.slice(0, 200),
                    };
                }, selector).catch(() => ({ error: 'evaluate failed' }));
                logger.error(`[ext.cosmetic-rule-helpers]: ✗ ${selector} not hidden after ${attempt + 1} attempts. Diagnostics: ${JSON.stringify(diagnostics)}`);
                throw e;
            }
        }
    }
    return false;
}

/**
 * Wait for an element matching the selector to become visible.
 * If the cosmetic rule hiding the element is not yet removed on the first
 * page load (engine not ready yet), reloads the page and retries.
 *
 * @param page Playwright page to check on
 * @param selector CSS selector for the target element
 * @param maxRetries Number of reload retries before giving up
 *
 * @returns Whether the element is visible
 */
export async function isElementVisible(
    page: Page,
    selector: string,
    maxRetries = 2,
): Promise<boolean> {
    const locator = page.locator(selector).first();
    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
        try {
            await locator.waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
            logger.info(`[ext.cosmetic-rule-helpers]: ✓ ${selector} is visible`);
            return true;
        } catch (e) {
            if (attempt < maxRetries) {
                logger.warn(
                    `[ext.cosmetic-rule-helpers]: ${selector} not visible (attempt ${attempt + 1}/${maxRetries}), reloading page...`,
                );
                await page.reload({ waitUntil: 'load' });
            } else {
                throw e;
            }
        }
    }
    return false;
}
