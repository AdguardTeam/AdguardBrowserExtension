/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Installation tests of the nightly E2E blocker suite: the browser loads
 * the extension build, and the extension opens its thank-you page.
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

import * as allure from 'allure-js-commons';
import { type BrowserContext, type Page } from 'playwright';
import { describe, expect } from 'vitest';

import { WELCOME_PAGE_URL, WELCOME_PAGE_URL_FIREFOX } from '../data/constants';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { testForTargets } from '../helpers/test-for-targets';
import { E2ENightlyTargetId } from '../targets';
import { POST_INSTALL_PAGE_URL_PARTS } from '../utils/browser-launch';
import { logger } from '../utils/logger';
import {
    sleep,
    WAIT_EXTRA_LONG_MS,
    WAIT_SHORT_MS,
} from '../utils/time-utils';

/**
 * Waits for the page the extension opens after installation.
 *
 * @param context Browser context with the installed extension.
 *
 * @returns The thank-you page.
 *
 * @throws Error when the extension does not open the page.
 */
const waitForThankYouPage = async (context: BrowserContext): Promise<Page> => {
    const deadline = Date.now() + WAIT_EXTRA_LONG_MS;

    while (Date.now() < deadline) {
        const thankYouPage = context.pages().find(
            (page) => POST_INSTALL_PAGE_URL_PARTS.some((urlPart) => page.url().includes(urlPart)),
        );

        if (thankYouPage) {
            await thankYouPage.waitForLoadState('domcontentloaded');

            return thankYouPage;
        }

        await sleep(WAIT_SHORT_MS);
    }

    throw new Error('The extension did not open the thank-you page after installation');
};

/**
 * Returns the address of a page without the query string and the hash.
 *
 * @param url Page address.
 *
 * @returns Origin and path of the address.
 */
const getUrlWithoutQuery = (url: string): string => {
    const { origin, pathname } = new URL(url);

    return `${origin}${pathname}`;
};

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    }, { keepPostInstallPages: true });

    testForTargets(
        [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
        'The Chromium installation steps do not apply to Firefox, which has its own installation test',
    )('Install for Chromium browser @allure.id:2841', async () => {
        await allure.epic('01 Installation, Updating and Deleting');
        await allure.feature('01 Installation');
        await allure.label('tag', 'both');

        let thankYouPage: Page;

        await allure.step('Choose the folder and click Select', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Extension is loaded.', async () => {
                    expect(extensionId).toMatch(/^[a-p]{32}$/);
                });
                await allure.step(`${WELCOME_PAGE_URL} page is opened.`, async () => {
                    thankYouPage = await waitForThankYouPage(context);
                    logger.info(`[ext.installation.vitest]: Thank-you page: ${thankYouPage.url()}`);
                    expect(getUrlWithoutQuery(thankYouPage.url())).toBe(WELCOME_PAGE_URL);
                });
            });
        });
        await allure.step('Click Continue with extension.', async () => {
            const configureHeading = thankYouPage.getByRole('heading', { name: 'Configure AdGuard extension' });
            const isInViewport = (): Promise<boolean> => configureHeading.evaluate((heading) => {
                const { top, bottom } = heading.getBoundingClientRect();

                return top < window.innerHeight && bottom > 0;
            });

            expect(await isInViewport()).toBe(false);
            await thankYouPage.getByRole('button', { name: 'Continue with extension', exact: true }).click();

            await allure.step('Expected Result', async () => {
                await allure.step('The page slided to Configure AdGuard extension section.', async () => {
                    await expect.poll(isInViewport, { timeout: WAIT_EXTRA_LONG_MS }).toBe(true);
                });
            });
        });
    });

    testForTargets(
        [E2ENightlyTargetId.FirefoxMv2],
        'The Firefox installation steps do not apply to Chromium, which has its own installation test',
    )('Install for FireFox @allure.id:2843', async () => {
        await allure.epic('01 Installation, Updating and Deleting');
        await allure.feature('01 Installation');
        await allure.label('tag', 'MV2');

        await allure.step('Load the build as a temporary add-on', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Extension is loaded.', async () => {
                    expect(extensionId).toMatch(/^[0-9a-f-]{36}$/);
                });

                const thankYouPageUrl = getUrlWithoutQuery(WELCOME_PAGE_URL_FIREFOX);

                await allure.step(`${thankYouPageUrl} page is opened with the Configure AdGuard section.`, async () => {
                    const thankYouPage = await waitForThankYouPage(context);
                    logger.info(`[ext.installation.vitest]: Thank-you page: ${thankYouPage.url()}`);
                    expect(getUrlWithoutQuery(thankYouPage.url())).toBe(thankYouPageUrl);
                    await thankYouPage
                        .getByRole('heading', { name: 'Configure AdGuard', exact: true })
                        .waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
                });
            });
        });
    });
});
