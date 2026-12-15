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

import { type Page } from 'playwright';

import { WAIT_BLOCKER_TOGGLE_MS, WAIT_EXTENSION_LOAD_MS } from '../../utils/time-utils';

/**
 * Readouts of the `$stealth` rules test page.
 */
export interface StealthRulesReadouts {
    /** `getImageData()` readout of the page itself */
    pageImageData: string;
    /** `getImageData()` readout of the iframe */
    frameImageData: string;
    /** `toDataURL()` readout of the page itself */
    pageDataUrl: string;
    /** `toDataURL()` readout of the iframe */
    frameDataUrl: string;
    /** Status shared by all four readouts */
    summary: string;
}

/**
 * Page Object for `https://testcases.agrd.dev/Filters/stealth-rules/test-stealth-rules.html`.
 *
 * The page draws solid rectangles on a canvas and reads them back with
 * `getImageData()` and `toDataURL()`, both in the page and in its iframe. Canvas
 * fingerprinting protection changes the pixels, so the readouts tell whether the
 * protection is on and whether a rule turned it off for the page.
 */
export class StealthRulesTestPage {
    private readonly page: Page;

    public readonly url = 'https://testcases.agrd.dev/Filters/stealth-rules/test-stealth-rules.html';

    public readonly summaryLocator = '#summary-status';

    public readonly pageImageDataLocator = '#page-image-data';

    public readonly frameImageDataLocator = '#frame-image-data';

    public readonly pageDataUrlLocator = '#page-data-url';

    public readonly frameDataUrlLocator = '#frame-data-url';

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Open the test page and wait for its readouts.
     */
    async goto(): Promise<void> {
        await this.page.goto(this.url, {
            timeout: WAIT_BLOCKER_TOGGLE_MS,
            waitUntil: 'domcontentloaded',
        });
        await this.waitForReadouts();
    }

    /**
     * Reload the test page and wait for its readouts.
     *
     * A change of the user rules, the allowlist or Block fingerprinting applies
     * only to pages loaded afterwards, so every case reloads the page.
     */
    async reload(): Promise<void> {
        await this.page.reload({ timeout: WAIT_BLOCKER_TOGGLE_MS, waitUntil: 'domcontentloaded' });
        await this.waitForReadouts();
    }

    /**
     * Wait until the page has collected all four readouts.
     *
     * The page starts with `pending` and waits up to 10 s for the iframe readout,
     * so the summary is settled only after that.
     */
    async waitForReadouts(): Promise<void> {
        await this.page.waitForFunction(
            (selector: string) => {
                const text = document.querySelector(selector)?.textContent?.trim() ?? '';
                return text !== '' && text !== 'pending';
            },
            this.summaryLocator,
            // A numeric interval, because the default `raf` polling is throttled
            // while the page sits in the background.
            { timeout: WAIT_EXTENSION_LOAD_MS, polling: 100 },
        );
    }

    /**
     * Read the status shared by all four readouts.
     *
     * @returns Summary status shown by the page
     */
    async getSummaryStatus(): Promise<string> {
        return (await this.page.locator(this.summaryLocator).textContent())?.trim() ?? '';
    }

    /**
     * Read all four readouts and the summary, used in failure messages.
     *
     * @returns Statuses of the readouts
     */
    async getReadouts(): Promise<StealthRulesReadouts> {
        const read = async (selector: string): Promise<string> => (
            (await this.page.locator(selector).textContent())?.trim() ?? ''
        );

        return {
            pageImageData: await read(this.pageImageDataLocator),
            frameImageData: await read(this.frameImageDataLocator),
            pageDataUrl: await read(this.pageDataUrlLocator),
            frameDataUrl: await read(this.frameDataUrlLocator),
            summary: await this.getSummaryStatus(),
        };
    }

    /**
     * Close the page.
     */
    async close(): Promise<void> {
        await this.page.close();
    }
}
