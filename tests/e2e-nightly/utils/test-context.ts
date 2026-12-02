/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Test context of the nightly E2E suite: captures screenshots of a
 * failed test and closes its browser context after the test.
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

import { type BrowserContext } from 'playwright';

import { logger } from './logger';
import { captureAllPages } from './test-utils';

/**
 * Timeout for the teardown of one test, in milliseconds: the screenshots are
 * bounded by their own timeout and captured in parallel, the rest is closing
 * the browser.
 */
export const TEST_CONTEXT_TEARDOWN_TIMEOUT_MS = 60_000;

/**
 * Browser context of the current test.
 */
let currentTestContext: {
    /**
     * Context to close after the test.
     */
    context?: BrowserContext;

    /**
     * Name of the current test, used in screenshot file names.
     */
    testName?: string;
} = {};

/**
 * Stores the browser context of the current test for the teardown.
 *
 * @param context Browser context of the test.
 * @param testName Name of the test.
 */
export const setTestContext = (context: BrowserContext, testName: string): void => {
    currentTestContext = { context, testName };
};

/**
 * Forgets the browser context of the finished test.
 */
const clearTestContext = (): void => {
    currentTestContext = {};
};

/**
 * Captures screenshots of a failed test and closes its browser context.
 *
 * @param isFailed Whether the test failed.
 */
export const finishTestContext = async (isFailed: boolean): Promise<void> => {
    const { context, testName } = currentTestContext;

    if (!context) {
        return;
    }

    if (isFailed && testName) {
        logger.error(`[ext.test-context]: Test failed: ${testName}. Capturing screenshots...`);

        try {
            await captureAllPages(context, testName, 'error');
        } catch (error) {
            logger.error(`[ext.test-context]: Failed to capture screenshots on test failure: ${error}`);
        }
    }

    try {
        await context.close();
    } catch (error) {
        logger.error(`[ext.test-context]: Failed to close browser context: ${error}`);
    }

    clearTestContext();
};
