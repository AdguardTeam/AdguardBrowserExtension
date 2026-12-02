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

import {
    type Page,
    type Locator,
    type BrowserContext,
} from 'playwright';

import {
    sleep,
    WAIT_KEYBOARD_MS,
    WAIT_TOGGLE_MS,
    WAIT_SHORT_MS,
    WAIT_MEDIUM_MS,
    WAIT_STANDARD_MS,
    WAIT_LONG_MS,
    WAIT_EXTRA_LONG_MS,
} from '../../utils/time-utils';
import { logger } from '../../utils/logger';
import {
    waitForCheckboxState,
    waitForHidden,
    waitForAriaChecked,
} from '../../utils/wait-utils';
import { clickForTarget, clickWithFallback } from '../../utils/safe-click';
import {
    getSelectAllHotkey,
    getLineStartHotkey,
    getSelectLineEndHotkey,
    getShiftDownHotkey,
    getSaveHotkey,
    getPasteHotkey,
    getDownloadPath,
} from '../../utils/test-utils';
import { isFirefoxTarget } from '../../targets';

const isFirefox = isFirefoxTarget();

const FULLSCREEN_USER_RULES_PAGE = 'pages/fullscreen-user-rules.html';

/**
 * Two rendered text fragments belong to the same visual line when their tops
 * differ by less than this. The tolerance absorbs the sub-pixel differences of
 * the inline boxes that the syntax highlighting creates within one line.
 */
const VISUAL_LINE_TOP_TOLERANCE_PX = 4;

/**
 * Wait for the window the fullscreen editor button opens and check that it is
 * the fullscreen editor page.
 *
 * @param context Browser context the window opens in
 * @param existingPages Pages that were open before the button was clicked
 * @param getReportedPage Reads the page reported by the context `page` event
 *
 * @returns Page of the fullscreen editor
 */
async function waitForFullscreenPage(
    context: BrowserContext,
    existingPages: Set<Page>,
    getReportedPage: () => Page | null,
): Promise<Page> {
    const deadline = Date.now() + WAIT_EXTRA_LONG_MS;

    while (Date.now() < deadline) {
        const openedPage = getReportedPage()
            ?? context.pages().find((page) => !existingPages.has(page)
                && page.url().includes(FULLSCREEN_USER_RULES_PAGE));

        if (openedPage) {
            await openedPage.waitForURL(
                (url) => url.pathname.endsWith(FULLSCREEN_USER_RULES_PAGE),
                { timeout: WAIT_LONG_MS },
            );
            return openedPage;
        }

        await sleep(WAIT_SHORT_MS);
    }

    throw new Error(`The fullscreen user rules editor did not open within ${WAIT_EXTRA_LONG_MS}ms`);
}

/**
 * Page Object for AdGuard Browser Extension User Rules Page
 * Handles user rules editor operations
 */
export class BlockerUserRulesPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators
    public readonly editorAreaLocator = '.cm-content';

    public readonly saveButtonLocator = { role: 'button' as const, name: 'Save', exact: true };

    public readonly savedButtonLocator = 'button.actions__btn--saving';

    public readonly switchEditorButtonLocator = 'button[title*="Switch"]';

    public readonly createRuleButtonLocator = { role: 'button' as const, name: 'Create rule', exact: true };

    public readonly inlineSaveRuleButtonLocator = 'button[aria-label="Save rule"]';

    public readonly userRulesSwitchLocator = 'input#user-filter-enabled';

    public readonly kebabMenuButtonLocator = { role: 'button' as const, name: 'User rules actions', exact: true };

    public readonly searchInputLocator = { role: 'textbox' as const, name: 'Search', exact: true };

    public readonly clearSearchButtonLocator = { role: 'button' as const, name: 'Clear search', exact: true };

    public readonly deleteAllMenuItemLocator = { role: 'menuitem' as const, name: 'Delete all', exact: true };

    public readonly importMenuItemLocator = { role: 'menuitem' as const, name: 'Import', exact: true };

    public readonly ruleSyntaxLinkLocator = { role: 'link' as const, name: 'Rule syntax', exact: true };

    public readonly exportMenuItemLocator = { role: 'menuitem' as const, name: 'Export', exact: true };

    public readonly deleteAllDialogTitleText = 'Delete all?';

    public readonly leaveModalTitleText = 'Leave without saving?';

    public readonly notificationLocator = '.notification';

    public readonly notificationContentTextLocator = '.notification__content p';

    public readonly undoButtonLocator = 'button[title="Undo"]';

    public readonly notificationCloseButtonLocator = '.notification__btn-close';

    public readonly deleteAllButtonLocator = 'button[title="Delete all"]';

    public readonly cancelButtonLocator = 'button[title="Cancel"]';

    public readonly closeButtonLocator = 'button[title="Close"]';

    public readonly yesLeaveButtonLocator = 'button[title="Yes, leave"]';

    public readonly backToEditingButtonLocator = 'button[title="Back to editing"]';

    public readonly nothingFoundText = 'Nothing found';

    public readonly noRulesYetText = 'No rules yet';

    public readonly menuItemLocator = '[role="menuitem"]';

    public readonly ruleCheckboxLocator = 'input[type="checkbox"][aria-label]';

    public readonly deleteRuleButtonXpath = 'xpath=../..//button[@aria-label="Delete rule"]';

    public readonly editRuleButtonXpath = 'xpath=../..//button[@aria-label="Edit rule"]';

    public readonly editorLineLocator = '.cm-line';

    public readonly fullscreenButtonLocator = 'button[aria-label="Open Editor in a new window"]';

    public readonly exitFullscreenButtonLocator = 'button[aria-label="Exit the window mode"]';

    public readonly editorStubLocator = '.editor__open';

    public readonly goToEditorButtonLocator = { role: 'button' as const, name: 'Go to editor', exact: true };

    public readonly lineBreakToggleLocator = 'button[role="switch"][aria-label="Line break"]';

    public readonly fullscreenImportButtonLocator = 'button[title="Import"]';

    public readonly editorStubTitleText = 'Editor opened in another window';

    public readonly editorStubSubtitleText = 'Your rules will appear here after you close it';

    /**
     * Get the CodeMirror editor contenteditable area
     *
     * @returns The editor area locator
     */
    getEditorArea(): Locator {
        return this.page.locator(this.editorAreaLocator).first();
    }

    /**
     * Switch to editor view if not already in it.
     * The User Rules page defaults to list view; the CodeMirror
     * editor is only visible after switching.
     */
    async switchToEditorView(): Promise<void> {
        const switchButton = this.page.locator(this.switchEditorButtonLocator);
        const isPressed = await switchButton.getAttribute('aria-pressed');
        if (isPressed !== 'true') {
            await clickForTarget(switchButton);
            await this.page.waitForSelector(`${this.switchEditorButtonLocator}[aria-pressed="true"]`, { timeout: WAIT_LONG_MS });
            logger.info('[ext.BlockerUserRulesPage.switchToEditorView]: Switched to editor view');
        }
    }

    /**
     * Switch to list view if not already in it.
     * The toggle button has aria-pressed="true" in editor view.
     */
    async switchToListView(): Promise<void> {
        const switchButton = this.page.locator(this.switchEditorButtonLocator);
        const isPressed = await switchButton.getAttribute('aria-pressed');
        if (isPressed !== 'false') {
            await clickForTarget(switchButton);
            await this.page.waitForSelector(`${this.switchEditorButtonLocator}[aria-pressed="false"]`, { timeout: WAIT_LONG_MS });
            logger.info('[ext.BlockerUserRulesPage.switchToListView]: Switched to list view');
        }
    }

    /**
     * Click the Create rule button in list view.
     * The extension opens a create-rule row at the top of the list with its own
     * inline editor, so the list view stays in place.
     */
    async clickCreateRule(): Promise<void> {
        const createButton = this.page.getByRole(
            this.createRuleButtonLocator.role,
            { name: this.createRuleButtonLocator.name, exact: this.createRuleButtonLocator.exact },
        );
        await clickForTarget(createButton);
        await this.getEditorArea().waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerUserRulesPage.clickCreateRule]: Create rule button clicked');
    }

    /**
     * Check if a rule is visible in the list view
     *
     * @param rule The rule text to search for
     *
     * @returns True if the rule appears in the list
     */
    async isRuleInList(rule: string): Promise<boolean> {
        await this.switchToListView();
        const ruleCheckbox = this.page.locator(`input[aria-label="${rule}"]`);
        const isVisible = await ruleCheckbox.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isRuleInList]: Rule "${rule}" in list: ${isVisible}`);
        return isVisible;
    }

    /**
     * Type text in the create-rule row's inline editor and confirm it.
     * Used after clickCreateRule(), which focuses the row's editor.
     *
     * @param text The rule text to type
     */
    async typeInEditorAndSave(text: string): Promise<void> {
        await this.page.keyboard.type(text);
        await this.saveInlineRule();
        logger.info(`[ext.BlockerUserRulesPage.typeInEditorAndSave]: Rule typed and saved: ${text}`);
    }

    /**
     * Confirm the inline rule editor with its own "Save rule" button.
     * The extension closes the row as soon as the save is persisted, so its
     * "Save rule" button disappearing is the completion signal.
     */
    private async saveInlineRule(): Promise<void> {
        const saveButton = this.page.locator(this.inlineSaveRuleButtonLocator);
        await clickForTarget(saveButton);
        try {
            await saveButton.waitFor({ state: 'detached', timeout: WAIT_LONG_MS });
        } catch (error) {
            throw new Error(
                'The create-rule row did not close after the save, so the rule was not persisted. '
                + `${error instanceof Error ? error.message : String(error)}`,
            );
        }
        logger.info('[ext.BlockerUserRulesPage.saveInlineRule]: Inline rule saved');
    }

    /**
     * Click on the editor area to activate it
     *
     * @returns The editor area locator
     */
    private async activateEditor(): Promise<Locator> {
        const editorArea = this.page.locator(this.editorAreaLocator).first();
        await clickForTarget(editorArea, { force: true });
        return editorArea;
    }

    /**
     * Save changes by clicking the Save button
     */
    private async saveChanges(): Promise<void> {
        const saveButton = this.page.getByRole(
            this.saveButtonLocator.role,
            { name: this.saveButtonLocator.name, exact: this.saveButtonLocator.exact },
        );
        await clickForTarget(saveButton);
        const savedButton = this.page
            .locator(this.savedButtonLocator)
            .filter({ hasText: 'Saved' });
        try {
            await savedButton.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        } catch {
            await sleep(WAIT_MEDIUM_MS);
        }
        // Wait for the "Saved" indicator to clear so the save is fully
        // persisted before a follow-up action reads the stored rules.
        await savedButton.waitFor({ state: 'hidden', timeout: WAIT_LONG_MS })
            .catch(() => {
                logger.warn('[ext.BlockerUserRulesPage.saveChanges]: Saved indicator did not clear after save');
            });
    }

    /**
     * Add user rules
     *
     * @param rules Array of rules to add or a single rule string
     */
    async addRules(rules: string[] | string): Promise<void> {
        const rulesText = Array.isArray(rules) ? rules.join('\n') : rules;

        logger.info('[ext.BlockerUserRulesPage.addRules]: Adding custom user rules');
        await this.switchToEditorView();
        const editorArea = await this.activateEditor();
        await editorArea.fill(rulesText);
        const firstRule = rulesText.split('\n')[0] || '';
        await this.page.waitForFunction(
            (arg: { selector: string; expected: string }) => {
                const el = document.querySelector(arg.selector);
                return !!el && (el.textContent || '').includes(arg.expected);
            },
            { selector: this.editorAreaLocator, expected: firstRule },
            { timeout: WAIT_LONG_MS },
        ).catch(() => {
            logger.warn('[ext.BlockerUserRulesPage.addRules]: Editor content did not reflect added rules in time');
        });

        await this.saveChanges();
        logger.info('[ext.BlockerUserRulesPage.addRules]: User rules saved');
    }

    /**
     * Paste the clipboard content into the user rules editor and save.
     * The Firefox AMO build does not apply the test-case rules of a subscribed
     * filter, so the rules are copied on the testcases page and pasted here.
     *
     * @returns Text that ended up in the editor, or an empty string when the
     * paste did not land (the caller verifies it and retries the copy)
     */
    async pasteRulesFromClipboard(): Promise<string> {
        logger.info('[ext.BlockerUserRulesPage.pasteRulesFromClipboard]: Pasting copied rules into user rules');
        await this.switchToEditorView();
        await this.activateEditor();
        await sleep(WAIT_TOGGLE_MS); // let CodeMirror acquire focus before the paste
        await this.page.keyboard.press(getPasteHotkey());
        await sleep(WAIT_STANDARD_MS); // let the paste land before the content is read

        const content = await this.getEditorArea().textContent();
        if (!content || content.trim().length === 0) {
            logger.warn('[ext.BlockerUserRulesPage.pasteRulesFromClipboard]: User rules editor is empty after the paste');
            return '';
        }

        await this.saveChanges();
        logger.info('[ext.BlockerUserRulesPage.pasteRulesFromClipboard]: Pasted rules saved');
        return content;
    }

    /**
     * Clear all user rules
     */
    async clearAllRules(): Promise<void> {
        await this.switchToEditorView();
        const editorContent = await this.page.locator(this.editorAreaLocator).first().textContent();
        const hasContent = editorContent && editorContent.trim().length > 0;

        if (hasContent) {
            logger.info('[ext.BlockerUserRulesPage.clearAllRules]: Clearing user rules');
            await this.clearEditorWithRetry();

            const isSaveEnabled = await this.page.getByRole(
                this.saveButtonLocator.role,
                { name: this.saveButtonLocator.name, exact: this.saveButtonLocator.exact },
            ).isEnabled();
            if (isSaveEnabled) {
                await this.saveChanges();
            }
            logger.info('[ext.BlockerUserRulesPage.clearAllRules]: User rules cleared');
        } else {
            logger.info('[ext.BlockerUserRulesPage.clearAllRules]: User rules already empty');
        }
    }

    /**
     * Select all editor content and delete it, retrying once if the editor
     * did not become empty (CodeMirror may miss keyboard input when focus
     * has not been acquired yet).
     */
    private async clearEditorWithRetry(): Promise<void> {
        for (let attempt = 0; attempt < 2; attempt += 1) {
            await this.activateEditor();
            await sleep(WAIT_TOGGLE_MS); // let CodeMirror acquire focus
            await this.page.keyboard.press(getSelectAllHotkey());
            await sleep(WAIT_KEYBOARD_MS);
            await this.page.keyboard.press('Backspace');
            try {
                await this.page.waitForFunction(
                    (selector: string) => {
                        const el = document.querySelector(selector);
                        return !!el && (el.textContent || '').trim().length === 0;
                    },
                    this.editorAreaLocator,
                    { timeout: WAIT_LONG_MS },
                );
                return;
            } catch {
                logger.warn(`[ext.BlockerUserRulesPage.clearEditorWithRetry]: Editor not empty after clear attempt ${attempt + 1}`);
            }
        }
    }

    /**
     * Verify that specific rules are present
     *
     * @param rules Array of rules to verify
     *
     * @returns Object with verification results for each rule
     */
    async verifyRulesPresent(rules: string[]): Promise<Record<string, boolean>> {
        await this.switchToEditorView();
        const results = await this.waitForRulesInEditor(rules);
        logger.info(`[ext.BlockerUserRulesPage.verifyRulesPresent]: User Rules verification: ${JSON.stringify(results)}`);
        return results;
    }

    /**
     * Wait until the editor text contains all the given rules.
     * Unlike verifyRulesPresent() this does not switch the view, so it can be
     * used on the fullscreen editor page, which has no list/editor toggle.
     *
     * @param rules Array of rules to look for in the editor text
     *
     * @returns Object with verification results for each rule
     */
    async waitForRulesInEditor(rules: string[]): Promise<Record<string, boolean>> {
        const results: Record<string, boolean> = {};

        rules.forEach((rule) => {
            results[rule] = false;
        });

        try {
            await this.page.waitForFunction(
                (arg: { selector: string; expected: string[] }) => {
                    const el = document.querySelector(arg.selector);
                    if (!el) {
                        return false;
                    }
                    const text = el.textContent || '';
                    return arg.expected.every((r) => text.includes(r));
                },
                { selector: this.editorAreaLocator, expected: rules },
                { timeout: WAIT_LONG_MS },
            );
            rules.forEach((rule) => {
                results[rule] = true;
            });
        } catch {
            const content = await this.page.locator(this.editorAreaLocator).first().textContent();
            rules.forEach((rule) => {
                results[rule] = content?.includes(rule) || false;
            });
        }

        return results;
    }

    /**
     * Verify that the User Rules page is loaded
     */
    async verifyPageLoaded(): Promise<void> {
        const switchButton = this.page.locator(this.switchEditorButtonLocator);
        await switchButton.waitFor({ state: 'visible', timeout: WAIT_MEDIUM_MS });
        logger.info('[ext.BlockerUserRulesPage.verifyPageLoaded]: User Rules page loaded');
    }

    /**
     * Check if user rules are globally enabled.
     *
     * @returns True if the user rules switch is on
     */
    async isUserRulesEnabled(): Promise<boolean> {
        return this.page.locator(this.userRulesSwitchLocator).isChecked();
    }

    /**
     * Enable the global user rules switch if not already enabled.
     */
    async enableUserRules(): Promise<void> {
        if (!(await this.isUserRulesEnabled())) {
            await this.page.locator(this.userRulesSwitchLocator).click({ force: true });
            await waitForCheckboxState(
                this.page.locator(this.userRulesSwitchLocator),
                true,
                WAIT_LONG_MS,
                'user rules',
            );
            await sleep(WAIT_STANDARD_MS); // rule propagation has no DOM signal
            logger.info('[ext.BlockerUserRulesPage.enableUserRules]: User rules enabled');
        } else {
            logger.info('[ext.BlockerUserRulesPage.enableUserRules]: User rules already enabled');
        }
    }

    /**
     * Disable the global user rules switch if not already disabled.
     */
    async disableUserRules(): Promise<void> {
        if (await this.isUserRulesEnabled()) {
            await this.page.locator(this.userRulesSwitchLocator).click({ force: true });
            await waitForCheckboxState(
                this.page.locator(this.userRulesSwitchLocator),
                false,
                WAIT_LONG_MS,
                'user rules',
            );
            await sleep(WAIT_STANDARD_MS); // rule propagation has no DOM signal
            logger.info('[ext.BlockerUserRulesPage.disableUserRules]: User rules disabled');
        } else {
            logger.info('[ext.BlockerUserRulesPage.disableUserRules]: User rules already disabled');
        }
    }

    /**
     * Check if the list view is grayed out.
     * With the global user rules switch off the rules stay editable, the
     * extension only dims their look: the rule text is rendered with opacity
     * 0.5 instead of 1 (the span titled with the rule text). A rule that is
     * disabled by its own checkbox is dimmed exactly the same way, so the
     * opacity is read from a row whose rule is still enabled: only the global
     * switch dims it.
     *
     * @returns True if the list view is grayed out
     */
    async isListViewDisabled(): Promise<boolean> {
        await this.switchToListView();
        const opacity = await this.page.evaluate(() => {
            const checkboxes = Array.from(
                document.querySelectorAll<HTMLInputElement>('input[type="checkbox"][aria-label]'),
            );
            const ruleText = checkboxes
                .filter((checkbox) => checkbox.checked)
                .map((checkbox) => checkbox.parentElement?.querySelector<HTMLElement>('span[title]'))
                .find((element): element is HTMLElement => element !== null && element !== undefined);
            return ruleText ? Number.parseFloat(getComputedStyle(ruleText).opacity) : null;
        });

        if (opacity === null) {
            throw new Error('The user rules list has no enabled rule row to read the grayed-out state from');
        }

        logger.info(`[ext.BlockerUserRulesPage.isListViewDisabled]: User rules list text opacity: ${opacity}`);
        return opacity < 1;
    }

    /**
     * Toggle a specific rule's checkbox in list view.
     * Each rule row has a checkbox with aria-label set to the rule's display text.
     *
     * @param rule The rule text (used as aria-label on the checkbox)
     */
    async toggleRuleByName(rule: string): Promise<void> {
        await this.switchToListView();
        const checkbox = this.page.locator(`input[aria-label="${rule}"]`);
        const wasChecked = await checkbox.isChecked();
        await checkbox.click({ force: true });
        await waitForCheckboxState(checkbox, !wasChecked, WAIT_LONG_MS, `rule "${rule}"`);
        logger.info(`[ext.BlockerUserRulesPage.toggleRuleByName]: Rule "${rule}" toggled`);
    }

    /**
     * Check if a specific rule is enabled in list view.
     * The checkbox is checked when the rule is enabled, unchecked when disabled.
     *
     * @param rule The rule text (used as aria-label on the checkbox)
     *
     * @returns True if the rule's checkbox is checked (enabled)
     */
    async isRuleEnabled(rule: string): Promise<boolean> {
        await this.switchToListView();
        const checkbox = this.page.locator(`input[aria-label="${rule}"]`);
        return checkbox.isChecked();
    }

    /**
     * Click the kebab menu button to open or close the dropdown.
     */
    async clickKebabMenu(): Promise<void> {
        await clickForTarget(
            this.page.getByRole(
                this.kebabMenuButtonLocator.role,
                { name: this.kebabMenuButtonLocator.name, exact: this.kebabMenuButtonLocator.exact },
            ),
        );
        await this.page.waitForSelector(this.menuItemLocator, { timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerUserRulesPage.clickKebabMenu]: Kebab menu clicked');
    }

    /**
     * Click the "Delete all" menu item inside the kebab dropdown.
     * Opens the confirmation modal.
     */
    async clickDeleteAllInMenu(): Promise<void> {
        await this.page.getByRole(
            this.deleteAllMenuItemLocator.role,
            { name: this.deleteAllMenuItemLocator.name, exact: this.deleteAllMenuItemLocator.exact },
        ).click();
        await this.page.getByText(this.deleteAllDialogTitleText, { exact: true })
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerUserRulesPage.clickDeleteAllInMenu]: Delete all menu item clicked');
    }

    /**
     * Check if the Delete all confirmation modal is visible.
     * The modal title text is "Delete all?".
     *
     * @returns True if the confirmation modal is visible
     */
    async isDeleteAllDialogVisible(): Promise<boolean> {
        const title = this.page.getByText(this.deleteAllDialogTitleText, { exact: true });
        const visible = await title.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isDeleteAllDialogVisible]: Delete all dialog visible: ${visible}`);
        return visible;
    }

    /**
     * Check if the confirmation modal has a "Delete all" button.
     * The confirm button has title="Delete all".
     *
     * @returns True if the Delete all button is visible in the modal
     */
    async hasDeleteAllButtonInDialog(): Promise<boolean> {
        const btn = this.page.locator(this.deleteAllButtonLocator);
        const visible = await btn.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.hasDeleteAllButtonInDialog]: Delete all button in dialog: ${visible}`);
        return visible;
    }

    /**
     * Check if the confirmation modal has a "Cancel" button.
     * The cancel button has title="Cancel".
     *
     * @returns True if the Cancel button is visible in the modal
     */
    async hasCancelButtonInDialog(): Promise<boolean> {
        const btn = this.page.locator(this.cancelButtonLocator);
        const visible = await btn.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.hasCancelButtonInDialog]: Cancel button in dialog: ${visible}`);
        return visible;
    }

    /**
     * Check if the confirmation modal has an X close button.
     * The close button has title="Close".
     *
     * @returns True if the X close button is visible in the modal
     */
    async hasCloseButtonInDialog(): Promise<boolean> {
        const btn = this.page.locator(this.closeButtonLocator);
        const visible = await btn.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.hasCloseButtonInDialog]: Close button in dialog: ${visible}`);
        return visible;
    }

    /**
     * Click the "Cancel" button in the Delete all confirmation modal.
     */
    async clickCancelInDeleteAllDialog(): Promise<void> {
        await this.page.locator(this.cancelButtonLocator).click();
        await waitForHidden(this.page.getByText(this.deleteAllDialogTitleText, { exact: true }), WAIT_LONG_MS);
        logger.info('[ext.BlockerUserRulesPage.clickCancelInDeleteAllDialog]: Cancel clicked in Delete all dialog');
    }

    /**
     * Click the X close button in the Delete all confirmation modal.
     */
    async clickCloseInDeleteAllDialog(): Promise<void> {
        await this.page.locator(this.closeButtonLocator).click();
        await waitForHidden(this.page.getByText(this.deleteAllDialogTitleText, { exact: true }), WAIT_LONG_MS);
        logger.info('[ext.BlockerUserRulesPage.clickCloseInDeleteAllDialog]: X close clicked in Delete all dialog');
    }

    /**
     * Click the "Delete all" confirm button in the confirmation modal.
     * This actually deletes all rules.
     */
    async clickDeleteAllInDialog(): Promise<void> {
        await this.page.locator(this.deleteAllButtonLocator).click();
        await waitForHidden(this.page.getByText(this.deleteAllDialogTitleText, { exact: true }), WAIT_LONG_MS);
        await this.page.locator(this.notificationLocator).first()
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS })
            .catch(() => {
                logger.warn('[ext.BlockerUserRulesPage.clickDeleteAllInDialog]: Notification did not appear after Delete all');
            });
        logger.info('[ext.BlockerUserRulesPage.clickDeleteAllInDialog]: Delete all confirmed');
    }

    /**
     * Get the notification text (success or error).
     * Targets the paragraph element inside the notification content
     * to avoid including button text (e.g. "Undo").
     *
     * @returns Notification text or null if no notification is visible
     */
    async getNotificationText(): Promise<string | null> {
        const notification = this.page.locator(this.notificationContentTextLocator).first();
        try {
            await notification.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        } catch {
            return null;
        }
        return notification.textContent();
    }

    /**
     * Check if any notification is visible.
     *
     * @returns True if at least one .notification element is visible
     */
    async isNotificationVisible(): Promise<boolean> {
        const notification = this.page.locator(this.notificationLocator).first();
        const visible = await notification.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isNotificationVisible]: Notification visible: ${visible}`);
        return visible;
    }

    /**
     * Count the number of visible notifications (snackbars).
     *
     * @returns Number of .notification elements currently visible
     */
    async getNotificationCount(): Promise<number> {
        const count = await this.page.locator(this.notificationLocator).count();
        logger.info(`[ext.BlockerUserRulesPage.getNotificationCount]: Notification count: ${count}`);
        return count;
    }

    /**
     * Wait for any notification to become visible.
     *
     * @param timeoutMs Maximum time to wait (default: WAIT_LONG_MS)
     *
     * @returns True if a notification appeared within the timeout
     */
    async waitForNotification(timeoutMs: number = WAIT_LONG_MS): Promise<boolean> {
        try {
            await this.page.locator(this.notificationLocator).first()
                .waitFor({ state: 'visible', timeout: timeoutMs });
            return true;
        } catch {
            logger.warn('[ext.BlockerUserRulesPage.waitForNotification]: Notification did not appear');
            return false;
        }
    }

    /**
     * Wait until at least the given number of notifications are present.
     *
     * @param expectedCount Minimum number of notifications to wait for
     * @param timeoutMs Maximum time to wait (default: WAIT_LONG_MS)
     *
     * @returns True if the count was reached within the timeout
     */
    async waitForNotificationCount(expectedCount: number, timeoutMs: number = WAIT_LONG_MS): Promise<boolean> {
        try {
            // Pass the selector as an argument because waitForFunction runs in
            // the browser context where `this` is not available.
            await this.page.waitForFunction(
                (arg: { selector: string; expected: number }) => document
                    .querySelectorAll(arg.selector).length >= arg.expected,
                { selector: this.notificationLocator, expected: expectedCount },
                { timeout: timeoutMs },
            );
            return true;
        } catch {
            logger.warn(`[ext.BlockerUserRulesPage.waitForNotificationCount]: Notification count did not reach ${expectedCount}`);
            return false;
        }
    }

    /**
     * Check if the Undo button is visible in the specified notification.
     * The Undo button has role="link" and title="Undo".
     *
     * @param index Notification index (0 = top/newest, 1 = second, etc.)
     *
     * @returns True if the Undo button is visible
     */
    async hasUndoButtonInNotification(index: number = 0): Promise<boolean> {
        const notification = this.page.locator(this.notificationLocator).nth(index);
        const undoButton = notification.locator(this.undoButtonLocator);
        const visible = await undoButton.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.hasUndoButtonInNotification]: Undo button in notification[${index}]: ${visible}`);
        return visible;
    }

    /**
     * Click the Undo button in the specified notification.
     * The Undo button has role="link" and title="Undo".
     *
     * @param index Notification index (0 = top/newest, 1 = second, etc.)
     */
    async clickUndoInNotification(index: number = 0): Promise<void> {
        const undoButton = this.page.locator(this.undoButtonLocator).nth(index);
        await undoButton.click();
        logger.info(`[ext.BlockerUserRulesPage.clickUndoInNotification]: Undo clicked on notification[${index}]`);
    }

    /**
     * Dismiss the specified notification by clicking the X close button.
     * The close button has class "notification__btn-close" and aria-label="Close".
     *
     * @param index Notification index (0 = top/newest, 1 = second, etc.)
     */
    async dismissNotification(index: number = 0): Promise<void> {
        const notification = this.page.locator(this.notificationLocator).nth(index);
        const closeButton = notification.locator(this.notificationCloseButtonLocator);
        await closeButton.click();
        await waitForHidden(closeButton, WAIT_LONG_MS);
        logger.info(`[ext.BlockerUserRulesPage.dismissNotification]: Notification[${index}] dismissed via X`);
    }

    /**
     * Wait for all notifications to disappear (auto-dismiss).
     * Notifications auto-dismiss after ~4 seconds (NOTIFICATION_TTL_MS).
     *
     * @param timeoutMs Maximum time to wait (default: 6000ms)
     */
    async waitForNotificationToDisappear(timeoutMs: number = 6000): Promise<void> {
        await this.page.locator(this.notificationLocator).first()
            .waitFor({ state: 'detached', timeout: timeoutMs });
        logger.info('[ext.BlockerUserRulesPage.waitForNotificationToDisappear]: Notification auto-dismissed');
    }

    /**
     * Delete a single rule by clicking the trash icon on its row in list view.
     * Triggers a snackbar notification with an Undo button.
     *
     * @param rule The rule text (used as aria-label on the checkbox)
     */
    async deleteRuleInListByName(rule: string): Promise<void> {
        await this.switchToListView();
        const checkbox = this.page.locator(`input[aria-label="${rule}"]`);
        const deleteButton = checkbox.locator(this.deleteRuleButtonXpath);
        // Hover the row to reveal the action buttons (opacity 0 → 1 on hover)
        await checkbox.hover();
        await deleteButton.hover();
        await deleteButton.click();
        await checkbox.waitFor({ state: 'detached', timeout: WAIT_LONG_MS });
        logger.info(`[ext.BlockerUserRulesPage.deleteRuleInListByName]: Rule "${rule}" deleted in list view`);
    }

    /**
     * Select and delete a specific line in the CodeMirror editor.
     * Does NOT save changes — call saveRuleChanges() afterwards.
     *
     * @param ruleText Text of the rule line to delete
     */
    async selectAndDeleteLineInEditor(ruleText: string): Promise<void> {
        await this.switchToEditorView();
        // Find the CodeMirror line containing the rule text
        const line = this.page.locator(`${this.editorAreaLocator} ${this.editorLineLocator}`).filter({ hasText: ruleText });
        await line.first().click();
        // Select the line: line-start → select-to-end (platform-aware)
        await this.page.keyboard.press(getLineStartHotkey());
        await this.page.keyboard.press(getSelectLineEndHotkey());
        // Delete the selected content
        await this.page.keyboard.press('Backspace');
        // Delete the remaining empty line (newline)
        await this.page.keyboard.press('Backspace');
        await this.page.waitForFunction(
            (arg: { selector: string; deleted: string }) => {
                const el = document.querySelector(arg.selector);
                return !!el && !(el.textContent || '').includes(arg.deleted);
            },
            { selector: this.editorAreaLocator, deleted: ruleText },
            { timeout: WAIT_LONG_MS },
        );
        logger.info(`[ext.BlockerUserRulesPage.selectAndDeleteLineInEditor]: Line "${ruleText}" deleted in editor`);
    }

    /**
     * Select and delete multiple consecutive lines in the CodeMirror editor.
     * Does NOT save changes — call saveRuleChanges() afterwards.
     *
     * @param ruleTexts Array of rule texts; the first line is clicked to
     * position the cursor, then Shift+Down is pressed for each subsequent line.
     */
    async selectAndDeleteMultipleLinesInEditor(ruleTexts: string[]): Promise<void> {
        await this.switchToEditorView();
        // Click on the first line to position the cursor
        const firstLine = this.page.locator(`${this.editorAreaLocator} ${this.editorLineLocator}`).filter({ hasText: ruleTexts[0] });
        await firstLine.first().click();
        // Go to start of the line (platform-aware)
        await this.page.keyboard.press(getLineStartHotkey());
        // Select the first line (platform-aware)
        await this.page.keyboard.press(getSelectLineEndHotkey());
        // Extend selection to each additional line (platform-aware)
        await Array.from({ length: ruleTexts.length - 1 }).reduce(async (acc) => {
            await acc;
            await this.page.keyboard.press(getShiftDownHotkey());
        }, Promise.resolve());
        // Delete all selected lines
        await this.page.keyboard.press('Backspace');
        // Clean up any remaining empty line
        await this.page.keyboard.press('Backspace');
        await this.page.waitForFunction(
            (arg: { selector: string; deleted: string[] }) => {
                const el = document.querySelector(arg.selector);
                if (!el) {
                    return false;
                }
                const text = el.textContent || '';
                return arg.deleted.every((r) => !text.includes(r));
            },
            { selector: this.editorAreaLocator, deleted: ruleTexts },
            { timeout: WAIT_LONG_MS },
        );
        logger.info(`[ext.BlockerUserRulesPage.selectAndDeleteMultipleLinesInEditor]: Multiple lines deleted in editor: ${ruleTexts.length} rules`);
    }

    /**
     * Save rule changes by clicking the Save button.
     * Public wrapper for the private saveChanges() method,
     * used after manual editor edits (e.g. line deletion).
     */
    async saveRuleChanges(): Promise<void> {
        await this.saveChanges();
        logger.info('[ext.BlockerUserRulesPage.saveRuleChanges]: Rule changes saved');
    }

    /**
     * Check if the page is currently in editor view.
     * The toggle button has aria-pressed="true" in editor view.
     *
     * @returns True if in editor view
     */
    async isInEditorView(): Promise<boolean> {
        const isPressed = await this.page.locator(this.switchEditorButtonLocator).getAttribute('aria-pressed');
        return isPressed === 'true';
    }

    /**
     * Check if the page is currently in list view.
     * The toggle button has aria-pressed="false" in list view.
     *
     * @returns True if in list view
     */
    async isInListView(): Promise<boolean> {
        const isPressed = await this.page.locator(this.switchEditorButtonLocator).getAttribute('aria-pressed');
        return isPressed === 'false';
    }

    /**
     * Check if the search input is visible.
     * The search input is only visible in list view, not in editor view.
     *
     * @returns True if the search input is visible
     */
    async isSearchInputVisible(): Promise<boolean> {
        const visible = await this.page.getByRole(
            this.searchInputLocator.role,
            { name: this.searchInputLocator.name, exact: this.searchInputLocator.exact },
        ).isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isSearchInputVisible]: Search input visible: ${visible}`);
        return visible;
    }

    /**
     * Fill the search input with the given text.
     * Must be in list view (search input is not visible in editor view).
     *
     * @param text The search text to type
     */
    async fillSearchInput(text: string): Promise<void> {
        await this.switchToListView();
        const input = this.page.getByRole(
            this.searchInputLocator.role,
            { name: this.searchInputLocator.name, exact: this.searchInputLocator.exact },
        );
        await input.click();
        await input.fill(text);
        await sleep(WAIT_MEDIUM_MS); // debounced list re-render
        logger.info(`[ext.BlockerUserRulesPage.fillSearchInput]: Search input filled: ${text}`);
    }

    /**
     * Clear the search input by clicking the X clear button.
     * The clear button has aria-label="Clear search".
     */
    async clearSearchInput(): Promise<void> {
        const clearButton = this.page.getByRole(
            this.clearSearchButtonLocator.role,
            { name: this.clearSearchButtonLocator.name, exact: this.clearSearchButtonLocator.exact },
        );
        await clearButton.click();
        await waitForHidden(clearButton, WAIT_LONG_MS);
        logger.info('[ext.BlockerUserRulesPage.clearSearchInput]: Search input cleared via X button');
    }

    /**
     * Clear the search input by pressing the Escape key.
     * The search input handles Escape to clear the search.
     */
    async clearSearchWithEscape(): Promise<void> {
        const input = this.page.getByRole(
            this.searchInputLocator.role,
            { name: this.searchInputLocator.name, exact: this.searchInputLocator.exact },
        );
        await input.click();
        await this.page.keyboard.press('Escape');
        await waitForHidden(
            this.page.getByRole(
                this.clearSearchButtonLocator.role,
                { name: this.clearSearchButtonLocator.name, exact: this.clearSearchButtonLocator.exact },
            ),
            WAIT_LONG_MS,
        );
        logger.info('[ext.BlockerUserRulesPage.clearSearchWithEscape]: Search input cleared via Escape');
    }

    /**
     * Check if the search clear (X) button is visible.
     * The clear button only appears when there is text in the search input.
     *
     * @returns True if the clear button is visible
     */
    async isClearSearchButtonVisible(): Promise<boolean> {
        const clearButton = this.page.getByRole(
            this.clearSearchButtonLocator.role,
            { name: this.clearSearchButtonLocator.name, exact: this.clearSearchButtonLocator.exact },
        );
        const visible = await clearButton.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isClearSearchButtonVisible]: Clear search button visible: ${visible}`);
        return visible;
    }

    /**
     * Check if the "Nothing found" no-match state is shown.
     * This appears when a search yields no results but rules exist.
     *
     * @returns True if the no-match message is visible
     */
    async isNoMatchVisible(): Promise<boolean> {
        const noMatch = this.page.getByText(this.nothingFoundText, { exact: true });
        const visible = await noMatch.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isNoMatchVisible]: No-match visible: ${visible}`);
        return visible;
    }

    /**
     * Get all visible rule checkbox aria-labels in the list view.
     * Each rule row has a checkbox with aria-label set to the rule's display text.
     *
     * @returns Array of rule text strings currently visible in the list
     */
    async getVisibleRules(): Promise<string[]> {
        await this.switchToListView();
        const checkboxes = this.page.locator(this.ruleCheckboxLocator);
        const count = await checkboxes.count();
        const rules: string[] = [];
        for (let i = 0; i < count; i += 1) {
            const label = await checkboxes.nth(i).getAttribute('aria-label');
            if (label) {
                rules.push(label);
            }
        }
        logger.info(`[ext.BlockerUserRulesPage.getVisibleRules]: Visible rules: ${rules.length} (${rules.join(', ')})`);
        return rules;
    }

    /**
     * Click the edit button on a specific rule row in list view.
     * The row opens its own inline editor with the cursor positioned at the
     * end of the rule line.
     *
     * @param rule The rule text (used as aria-label on the checkbox)
     */
    async clickEditRuleInListByName(rule: string): Promise<void> {
        await this.switchToListView();
        const checkbox = this.page.locator(`input[aria-label="${rule}"]`);
        // Navigate from the checkbox to the row's edit button:
        // input → div.rule → div.row → div.actions → button[aria-label="Edit rule"]
        const editButton = checkbox.locator('xpath=../..//button[@aria-label="Edit rule"]');
        // Hover the row to reveal the action buttons (opacity 0 → 1 on hover)
        await checkbox.hover();
        await editButton.hover();
        await clickForTarget(editButton);
        await checkbox.locator('xpath=..').locator(this.editorAreaLocator)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        logger.info(`[ext.BlockerUserRulesPage.clickEditRuleInListByName]: Edit clicked for rule "${rule}"`);
    }

    /**
     * Type text at the current cursor position in the editor.
     * The editor must already be focused (e.g. after clickEditRuleInListByName
     * or clickCreateRule).
     *
     * @param text The text to type
     */
    async typeInEditor(text: string): Promise<void> {
        await this.page.keyboard.type(text);
        logger.info(`[ext.BlockerUserRulesPage.typeInEditor]: Typed in editor: ${text}`);
    }

    /**
     * Modify the editor content by selecting all and typing new text.
     * Activates the editor first (click), selects all (Ctrl+A / Cmd+A),
     * then types the new content. This triggers CodeMirror's change
     * detection and marks the content as unsaved.
     *
     * @param text The new content to type into the editor
     */
    async modifyEditorContent(text: string): Promise<void> {
        await this.switchToEditorView();
        await this.activateEditor();
        await this.page.keyboard.press(getSelectAllHotkey());
        await this.page.keyboard.type(text);
        const firstLine = text.split('\n')[0] || '';
        await this.page.waitForFunction(
            (arg: { selector: string; expected: string }) => {
                const el = document.querySelector(arg.selector);
                return !!el && (el.textContent || '').includes(arg.expected);
            },
            { selector: this.editorAreaLocator, expected: firstLine },
            { timeout: WAIT_LONG_MS },
        );
        logger.info(`[ext.BlockerUserRulesPage.modifyEditorContent]: Editor content modified: ${text}`);
    }

    /**
     * Save the current editor content via the keyboard shortcut
     * (Ctrl+S on Windows/Linux, Cmd+S on macOS).
     * The editor must have focus for CodeMirror to intercept the shortcut.
     */
    async saveWithShortcut(): Promise<void> {
        await this.page.keyboard.press(getSaveHotkey());
        logger.info('[ext.BlockerUserRulesPage.saveWithShortcut]: Save shortcut pressed');
    }

    /**
     * Wait until an inline rule edit is persisted. The extension shows the edited
     * text optimistically, before the save resolves, so the text alone proves
     * nothing; the row closes only once the save has succeeded, and the close is
     * what this waits for: the row has to show the saved text and no row editor
     * may stay open.
     *
     * @param savedRule Rule text the row has to show after the save
     * @param timeoutMs Maximum time to wait (default: WAIT_EXTRA_LONG_MS)
     */
    async waitForInlineRuleSaved(savedRule: string, timeoutMs: number = WAIT_EXTRA_LONG_MS): Promise<void> {
        try {
            await this.page.waitForFunction(
                (arg: { saved: string; saveButton: string }) => {
                    const savedRow = document.querySelector(`input[aria-label="${arg.saved}"]`);
                    const rowEditor = document.querySelector(arg.saveButton);
                    return !!savedRow && !rowEditor;
                },
                { saved: savedRule, saveButton: this.inlineSaveRuleButtonLocator },
                { timeout: timeoutMs },
            );
        } catch (error) {
            throw new Error(
                `The inline edit of "${savedRule}" was not saved: the row is not shown with its editor closed. `
                + `${error instanceof Error ? error.message : String(error)}`,
            );
        }
        logger.info(`[ext.BlockerUserRulesPage.waitForInlineRuleSaved]: Inline edit saved, the row shows "${savedRule}"`);
    }

    /**
     * Get the icon href (xlink:href value) for a rule in list view.
     * The icon SVG is a sibling of the checkbox inside the rule row.
     * Icon types: #blocking-rule, #exclusion-rule, #custom-rule.
     * Uses evaluate() to avoid SVG namespace issues with xpath.
     *
     * @param ruleText The rule text (used as checkbox aria-label)
     *
     * @returns The xlink:href value (e.g., "#blocking-rule") or empty string
     */
    async getRuleIconHref(ruleText: string): Promise<string> {
        await this.switchToListView();
        const checkbox = this.page.locator(`input[aria-label="${ruleText}"]`);
        const href = await checkbox.evaluate((el) => {
            const parent = el.parentElement;
            if (!parent) {
                return '';
            }
            const svg = parent.querySelector('svg');
            if (!svg) {
                return '';
            }
            const use = svg.querySelector('use');
            if (!use) {
                return '';
            }
            return use.getAttribute('xlink:href') || use.getAttribute('href') || '';
        });
        logger.info(`[ext.BlockerUserRulesPage.getRuleIconHref]: Rule "${ruleText}" icon: ${href}`);
        return href;
    }

    /**
     * Get the icon href (xlink:href value) for a comment in list view.
     * Comments do not have checkboxes. Walk up ancestors from the comment
     * text until we find one containing an SVG with a use element.
     * Icon type for comments: #comment.
     *
     * @param commentText The comment text WITHOUT the '!' marker
     *
     * @returns The xlink:href value (e.g., "#comment") or empty string
     */
    async getCommentIconHref(commentText: string): Promise<string> {
        await this.switchToListView();
        const textEl = this.page.getByText(commentText, { exact: true });
        const href = await textEl.evaluate((el) => {
            let current = el.parentElement;
            while (current && current !== document.body) {
                const svg = current.querySelector('svg');
                if (svg) {
                    const use = svg.querySelector('use');
                    if (use) {
                        return use.getAttribute('xlink:href') || use.getAttribute('href') || '';
                    }
                }
                current = current.parentElement;
            }
            return '';
        });
        logger.info(`[ext.BlockerUserRulesPage.getCommentIconHref]: Comment "${commentText}" icon: ${href}`);
        return href;
    }

    /**
     * Check if a comment is visible in list view by its text.
     * Comment markers ('!') are stripped in list view display.
     *
     * @param commentText The comment text WITHOUT the '!' marker
     *
     * @returns True if the comment text is visible
     */
    async isCommentInList(commentText: string): Promise<boolean> {
        await this.switchToListView();
        const textEl = this.page.getByText(commentText, { exact: true });
        const isVisible = await textEl.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isCommentInList]: Comment "${commentText}" in list: ${isVisible}`);
        return isVisible;
    }

    /**
     * Click the Switch to list button without waiting for the view to change.
     * Used to trigger the unsaved changes modal: if the editor has unsaved
     * changes, clicking Switch to list opens the "Leave without saving?"
     * modal instead of switching views.
     */
    async clickSwitchToListButton(): Promise<void> {
        const switchButton = this.page.locator(this.switchEditorButtonLocator);
        await switchButton.click();
        await sleep(WAIT_SHORT_MS); // either the leave modal opens or the view switches
        logger.info('[ext.BlockerUserRulesPage.clickSwitchToListButton]: Switch to list button clicked');
    }

    /**
     * Check if the "Leave without saving?" modal is visible.
     * The modal appears when switching from editor to list view with
     * unsaved changes.
     *
     * @returns True if the leave modal is visible
     */
    async isLeaveModalVisible(): Promise<boolean> {
        const modal = this.page.getByText(this.leaveModalTitleText, { exact: true });
        const visible = await modal.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isLeaveModalVisible]: Leave modal visible: ${visible}`);
        return visible;
    }

    /**
     * Check if the leave modal has the expected buttons.
     * Buttons: "Yes, leave" (confirm), "Back to editing" (cancel),
     * and X close button (title="Close").
     *
     * @returns True if all expected buttons are present in the modal
     */
    async hasLeaveModalButtons(): Promise<boolean> {
        const confirmBtn = this.page.locator(this.yesLeaveButtonLocator);
        const cancelBtn = this.page.locator(this.backToEditingButtonLocator);
        const closeBtn = this.page.locator(this.closeButtonLocator);
        const hasConfirm = await confirmBtn.isVisible().catch(() => false);
        const hasCancel = await cancelBtn.isVisible().catch(() => false);
        const hasClose = await closeBtn.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.hasLeaveModalButtons]: Modal buttons: confirm=${hasConfirm}, cancel=${hasCancel}, close=${hasClose}`);
        return hasConfirm && hasCancel && hasClose;
    }

    /**
     * Click the "Back to editing" button in the leave modal.
     * This cancels leaving and stays in the editor.
     */
    async clickBackToEditingInLeaveModal(): Promise<void> {
        const cancelBtn = this.page.locator(this.backToEditingButtonLocator);
        await cancelBtn.click();
        await waitForHidden(this.page.getByText(this.leaveModalTitleText, { exact: true }), WAIT_LONG_MS);
        logger.info('[ext.BlockerUserRulesPage.clickBackToEditingInLeaveModal]: Clicked Back to editing in leave modal');
    }

    /**
     * Click the X close button in the leave modal.
     * This also cancels leaving and stays in the editor.
     */
    async clickCloseInLeaveModal(): Promise<void> {
        const closeBtn = this.page.locator(this.closeButtonLocator);
        await closeBtn.click();
        await waitForHidden(this.page.getByText(this.leaveModalTitleText, { exact: true }), WAIT_LONG_MS);
        logger.info('[ext.BlockerUserRulesPage.clickCloseInLeaveModal]: Clicked X close button in leave modal');
    }

    /**
     * Click the "Yes, leave" button in the leave modal.
     * This confirms leaving, discards unsaved changes, and switches to list view.
     */
    async clickYesLeaveInLeaveModal(): Promise<void> {
        const confirmBtn = this.page.locator(this.yesLeaveButtonLocator);
        await confirmBtn.click();
        await waitForHidden(this.page.getByText(this.leaveModalTitleText, { exact: true }), WAIT_LONG_MS);
        logger.info('[ext.BlockerUserRulesPage.clickYesLeaveInLeaveModal]: Clicked Yes, leave in leave modal');
    }

    /**
     * Import rules from a .txt file via the kebab menu.
     * Opens the kebab menu, clicks Import, and selects the file via
     * the Playwright file chooser dialog.
     *
     * @param filePath Absolute path to the .txt file to import
     */
    async importFromFile(filePath: string): Promise<void> {
        await this.clickKebabMenu();
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await clickForTarget(
            this.page.getByRole(
                this.importMenuItemLocator.role,
                { name: this.importMenuItemLocator.name, exact: this.importMenuItemLocator.exact },
            ),
        );
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filePath);
        await sleep(WAIT_MEDIUM_MS); // no reliable DOM signal that the import finished
        logger.info(`[ext.BlockerUserRulesPage.importFromFile]: Imported file: ${filePath}`);
    }

    /**
     * Open the import file chooser and read the file types it accepts.
     * The dialog greys out the files that do not match the `accept` attribute
     * of the hidden input, which is what the "other formats are inactive"
     * check verifies. The chooser is closed without a file: the import handler
     * ignores an empty selection.
     *
     * @returns Value of the `accept` attribute, or null when the input has none
     */
    async getImportFileChooserAccept(): Promise<string | null> {
        await this.clickKebabMenu();
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await clickForTarget(
            this.page.getByRole(
                this.importMenuItemLocator.role,
                { name: this.importMenuItemLocator.name, exact: this.importMenuItemLocator.exact },
            ),
        );
        const fileChooser = await fileChooserPromise;
        const accept = await fileChooser.element().getAttribute('accept');
        await fileChooser.setFiles([]);
        logger.info(`[ext.BlockerUserRulesPage.getImportFileChooserAccept]: Import file chooser accepts: ${accept}`);
        return accept;
    }

    /**
     * Click the "Rule syntax" link under the User rules switch.
     * Opens the AdGuard filter documentation page in a new tab.
     *
     * @param context Browser context for capturing the new tab
     *
     * @returns New page that opens
     */
    async clickRuleSyntaxLink(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        await this.page.getByRole(
            this.ruleSyntaxLinkLocator.role,
            { name: this.ruleSyntaxLinkLocator.name, exact: this.ruleSyntaxLinkLocator.exact },
        ).click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerUserRulesPage.clickRuleSyntaxLink]: Clicked Rule syntax link');
        return newPage;
    }

    /**
     * Export user rules via the kebab menu.
     * Opens the kebab menu, clicks Export, and saves the downloaded file.
     *
     * @returns Path to the downloaded .txt file
     */
    async exportUserRules(): Promise<string> {
        await this.clickKebabMenu();

        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole(
            this.exportMenuItemLocator.role,
            { name: this.exportMenuItemLocator.name, exact: this.exportMenuItemLocator.exact },
        ).click();

        const download = await downloadPromise;
        const fileName = await download.suggestedFilename();
        const savePath = getDownloadPath(fileName);
        await download.saveAs(savePath);
        logger.info(`[ext.BlockerUserRulesPage.exportUserRules]: Exported user rules to: ${savePath}`);
        return savePath;
    }

    /**
     * Check if the empty state ("No rules yet") is shown in the list view.
     *
     * @returns True if the empty state placeholder is visible
     */
    async isEmptyState(): Promise<boolean> {
        await this.switchToListView();
        const emptyState = this.page.getByText(this.noRulesYetText, { exact: true });
        const visible = await emptyState.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isEmptyState]: Empty state visible: ${visible}`);
        return visible;
    }

    /**
     * Switch to the list view and wait until the row of the given rule is
     * rendered.
     * The list is filled asynchronously, so a visibility check issued right
     * after the rule was saved from another page (e.g. the fullscreen editor)
     * can read the list before it is drawn.
     *
     * @param rule The rule text (used as aria-label on the checkbox)
     *
     * @returns True when the row became visible
     */
    async waitForRuleInList(rule: string): Promise<boolean> {
        await this.switchToListView();
        const ruleCheckbox = this.page.locator(`input[aria-label="${rule}"]`);
        try {
            await ruleCheckbox.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        } catch {
            logger.warn(`[ext.BlockerUserRulesPage.waitForRuleInList]: Rule "${rule}" did not appear in the list`);
            return false;
        }
        logger.info(`[ext.BlockerUserRulesPage.waitForRuleInList]: Rule "${rule}" is displayed in the list`);
        return true;
    }

    /**
     * Fill the editor with the given rules without switching the view.
     * Used for the fullscreen editor page, which has no list/editor toggle, so
     * addRules() cannot be used there.
     *
     * @param rules Array of rules to put into the editor or a single rule string
     */
    async fillEditor(rules: string[] | string): Promise<void> {
        const rulesText = Array.isArray(rules) ? rules.join('\n') : rules;
        const editorArea = await this.activateEditor();
        await editorArea.fill(rulesText);
        const firstRule = rulesText.split('\n')[0] || '';
        await this.page.waitForFunction(
            (arg: { selector: string; expected: string }) => {
                const el = document.querySelector(arg.selector);
                return !!el && (el.textContent || '').includes(arg.expected);
            },
            { selector: this.editorAreaLocator, expected: firstRule },
            { timeout: WAIT_LONG_MS },
        );
        logger.info(`[ext.BlockerUserRulesPage.fillEditor]: Editor filled with rules: ${rulesText}`);
    }

    /**
     * Save the rules with the toolbar Save button.
     * The button is disabled while the editor has nothing to save: the
     * fullscreen import stores the merged rules itself and an empty import
     * changes nothing, so in both cases there is no second save to perform.
     * A disabled button is therefore reported instead of being clicked, and
     * the caller verifies the stored rules.
     *
     * @returns True when the Save button was clicked, false when there was
     * nothing to save
     */
    async saveFullscreenChanges(): Promise<boolean> {
        const saveButton = this.page.locator(this.savedButtonLocator);
        await saveButton.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        // A save started by the import can still be running: its end is the
        // state the enabled/disabled check below has to see.
        await this.page.waitForFunction(
            (selector: string) => {
                const button = document.querySelector(selector);
                return !!button && !(button.textContent || '').includes('Saving');
            },
            this.savedButtonLocator,
            { timeout: WAIT_LONG_MS },
        );

        if (await saveButton.isDisabled()) {
            logger.info('[ext.BlockerUserRulesPage.saveFullscreenChanges]: The editor has no unsaved changes, the Save button is disabled');
            return false;
        }

        await this.saveChanges();
        return true;
    }

    /**
     * Open the user rules editor in a separate browser window.
     * The button lives in the editor toolbar, so the page must be in editor
     * view. Chromium reports the new window through the context `page` event,
     * while Firefox can only add it to the context pages, so both sources are
     * awaited until the fullscreen page is there.
     *
     * @param context Browser context the new window belongs to
     *
     * @returns Page of the fullscreen editor
     */
    async openFullscreenEditor(context: BrowserContext): Promise<Page> {
        const existingPages = new Set(context.pages());
        let reportedPage: Page | null = null;
        const handlePage = (openedPage: Page) => {
            reportedPage = openedPage;
        };

        context.on('page', handlePage);
        try {
            await clickForTarget(this.page.locator(this.fullscreenButtonLocator));
            const page = await waitForFullscreenPage(context, existingPages, () => reportedPage);
            await page.locator(this.exitFullscreenButtonLocator)
                .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
            logger.info(`[ext.BlockerUserRulesPage.openFullscreenEditor]: Fullscreen user rules editor opened: ${page.url()}`);
            return page;
        } finally {
            context.off('page', handlePage);
        }
    }

    /**
     * Close the page the method is called on, i.e. the fullscreen editor.
     */
    async closeFullscreenEditor(): Promise<void> {
        await this.page.close();
        logger.info('[ext.BlockerUserRulesPage.closeFullscreenEditor]: Fullscreen user rules editor closed');
    }

    /**
     * Check if the options page shows the stub that replaces the editor while
     * the fullscreen editor is open.
     * The stub is rendered after the extension reports the opened window, so
     * the check waits for it within the standard timeout.
     *
     * @returns True when the stub container is visible
     */
    async isEditorStubVisible(): Promise<boolean> {
        const stub = this.page.locator(this.editorStubLocator);
        try {
            await stub.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        } catch {
            logger.warn('[ext.BlockerUserRulesPage.isEditorStubVisible]: The fullscreen editor stub is not visible');
            return false;
        }
        return true;
    }

    /**
     * Wait until the stub is gone, i.e. the editor is rendered again after the
     * fullscreen window was closed.
     *
     * @returns True when the stub disappeared
     */
    async waitForEditorStubHidden(): Promise<boolean> {
        const stub = this.page.locator(this.editorStubLocator);
        try {
            await stub.waitFor({ state: 'hidden', timeout: WAIT_LONG_MS });
        } catch {
            logger.warn('[ext.BlockerUserRulesPage.waitForEditorStubHidden]: The fullscreen editor stub is still visible');
            return false;
        }
        return true;
    }

    /**
     * Get the text of the stub that replaces the editor while the fullscreen
     * editor is open.
     *
     * @returns Title, subtitle and button text of the stub
     */
    async getEditorStubText(): Promise<string> {
        const stub = this.page.locator(this.editorStubLocator);
        await stub.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        const text = (await stub.innerText()).replace(/\s+/g, ' ').trim();
        logger.info(`[ext.BlockerUserRulesPage.getEditorStubText]: Fullscreen editor stub text: ${text}`);
        return text;
    }

    /**
     * Check if the "Go to editor" button of the stub is visible.
     *
     * @returns True when the button is visible
     */
    async isGoToEditorButtonVisible(): Promise<boolean> {
        const button = this.page.getByRole(
            this.goToEditorButtonLocator.role,
            { name: this.goToEditorButtonLocator.name, exact: this.goToEditorButtonLocator.exact },
        );
        const visible = await button.isVisible().catch(() => false);
        logger.info(`[ext.BlockerUserRulesPage.isGoToEditorButtonVisible]: Go to editor button visible: ${visible}`);
        return visible;
    }

    /**
     * Click "Go to editor" in the stub and bring the fullscreen editor to the
     * front.
     * The extension focuses the window that is already open instead of opening
     * a new one, so the page is looked up in the context.
     *
     * @param context Browser context that holds the fullscreen editor page
     *
     * @returns Page of the fullscreen editor
     */
    async clickGoToEditor(context: BrowserContext): Promise<Page> {
        await clickForTarget(this.page.getByRole(
            this.goToEditorButtonLocator.role,
            { name: this.goToEditorButtonLocator.name, exact: this.goToEditorButtonLocator.exact },
        ));

        const fullscreenPage = context.pages()
            .find((openedPage) => openedPage.url().includes(FULLSCREEN_USER_RULES_PAGE));
        if (!fullscreenPage) {
            throw new Error('The fullscreen user rules editor page is not open anymore');
        }

        await fullscreenPage.bringToFront();
        await fullscreenPage.locator(this.exitFullscreenButtonLocator)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        logger.info(`[ext.BlockerUserRulesPage.clickGoToEditor]: Switched to the fullscreen editor: ${fullscreenPage.url()}`);
        return fullscreenPage;
    }

    /**
     * Check if the line break toggle is shown in the editor toolbar.
     *
     * @returns True when the toggle is visible
     */
    async isLineBreakToggleVisible(): Promise<boolean> {
        const toggle = this.page.locator(this.lineBreakToggleLocator);
        try {
            await toggle.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        } catch {
            logger.warn('[ext.BlockerUserRulesPage.isLineBreakToggleVisible]: The line break toggle is not visible');
            return false;
        }
        return true;
    }

    /**
     * Read the line break (line wrap) state of the editor.
     * The toggle keeps the state in `aria-checked` and the extension persists it
     * in the settings, so the same state is read after view switches.
     *
     * @returns True when the editor wraps long lines
     */
    async getLineBreakState(): Promise<boolean> {
        const ariaChecked = await this.page.locator(this.lineBreakToggleLocator)
            .getAttribute('aria-checked');
        const isWrapped = ariaChecked === 'true';
        logger.info(`[ext.BlockerUserRulesPage.getLineBreakState]: Line break state: ${isWrapped}`);
        return isWrapped;
    }

    /**
     * Switch the line break (line wrap) mode of the editor and wait until the
     * toggle reports the new state.
     */
    async toggleLineBreak(): Promise<void> {
        const toggle = this.page.locator(this.lineBreakToggleLocator);
        const previousState = await this.getLineBreakState();
        await clickForTarget(toggle);
        await waitForAriaChecked(toggle, !previousState, WAIT_LONG_MS, 'line break');
        logger.info(`[ext.BlockerUserRulesPage.toggleLineBreak]: Line break toggled to ${!previousState}`);
    }

    /**
     * Check if the editor renders its text wrapped.
     *
     * CodeMirror applies line wrapping with a CSS change only: a logical line
     * stays in one `.cm-line` block and is laid out over several visual line
     * boxes. The text boxes of the editor are therefore measured with
     * `Range.getClientRects()`, which returns one box per rendered line, and the
     * number of distinct line tops is compared with the number of logical
     * lines. Tops that differ by less than VISUAL_LINE_TOP_TOLERANCE_PX belong to
     * the same line box, because the syntax highlighting splits a line into
     * several inline boxes.
     *
     * @returns True when the editor renders more line boxes than it has lines
     */
    async isEditorTextWrapped(): Promise<boolean> {
        const editorArea = this.page.locator(this.editorAreaLocator).first();
        await editorArea.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });

        const lineCounts = await editorArea.evaluate((el, tolerance) => {
            const logicalLines = el.querySelectorAll('.cm-line').length;
            const range = document.createRange();
            range.selectNodeContents(el);
            const tops = Array.from(range.getClientRects())
                .filter((rect) => rect.height > 0)
                .map((rect) => rect.top)
                .sort((first, second) => first - second);

            let visualLines = 0;
            let previousTop = Number.NEGATIVE_INFINITY;
            tops.forEach((top) => {
                if (top - previousTop > tolerance) {
                    visualLines += 1;
                    previousTop = top;
                }
            });

            return { logicalLines, visualLines };
        }, VISUAL_LINE_TOP_TOLERANCE_PX);

        const isWrapped = lineCounts.visualLines > lineCounts.logicalLines;
        logger.info(`[ext.BlockerUserRulesPage.isEditorTextWrapped]: Editor lines: ${lineCounts.logicalLines} logical, ${lineCounts.visualLines} visual, wrapped: ${isWrapped}`);
        return isWrapped;
    }

    /**
     * Import rules from a .txt file with the Import button of the fullscreen
     * editor toolbar.
     * In the fullscreen editor Import is a plain button that opens the hidden
     * file input, not a kebab menu item, so importFromFile() cannot be used.
     *
     * @param filePath Absolute path to the .txt file to import
     */
    async importInFullscreen(filePath: string): Promise<void> {
        if (isFirefox) {
            // No explicit timeout: the wait has to cover the clickWithFallback()
            // budget (WAIT_EXTRA_LONG_MS), because a click that hangs on Firefox
            // opens the dialog only when the native fallback runs.
            const fileChooserPromise = this.page.waitForEvent('filechooser');
            await clickWithFallback(this.page.locator(this.fullscreenImportButtonLocator));
            const fileChooser = await fileChooserPromise;
            await fileChooser.setFiles(filePath);
            await sleep(WAIT_MEDIUM_MS); // no reliable DOM signal that the import finished
            logger.info(`[ext.BlockerUserRulesPage.importInFullscreen]: Imported file in the fullscreen editor: ${filePath}`);
        } else {
            const fileChooserPromise = this.page.waitForEvent('filechooser', { timeout: WAIT_LONG_MS });
            await this.page.locator(this.fullscreenImportButtonLocator).click();
            const fileChooser = await fileChooserPromise;
            await fileChooser.setFiles(filePath);
            await sleep(WAIT_MEDIUM_MS); // no reliable DOM signal that the import finished
            logger.info(`[ext.BlockerUserRulesPage.importInFullscreen]: Imported file in the fullscreen editor: ${filePath}`);
        }
    }
}
