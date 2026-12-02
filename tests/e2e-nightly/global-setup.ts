/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Vitest global setup for the nightly E2E suite.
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

import fs from 'node:fs';
import path from 'node:path';

import { firefox } from 'playwright';

import {
    E2ENightlyBrowser,
    getExtensionPath,
    getSelectedEnv,
    getSelectedTarget,
} from './targets';
import {
    E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY,
    isChromiumHeadless,
    readHeadlessChromiumUserAgent,
    toHeadedUserAgent,
} from './utils/chromium-user-agent';
import { ensureFirefoxPatched } from './utils/firefox-patch';

/**
 * Asserts that the extension build directory contains a manifest.
 *
 * @param extensionPath Path to the unpacked extension build.
 *
 * @throws Error when the build is missing.
 */
export const assertExtensionBuild = (extensionPath: string): void => {
    const manifestPath = path.join(extensionPath, 'manifest.json');

    if (!fs.existsSync(manifestPath)) {
        throw new Error(
            `Extension build not found: ${manifestPath}. `
            + 'Build the selected target before running the nightly suite.',
        );
    }
};

/**
 * Checks whether the Playwright Firefox build is installed.
 *
 * @returns True when the executable resolved by Playwright exists.
 */
const isFirefoxInstalled = (): boolean => {
    try {
        return fs.existsSync(firefox.executablePath());
    } catch {
        return false;
    }
};

/**
 * Verifies the build of the selected target, stores the headed user agent for a
 * headless Chromium target and prepares Firefox for extension tests. Runs once
 * in the main process, before workers spawn.
 *
 * @throws Error when the build is missing, Playwright Firefox is not installed
 * or the installed build is incompatible with the patch.
 */
const globalSetup = async (): Promise<void> => {
    const target = getSelectedTarget();

    assertExtensionBuild(getExtensionPath(getSelectedEnv(), target));

    if (target.browser === E2ENightlyBrowser.Firefox) {
        if (!isFirefoxInstalled()) {
            throw new Error('Playwright Firefox is not installed. Run: pnpm exec playwright install firefox');
        }

        await ensureFirefoxPatched();

        return;
    }

    if (isChromiumHeadless()) {
        process.env[E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY] = toHeadedUserAgent(
            await readHeadlessChromiumUserAgent(),
        );
    }
};

export default globalSetup;
