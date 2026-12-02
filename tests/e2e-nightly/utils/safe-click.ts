/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Target-aware clicks: a direct Playwright click and a native click
 * fallback.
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

import { type Locator } from 'playwright';

import { isFirefoxTarget } from '../targets';

import { WAIT_EXTRA_LONG_MS } from './time-utils';

const isFirefox = isFirefoxTarget();

/**
 * Options of a click performed by the helpers of this module.
 */
type ClickOptions = { timeout?: number; force?: boolean };

/**
 * Click a locator, falling back to a native DOM click when Playwright's
 * click() cannot complete.
 *
 * On Firefox, Playwright's synthetic click action sometimes never resolves for
 * certain elements (listbox options, menu items, contenteditable editors,
 * anchors that open a new page, checkbox inputs without a label wrapper): the
 * events are received but the action promise stays pending until the action
 * timeout (10s by default here). A native `el.click()` dispatches the same
 * click synchronously and the page's handlers (including React onChange) still
 * run, so it is an equivalent interaction that does not hang.
 *
 * On Chromium the normal click always succeeds, so the fallback is never used.
 *
 * @param locator Locator to click
 * @param options click options (timeout, force)
 */
export async function clickWithFallback(
    locator: Locator,
    options: ClickOptions = {},
): Promise<void> {
    try {
        await locator.click({ timeout: options.timeout ?? WAIT_EXTRA_LONG_MS, force: options.force });
    } catch (error) {
        // Only fall back for timeout-type failures. If the element is genuinely
        // missing or not actionable, re-throw the original error.
        const isTimeout = error instanceof Error
            && (error.message.includes('Timeout') || error.message.includes('timed out'));
        if (!isTimeout) {
            throw error;
        }
        try {
            await locator.evaluate((el: HTMLElement) => el.click());
        } catch {
            throw error;
        }
    }
}

/**
 * Clicks a locator with the interaction that works on the selected target.
 *
 * Firefox uses {@link clickWithFallback}, Chromium clicks the locator directly.
 *
 * @param locator Locator to click
 * @param options click options (timeout, force)
 */
export async function clickForTarget(
    locator: Locator,
    options?: ClickOptions,
): Promise<void> {
    if (isFirefox) {
        await clickWithFallback(locator, options);

        return;
    }

    await locator.click(options);
}
