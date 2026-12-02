/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Tests of the extension UI: switching the theme of the options page.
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
import { type BrowserContext } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { isMv3Target } from '../targets';
import { logger } from '../utils/logger';
import { WAIT_BLOCKER_TOGGLE_MS } from '../utils/time-utils';

const isMv3 = isMv3Target();

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    test('Theme change @allure.id:9283', async () => {
        await allure.epic('UI tests');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        // The system theme of the test: the extension pages follow the color
        // scheme of the browser until a theme is chosen in the settings. In
        // Firefox the emulation does not reach extension pages, so there the
        // system theme is the one the browser reports, for the whole test.
        await page.emulateMedia({ colorScheme: 'dark' });
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        let isSystemDark = false;
        let systemBackground = '';
        let darkBackground = '';
        let lightBackground = '';

        await allure.step('Make sure the extension is presented in system theme', async () => {
            logger.info('[ext.ui.vitest]: Step 1: Opening General settings and checking initial theme');
            await optionsPage.navigateToGeneral();

            const initialTheme = await optionsPage.getThemeFromStorage();
            logger.info(`[ext.ui.vitest]: Initial theme: ${initialTheme}`);

            await allure.step('Expected Result', async () => {
                await allure.step('The extension is presented in dark theme', async () => {
                    logger.info(`[ext.ui.vitest]: Current theme is: ${initialTheme}`);
                    expect(initialTheme).toBe('system');
                    expect(await optionsPage.getThemeClass()).toBeNull();
                    isSystemDark = await optionsPage.isDarkColorSchemePreferred();
                    systemBackground = await optionsPage.getBackgroundColor();
                });
            });
        });

        await allure.step('Open the drop-down list and choose dark', async () => {
            logger.info('[ext.ui.vitest]: Step 2: Selecting dark theme from dropdown');
            await optionsPage.selectTheme('dark');

            await allure.step('Expected Result', async () => {
                await allure.step('Nothing is expected to be changed', async () => {
                    const themeAfterDark = await optionsPage.getThemeFromStorage();
                    expect(themeAfterDark).toBe('dark');
                    expect(await optionsPage.getThemeClass()).toBe('dark-mode');
                    darkBackground = await optionsPage.getBackgroundColor();
                    // Nothing changes only when the system theme is dark too.
                    expect(darkBackground === systemBackground).toBe(isSystemDark);
                    logger.info('[ext.ui.vitest]: Dark theme applied successfully');
                });
            });
        });

        await allure.step('Open the drop-down list and choose white', async () => {
            logger.info('[ext.ui.vitest]: Step 3: Selecting light theme from dropdown');
            await optionsPage.selectTheme('light');

            await allure.step('Expected Result', async () => {
                await allure.step('The extension theme should be changed to white', async () => {
                    const themeAfterLight = await optionsPage.getThemeFromStorage();
                    expect(themeAfterLight).toBe('light');
                    expect(await optionsPage.getThemeClass()).toBe('light-mode');
                    lightBackground = await optionsPage.getBackgroundColor();
                    expect(lightBackground).not.toBe(darkBackground);
                    expect(lightBackground === systemBackground).toBe(!isSystemDark);
                    logger.info('[ext.ui.vitest]: Light theme applied successfully');
                });
            });
        });

        await allure.step('Go to the system preferences and change theme to white', async () => {
            logger.info('[ext.ui.vitest]: Step 4: System theme change simulation');
            await page.emulateMedia({ colorScheme: 'light' });
        });

        await allure.step('Return to the extension settings and choose System in the drop-down list', async () => {
            logger.info('[ext.ui.vitest]: Step 5: Selecting system theme from dropdown');
            await optionsPage.selectTheme('system');

            await allure.step('Expected Result', async () => {
                await allure.step('The extension should be presented in white theme', async () => {
                    const themeAfterSystem = await optionsPage.getThemeFromStorage();
                    expect(themeAfterSystem).toBe('system');
                    expect(await optionsPage.getThemeClass()).toBeNull();
                    isSystemDark = await optionsPage.isDarkColorSchemePreferred();
                    expect(await optionsPage.getBackgroundColor())
                        .toBe(isSystemDark ? darkBackground : lightBackground);
                    logger.info('[ext.ui.vitest]: System theme applied successfully');
                });
            });
        });

        await optionsPage.close();
    }, isMv3 ? WAIT_BLOCKER_TOGGLE_MS : undefined);
});
