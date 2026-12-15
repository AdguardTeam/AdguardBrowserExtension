/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the headless Chromium user agent helpers of the nightly
 * E2E suite.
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

import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import {
    E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY,
    getStoredChromiumUserAgent,
    readHeadlessChromiumUserAgent,
    toHeadedUserAgent,
} from './chromium-user-agent';

const mocks = vi.hoisted(() => ({
    chromiumLaunch: vi.fn(),
}));

vi.mock('playwright', () => ({
    chromium: {
        launch: mocks.chromiumLaunch,
    },
}));

const HEADLESS_USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
    + 'HeadlessChrome/140.0.0.0 Safari/537.36';

const HEADED_USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
    + 'Chrome/140.0.0.0 Safari/537.36';

/**
 * Creates a browser test double with a page that reads the user agent.
 *
 * @param evaluate Implementation of the page evaluate call.
 *
 * @returns Browser test double.
 */
const createBrowser = (evaluate: () => Promise<string>) => ({
    newPage: vi.fn(async () => ({ evaluate: vi.fn(evaluate) })),
    close: vi.fn(async () => {}),
});

describe('toHeadedUserAgent', () => {
    it('replaces the headless browser token', () => {
        expect(toHeadedUserAgent(HEADLESS_USER_AGENT)).toBe(HEADED_USER_AGENT);
    });

    it('keeps a user agent without the headless token', () => {
        expect(toHeadedUserAgent(HEADED_USER_AGENT)).toBe(HEADED_USER_AGENT);
    });
});

describe('readHeadlessChromiumUserAgent', () => {
    beforeEach(() => {
        mocks.chromiumLaunch.mockReset();
    });

    it('reads the user agent of a headless Chromium and closes it', async () => {
        const browser = createBrowser(async () => HEADED_USER_AGENT);
        mocks.chromiumLaunch.mockResolvedValue(browser);

        await expect(readHeadlessChromiumUserAgent()).resolves.toBe(HEADED_USER_AGENT);

        expect(mocks.chromiumLaunch).toHaveBeenCalledWith({ headless: false, args: ['--headless=new'] });
        expect(browser.close).toHaveBeenCalledTimes(1);
    });

    it('closes the browser when the user agent cannot be read', async () => {
        const readError = new Error('evaluate failed');
        const browser = createBrowser(async () => {
            throw readError;
        });
        mocks.chromiumLaunch.mockResolvedValue(browser);

        await expect(readHeadlessChromiumUserAgent()).rejects.toThrow(readError);
        expect(browser.close).toHaveBeenCalledTimes(1);
    });
});

describe('getStoredChromiumUserAgent', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('returns the stored user agent', () => {
        vi.stubEnv(E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY, HEADED_USER_AGENT);

        expect(getStoredChromiumUserAgent()).toBe(HEADED_USER_AGENT);
    });

    it('throws when the user agent is not stored', () => {
        vi.stubEnv(E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY, undefined);

        expect(() => getStoredChromiumUserAgent()).toThrow(E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY);
    });
});
