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
    WAIT_SHORT_MS,
    WAIT_EXTRA_LONG_MS,
} from '../../utils/time-utils';
import { logger } from '../../utils/logger';

const PAGE_ACTION_ATTEMPTS = 3;

/**
 * Retry a page action that can fail on a transient navigation error.
 *
 * @param action Action to run
 * @param description Description used in the warning log
 */
async function retryPageAction(action: () => Promise<void>, description: string): Promise<void> {
    let lastError: unknown;
    for (let attempt = 1; attempt <= PAGE_ACTION_ATTEMPTS; attempt += 1) {
        try {
            await action();
            return;
        } catch (error) {
            lastError = error;
            logger.warn(`[ext.browser-leaks-canvas-page]: Failed to ${description} (attempt ${attempt}/${PAGE_ACTION_ATTEMPTS}): ${error}`);
            await sleep(WAIT_SHORT_MS * 2);
        }
    }
    throw lastError;
}

/**
 * Page object for the BrowserLeaks canvas fingerprinting test page.
 */
export class BrowserLeaksCanvasPage {
    public static readonly URL = 'https://browserleaks.com/canvas';

    /** The signature is the MD5 of the canvas PNG, rendered in lowercase. */
    public static readonly SIGNATURE_PATTERN = /^[0-9a-f]{32}$/i;

    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Open the canvas page in a new tab.
     *
     * @param context Browser context
     *
     * @returns The page object
     */
    static async create(context: BrowserContext): Promise<BrowserLeaksCanvasPage> {
        return new BrowserLeaksCanvasPage(await context.newPage());
    }

    /**
     * Navigate to the canvas page and wait for its signature.
     */
    async goto(): Promise<void> {
        await retryPageAction(async () => {
            await this.page.goto(BrowserLeaksCanvasPage.URL, { waitUntil: 'domcontentloaded' });
            await this.waitForSignature();
        }, 'navigate to the canvas page');
    }

    /**
     * Reload the canvas page and wait for its signature.
     */
    async reload(): Promise<void> {
        await retryPageAction(async () => {
            await this.page.reload({ waitUntil: 'domcontentloaded' });
            await this.waitForSignature();
        }, 'reload the canvas page');
    }

    /**
     * Hard reload the canvas page and wait for its signature. Chromium reloads
     * through CDP with the cache bypassed; Firefox has no cache-bypass API in
     * Playwright, so it performs a normal reload.
     */
    async hardReload(): Promise<void> {
        await retryPageAction(async () => {
            const browserName = this.page.context().browser()?.browserType().name();
            if (browserName === 'chromium') {
                const client = await this.page.context().newCDPSession(this.page);
                try {
                    await client.send('Page.reload', { ignoreCache: true });
                } finally {
                    await client.detach();
                }
            } else {
                await this.page.reload({ waitUntil: 'domcontentloaded' });
            }
            await this.page.waitForLoadState('domcontentloaded');
            await this.waitForSignature();
        }, 'hard reload the canvas page');
    }

    /**
     * Wait until the page renders a canvas signature.
     *
     * @param timeout Maximum wait
     *
     * @returns The rendered signature
     */
    async waitForSignature(timeout = WAIT_EXTRA_LONG_MS): Promise<string> {
        await this.page.waitForFunction(
            (pattern) => {
                const element = document.querySelector('#canvas-hash');
                const text = (element?.textContent ?? '').trim();
                return new RegExp(pattern, 'i').test(text);
            },
            BrowserLeaksCanvasPage.SIGNATURE_PATTERN.source,
            { timeout },
        );
        return this.getSignature();
    }

    /**
     * Read the currently rendered canvas signature.
     *
     * @returns The signature text
     */
    async getSignature(): Promise<string> {
        return (await this.page.locator('#canvas-hash').textContent() ?? '').trim();
    }

    /**
     * Get the underlying Playwright page.
     *
     * @returns The Playwright page
     */
    getPage(): Page {
        return this.page;
    }

    /**
     * Close the page.
     */
    async close(): Promise<void> {
        await this.page.close();
    }
}
