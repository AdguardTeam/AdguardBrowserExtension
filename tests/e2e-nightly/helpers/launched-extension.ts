/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Launch hook of the nightly E2E suite: starts the selected target and
 * registers its context for the teardown.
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

import { beforeEach } from 'vitest';

import { withTimeout } from '../../../tools/browser-test/e2e/with-timeout';
import {
    getExtensionPath,
    getSelectedEnv,
    getSelectedTarget,
} from '../targets';
import {
    type ExtensionLaunchOptions,
    type ExtensionLaunchResult,
    EXTENSION_LAUNCH_TIMEOUT_MS,
    launchExtension,
} from '../utils/browser-launch';
import { setTestContext } from '../utils/test-context';
import { WAIT_EXTRA_LONG_MS } from '../utils/time-utils';

/**
 * Timeout of the launch hook, in milliseconds. It is longer than the launch
 * timeout, so the launch times out first and a browser that starts late is
 * closed instead of being left running.
 */
export const EXTENSION_LAUNCH_HOOK_TIMEOUT_MS = EXTENSION_LAUNCH_TIMEOUT_MS + WAIT_EXTRA_LONG_MS;

/**
 * Launches the selected target with the extension build and registers the
 * browser context for the teardown of the test.
 *
 * @param testName Name of the test the browser is launched for.
 * @param options Launch options.
 *
 * @returns Browser context and the extension ID.
 *
 * @throws Error when the launch fails or does not finish in time.
 */
export const launchForTest = async (
    testName: string,
    options: ExtensionLaunchOptions = {},
): Promise<ExtensionLaunchResult> => {
    const target = getSelectedTarget();
    const launchPromise = launchExtension(target, getExtensionPath(getSelectedEnv(), target), options);

    let launched: ExtensionLaunchResult;

    try {
        launched = await withTimeout(
            launchPromise,
            EXTENSION_LAUNCH_TIMEOUT_MS,
            `Extension launch timed out after ${EXTENSION_LAUNCH_TIMEOUT_MS} ms`,
        );
    } catch (error) {
        // `withTimeout` does not cancel the launch: close a context that
        // arrives after the timeout, since no teardown knows about it.
        launchPromise.then((late) => late.context.close()).catch(() => {});

        throw error;
    }

    setTestContext(launched.context, testName);

    return launched;
};

/**
 * Registers a `beforeEach` hook that launches the selected target with the
 * extension build and passes the result to the test file.
 *
 * The context is closed by the teardown hook of the setup file, not here.
 *
 * @param onLaunch Callback that receives the launch result.
 * @param options Launch options.
 */
export const launchExtensionBeforeEach = (
    onLaunch: (launched: ExtensionLaunchResult) => void,
    options: ExtensionLaunchOptions = {},
): void => {
    beforeEach(async (testContext) => {
        onLaunch(await launchForTest(testContext.task.name, options));
    }, EXTENSION_LAUNCH_HOOK_TIMEOUT_MS);
};
