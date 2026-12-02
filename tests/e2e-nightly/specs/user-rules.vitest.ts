/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file User rules tests of the nightly E2E blocker suite: the editor, the list
 * view, the import and export of rules.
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

import * as allure from 'allure-js-commons';
import { type BrowserContext, type Page } from 'playwright';
import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    BLOCKED_BY_ADGUARD_TEXT,
    EXAMPLE_ORG_BLOCK_RULE,
    EXAMPLE_ORG_URL,
    FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH,
    FIXTURE_PAGES_HOST,
    FIXTURE_PAGES_URL,
} from '../data/constants';
import { isElementHiddenByCosmeticRule, isElementVisible } from '../helpers/cosmetic-rule-helpers';
import { launchExtensionBeforeEach } from '../helpers/launched-extension';
import { BlockerFilteringLogPage } from '../pages/blocker/blocker-filtering-log-page';
import { BlockerOptionsPage } from '../pages/blocker/blocker-options-page';
import { BlockerUserRulesPage } from '../pages/blocker/blocker-user-rules-page';
import { isFirefoxTarget, isMv3Target } from '../targets';
import { buildExtensionUrl } from '../utils/extension-url';
import { logger } from '../utils/logger';
import { getAttachmentPath } from '../utils/test-utils';
import {
    sleep,
    TEST_TIMEOUT_MS,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_MEDIUM_MS,
    WAIT_SHORT_MS,
    WAIT_STANDARD_MS,
} from '../utils/time-utils';

const isFirefox = isFirefoxTarget();
const isMv3 = isMv3Target();

/**
 * Codes of the navigation error the browsers report when the extension stops
 * a page load and opens its blocking page in the tab.
 */
const BLOCKED_NAVIGATION_ERROR_CODES = [
    'ERR_BLOCKED_BY_CLIENT',
    'ERR_ABORTED',
    'NS_BINDING_ABORTED',
    'NS_ERROR_ABORT',
];

/**
 * Tells whether the tab shows the blocking page of the extension. The header
 * is matched through a locator, because its words are joined with a
 * non-breaking space.
 *
 * @param page Page to check.
 *
 * @returns True if the blocking page is shown in the tab.
 */
const isBlockingPageShown = (page: Page): Promise<boolean> => {
    return page.getByText(BLOCKED_BY_ADGUARD_TEXT, { exact: true }).isVisible();
};

/**
 * Opens the address and tells whether the extension showed its blocking page
 * instead. The navigation error alone does not prove it: the browsers report
 * the same codes for a navigation cancelled for any other reason.
 *
 * @param page Page to navigate.
 * @param url Address to open.
 *
 * @returns True if the blocking page is shown in the tab.
 */
const isBlockingPageShownFor = async (page: Page, url: string): Promise<boolean> => {
    try {
        await page.goto(url);
    } catch (error: unknown) {
        const isBlockedNavigationError = error instanceof Error
            && BLOCKED_NAVIGATION_ERROR_CODES.some((code) => error.message.includes(code));
        if (!isBlockedNavigationError) {
            throw error;
        }
    }

    await sleep(WAIT_MEDIUM_MS);

    return isBlockingPageShown(page);
};

describe('Blocker Extension Tests', () => {
    let context: BrowserContext;

    let extensionId: string;

    launchExtensionBeforeEach((launched) => {
        context = launched.context;
        extensionId = launched.extensionId;
    });

    test('Add user rule @allure.id:12790', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();

        await allure.step('Create a rule in editor view', async () => {
            await allure.step('Click the view toggle', async () => {
                await userRulesPage.switchToEditorView();
                logger.info('[ext.user-rules.vitest]: Switched to editor view');
                await allure.step('Expected Result', async () => {
                    await allure.step('The text input area is shown', async () => {});
                });
            });

            await allure.step('Type example.com##h1 on a new line and press Save', async () => {
                logger.info('[ext.user-rules.vitest]: Adding rule: example.com##h1');
                await userRulesPage.addRules('example.com##h1');
                await allure.step('Expected Result', async () => {
                    await allure.step('The rule is saved', async () => {
                        const results = await userRulesPage.verifyRulesPresent(['example.com##h1']);
                        expect(results['example.com##h1']).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule example.com##h1 saved');
                    });
                });
            });

            await allure.step('Click the view toggle', async () => {
                await userRulesPage.switchToListView();
                logger.info('[ext.user-rules.vitest]: Switched back to list view');
                await allure.step('Expected Result', async () => {
                    await allure.step('The rule appears in the list with blocking rule icon', async () => {
                        const isInList = await userRulesPage.isRuleInList('example.com##h1');
                        expect(isInList).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule example.com##h1 appears in list');
                    });
                });
            });

            await allure.step('Open https://www.example.com', async () => {
                logger.info('[ext.user-rules.vitest]: Verifying h1 is hidden on example.com');
                const testPage = await context.newPage();
                await testPage.goto('https://www.example.com', { waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The h1 element is hidden', async () => {
                        const h1Visible = await testPage.locator('h1').isVisible().catch(() => false);
                        expect(h1Visible).toBe(false);
                        logger.info(`[ext.user-rules.vitest]: ✓ h1 is hidden (visible: ${h1Visible})`);
                    });
                });

                await testPage.close();
            });
        });

        await allure.step('Create a rule in list view', async () => {
            await allure.step('Click the Add rule button', async () => {
                logger.info('[ext.user-rules.vitest]: Clicking Create rule button in list view');
                await optionsPage.bringToFront();
                await userRulesPage.switchToListView();
                await userRulesPage.clickCreateRule();
                await allure.step('Expected Result', async () => {
                    await allure.step('An input field appears', async () => {
                        const editorVisible = await userRulesPage.getEditorArea().isVisible().catch(() => false);
                        expect(editorVisible).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Editor area is visible');
                    });
                });
            });

            await allure.step('Enter example.com##p and confirm', async () => {
                logger.info('[ext.user-rules.vitest]: Typing rule: example.com##p');
                await userRulesPage.typeInEditorAndSave('example.com##p');
                await allure.step('Expected Result', async () => {
                    await allure.step('The rule appears in the list with blocking rule icon', async () => {
                        const isInList = await userRulesPage.isRuleInList('example.com##p');
                        expect(isInList).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule example.com##p appears in list');
                    });
                });
            });

            await allure.step('Open https://www.example.com', async () => {
                logger.info('[ext.user-rules.vitest]: Verifying p is hidden on example.com');
                const testPage = await context.newPage();
                await testPage.goto('https://www.example.com', { waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The p element is hidden', async () => {
                        const pVisible = await testPage.locator('p').first().isVisible().catch(() => false);
                        expect(pVisible).toBe(false);
                        logger.info(`[ext.user-rules.vitest]: ✓ p is hidden (visible: ${pVisible})`);
                    });
                });

                await testPage.close();
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Add user rule');
    }, WAIT_BLOCKER_TOGGLE_MS);

    test('Adding rule that blocks website loading @allure.id:9268', async () => {
        if (isFirefox) {
            await allure.epic('User Rules');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const userRulesPage = new BlockerUserRulesPage(page);

            await allure.step('Open User Rules section', async () => {
                logger.info('[ext.user-rules.vitest]: Step 1: Opening User Rules section');
                await optionsPage.navigateToUserFilter();
                await userRulesPage.verifyPageLoaded();
                await userRulesPage.clearAllRules();
            });

            await allure.step('Add blocking rule for example.org', async () => {
                logger.info('[ext.user-rules.vitest]: Step 2: Adding user rule: example.org^$document');
                await userRulesPage.addRules(EXAMPLE_ORG_BLOCK_RULE);

                await allure.step('Expected Result', async () => {
                    await allure.step('Rule is saved', async () => {
                        logger.info('[ext.user-rules.vitest]: User rule added and saved');
                    });
                });
            });

            await allure.step('Verify example.org is blocked', async () => {
                logger.info('[ext.user-rules.vitest]: Step 3: Navigating to example.org to verify blocking');

                const testPage = await context.newPage();
                const isBlocked = await isBlockingPageShownFor(testPage, EXAMPLE_ORG_URL);

                await allure.step('Expected Result', async () => {
                    await allure.step('Access blocked by AdGuard message is shown', async () => {
                        logger.info(`[ext.user-rules.vitest]: Page blocked status: ${isBlocked}`);
                        expect(isBlocked).toBe(true);
                    });
                });

                await testPage.close();
            });

            await allure.step('Clear user rules', async () => {
                logger.info('[ext.user-rules.vitest]: Step 4: Clearing user rules');
                await optionsPage.bringToFront();
                await userRulesPage.clearAllRules();

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules are cleared', async () => {
                        logger.info('[ext.user-rules.vitest]: User rules cleared');
                    });
                });
            });

            await allure.step('Verify example.org is accessible', async () => {
                logger.info('[ext.user-rules.vitest]: Step 5: Navigating to example.org to verify it loads normally');

                const testPage = await context.newPage();
                let isAccessible = false;

                if (isFirefox) {
                    for (let attempt = 0; attempt < 5 && !isAccessible; attempt += 1) {
                        try {
                            await testPage.goto(EXAMPLE_ORG_URL);
                            await sleep(WAIT_MEDIUM_MS);
                            const pageContent = await testPage.textContent('body');
                            isAccessible = !!pageContent && !(await isBlockingPageShown(testPage));
                        } catch (error) {
                            logger.warn(`[ext.user-rules.vitest]: Navigation aborted while waiting for rule clear to apply: ${error}`);
                        }
                        if (!isAccessible && attempt < 4) {
                            await sleep(WAIT_STANDARD_MS);
                        }
                    }
                } else {
                    await testPage.goto(EXAMPLE_ORG_URL);
                    await sleep(WAIT_MEDIUM_MS);

                    const pageContent = await testPage.textContent('body');
                    isAccessible = !!pageContent && !(await isBlockingPageShown(testPage));
                }

                await allure.step('Expected Result', async () => {
                    await allure.step('Page is accessible (not blocked)', async () => {
                        logger.info(`[ext.user-rules.vitest]: Page accessible status: ${isAccessible}`);
                        expect(isAccessible).toBe(true);
                    });
                });

                await testPage.close();
            });

            await optionsPage.close();
        } else {
            await allure.epic('User Rules');
            await allure.label('tag', 'both');

            const page = await context.newPage();
            const optionsPage = new BlockerOptionsPage(page, extensionId);
            const userRulesPage = new BlockerUserRulesPage(page);

            await allure.step('Open User Rules section', async () => {
                logger.info('[ext.user-rules.vitest]: Step 1: Opening User Rules section');
                await optionsPage.navigateToUserFilter();
                await userRulesPage.verifyPageLoaded();
                await userRulesPage.clearAllRules();
            });

            await allure.step('Add blocking rule for example.org', async () => {
                logger.info('[ext.user-rules.vitest]: Step 2: Adding user rule: example.org^$document');
                await userRulesPage.addRules(EXAMPLE_ORG_BLOCK_RULE);

                await allure.step('Expected Result', async () => {
                    await allure.step('Rule is saved', async () => {
                        logger.info('[ext.user-rules.vitest]: User rule added and saved');
                    });
                });
            });

            await allure.step('Verify example.org is blocked', async () => {
                logger.info('[ext.user-rules.vitest]: Step 3: Navigating to example.org to verify blocking');

                const testPage = await context.newPage();
                const isBlocked = await isBlockingPageShownFor(testPage, EXAMPLE_ORG_URL);

                await allure.step('Expected Result', async () => {
                    await allure.step('Access blocked by AdGuard message is shown', async () => {
                        logger.info(`[ext.user-rules.vitest]: Page blocked status: ${isBlocked}`);
                        expect(isBlocked).toBe(true);
                    });
                });

                await testPage.close();
            });

            await allure.step('Clear user rules', async () => {
                logger.info('[ext.user-rules.vitest]: Step 4: Clearing user rules');
                await optionsPage.bringToFront();
                await userRulesPage.clearAllRules();

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules are cleared', async () => {
                        logger.info('[ext.user-rules.vitest]: User rules cleared');
                    });
                });
            });

            await allure.step('Verify example.org is accessible', async () => {
                logger.info('[ext.user-rules.vitest]: Step 5: Navigating to example.org to verify it loads normally');

                const testPage = await context.newPage();
                await testPage.goto(EXAMPLE_ORG_URL);
                await sleep(WAIT_MEDIUM_MS);

                const pageContent = await testPage.textContent('body');
                const isAccessible = !!pageContent && !(await isBlockingPageShown(testPage));

                await allure.step('Expected Result', async () => {
                    await allure.step('Example Domain message is shown in browser', async () => {
                        logger.info(`[ext.user-rules.vitest]: Page accessible status: ${isAccessible}`);
                        expect(isAccessible).toBe(true);
                    });
                });

                await testPage.close();
            });

            await optionsPage.close();
        }
    }, WAIT_BLOCKER_TOGGLE_MS);

    test('Disable User rules @allure.id:12783', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const HIDE_RULE = `${FIXTURE_PAGES_HOST}##.header`;
        const TEST_PAGE_URL = FIXTURE_PAGES_URL;

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(HIDE_RULE);
        await userRulesPage.enableUserRules();

        const testPage = await context.newPage();

        await allure.step('Verify global user rules switch', async () => {
            await allure.step('Go to championat.com and verify the header is hidden', async () => {
                logger.info('[ext.user-rules.vitest]: Navigating to test page to verify .header is hidden');
                await testPage.goto(TEST_PAGE_URL, { waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The .header element is not visible', async () => {
                        expect(await isElementHiddenByCosmeticRule(testPage, '.header')).toBe(true);
                    });
                });
            });

            await allure.step('Toggle off the User rules switch', async () => {
                logger.info('[ext.user-rules.vitest]: Disabling global user rules switch');
                await optionsPage.bringToFront();
                await userRulesPage.disableUserRules();

                await allure.step('Expected Result', async () => {
                    await allure.step('List view is grayed out', async () => {
                        const isDisabled = await userRulesPage.isListViewDisabled();
                        expect(isDisabled).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ List view is disabled (grayed out)');
                    });
                });
            });

            await allure.step('Go to championat.com and reload the page', async () => {
                logger.info('[ext.user-rules.vitest]: Reloading test page with user rules disabled');
                await testPage.reload({ waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The .header element is visible \u2014 user rules are disabled', async () => {
                        expect(await isElementVisible(testPage, '.header')).toBe(true);
                    });
                });
            });

            await allure.step('Toggle on the User rules switch', async () => {
                logger.info('[ext.user-rules.vitest]: Enabling global user rules switch');
                await optionsPage.bringToFront();
                await userRulesPage.enableUserRules();

                await allure.step('Expected Result', async () => {
                    await allure.step('List view is active', async () => {
                        const isDisabled = await userRulesPage.isListViewDisabled();
                        expect(isDisabled).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ List view is active');
                    });
                });
            });

            await allure.step('Go to championat.com and reload the page', async () => {
                logger.info('[ext.user-rules.vitest]: Reloading test page with user rules enabled');
                await testPage.reload({ waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The .header element is not visible \u2014 user rules are enabled', async () => {
                        expect(await isElementHiddenByCosmeticRule(testPage, '.header')).toBe(true);
                    });
                });
            });
        });

        await allure.step('Verify per-rule disable in list view', async () => {
            await allure.step('Toggle off a rule using its checkbox', async () => {
                logger.info(`[ext.user-rules.vitest]: Disabling rule: ${HIDE_RULE}`);
                await optionsPage.bringToFront();
                await userRulesPage.switchToListView();
                await userRulesPage.toggleRuleByName(HIDE_RULE);

                await allure.step('Expected Result', async () => {
                    await allure.step('Rule is grayed out', async () => {
                        const isEnabled = await userRulesPage.isRuleEnabled(HIDE_RULE);
                        expect(isEnabled).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule is grayed out (disabled)');
                    });
                });
            });

            await allure.step('Go to championat.com and reload the page', async () => {
                logger.info('[ext.user-rules.vitest]: Reloading test page with rule disabled');
                await testPage.reload({ waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The .header element is visible \u2014 rule is disabled', async () => {
                        expect(await isElementVisible(testPage, '.header')).toBe(true);
                    });
                });
            });

            await allure.step('Toggle on the rule using its checkbox', async () => {
                logger.info(`[ext.user-rules.vitest]: Enabling rule: ${HIDE_RULE}`);
                await optionsPage.bringToFront();
                await userRulesPage.switchToListView();
                await userRulesPage.toggleRuleByName(HIDE_RULE);

                await allure.step('Expected Result', async () => {
                    await allure.step('Rule is displayed as enabled', async () => {
                        const isEnabled = await userRulesPage.isRuleEnabled(HIDE_RULE);
                        expect(isEnabled).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule is enabled');
                    });
                });
            });

            await allure.step('Go to championat.com and reload the page', async () => {
                logger.info('[ext.user-rules.vitest]: Reloading test page with rule enabled');
                await testPage.reload({ waitUntil: 'load' });

                await allure.step('Expected Result', async () => {
                    await allure.step('The .header element is not visible \u2014 rule is enabled again', async () => {
                        expect(await isElementHiddenByCosmeticRule(testPage, '.header')).toBe(true);
                    });
                });
            });
        });

        await testPage.close();
        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Disable User rules');
    }, WAIT_BLOCKER_TOGGLE_MS);

    test('Delete all rules @allure.id:12801', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const TEST_RULES = [
            'example.org##h1',
            '||ads.example.com^',
            '||tracker.example.com^',
        ];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(TEST_RULES);
        await userRulesPage.switchToListView();

        await allure.step('Delete all rules via kebab menu', async () => {
            await allure.step('Click kebab menu → click Delete all', async () => {
                logger.info('[ext.user-rules.vitest]: Opening kebab menu and clicking Delete all');
                await userRulesPage.clickKebabMenu();
                await userRulesPage.clickDeleteAllInMenu();

                await allure.step('Expected Result', async () => {
                    await allure.step('Confirm modal appears', async () => {
                        const isVisible = await userRulesPage.isDeleteAllDialogVisible();
                        expect(isVisible).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Confirm modal is visible');
                    });
                    await allure.step('Modal has Delete all and Cancel buttons', async () => {
                        const hasDeleteAll = await userRulesPage.hasDeleteAllButtonInDialog();
                        expect(hasDeleteAll).toBe(true);
                        const hasCancel = await userRulesPage.hasCancelButtonInDialog();
                        expect(hasCancel).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Modal has Delete all and Cancel buttons');
                    });
                    await allure.step('Modal has X close button', async () => {
                        const hasClose = await userRulesPage.hasCloseButtonInDialog();
                        expect(hasClose).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Modal has X close button');
                    });
                });
            });

            await allure.step('Click Cancel', async () => {
                logger.info('[ext.user-rules.vitest]: Clicking Cancel in Delete all dialog');
                await userRulesPage.clickCancelInDeleteAllDialog();

                await allure.step('Expected Result', async () => {
                    await allure.step('Modal closes', async () => {
                        const isVisible = await userRulesPage.isDeleteAllDialogVisible();
                        expect(isVisible).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Modal closed after Cancel');
                    });
                    await allure.step('Rules remain unchanged in the list', async () => {
                        await TEST_RULES.reduce(async (acc, rule) => {
                            await acc;
                            const inList = await userRulesPage.isRuleInList(rule);
                            expect(inList).toBe(true);
                        }, Promise.resolve());
                        logger.info('[ext.user-rules.vitest]: ✓ All rules remain in the list after Cancel');
                    });
                });
            });

            await allure.step('Open kebab menu → click Delete all → click X', async () => {
                logger.info('[ext.user-rules.vitest]: Opening kebab menu, clicking Delete all, then X');
                await userRulesPage.clickKebabMenu();
                await userRulesPage.clickDeleteAllInMenu();
                await userRulesPage.clickCloseInDeleteAllDialog();

                await allure.step('Expected Result', async () => {
                    await allure.step('Modal closes', async () => {
                        const isVisible = await userRulesPage.isDeleteAllDialogVisible();
                        expect(isVisible).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Modal closed after X');
                    });
                    await allure.step('Rules remain unchanged in the list', async () => {
                        await TEST_RULES.reduce(async (acc, rule) => {
                            await acc;
                            const inList = await userRulesPage.isRuleInList(rule);
                            expect(inList).toBe(true);
                        }, Promise.resolve());
                        logger.info('[ext.user-rules.vitest]: ✓ All rules remain in the list after X');
                    });
                });
            });

            await allure.step('Open kebab menu → click Delete all → click Delete all', async () => {
                logger.info('[ext.user-rules.vitest]: Opening kebab menu, clicking Delete all, confirming Delete all');
                await userRulesPage.clickKebabMenu();
                await userRulesPage.clickDeleteAllInMenu();
                await userRulesPage.clickDeleteAllInDialog();

                await allure.step('Expected Result', async () => {
                    await allure.step('All rules are removed from the list', async () => {
                        await TEST_RULES.reduce(async (acc, rule) => {
                            await acc;
                            const inList = await userRulesPage.isRuleInList(rule);
                            expect(inList).toBe(false);
                        }, Promise.resolve());
                        logger.info('[ext.user-rules.vitest]: ✓ All rules removed from the list');
                    });
                    await allure.step('Success notification appears', async () => {
                        const notificationText = await userRulesPage.getNotificationText();
                        expect(notificationText).toContain('All user rules deleted');
                        logger.info(`[ext.user-rules.vitest]: ✓ Success notification: ${notificationText}`);
                    });
                    await allure.step('Empty state is shown', async () => {
                        const isEmpty = await userRulesPage.isEmptyState();
                        expect(isEmpty).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Empty state is shown');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Delete all rules');
    }, TEST_TIMEOUT_MS);

    test('Delete user rules @allure.id:12786', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULE_1 = '||example.com^$removeparam=test';
        const RULE_2 = 'example.com##.banner';
        const RULE_3 = '@@||test.com^';

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules([RULE_1, RULE_2, RULE_3]);
        await userRulesPage.enableUserRules();
        await userRulesPage.switchToListView();

        await allure.step('Delete a single rule in list view', async () => {
            await allure.step('Observe the notification area at the bottom of the page', async () => {
                logger.info('[ext.user-rules.vitest]: Deleting rule in list view to trigger snackbar');
                await userRulesPage.deleteRuleInListByName(RULE_1);

                await allure.step('Expected Result', async () => {
                    await allure.step(
                        'A snackbar appears showing the deleted rule text and an Undo button',
                        async () => {
                            const isVisible = await userRulesPage.waitForNotification();
                            expect(isVisible).toBe(true);
                            const hasUndo = await userRulesPage.hasUndoButtonInNotification(0);
                            expect(hasUndo).toBe(true);
                            const text = await userRulesPage.getNotificationText();
                            expect(text).toContain(RULE_1);
                            logger.info(`[ext.user-rules.vitest]: ✓ Snackbar with Undo visible, text: ${text}`);
                        },
                    );
                });
            });

            await allure.step('Click the trash icon on any rule row', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('The rule is removed from the list', async () => {
                        const inList = await userRulesPage.isRuleInList(RULE_1);
                        expect(inList).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule removed from list');
                    });
                });
            });
            await userRulesPage.dismissNotification(0);
        });

        await allure.step('Delete a single rule in editor view', async () => {
            await allure.step('Select a rule line and press Backspace/Delete', async () => {
                logger.info(`[ext.user-rules.vitest]: Deleting line "${RULE_2}" in editor`);
                await userRulesPage.selectAndDeleteLineInEditor(RULE_2);

                await allure.step('Expected Result', async () => {
                    await allure.step('The line is removed from the editor', async () => {
                        const content = await userRulesPage.getEditorArea().textContent();
                        expect(content).not.toContain(RULE_2);
                        logger.info('[ext.user-rules.vitest]: ✓ Line removed from editor');
                    });
                });
            });

            await allure.step('Press Save, then switch to list view', async () => {
                logger.info('[ext.user-rules.vitest]: Saving changes and switching to list view');
                await userRulesPage.saveRuleChanges();
                await userRulesPage.switchToListView();

                await allure.step('Expected Result', async () => {
                    await allure.step('The deleted rule is no longer present in the list', async () => {
                        const inList = await userRulesPage.isRuleInList(RULE_2);
                        expect(inList).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule not in list after editor delete');
                    });
                });
            });
        });

        await allure.step('Delete multiple rules in editor view', async () => {
            await userRulesPage.addRules([RULE_1, RULE_2]);
            await userRulesPage.switchToEditorView();

            await allure.step('Select multiple rule lines and delete them', async () => {
                logger.info('[ext.user-rules.vitest]: Deleting multiple lines in editor');
                await userRulesPage.selectAndDeleteMultipleLinesInEditor([RULE_1, RULE_2]);

                await allure.step('Expected Result', async () => {
                    await allure.step('The selected lines are removed from the editor', async () => {
                        const content = await userRulesPage.getEditorArea().textContent();
                        expect(content).not.toContain(RULE_1);
                        expect(content).not.toContain(RULE_2);
                        logger.info('[ext.user-rules.vitest]: ✓ Multiple lines removed from editor');
                    });
                });
            });

            await allure.step('Press Save, then switch to list view', async () => {
                logger.info('[ext.user-rules.vitest]: Saving changes and switching to list view');
                await userRulesPage.saveRuleChanges();
                await userRulesPage.switchToListView();

                await allure.step('Expected Result', async () => {
                    await allure.step('The deleted rules are no longer present in the list', async () => {
                        const inList1 = await userRulesPage.isRuleInList(RULE_1);
                        const inList2 = await userRulesPage.isRuleInList(RULE_2);
                        expect(inList1).toBe(false);
                        expect(inList2).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Rules not in list after multi-delete');
                    });
                });
            });
        });

        await allure.step('Sequential deletion in list view', async () => {
            await userRulesPage.addRules([RULE_1, RULE_2]);
            await userRulesPage.switchToListView();

            await allure.step(
                'Delete ||example.com^$removeparam=test, then immediately delete example.com##.banner',
                async () => {
                    logger.info('[ext.user-rules.vitest]: Deleting two rules sequentially');
                    await userRulesPage.deleteRuleInListByName(RULE_1);
                    await userRulesPage.deleteRuleInListByName(RULE_2);

                    await allure.step('Expected Result', async () => {
                        await allure.step(
                            'Both rules are removed; snackbars stack — first deleted at the bottom, second on top',
                            async () => {
                                const countReached = await userRulesPage.waitForNotificationCount(2);
                                expect(countReached).toBe(true);
                                const count = await userRulesPage.getNotificationCount();
                                expect(count).toBe(2);
                                const topText = await userRulesPage.getNotificationText();
                                expect(topText).toContain(RULE_2);
                                logger.info(`[ext.user-rules.vitest]: ✓ Two snackbars stacked, top text: ${topText}`);
                            },
                        );
                    });
                },
            );

            await allure.step('Click Undo on each snackbar', async () => {
                logger.info('[ext.user-rules.vitest]: Undoing each snackbar');
                await userRulesPage.clickUndoInNotification(1);
                await userRulesPage.clickUndoInNotification(0);

                await allure.step('Expected Result', async () => {
                    await allure.step('Each Undo restores only its own deleted rule', async () => {
                        const inList1 = await userRulesPage.isRuleInList(RULE_1);
                        const inList2 = await userRulesPage.isRuleInList(RULE_2);
                        expect(inList1).toBe(true);
                        expect(inList2).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Both rules restored by separate Undo');
                    });
                });
            });
        });

        await allure.step('Undo deletion via snackbar', async () => {
            await allure.step('Click the Undo button in the snackbar', async () => {
                logger.info('[ext.user-rules.vitest]: Deleting rule then undoing via snackbar');
                await userRulesPage.deleteRuleInListByName(RULE_1);
                await userRulesPage.clickUndoInNotification(0);
                await userRulesPage.waitForNotificationToDisappear();

                await allure.step('Expected Result', async () => {
                    await allure.step(
                        'The snackbar is dismissed; the deleted rule reappears at its original position '
                        + 'with its original text',
                        async () => {
                            const notifVisible = await userRulesPage.isNotificationVisible();
                            expect(notifVisible).toBe(false);
                            const inList = await userRulesPage.isRuleInList(RULE_1);
                            expect(inList).toBe(true);
                            logger.info('[ext.user-rules.vitest]: ✓ Snackbar dismissed, rule restored');
                        },
                    );
                });
            });
        });

        await allure.step('Undo top snackbar only after sequential deletion', async () => {
            await allure.step(
                'Delete two rules sequentially, click Undo on the top snackbar, wait for the bottom one to '
                + 'auto-dismiss',
                async () => {
                    logger.info('[ext.user-rules.vitest]: Deleting two rules, undoing top, waiting bottom auto-dismiss');
                    await userRulesPage.deleteRuleInListByName(RULE_1);
                    await userRulesPage.deleteRuleInListByName(RULE_2);
                    await userRulesPage.waitForNotificationCount(2);
                    await userRulesPage.clickUndoInNotification(0);
                    await userRulesPage.waitForNotificationToDisappear();

                    await allure.step('Expected Result', async () => {
                        await allure.step(
                            'The rule from the top snackbar is restored; the rule from the bottom snackbar '
                            + 'remains deleted',
                            async () => {
                                const rule2InList = await userRulesPage.isRuleInList(RULE_2);
                                const rule1InList = await userRulesPage.isRuleInList(RULE_1);
                                expect(rule2InList).toBe(true);
                                expect(rule1InList).toBe(false);
                                logger.info('[ext.user-rules.vitest]: ✓ Top rule restored, bottom rule remains deleted');
                            },
                        );
                    });
                },
            );
        });

        await allure.step('Snackbar auto-dismiss', async () => {
            await userRulesPage.addRules(RULE_1);
            await userRulesPage.switchToListView();

            await allure.step(
                'Delete a rule and do not click Undo — wait ~4 seconds until the snackbar disappears',
                async () => {
                    logger.info('[ext.user-rules.vitest]: Deleting rule and waiting for auto-dismiss');
                    await userRulesPage.deleteRuleInListByName(RULE_1);
                    await userRulesPage.waitForNotificationToDisappear();

                    await allure.step('Expected Result', async () => {
                        await allure.step(
                            'The rule remains deleted; refreshing confirms the deletion is persisted',
                            async () => {
                                const notifVisible = await userRulesPage.isNotificationVisible();
                                expect(notifVisible).toBe(false);
                                const inList = await userRulesPage.isRuleInList(RULE_1);
                                expect(inList).toBe(false);
                                logger.info('[ext.user-rules.vitest]: ✓ Auto-dismissed, rule remains deleted');
                            },
                        );
                    });
                },
            );
        });

        await allure.step('Dismiss snackbar', async () => {
            await userRulesPage.addRules(RULE_1);
            await userRulesPage.switchToListView();

            await allure.step('Delete a rule, then click X on the snackbar', async () => {
                logger.info('[ext.user-rules.vitest]: Deleting rule then dismissing via X');
                await userRulesPage.deleteRuleInListByName(RULE_1);
                await userRulesPage.dismissNotification(0);

                await allure.step('Expected Result', async () => {
                    await allure.step('Snackbar closes; rule remains deleted and is NOT restored', async () => {
                        const notifVisible = await userRulesPage.isNotificationVisible();
                        expect(notifVisible).toBe(false);
                        const inList = await userRulesPage.isRuleInList(RULE_1);
                        expect(inList).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Snackbar dismissed via X, rule remains deleted');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Delete user rules');
    }, TEST_TIMEOUT_MS);

    test('Edit rule @allure.id:12798', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const ORIGINAL_RULE = '||example.com^$script';
        const MODIFIED_RULE = '||example.com^$script,third-party';

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(ORIGINAL_RULE);
        await userRulesPage.enableUserRules();
        await userRulesPage.switchToListView();

        await allure.step('Edit rule via per-rule action in list view', async () => {
            await allure.step('Click the edit icon on rule ||example.com^$script', async () => {
                logger.info('[ext.user-rules.vitest]: Clicking edit icon on rule');
                await userRulesPage.clickEditRuleInListByName(ORIGINAL_RULE);

                await allure.step('Expected Result', async () => {
                    await allure.step(
                        'Editor opens in Edit mode. Cursor is positioned at the end of the ||example.com^$script line',
                        async () => {
                            const isEditorVisible = await userRulesPage.getEditorArea().isVisible();
                            expect(isEditorVisible).toBe(true);
                            logger.info('[ext.user-rules.vitest]: ✓ Editor opened in Edit mode');
                        },
                    );
                });
            });

            await allure.step('Modify the rule text to ||example.com^$script,third-party', async () => {
                logger.info(`[ext.user-rules.vitest]: ${isMv3 ? 'Typing modification text,third-party' : 'Typing modification text ,third-party'}`);
                await userRulesPage.typeInEditor(',third-party');

                await allure.step('Expected Result', async () => {
                    await allure.step('Rule text is modified in the editor', async () => {
                        const content = await userRulesPage.getEditorArea().textContent();
                        expect(content).toContain(MODIFIED_RULE);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule text modified in editor');
                    });
                });
            });

            await allure.step('Save the changes (e.g. Ctrl+S/Cmd+S)', async () => {
                logger.info('[ext.user-rules.vitest]: Saving via keyboard shortcut');
                await userRulesPage.saveWithShortcut();

                await allure.step('Expected Result', async () => {
                    await allure.step(
                        'The rule is saved: the inline editor closes and the row shows the edited text',
                        async () => {
                            await userRulesPage.waitForInlineRuleSaved(MODIFIED_RULE);
                            logger.info('[ext.user-rules.vitest]: ✓ Inline edit saved');
                        },
                    );
                });
            });

            await allure.step('Switch to the list view', async () => {
                logger.info('[ext.user-rules.vitest]: Switching to list view');
                await userRulesPage.switchToListView();

                await allure.step('Expected Result', async () => {
                    await allure.step('The rule now displays as ||example.com^$script,third-party', async () => {
                        const inList = await userRulesPage.isRuleInList(MODIFIED_RULE);
                        expect(inList).toBe(true);
                        const originalInList = await userRulesPage.isRuleInList(ORIGINAL_RULE);
                        expect(originalInList).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Modified rule displayed in list view');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Edit rule');
    }, TEST_TIMEOUT_MS);

    test('Switch User rules view @allure.id:12791', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULE = 'example.com##h1';

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(RULE);
        await userRulesPage.switchToListView();

        await allure.step('Toggle from list to editor', async () => {
            await allure.step('Click the view toggle', async () => {
                logger.info('[ext.user-rules.vitest]: Switching to editor view');
                await userRulesPage.switchToEditorView();

                await allure.step('Expected Result', async () => {
                    await allure.step('The view switches to editor', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ View switched to editor');
                    });
                });
            });

            await allure.step('Verify the rule content is preserved', async () => {
                logger.info('[ext.user-rules.vitest]: Verifying rule content in editor');
                const results = await userRulesPage.verifyRulesPresent([RULE]);

                await allure.step('Expected Result', async () => {
                    await allure.step('example.com##h1 is present in the editor', async () => {
                        expect(results[RULE]).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule content preserved in editor');
                    });
                });
            });
        });

        await allure.step('Toggle from editor back to list', async () => {
            await allure.step('Click the view toggle', async () => {
                logger.info('[ext.user-rules.vitest]: Switching back to list view');
                await userRulesPage.switchToListView();

                await allure.step('Expected Result', async () => {
                    await allure.step('The view switches back to list', async () => {
                        const isList = await userRulesPage.isInListView();
                        expect(isList).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ View switched back to list');
                    });
                });
            });

            await allure.step('Verify the rule is still displayed', async () => {
                logger.info('[ext.user-rules.vitest]: Verifying rule is still in list');
                const inList = await userRulesPage.isRuleInList(RULE);

                await allure.step('Expected Result', async () => {
                    await allure.step('example.com##h1 appears in the list with blocking rule icon', async () => {
                        expect(inList).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule still displayed in list view');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Switch User rules view');
    }, TEST_TIMEOUT_MS);

    test('Search/filter rules in list view @allure.id:12797', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULES = [
            'example.com##h1',
            '||ads.example.com^',
            '||tracker.test.org^',
            '@@||allowed.test.org^',
        ];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(RULES);

        await allure.step('Verify search input is not available in editor view', async () => {
            await userRulesPage.switchToEditorView();
            const isEditor = await userRulesPage.isInEditorView();
            expect(isEditor).toBe(true);

            await allure.step('Expected Result', async () => {
                await allure.step('Search input is not visible in editor view', async () => {
                    const isSearchVisible = await userRulesPage.isSearchInputVisible();
                    expect(isSearchVisible).toBe(false);
                    logger.info('[ext.user-rules.vitest]: ✓ Search input not available in editor view');
                });
            });

            await userRulesPage.switchToListView();
        });

        await allure.step('Search/filter rules in list view', async () => {
            await allure.step('Type example.com in the search input', async () => {
                logger.info('[ext.user-rules.vitest]: Searching for: example.com');
                await userRulesPage.fillSearchInput('example.com');

                await allure.step('Expected Result', async () => {
                    await allure.step('X clear button appears', async () => {
                        const isVisible = await userRulesPage.isClearSearchButtonVisible();
                        expect(isVisible).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Clear button appeared');
                    });
                    await allure.step('Only rules containing example.com are displayed', async () => {
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(2);
                        expect(visible).toContain('example.com##h1');
                        expect(visible).toContain('||ads.example.com^');
                        logger.info(`[ext.user-rules.vitest]: ✓ ${visible.length} rules with example.com displayed`);
                    });
                });
            });

            await allure.step('Type eXAMPLE in the search input', async () => {
                logger.info('[ext.user-rules.vitest]: Searching for: eXAMPLE (case-insensitive)');
                await userRulesPage.fillSearchInput('eXAMPLE');

                await allure.step('Expected Result', async () => {
                    await allure.step('Rules with example are displayed regardless of case', async () => {
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(2);
                        expect(visible).toContain('example.com##h1');
                        expect(visible).toContain('||ads.example.com^');
                        logger.info('[ext.user-rules.vitest]: ✓ Case-insensitive search works');
                    });
                });
            });

            await allure.step('Type # in the search input', async () => {
                logger.info('[ext.user-rules.vitest]: Searching for: #');
                await userRulesPage.fillSearchInput('#');

                await allure.step('Expected Result', async () => {
                    await allure.step('Only rules containing # are displayed', async () => {
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(1);
                        expect(visible).toContain('example.com##h1');
                        logger.info('[ext.user-rules.vitest]: ✓ Only # rules displayed');
                    });
                });
            });

            await allure.step('Type .com in the search input', async () => {
                logger.info('[ext.user-rules.vitest]: Searching for: .com');
                await userRulesPage.fillSearchInput('.com');

                await allure.step('Expected Result', async () => {
                    await allure.step('Only rules containing .com are displayed', async () => {
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(2);
                        expect(visible).toContain('example.com##h1');
                        expect(visible).toContain('||ads.example.com^');
                        logger.info('[ext.user-rules.vitest]: ✓ Only .com rules displayed');
                    });
                });
            });

            await allure.step('Type xyz123 in the search input', async () => {
                logger.info('[ext.user-rules.vitest]: Searching for: xyz123 (no match)');
                await userRulesPage.fillSearchInput('xyz123');

                await allure.step('Expected Result', async () => {
                    await allure.step('Empty state is shown', async () => {
                        const isNoMatch = await userRulesPage.isNoMatchVisible();
                        expect(isNoMatch).toBe(true);
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(0);
                        logger.info('[ext.user-rules.vitest]: ✓ Nothing found shown');
                    });
                });
            });
        });

        await allure.step('Clear search', async () => {
            await allure.step('Click the X button', async () => {
                logger.info('[ext.user-rules.vitest]: Clearing search via X button');
                await userRulesPage.clearSearchInput();

                await allure.step('Expected Result', async () => {
                    await allure.step('Search input is cleared', async () => {
                        const hasClear = await userRulesPage.isClearSearchButtonVisible();
                        expect(hasClear).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Search input cleared');
                    });
                    await allure.step('All rules are displayed', async () => {
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(RULES.length);
                        logger.info(`[ext.user-rules.vitest]: ✓ All ${RULES.length} rules displayed`);
                    });
                });
            });

            await allure.step('Type text and press Escape', async () => {
                logger.info('[ext.user-rules.vitest]: Typing text and pressing Escape');
                await userRulesPage.fillSearchInput('example');
                const hasClearBefore = await userRulesPage.isClearSearchButtonVisible();
                expect(hasClearBefore).toBe(true);
                await userRulesPage.clearSearchWithEscape();

                await allure.step('Expected Result', async () => {
                    await allure.step('All rules are displayed', async () => {
                        const visible = await userRulesPage.getVisibleRules();
                        expect(visible.length).toBe(RULES.length);
                        logger.info('[ext.user-rules.vitest]: ✓ All rules displayed after Escape');
                    });
                    await allure.step('Search input is cleared', async () => {
                        const hasClear = await userRulesPage.isClearSearchButtonVisible();
                        expect(hasClear).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Search input cleared after Escape');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Search/filter rules in list view');
    }, TEST_TIMEOUT_MS);

    test('Rule classification icons in list view @allure.id:12785', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULES = [
            'example.com##.banner',
            '@@||example.com^',
            '||example.com^$removeparam=test',
            '! This is a test comment',
        ];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();

        await allure.step('Add all test rules and switch to list view', async () => {
            logger.info('[ext.user-rules.vitest]: Adding test rules for icon verification');
            await userRulesPage.addRules(RULES);
            await userRulesPage.switchToListView();
        });

        await allure.step('Verify blocking rule icon', async () => {
            await allure.step('Rule example.com##.banner is displayed in the list', async () => {
                const isInList = await userRulesPage.isRuleInList('example.com##.banner');
                expect(isInList).toBe(true);
                logger.info('[ext.user-rules.vitest]: ✓ Blocking rule displayed');
            });

            await allure.step('Expected Result', async () => {
                await allure.step('Rule is displayed with blocking rule icon', async () => {
                    const icon = await userRulesPage.getRuleIconHref('example.com##.banner');
                    expect(icon).toBe('#blocking-rule');
                    logger.info('[ext.user-rules.vitest]: ✓ Blocking rule icon verified');
                });
            });
        });

        await allure.step('Verify exclusion rule icon', async () => {
            await allure.step('Rule @@||example.com^ is displayed in the list', async () => {
                const isInList = await userRulesPage.isRuleInList('@@||example.com^');
                expect(isInList).toBe(true);
                logger.info('[ext.user-rules.vitest]: ✓ Exclusion rule displayed');
            });

            await allure.step('Expected Result', async () => {
                await allure.step('Rule is displayed with exclusion rule icon', async () => {
                    const icon = await userRulesPage.getRuleIconHref('@@||example.com^');
                    expect(icon).toBe('#exclusion-rule');
                    logger.info('[ext.user-rules.vitest]: ✓ Exclusion rule icon verified');
                });
            });
        });

        await allure.step('Verify custom rule icon', async () => {
            await allure.step('Rule ||example.com^$removeparam=test is displayed in the list', async () => {
                const isInList = await userRulesPage.isRuleInList('||example.com^$removeparam=test');
                expect(isInList).toBe(true);
                logger.info('[ext.user-rules.vitest]: ✓ Custom rule displayed');
            });

            await allure.step('Expected Result', async () => {
                await allure.step('Rule is displayed with custom rule icon', async () => {
                    const icon = await userRulesPage.getRuleIconHref('||example.com^$removeparam=test');
                    expect(icon).toBe('#custom-rule');
                    logger.info('[ext.user-rules.vitest]: ✓ Custom rule icon verified');
                });
            });
        });

        await allure.step('Verify comment icon', async () => {
            await allure.step('Comment ! This is a test comment is displayed in the list', async () => {
                const isInList = await userRulesPage.isCommentInList('This is a test comment');
                expect(isInList).toBe(true);
                logger.info('[ext.user-rules.vitest]: ✓ Comment displayed');
            });

            await allure.step('Expected Result', async () => {
                await allure.step('Comment is displayed with comment icon', async () => {
                    const icon = await userRulesPage.getCommentIconHref('This is a test comment');
                    expect(icon).toBe('#comment');
                    logger.info('[ext.user-rules.vitest]: ✓ Comment icon verified');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Rule classification icons in list view');
    }, TEST_TIMEOUT_MS);

    test('Unsaved changes modal @allure.id:12799', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const ORIGINAL_RULE = '||example.com^';
        const MODIFIED_RULE = '||example.com^$third-party';

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(ORIGINAL_RULE);

        await allure.step('Unsaved changes modal', async () => {
            await allure.step('Switch to editor, modify a rule, click Switch to list', async () => {
                await userRulesPage.modifyEditorContent(MODIFIED_RULE);
                await userRulesPage.clickSwitchToListButton();

                await allure.step('Expected Result', async () => {
                    await allure.step('Leave without saving? modal appears', async () => {
                        const isVisible = await userRulesPage.isLeaveModalVisible();
                        expect(isVisible).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Leave modal appeared');
                    });
                    await allure.step('Modal has Yes, leave, Back to Editing buttons and X close button', async () => {
                        const hasButtons = await userRulesPage.hasLeaveModalButtons();
                        expect(hasButtons).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ All modal buttons present');
                    });
                });
            });

            await allure.step('Click Back to Editing', async () => {
                await userRulesPage.clickBackToEditingInLeaveModal();

                await allure.step('Expected Result', async () => {
                    await allure.step('Modal closes', async () => {
                        const isVisible = await userRulesPage.isLeaveModalVisible();
                        expect(isVisible).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Modal closed');
                    });
                    await allure.step('User stays in the editor, changes preserved', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Stays in editor view');
                    });
                });
            });

            await allure.step('Click Switch to list → modal appears → click X', async () => {
                await userRulesPage.clickSwitchToListButton();
                const isModalVisible = await userRulesPage.isLeaveModalVisible();
                expect(isModalVisible).toBe(true);
                await userRulesPage.clickCloseInLeaveModal();

                await allure.step('Expected Result', async () => {
                    await allure.step('Modal closes', async () => {
                        const isVisible = await userRulesPage.isLeaveModalVisible();
                        expect(isVisible).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Modal closed via X button');
                    });
                    await allure.step('User stays in the editor, changes preserved', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Stays in editor view');
                    });
                });
            });

            await allure.step('Click Switch to list → modal appears → click Yes, leave', async () => {
                await userRulesPage.clickSwitchToListButton();
                const isModalVisible = await userRulesPage.isLeaveModalVisible();
                expect(isModalVisible).toBe(true);
                await userRulesPage.clickYesLeaveInLeaveModal();

                await allure.step('Expected Result', async () => {
                    await allure.step('Modal closes, view switches to list', async () => {
                        const isVisible = await userRulesPage.isLeaveModalVisible();
                        expect(isVisible).toBe(false);
                        const isList = await userRulesPage.isInListView();
                        expect(isList).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Switched to list view');
                    });
                    await allure.step('The rule remains unchanged (original text before edits)', async () => {
                        const isInList = await userRulesPage.isRuleInList(ORIGINAL_RULE);
                        expect(isInList).toBe(true);
                        const isModified = await userRulesPage.isRuleInList(MODIFIED_RULE);
                        expect(isModified).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Rule unchanged after leaving without saving');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Unsaved changes modal');
    }, TEST_TIMEOUT_MS);

    test('Importing an empty .txt file @allure.id:12796', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const EXISTING_RULE = '||example.com^';
        const emptyFilePath = getAttachmentPath('empty.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(EXISTING_RULE);

        await allure.step('Import empty .txt file in list view', async () => {
            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.switchToListView();
                await userRulesPage.importFromFile(emptyFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the empty .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('No changes', async () => {
                        const hasNotification = await userRulesPage.isNotificationVisible();
                        expect(hasNotification).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ No notification shown (empty file)');
                    });
                });
            });

            await allure.step('Verify the list', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Nothing is imported', async () => {
                        const isInList = await userRulesPage.isRuleInList(EXISTING_RULE);
                        expect(isInList).toBe(true);
                        const isEmpty = await userRulesPage.isEmptyState();
                        expect(isEmpty).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ List unchanged, only original rule present');
                    });
                });
            });
        });

        await allure.step('Import empty .txt file in editor view', async () => {
            await allure.step('Switch to editor view using the toggle button', async () => {
                await userRulesPage.switchToEditorView();

                await allure.step('Expected Result', async () => {
                    await allure.step('Editor view is displayed', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Editor view displayed');
                    });
                });
            });

            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.importFromFile(emptyFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the empty .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('No changes', async () => {
                        const hasNotification = await userRulesPage.isNotificationVisible();
                        expect(hasNotification).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ No notification shown (empty file)');
                    });
                });
            });

            await allure.step('Verify the editor', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Nothing is imported', async () => {
                        await userRulesPage.switchToListView();
                        const isInList = await userRulesPage.isRuleInList(EXISTING_RULE);
                        expect(isInList).toBe(true);
                        const isEmpty = await userRulesPage.isEmptyState();
                        expect(isEmpty).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ Editor unchanged, only original rule present');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Importing an empty .txt file');
    }, TEST_TIMEOUT_MS);

    test('Trying to import other format: non-.txt file @allure.id:2985', async () => {
        await allure.epic('User Rules');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const EXISTING_RULE = '||example.com^';
        const NON_TXT_PATH = getAttachmentPath('invalid_rules.json');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(EXISTING_RULE);

        await allure.step('Click the ⋮ menu → Import', async () => {
            const accept = await userRulesPage.getImportFileChooserAccept();

            await allure.step('Expected Result', async () => {
                await allure.step('File chooser dialog opens', async () => {
                    expect(accept).not.toBeNull();
                    logger.info(`[ext.user-rules.vitest]: ✓ File chooser opened, it accepts: ${accept}`);
                });
            });
        });

        await allure.step('Select a non-.txt file and click Open', async () => {
            await userRulesPage.importFromFile(NON_TXT_PATH);

            await allure.step('Expected Result', async () => {
                await allure.step('Snackbar Failed to import user rules appears', async () => {
                    const notificationText = await userRulesPage.getNotificationText();
                    expect(notificationText).toContain('Failed to import user rules. Please try again');
                    logger.info(`[ext.user-rules.vitest]: ✓ Notification: ${notificationText}`);
                });
            });
        });

        await allure.step('Verify that the rules are unchanged', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Nothing is imported', async () => {
                    const isExistingRule = await userRulesPage.isRuleInList(EXISTING_RULE);
                    expect(isExistingRule).toBe(true);
                    const isEmpty = await userRulesPage.isEmptyState();
                    expect(isEmpty).toBe(false);
                    logger.info('[ext.user-rules.vitest]: ✓ User rules unchanged after the failed import');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Trying to import other format');
    }, TEST_TIMEOUT_MS);

    test('Export user rules @allure.id:12800', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULES = ['||example.com^$script', 'example.de##.banner', '||test.org^'];

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(RULES);

        await allure.step('Export user rules via kebab menu', async () => {
            await allure.step('Click the ⋮ menu → Export', async () => {
                const filePath = await userRulesPage.exportUserRules();

                await allure.step('Expected Result', async () => {
                    await allure.step('.txt file is downloaded', async () => {
                        expect(filePath).toBeTruthy();
                        expect(filePath.endsWith('.txt')).toBe(true);
                        logger.info(`[ext.user-rules.vitest]: ✓ Exported file: ${filePath}`);
                    });

                    await allure.step('File contains current user rules text', async () => {
                        const content = fs.readFileSync(filePath, 'utf-8');
                        RULES.forEach((rule) => {
                            expect(content).toContain(rule);
                        });
                        logger.info('[ext.user-rules.vitest]: ✓ Exported file contains all user rules');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Export user rules');
    }, TEST_TIMEOUT_MS);

    test('Import .txt file @allure.id:12793', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULE_FIRST_PARTY = '||mail.ru^$first-party';
        const RULE_CSS = 'championat.com##.header';
        const importFilePath = getAttachmentPath('12793.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();

        await allure.step('Import .txt file in list view', async () => {
            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.switchToListView();
                await userRulesPage.importFromFile(importFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the prepared .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Snackbar Imported successfully appears', async () => {
                        const notificationText = await userRulesPage.getNotificationText();
                        expect(notificationText).toContain('successfully imported');
                        logger.info(`[ext.user-rules.vitest]: ✓ Notification: ${notificationText}`);
                    });
                });
            });

            await allure.step('Verify imported rules in the list', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Rules from the file are displayed with corresponding icons', async () => {
                        const isFirstPartyInList = await userRulesPage.isRuleInList(RULE_FIRST_PARTY);
                        expect(isFirstPartyInList).toBe(true);
                        const isCssInList = await userRulesPage.isRuleInList(RULE_CSS);
                        expect(isCssInList).toBe(true);

                        const firstPartyIcon = await userRulesPage.getRuleIconHref(RULE_FIRST_PARTY);
                        expect(firstPartyIcon).toBe('#custom-rule');
                        const cssIcon = await userRulesPage.getRuleIconHref(RULE_CSS);
                        expect(cssIcon).toBe('#blocking-rule');
                        logger.info('[ext.user-rules.vitest]: ✓ Rules displayed with correct icons in list view');
                    });
                });
            });
        });

        await userRulesPage.clearAllRules();

        await allure.step('Import .txt file in editor view', async () => {
            await allure.step('Switch to editor view using the toggle button', async () => {
                await userRulesPage.switchToEditorView();

                await allure.step('Expected Result', async () => {
                    await allure.step('Editor view is displayed', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Editor view displayed');
                    });
                });
            });

            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.importFromFile(importFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the prepared .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Snackbar Imported successfully appears', async () => {
                        const notificationText = await userRulesPage.getNotificationText();
                        expect(notificationText).toContain('successfully imported');
                        logger.info(`[ext.user-rules.vitest]: ✓ Notification: ${notificationText}`);
                    });
                });
            });

            await allure.step('Verify imported rules in the editor', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Rules from the file are present in the editor', async () => {
                        const results = await userRulesPage.verifyRulesPresent([RULE_FIRST_PARTY, RULE_CSS]);
                        expect(results[RULE_FIRST_PARTY]).toBe(true);
                        expect(results[RULE_CSS]).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Rules present in editor');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Import .txt file');
    }, TEST_TIMEOUT_MS);

    test('Importing list of rules with already existing list @allure.id:12795', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const EXISTING_RULES = ['||existing.com^', '||mail.ru^$first-party'];
        const NEW_RULE = 'championat.com##.header';
        const importFilePath = getAttachmentPath('12793.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(EXISTING_RULES);

        await allure.step('Import list with existing rules in list view', async () => {
            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.switchToListView();
                await userRulesPage.importFromFile(importFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Snackbar Imported successfully appears', async () => {
                        const notificationText = await userRulesPage.getNotificationText();
                        expect(notificationText).toContain('successfully imported');
                        logger.info(`[ext.user-rules.vitest]: ✓ Notification: ${notificationText}`);
                    });
                });
            });

            await allure.step('Verify rules in the list', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Existing rules are unchanged', async () => {
                        for (const rule of EXISTING_RULES) {
                            const isInList = await userRulesPage.isRuleInList(rule);
                            expect(isInList, `Rule "${rule}" must stay in the list`).toBe(true);
                        }
                        logger.info('[ext.user-rules.vitest]: ✓ Existing rules unchanged in list');
                    });

                    await allure.step('New rules are added', async () => {
                        const isNewInList = await userRulesPage.isRuleInList(NEW_RULE);
                        expect(isNewInList).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ New rule added to list');
                    });
                });
            });
        });

        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(EXISTING_RULES);

        await allure.step('Import list with existing rules in editor view', async () => {
            await allure.step('Switch to editor view using the toggle button', async () => {
                await userRulesPage.switchToEditorView();

                await allure.step('Expected Result', async () => {
                    await allure.step('Editor view is displayed', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Editor view displayed');
                    });
                });
            });

            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.importFromFile(importFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Snackbar Imported successfully appears', async () => {
                        const notificationText = await userRulesPage.getNotificationText();
                        expect(notificationText).toContain('successfully imported');
                        logger.info(`[ext.user-rules.vitest]: ✓ Notification: ${notificationText}`);
                    });
                });
            });

            await allure.step('Verify rules in the editor', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('New rules are present', async () => {
                        const results = await userRulesPage.verifyRulesPresent([NEW_RULE]);
                        expect(results[NEW_RULE]).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ New rule present in editor');
                    });

                    await allure.step('Existing rules are unchanged', async () => {
                        const results = await userRulesPage.verifyRulesPresent(EXISTING_RULES);
                        EXISTING_RULES.forEach((rule) => {
                            expect(results[rule]).toBe(true);
                        });
                        logger.info('[ext.user-rules.vitest]: ✓ Existing rules unchanged in editor');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Importing list with existing rules');
    }, TEST_TIMEOUT_MS);

    test('Importing list of rules duplicating the existing rules @allure.id:12794', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const RULES = ['||mail.ru^$first-party', 'championat.com##.header'];
        const importFilePath = getAttachmentPath('12793.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(RULES);

        await allure.step('Import list with duplicates in list view', async () => {
            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.switchToListView();
                await userRulesPage.importFromFile(importFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the downloaded .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('No duplicate rules are added', async () => {
                        const hasNotification = await userRulesPage.isNotificationVisible();
                        expect(hasNotification).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ No notification (all rules are duplicates)');
                    });
                });
            });

            await allure.step('Verify rules in the list', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Existing rules are unchanged', async () => {
                        for (const rule of RULES) {
                            const isInList = await userRulesPage.isRuleInList(rule);
                            expect(isInList, `Rule "${rule}" must stay in the list`).toBe(true);
                        }
                        logger.info('[ext.user-rules.vitest]: ✓ Existing rules unchanged in list');
                    });
                });
            });
        });

        await allure.step('Import list with duplicates in editor view', async () => {
            await allure.step('Switch to editor view using the toggle button', async () => {
                await userRulesPage.switchToEditorView();

                await allure.step('Expected Result', async () => {
                    await allure.step('Editor view is displayed', async () => {
                        const isEditor = await userRulesPage.isInEditorView();
                        expect(isEditor).toBe(true);
                        logger.info('[ext.user-rules.vitest]: ✓ Editor view displayed');
                    });
                });
            });

            await allure.step('Click the ⋮ menu → Import', async () => {
                await userRulesPage.importFromFile(importFilePath);

                await allure.step('Expected Result', async () => {
                    await allure.step('File chooser dialog opens', async () => {
                        logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and file selected');
                    });
                });
            });

            await allure.step('Select the downloaded .txt file and click Open', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('No duplicate rules are added', async () => {
                        const hasNotification = await userRulesPage.isNotificationVisible();
                        expect(hasNotification).toBe(false);
                        logger.info('[ext.user-rules.vitest]: ✓ No notification (all rules are duplicates)');
                    });
                });
            });

            await allure.step('Verify rules in the editor', async () => {
                await allure.step('Expected Result', async () => {
                    await allure.step('Existing rules are unchanged', async () => {
                        const results = await userRulesPage.verifyRulesPresent(RULES);
                        RULES.forEach((rule) => {
                            expect(results[rule]).toBe(true);
                        });
                        logger.info('[ext.user-rules.vitest]: ✓ Existing rules unchanged in editor');
                    });
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Importing list with duplicates');
    }, TEST_TIMEOUT_MS);

    test('Rule syntax link @allure.id:12802', async () => {
        await allure.epic('User Rules');
        await allure.label('tag', 'both');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();

        await allure.step('Open rule syntax documentation', async () => {
            await allure.step('Click the Rule syntax link under the User rules switch', async () => {
                const newPage = await userRulesPage.clickRuleSyntaxLink(context);

                await allure.step('Expected Result', async () => {
                    await allure.step(
                        'Page https://adguard.com/kb/general/ad-filtering/create-own-filters/ opens in a new browser tab',
                        async () => {
                            expect(newPage.url()).toContain('adguard.com/kb/general/ad-filtering/create-own-filters');
                            logger.info(`[ext.user-rules.vitest]: ✓ Rule syntax page opened: ${newPage.url()}`);
                            await newPage.close();
                        },
                    );
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Rule syntax link');
    }, TEST_TIMEOUT_MS);

    test('Open "User rules" on the full screen @allure.id:12779', async () => {
        await allure.epic('User Rules');
        await allure.feature('Editor');
        await allure.label('tag', 'both');

        const FULLSCREEN_PAGE_PATH = 'pages/fullscreen-user-rules.html';
        const RULE_CSS = `${FIXTURE_PAGES_HOST}##.header`;
        const SITE_URL = FIXTURE_PAGES_URL;

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();

        await allure.step('Switch to editor view using the toggle button', async () => {
            await userRulesPage.switchToEditorView();

            await allure.step('Expected Result', async () => {
                await allure.step('The editor view is displayed', async () => {
                    expect(await userRulesPage.isInEditorView()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ Editor view displayed');
                });
            });
        });

        const fullscreenPage = await userRulesPage.openFullscreenEditor(context);
        const fullscreenRulesPage = new BlockerUserRulesPage(fullscreenPage);

        await allure.step('Click the "Open Editor in a new window" button', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The editor is opened in a new browser tab', async () => {
                    expect(fullscreenPage).not.toBe(page);
                    expect(fullscreenPage.url()).toContain(FULLSCREEN_PAGE_PATH);
                    logger.info(`[ext.user-rules.vitest]: ✓ Editor opened in a new tab: ${fullscreenPage.url()}`);
                });
            });
        });

        await allure.step('Go back to the previous tab without closing the current one', async () => {
            await optionsPage.bringToFront();

            await allure.step('Expected Result', async () => {
                await allure.step('The "Editor opened in another window" stub is shown', async () => {
                    expect(await userRulesPage.isEditorStubVisible()).toBe(true);
                    const stubText = await userRulesPage.getEditorStubText();
                    expect(stubText).toContain(userRulesPage.editorStubTitleText);
                    expect(stubText).toContain(userRulesPage.editorStubSubtitleText);
                    expect(await userRulesPage.isGoToEditorButtonVisible()).toBe(true);
                    logger.info(`[ext.user-rules.vitest]: ✓ Stub with the "Go to editor" button is shown: ${stubText}`);
                });
            });
        });

        await allure.step('Click "Go to editor"', async () => {
            const editorPage = await userRulesPage.clickGoToEditor(context);

            await allure.step('Expected Result', async () => {
                await allure.step('The tab with the editor is opened', async () => {
                    expect(editorPage.url()).toBe(fullscreenPage.url());
                    expect(editorPage.url()).toContain(FULLSCREEN_PAGE_PATH);
                    logger.info(`[ext.user-rules.vitest]: ✓ The editor tab is in front: ${editorPage.url()}`);
                });
            });
        });

        await allure.step(`Add ${RULE_CSS} to the fullscreen editor and click Save`, async () => {
            await fullscreenRulesPage.fillEditor(RULE_CSS);
            const isSaveClicked = await fullscreenRulesPage.saveFullscreenChanges();

            await allure.step('Expected Result', async () => {
                await allure.step('The user rules are saved', async () => {
                    expect(isSaveClicked).toBe(true);
                    const results = await fullscreenRulesPage.waitForRulesInEditor([RULE_CSS]);
                    expect(results[RULE_CSS]).toBe(true);
                    logger.info(`[ext.user-rules.vitest]: ✓ Rule saved in the fullscreen editor: ${RULE_CSS}`);
                });
            });
        });

        await allure.step('Close the window with the editor', async () => {
            await fullscreenRulesPage.closeFullscreenEditor();
            await optionsPage.bringToFront();

            await allure.step('Expected Result', async () => {
                await allure.step(`${RULE_CSS} is displayed in the User rules list`, async () => {
                    expect(await userRulesPage.waitForEditorStubHidden()).toBe(true);
                    expect(await userRulesPage.waitForRuleInList(RULE_CSS)).toBe(true);
                    logger.info(`[ext.user-rules.vitest]: ✓ Rule displayed in the list: ${RULE_CSS}`);
                });
            });
        });

        await allure.step(`Open the filtering log and go to ${FIXTURE_PAGES_URL}`, async () => {
            const filteringLogPage = await context.newPage();
            await filteringLogPage.goto(buildExtensionUrl(extensionId, 'pages/filtering-log.html'));
            await filteringLogPage.waitForLoadState('domcontentloaded');
            await sleep(WAIT_STANDARD_MS);
            const filteringLog = new BlockerFilteringLogPage(filteringLogPage);

            const sitePage = await context.newPage();
            await sitePage.goto(SITE_URL, { waitUntil: 'domcontentloaded' });
            await sleep(WAIT_EXTRA_LONG_MS);
            logger.info(`[ext.user-rules.vitest]: Opened ${SITE_URL}`);

            await allure.step('Expected Result', async () => {
                await allure.step(
                    'The header is hidden and the corresponding entry is in the filtering log',
                    async () => {
                        const isHeaderPresent = await sitePage.locator('.header').first()
                            .waitFor({ state: 'attached', timeout: WAIT_EXTENSION_LOAD_MS })
                            .then(() => true)
                            .catch(() => false);
                        expect(isHeaderPresent, `${SITE_URL} has no .header element, the user rule cannot hide it`).toBe(true);

                        await isElementHiddenByCosmeticRule(sitePage, '.header');

                        const areAllHeadersHidden = await sitePage.evaluate(() => {
                            const headers = Array.from(document.querySelectorAll('.header'));
                            return headers.length > 0
                            && headers.every((header) => getComputedStyle(header).display === 'none');
                        });
                        expect(areAllHeadersHidden).toBe(true);
                        logger.info(`[ext.user-rules.vitest]: ✓ The header of ${SITE_URL} is hidden by the user rule`);

                        await filteringLog.bringToFront();
                        if (isFirefox) {
                            logger.info('[ext.user-rules.vitest]: ✓ Filtering log entry is verified in the Chromium copies only, not on Firefox');
                        } else {
                            await filteringLog.selectSourceTab(
                                (await sitePage.title()).slice(0, FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH),
                            );
                            await sleep(WAIT_STANDARD_MS);
                            await filteringLog.refresh();
                            const logEntryCount = await filteringLog.waitForLogEntries();
                            expect(logEntryCount).toBeGreaterThan(0);
                            await filteringLog.selectFilterTag('User rules');

                            const isUserRuleRow = (row: { rule: string }) => row.rule.includes(RULE_CSS);
                            const rows = await filteringLog.waitForDisplayedRows(
                                (displayed) => displayed.some(isUserRuleRow),
                            );
                            const userRuleRows = rows.filter(isUserRuleRow);
                            expect(userRuleRows.length).toBeGreaterThan(0);
                            logger.info(`[ext.user-rules.vitest]: ✓ Filtering log entry of the user rule: ${userRuleRows[0]?.rule}`);
                        }
                    },
                );
            });

            await filteringLog.close();
            await sitePage.close();
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Open "User rules" on the full screen');
    }, TEST_TIMEOUT_MS);

    test('"Line break" in User rules @allure.id:12782', async () => {
        await allure.epic('User Rules');
        await allure.feature('Editor');
        await allure.label('tag', 'both');

        const LONG_RULE = 'championat.com,sports.ru,example.com,example.org,example.net,example.info,example.biz,'
            + 'example.edu,example.gov,example.io,example.dev,example.app,example.co.uk,example.de,'
            + 'example.fr##.ad-banner';

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(LONG_RULE);

        await allure.step('Switch to editor view using the toggle button', async () => {
            await userRulesPage.switchToEditorView();

            await allure.step('Expected Result', async () => {
                await allure.step('The line wrap toggle is visible in the editor toolbar', async () => {
                    expect(await userRulesPage.isLineBreakToggleVisible()).toBe(true);
                    expect(await userRulesPage.getLineBreakState()).toBe(false);
                    logger.info('[ext.user-rules.vitest]: ✓ Line wrap toggle is visible, wrapping is off');
                });
            });
        });

        await allure.step('Click the line wrap toggle button', async () => {
            await userRulesPage.toggleLineBreak();

            await allure.step('Expected Result', async () => {
                await allure.step('The added rules are wrapped', async () => {
                    expect(await userRulesPage.getLineBreakState()).toBe(true);
                    expect(await userRulesPage.isEditorTextWrapped()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The long rule is laid out over several lines');
                });
            });
        });

        await allure.step('Switch back to list view', async () => {
            await userRulesPage.switchToListView();

            await allure.step('Expected Result', async () => {
                await allure.step('The list view is displayed', async () => {
                    expect(await userRulesPage.isInListView()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ List view displayed');
                });
            });
        });

        await allure.step('Switch to editor view again', async () => {
            await userRulesPage.switchToEditorView();

            await allure.step('Expected Result', async () => {
                await allure.step('Line wrap is still enabled', async () => {
                    expect(await userRulesPage.getLineBreakState()).toBe(true);
                    expect(await userRulesPage.isEditorTextWrapped()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ Line wrap is still enabled');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: "Line break" in User rules');
    }, TEST_TIMEOUT_MS);

    test('Import .txt file @allure.id:12819', async () => {
        await allure.epic('User Rules');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const FULLSCREEN_PAGE_PATH = 'pages/fullscreen-user-rules.html';
        const RULE_FIRST_PARTY = '||mail.ru^$first-party';
        const RULE_CSS = 'championat.com##.header';
        const importFilePath = getAttachmentPath('12793.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.switchToEditorView();

        const fullscreenPage = await userRulesPage.openFullscreenEditor(context);
        const fullscreenRulesPage = new BlockerUserRulesPage(fullscreenPage);

        await allure.step('Click "Open Editor in a new window"', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The editor opens in a new tab', async () => {
                    expect(fullscreenPage).not.toBe(page);
                    expect(fullscreenPage.url()).toContain(FULLSCREEN_PAGE_PATH);
                    logger.info(`[ext.user-rules.vitest]: ✓ Editor opened in a new tab: ${fullscreenPage.url()}`);
                });
            });
        });

        await allure.step('Click "Import"', async () => {
            await fullscreenRulesPage.importInFullscreen(importFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('The file chooser dialog opens', async () => {
                    logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and the prepared file was selected');
                });
            });
        });

        await allure.step('Select the prepared .txt file and click Open', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The rules from the file appear in the editor', async () => {
                    const results = await fullscreenRulesPage.waitForRulesInEditor([RULE_FIRST_PARTY, RULE_CSS]);
                    expect(results[RULE_FIRST_PARTY]).toBe(true);
                    expect(results[RULE_CSS]).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ Imported rules are shown in the fullscreen editor');
                });
            });
        });

        await allure.step('Press Save and close the tab', async () => {
            const isSaveClicked = await fullscreenRulesPage.saveFullscreenChanges();
            logger.info(`[ext.user-rules.vitest]: Save button clicked: ${isSaveClicked}`);
            await fullscreenRulesPage.closeFullscreenEditor();
            await optionsPage.bringToFront();

            await allure.step('Expected Result', async () => {
                await allure.step('The rules are saved', async () => {
                    expect(await userRulesPage.waitForEditorStubHidden()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The editor tab is closed');
                });
            });
        });

        await allure.step('Verify the imported rules in the list view', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The rules from the file are displayed', async () => {
                    expect(await userRulesPage.waitForRuleInList(RULE_FIRST_PARTY)).toBe(true);
                    expect(await userRulesPage.waitForRuleInList(RULE_CSS)).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ Both imported rules are displayed in the list');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Import .txt file in the fullscreen editor');
    }, TEST_TIMEOUT_MS);

    test('Importing list of rules with already existing list @allure.id:12820', async () => {
        await allure.epic('User Rules');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const FULLSCREEN_PAGE_PATH = 'pages/fullscreen-user-rules.html';
        const EXISTING_RULE = '||mail.ru^$first-party';
        const NEW_RULE = 'championat.com##.header';
        const importFilePath = getAttachmentPath('12793.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(EXISTING_RULE);
        await userRulesPage.switchToEditorView();

        const fullscreenPage = await userRulesPage.openFullscreenEditor(context);
        const fullscreenRulesPage = new BlockerUserRulesPage(fullscreenPage);

        await allure.step('Click "Open Editor in a new window"', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The editor opens in a new tab', async () => {
                    expect(fullscreenPage).not.toBe(page);
                    expect(fullscreenPage.url()).toContain(FULLSCREEN_PAGE_PATH);
                    logger.info(`[ext.user-rules.vitest]: ✓ Editor opened in a new tab: ${fullscreenPage.url()}`);
                });
            });
        });

        await allure.step('Click "Import"', async () => {
            await fullscreenRulesPage.importInFullscreen(importFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('The file chooser dialog opens', async () => {
                    logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and the prepared file was selected');
                });
            });
        });

        await allure.step('Select the prepared .txt file and click Open', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The rules from the file appear in the editor', async () => {
                    const results = await fullscreenRulesPage.waitForRulesInEditor([EXISTING_RULE, NEW_RULE]);
                    expect(results[EXISTING_RULE]).toBe(true);
                    expect(results[NEW_RULE]).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ Imported rules are shown in the fullscreen editor');
                });
            });
        });

        await allure.step('Press Save and close the tab', async () => {
            const isSaveClicked = await fullscreenRulesPage.saveFullscreenChanges();
            logger.info(`[ext.user-rules.vitest]: Save button clicked: ${isSaveClicked}`);
            await fullscreenRulesPage.closeFullscreenEditor();
            await optionsPage.bringToFront();

            await allure.step('Expected Result', async () => {
                await allure.step('The rules are saved', async () => {
                    expect(await userRulesPage.waitForEditorStubHidden()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The editor tab is closed');
                });
            });
        });

        await allure.step('Verify the imported rules in the list view', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The existing rules are unchanged and the new rule is added once', async () => {
                    expect(await userRulesPage.waitForRuleInList(EXISTING_RULE)).toBe(true);
                    expect(await userRulesPage.waitForRuleInList(NEW_RULE)).toBe(true);
                    const visibleRules = await userRulesPage.getVisibleRules();
                    expect(visibleRules.filter((rule) => rule === EXISTING_RULE)).toHaveLength(1);
                    expect(visibleRules.filter((rule) => rule === NEW_RULE)).toHaveLength(1);
                    logger.info(`[ext.user-rules.vitest]: ✓ Rules in the list: ${visibleRules.join(', ')}`);
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Importing list of rules with already existing list');
    }, TEST_TIMEOUT_MS);

    test('Importing list of rules duplicating the existing rules @allure.id:12821', async () => {
        await allure.epic('User Rules');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const FULLSCREEN_PAGE_PATH = 'pages/fullscreen-user-rules.html';
        const EXISTING_RULE = 'championat.com##.header';
        const importFilePath = getAttachmentPath('12821.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.addRules(EXISTING_RULE);
        await userRulesPage.switchToEditorView();

        const fullscreenPage = await userRulesPage.openFullscreenEditor(context);
        const fullscreenRulesPage = new BlockerUserRulesPage(fullscreenPage);

        await allure.step('Click "Open Editor in a new window"', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The editor opens in a new tab', async () => {
                    expect(fullscreenPage).not.toBe(page);
                    expect(fullscreenPage.url()).toContain(FULLSCREEN_PAGE_PATH);
                    logger.info(`[ext.user-rules.vitest]: ✓ Editor opened in a new tab: ${fullscreenPage.url()}`);
                });
            });
        });

        await allure.step('Click "Import"', async () => {
            await fullscreenRulesPage.importInFullscreen(importFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('The file chooser dialog opens', async () => {
                    logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and the prepared file was selected');
                });
            });
        });

        await allure.step('Select the prepared .txt file and click Open', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The rule from the file is a duplicate, the editor keeps one copy', async () => {
                    const results = await fullscreenRulesPage.waitForRulesInEditor([EXISTING_RULE]);
                    expect(results[EXISTING_RULE]).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The duplicated rule is shown in the fullscreen editor');
                });
            });
        });

        await allure.step('Press Save and close the tab', async () => {
            const isSaveClicked = await fullscreenRulesPage.saveFullscreenChanges();
            expect(isSaveClicked).toBe(false);
            logger.info(`[ext.user-rules.vitest]: Save button clicked: ${isSaveClicked}`);
            await fullscreenRulesPage.closeFullscreenEditor();
            await optionsPage.bringToFront();

            await allure.step('Expected Result', async () => {
                await allure.step('The rules are saved', async () => {
                    expect(await userRulesPage.waitForEditorStubHidden()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The editor tab is closed');
                });
            });
        });

        await allure.step('Verify the imported rules in the list view', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The existing rules are unchanged, no duplicate is added', async () => {
                    expect(await userRulesPage.waitForRuleInList(EXISTING_RULE)).toBe(true);
                    const visibleRules = await userRulesPage.getVisibleRules();
                    expect(visibleRules.filter((rule) => rule === EXISTING_RULE)).toHaveLength(1);
                    logger.info(`[ext.user-rules.vitest]: ✓ Rules in the list: ${visibleRules.join(', ')}`);
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Importing list of rules duplicating the existing rules');
    }, TEST_TIMEOUT_MS);

    test('Importing an empty .txt file @allure.id:12822', async () => {
        await allure.epic('User Rules');
        await allure.feature('Import and Export');
        await allure.label('tag', 'both');

        const FULLSCREEN_PAGE_PATH = 'pages/fullscreen-user-rules.html';
        const emptyFilePath = getAttachmentPath('empty.txt');

        const page = await context.newPage();
        const optionsPage = new BlockerOptionsPage(page, extensionId);
        const userRulesPage = new BlockerUserRulesPage(page);

        await optionsPage.navigateToUserFilter();
        await userRulesPage.verifyPageLoaded();
        await userRulesPage.clearAllRules();
        await userRulesPage.switchToEditorView();

        const fullscreenPage = await userRulesPage.openFullscreenEditor(context);
        const fullscreenRulesPage = new BlockerUserRulesPage(fullscreenPage);

        await allure.step('Click "Open Editor in a new window"', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('The editor opens in a new tab', async () => {
                    expect(fullscreenPage).not.toBe(page);
                    expect(fullscreenPage.url()).toContain(FULLSCREEN_PAGE_PATH);
                    logger.info(`[ext.user-rules.vitest]: ✓ Editor opened in a new tab: ${fullscreenPage.url()}`);
                });
            });
        });

        await allure.step('Click "Import"', async () => {
            await fullscreenRulesPage.importInFullscreen(emptyFilePath);

            await allure.step('Expected Result', async () => {
                await allure.step('The file chooser dialog opens', async () => {
                    logger.info('[ext.user-rules.vitest]: ✓ File chooser opened and the empty file was selected');
                });
            });
        });

        await allure.step('Select the empty .txt file and click Open', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Nothing is imported', async () => {
                    const editorArea = fullscreenRulesPage.getEditorArea();
                    const deadline = Date.now() + WAIT_MEDIUM_MS;
                    let importedText: string | null = null;
                    while (importedText === null && Date.now() < deadline) {
                        const editorText = ((await editorArea.textContent()) ?? '').trim();
                        if (editorText !== '') {
                            importedText = editorText;
                        } else {
                            await sleep(WAIT_SHORT_MS);
                        }
                    }
                    expect(importedText, 'the empty import must leave the editor empty').toBeNull();
                    logger.info(`[ext.user-rules.vitest]: ✓ The editor stayed empty for ${WAIT_MEDIUM_MS}ms`);
                });
            });
        });

        await allure.step('Press Save and close the tab', async () => {
            const isSaveClicked = await fullscreenRulesPage.saveFullscreenChanges();
            expect(isSaveClicked).toBe(false);
            await fullscreenRulesPage.closeFullscreenEditor();
            await optionsPage.bringToFront();

            await allure.step('Expected Result', async () => {
                await allure.step('The rules are saved', async () => {
                    expect(await userRulesPage.waitForEditorStubHidden()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The editor tab is closed');
                });
            });
        });

        await allure.step('Verify that the list of rules is still empty', async () => {
            await allure.step('Expected Result', async () => {
                await allure.step('Nothing is imported', async () => {
                    expect(await userRulesPage.isEmptyState()).toBe(true);
                    logger.info('[ext.user-rules.vitest]: ✓ The list is still empty');
                });
            });
        });

        await optionsPage.close();
        logger.info('[ext.user-rules.vitest]: Test completed: Importing an empty .txt file');
    }, TEST_TIMEOUT_MS);
});
