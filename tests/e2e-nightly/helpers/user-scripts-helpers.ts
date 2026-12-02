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

import { type Page, type BrowserContext } from 'playwright';

import {
    sleep,
    WAIT_TOGGLE_MS,
    WAIT_EXTRA_LONG_MS,
} from '../utils/time-utils';
import { logger } from '../utils/logger';

/**
 * Read the "Allow user scripts" toggle state on a chrome://extensions details page.
 *
 * @param page The chrome://extensions details page
 *
 * @returns True when the permission is granted
 */
export async function isAllowUserScriptsEnabled(page: Page): Promise<boolean> {
    return page.evaluate(() => {
        const manager = document.querySelector('extensions-manager');
        const detailView = manager?.shadowRoot?.querySelector('extensions-detail-view');
        const toggleRow = detailView?.shadowRoot?.querySelector('#allow-user-scripts');
        const toggle = toggleRow?.shadowRoot?.querySelector('cr-toggle') as unknown as { checked?: boolean };
        return Boolean(toggle?.checked);
    });
}

/**
 * Toggle "Allow user scripts" on an already open chrome://extensions details page.
 *
 * @param page The chrome://extensions details page
 * @param enabled Desired state
 */
export async function setAllowUserScriptsOnPage(page: Page, enabled: boolean): Promise<void> {
    await page.waitForFunction(() => {
        const manager = document.querySelector('extensions-manager');
        const detailView = manager?.shadowRoot?.querySelector('extensions-detail-view');
        const toggleRow = detailView?.shadowRoot?.querySelector('#allow-user-scripts');
        return Boolean(toggleRow?.shadowRoot?.querySelector('cr-toggle'));
    }, { timeout: WAIT_EXTRA_LONG_MS });

    const current = await isAllowUserScriptsEnabled(page);
    if (current === enabled) {
        return;
    }

    await page.evaluate(() => {
        const manager = document.querySelector('extensions-manager');
        const detailView = manager?.shadowRoot?.querySelector('extensions-detail-view');
        const toggleRow = detailView?.shadowRoot?.querySelector('#allow-user-scripts');
        const toggle = toggleRow?.shadowRoot?.querySelector('cr-toggle') as unknown as HTMLElement;
        if (!toggle) {
            throw new Error('Allow user scripts toggle not found');
        }
        toggle.click();
    });

    const deadline = Date.now() + WAIT_EXTRA_LONG_MS;
    while (Date.now() < deadline) {
        if (await isAllowUserScriptsEnabled(page) === enabled) {
            await sleep(WAIT_TOGGLE_MS);
            logger.info(`[ext.user-scripts-helpers]: Allow user scripts ${enabled ? 'enabled' : 'disabled'}`);
            return;
        }
        await sleep(WAIT_TOGGLE_MS);
    }

    throw new Error(`Allow user scripts did not become ${enabled ? 'enabled' : 'disabled'}`);
}

/**
 * Open the extension details page.
 *
 * @param context Browser context
 * @param extensionId Extension ID
 *
 * @returns The opened chrome://extensions page
 */
export async function openExtensionDetailsPage(
    context: BrowserContext,
    extensionId: string,
): Promise<Page> {
    const page = await context.newPage();
    await page.goto(`chrome://extensions/?id=${extensionId}`, {
        waitUntil: 'domcontentloaded',
        timeout: WAIT_EXTRA_LONG_MS,
    });
    return page;
}

/**
 * Set "Allow user scripts" through a temporary chrome://extensions page.
 *
 * @param context Browser context
 * @param extensionId Extension ID
 * @param enabled Desired state
 */
export async function setAllowUserScripts(
    context: BrowserContext,
    extensionId: string,
    enabled: boolean,
): Promise<void> {
    const page = await openExtensionDetailsPage(context, extensionId);
    try {
        await setAllowUserScriptsOnPage(page, enabled);
    } finally {
        await page.close();
    }
}
