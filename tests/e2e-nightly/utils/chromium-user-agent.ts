/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Headless Chromium user agent helpers of the nightly E2E suite.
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

import { chromium } from 'playwright';

/**
 * Environment variable key used to pass the user agent to the Vitest workers.
 */
export const E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY = 'E2E_NIGHTLY_CHROMIUM_USER_AGENT';

/**
 * Chromium switch that starts the full browser in the new headless mode. The
 * headless shell does not load extensions, so `headless: true` cannot be used.
 */
export const CHROMIUM_HEADLESS_ARG = '--headless=new';

/**
 * Checks whether the browsers are launched headless.
 *
 * @returns True unless E2E_HEADLESS is set to `false`.
 */
export const isChromiumHeadless = (): boolean => process.env.E2E_HEADLESS !== 'false';

/**
 * Replaces the headless browser token of a user agent with the regular one.
 *
 * @param userAgent User agent reported by a headless browser.
 *
 * @returns User agent of the same browser in the headed mode.
 */
export const toHeadedUserAgent = (userAgent: string): string => userAgent.replace('HeadlessChrome/', 'Chrome/');

/**
 * Reads the user agent Chromium reports in the new headless mode. The browser is
 * launched the same way as the tests launch it, but without the extension.
 *
 * @returns User agent reported by the browser.
 */
export const readHeadlessChromiumUserAgent = async (): Promise<string> => {
    const browser = await chromium.launch({ headless: false, args: [CHROMIUM_HEADLESS_ARG] });

    try {
        const page = await browser.newPage();

        return await page.evaluate(() => navigator.userAgent);
    } finally {
        await browser.close();
    }
};

/**
 * Returns the user agent stored by the suite global setup.
 *
 * @returns Stored user agent.
 *
 * @throws Error when the user agent is not stored.
 */
export const getStoredChromiumUserAgent = (): string => {
    const userAgent = process.env[E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY];

    if (!userAgent) {
        throw new Error(
            `${E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY} is not set. `
            + 'The suite global setup stores it before the tests start.',
        );
    }

    return userAgent;
};
