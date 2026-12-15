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

import type { Page } from 'playwright';

import type { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import type { BlockerTrackingProtectionPage } from '../pages/blocker/blocker-tracking-protection-page';
import { logger } from '../utils/logger';
import {
    sleep,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_LONG_MS,
    WAIT_STANDARD_MS,
} from '../utils/time-utils';

/**
 * Send the given requests from the page. The requests are blocked by the user
 * rules of the test, so the rejection of a blocked or CORS-rejected request is
 * expected and ignored.
 *
 * @param page Page that sends the requests
 * @param urls Request URLs
 */
export async function runBlockedRequests(page: Page, urls: string[]): Promise<void> {
    await page.evaluate(async (requestUrls: string[]) => {
        for (const requestUrl of requestUrls) {
            await fetch(requestUrl, { mode: 'no-cors' }).catch(() => undefined);
        }
    }, urls);
    logger.info(`[ext.blocker-helpers]: Sent ${urls.length} requests from the page`);
}

/**
 * Firefox-specific: wait until the "Block trackers" setting is visible in the
 * options page. The welcome-page toggle synchronizes with the background
 * asynchronously (filter download / metadata refresh), so the options page may
 * show the old state right after navigation. Reload and re-check until the
 * expected state is reached or the timeout elapses.
 *
 * @param optionsPage Blocker options page
 * @param trackingProtectionPage Tracking Protection page object
 */
export async function waitForBlockTrackersEnabled(
    optionsPage: BlockerOptionsPage,
    trackingProtectionPage: BlockerTrackingProtectionPage,
): Promise<void> {
    const deadline = Date.now() + WAIT_BLOCKER_TOGGLE_MS;
    let enabled = await trackingProtectionPage.isBlockTrackersEnabled();
    while (!enabled && Date.now() < deadline) {
        logger.info('[ext.blocker-helpers]: Block trackers not synced yet, reloading options page');
        await sleep(WAIT_STANDARD_MS);
        await optionsPage.reload();
        await trackingProtectionPage.verifyPageLoaded();
        enabled = await trackingProtectionPage.isBlockTrackersEnabled();
    }
    logger.info(`[ext.blocker-helpers]: Block trackers sync result: ${enabled ? 'enabled' : 'still disabled'}`);
}

/**
 * Firefox-specific: open the malicious URL until the extension blocks it.
 *
 * The Phishing and malware protection setting flips in the options page
 * immediately, but the background picks it up asynchronously (the same as the
 * welcome-page toggle), and the browsing-security lookup itself is asynchronous
 * (the extension checks the domain while the page is already loading), so the
 * first navigation right after enabling is not blocked yet.
 *
 * @param page Playwright page
 * @param url Malicious URL to open
 *
 * @returns The URL the page ended up on
 */
export async function openMaliciousUrlAndWaitForBlock(page: Page, url: string): Promise<string> {
    const deadline = Date.now() + WAIT_BLOCKER_TOGGLE_MS;
    let currentUrl = '';

    while (Date.now() < deadline) {
        try {
            await page.goto(url, { waitUntil: 'domcontentloaded' });
        } catch (error) {
            // The extension aborts the navigation while redirecting the tab to
            // the warning page, so an aborted navigation is expected here.
            logger.info(`[ext.blocker-helpers]: Navigation to ${url} was interrupted by the extension: ${error}`);
        }
        await sleep(WAIT_LONG_MS);
        currentUrl = page.url();
        if (currentUrl.includes('safebrowsing')) {
            return currentUrl;
        }
        logger.info(`[ext.blocker-helpers]: The extension has not blocked ${url} yet, navigating again`);
        await sleep(WAIT_STANDARD_MS);
    }
    return currentUrl;
}
