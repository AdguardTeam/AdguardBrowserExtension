/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Screenshots, download paths and platform keyboard shortcuts of the
 * nightly E2E suite.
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

import { type BrowserContext, type Page } from 'playwright';

import { getReportDir, getSelectedTarget } from '../targets';

import { logger } from './logger';
import { WAIT_EXTRA_LONG_MS } from './time-utils';

/**
 * Returns the directory where failure screenshots of the selected target are
 * saved.
 *
 * @returns Directory relative to the repository root
 */
export function getScreenshotsDir(): string {
    return path.join(getReportDir(getSelectedTarget().id), 'screenshots');
}

/**
 * Returns the path where a downloaded file of the selected target is saved.
 *
 * @param fileName Name of the downloaded file
 *
 * @returns Path relative to the repository root
 */
export function getDownloadPath(fileName: string): string {
    return path.join(getReportDir(getSelectedTarget().id), 'downloads', fileName);
}

/**
 * Returns the absolute path of a file from the attachments folder of the suite.
 *
 * @param fileName Name of the attachment file
 *
 * @returns Absolute path of the attachment
 */
export function getAttachmentPath(fileName: string): string {
    return path.join(process.cwd(), 'tests', 'e2e-nightly', 'attachments', fileName);
}

/**
 * Captures a screenshot and saves it to the screenshots folder
 *
 * @param page Playwright Page object
 * @param testName Name of the test (used for filename)
 * @param reason Reason for screenshot (e.g., 'error', 'timeout')
 *
 * @returns Path to the saved screenshot
 */
export async function captureScreenshot(
    page: Page,
    testName: string,
    reason: string = 'error',
): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const sanitizedTestName = testName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const filename = `${sanitizedTestName}_${reason}_${timestamp}.png`;

    const screenshotsDir = getScreenshotsDir();

    // Ensure screenshots directory exists
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    const screenshotPath = path.join(screenshotsDir, filename);

    try {
        await page.screenshot({
            path: screenshotPath,
            fullPage: true,
            // Bound the capture: a page with a hung navigation (an unreachable
            // site) would otherwise hold the browser for the default 30s per page,
            // and the next test's beforeEach hook (60s) would time out as well.
            timeout: WAIT_EXTRA_LONG_MS,
        });
        logger.info(`[ext.test-utils]: Screenshot saved: ${screenshotPath}`);
        return screenshotPath;
    } catch (error) {
        logger.error(`[ext.test-utils]: Failed to capture screenshot: ${error}`);
        throw error;
    }
}

/**
 * Captures screenshots from all open pages in the context
 *
 * @param  context Playwright BrowserContext
 * @param  testName Name of the test
 * @param reason Reason for screenshots
 *
 * @returns Array of paths to saved screenshots
 */
export async function captureAllPages(
    context: BrowserContext,
    testName: string,
    reason: string = 'error',
): Promise<string[]> {
    const pages = context.pages();

    // Capture the pages in parallel: on a wedged browser the sequential capture
    // (up to 30s per page) kept the browser busy for minutes, so the following
    // tests failed with beforeEach hook timeouts (CI cascade after a rambler.ru
    // network hang) instead of only the test that actually failed.
    const screenshotPaths = await Promise.all(
        pages.map(async (page, i) => {
            try {
                const pageName = `${testName}_page${i + 1}`;
                return await captureScreenshot(page, pageName, reason);
            } catch (error) {
                logger.error(`[ext.test-utils]: Failed to capture screenshot for page ${i + 1}: ${error}`);
                return null;
            }
        }),
    );

    return screenshotPaths.filter((screenshotPath): screenshotPath is string => screenshotPath !== null);
}

/**
 * Get platform-specific Select All keyboard shortcut
 *
 * @returns Select All hotkey string for current platform
 */
export function getSelectAllHotkey(): string {
    return process.platform === 'darwin' ? 'Meta+A' : 'Control+A';
}

/**
 * Get the platform-aware "cursor to line start" hotkey.
 * CodeMirror maps Mod+ArrowLeft to cursorLineStart.
 *
 * @returns 'Meta+ArrowLeft' on macOS, 'Control+ArrowLeft' elsewhere
 */
export function getLineStartHotkey(): string {
    return process.platform === 'darwin' ? 'Meta+ArrowLeft' : 'Home';
}

/**
 * Get the platform-aware "select to line end" hotkey.
 * CodeMirror maps Shift+Mod+ArrowRight to selectLineEnd.
 *
 * @returns 'Shift+Meta+ArrowRight' on macOS, 'Shift+End' elsewhere
 */
export function getSelectLineEndHotkey(): string {
    return process.platform === 'darwin' ? 'Shift+Meta+ArrowRight' : 'Shift+End';
}

/**
 * Get the platform-aware "extend selection one line down" hotkey.
 *
 * @returns 'Shift+ArrowDown' on all platforms (no Mod needed for CodeMirror)
 */
export function getShiftDownHotkey(): string {
    return 'Shift+ArrowDown';
}

/**
 * Get the platform-aware "save" hotkey.
 * CodeMirror maps Mod-s to the onSave callback.
 *
 * @returns 'Meta+S' on macOS, 'Control+S' elsewhere
 */
export function getSaveHotkey(): string {
    return process.platform === 'darwin' ? 'Meta+S' : 'Control+S';
}

/**
 * Get the platform-aware "paste" hotkey.
 * Used to paste the rules copied from the testcases page into the user rules
 * editor (the Firefox AMO build applies test-case rules only from user rules).
 *
 * @returns 'Meta+V' on macOS, 'Control+V' elsewhere
 */
export function getPasteHotkey(): string {
    return process.platform === 'darwin' ? 'Meta+V' : 'Control+V';
}
