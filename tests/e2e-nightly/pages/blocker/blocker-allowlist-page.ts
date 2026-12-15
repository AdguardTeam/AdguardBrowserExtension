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

import { type Page, type Locator } from 'playwright';

import {
    sleep,
    WAIT_KEYBOARD_MS,
    WAIT_TOGGLE_MS,
    WAIT_MEDIUM_MS,
    WAIT_STANDARD_MS,
    WAIT_LONG_MS,
} from '../../utils/time-utils';
import { logger } from '../../utils/logger';
import { getSelectAllHotkey, getDownloadPath } from '../../utils/test-utils';
import { waitForCheckboxState, waitForHidden } from '../../utils/wait-utils';
import { waitForFilterUpdate } from '../../helpers/filter-update-helpers';
import { clickForTarget } from '../../utils/safe-click';

/**
 * Page Object for AdGuard Browser Extension Allowlist Page
 * Handles allowlist management operations
 */
export class BlockerAllowlistPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators
    public readonly editorAreaLocator = '.cm-content';

    public readonly saveButtonLocator = { role: 'button' as const, name: 'Save', exact: true };

    public readonly savedButtonLocator = 'button.actions__btn--saving';

    public readonly notificationContentLocator = '.notification__content';

    public readonly notificationCloseButtonLocator = '.notification__btn-close';

    public readonly allowlistSwitchLocator = 'input#allowlist-enabled';

    public readonly invertedAlertLocator = '.setting__alert-desc';

    public readonly kebabMenuButtonLocator = { role: 'button' as const, name: 'Allowlist actions', exact: true };

    public readonly importMenuItemLocator = { role: 'menuitem' as const, name: 'Import', exact: true };

    public readonly exportMenuItemLocator = { role: 'menuitem' as const, name: 'Export', exact: true };

    public readonly menuLocator = '[role="menu"]';

    public readonly stopInvertingLinkLocator = { role: 'link' as const, name: 'Stop inverting', exact: true };

    public readonly invertedAlertText = 'Allowlist is inverted';

    public readonly savedText = 'Saved';

    /**
     * Click on the editor area to activate it
     *
     * @returns The editor area locator
     */
    private async activateEditor(): Promise<Locator> {
        const editorArea = this.page.locator(this.editorAreaLocator).first();
        await editorArea.click({ force: true });
        return editorArea;
    }

    /**
     * Save changes by clicking the Save button.
     * Uses Promise.race to wait for either the "Saved" indicator or an error
     * notification, whichever appears first. This handles both valid saves
     * (MV3 shows "Saved" on the button) and invalid input (error notification
     * appears immediately). Falls back to sleep if neither appears (MV2 button
     * state may not change in a detectable way).
     */
    private async saveChanges(): Promise<void> {
        const saveButton = this.page.getByRole(this.saveButtonLocator.role, {
            name: this.saveButtonLocator.name,
            exact: this.saveButtonLocator.exact,
        });
        await clickForTarget(saveButton);
        const savedButton = this.page
            .locator(this.savedButtonLocator)
            .filter({ hasText: this.savedText });
        const errorNotification = this.page.locator(this.notificationContentLocator);
        try {
            await Promise.race([
                savedButton.waitFor({ state: 'visible', timeout: WAIT_LONG_MS }),
                errorNotification.waitFor({ state: 'visible', timeout: WAIT_LONG_MS }),
            ]);
        } catch {
            await sleep(WAIT_MEDIUM_MS);
        }
        // The allowlist saving FSM drops a new save while in "saved" state, so a
        // follow-up save (e.g. import) is silently discarded until it returns to
        // idle. Wait for the "Saved" indicator to clear before returning.
        await savedButton.waitFor({ state: 'hidden', timeout: WAIT_LONG_MS })
            .catch(() => {
                logger.warn('[ext.BlockerAllowlistPage.saveChanges]: Saved indicator did not clear after save');
            });
    }

    /**
     * Wait until the editor content contains all the given domains.
     *
     * @param domains Domains that must be present in the editor
     */
    private async waitForEditorContent(domains: string[]): Promise<void> {
        await this.page.waitForFunction(
            (arg: { selector: string; expected: string[] }) => {
                const el = document.querySelector(arg.selector);
                if (!el) {
                    return false;
                }
                const text = el.textContent || '';
                return arg.expected.every((domain) => text.includes(domain));
            },
            { selector: this.editorAreaLocator, expected: domains },
            { timeout: WAIT_LONG_MS },
        ).catch(() => {
            logger.warn('[ext.BlockerAllowlistPage.waitForEditorContent]: Editor content did not reflect the expected domains in time');
        });
    }

    /**
     * Add domains to the allowlist
     *
     * @param domains Array of domains to add or a single domain string
     */
    async addDomains(domains: string[] | string): Promise<void> {
        const domainList = Array.isArray(domains) ? domains : [domains];

        logger.info('[ext.BlockerAllowlistPage.addDomains]: Adding domains to allowlist');
        const editorArea = await this.activateEditor();
        await editorArea.fill(domainList.join('\n'));
        await this.waitForEditorContent(domainList);

        await this.saveChanges();
        logger.info('[ext.BlockerAllowlistPage.addDomains]: Allowlist saved');
    }

    /**
     * Run an allowlist change and wait until the extension has applied it.
     *
     * A change replaces the dynamic rules early in the update pipeline, but the
     * filtering engine that resolves the allowlist is rebuilt only at the end, so
     * a page opened in between still sees the previous state and the test page
     * reports "Not running". The extension emits `event.request.filter.updated`
     * once the engine is rebuilt, which is the state such a page shows.
     *
     * MV2 debounces settings-driven engine updates: the event arrives after the
     * change, so waiting for it is what makes the change usable for the next
     * page load. The change must trigger an engine update — an editor save needs
     * the allowlist switch to be on, and clearing an already empty list saves
     * nothing.
     *
     * @param change Action that changes the allowlist or its settings
     */
    async applyAndWaitForFilterUpdate(change: () => Promise<unknown>): Promise<void> {
        await waitForFilterUpdate(this.page, change, 'allowlist change');
    }

    /**
     * Replace the allowlist content with the given domains and save it.
     * Used to edit an existing allowlist entry, e.g. change one domain for another.
     *
     * @param domains Array of domains to keep or a single domain string
     */
    async editDomains(domains: string[] | string): Promise<void> {
        const domainList = Array.isArray(domains) ? domains : [domains];

        logger.info('[ext.BlockerAllowlistPage.editDomains]: Editing allowlist domains');
        await this.clearEditorWithRetry();
        await this.activateEditor();
        await this.page.keyboard.type(domainList.join('\n'));
        await this.waitForEditorContent(domainList);

        await this.saveChanges();
        logger.info('[ext.BlockerAllowlistPage.editDomains]: Allowlist edited');
    }

    /**
     * Clear all domains from the allowlist
     */
    async clearAllDomains(): Promise<void> {
        const editorContent = await this.page.locator(this.editorAreaLocator).first().textContent();
        const hasContent = editorContent && editorContent.trim().length > 0;

        if (hasContent) {
            logger.info('[ext.BlockerAllowlistPage.clearAllDomains]: Clearing allowlist');
            await this.clearEditorWithRetry();

            const isSaveEnabled = await this.page.getByRole(this.saveButtonLocator.role, {
                name: this.saveButtonLocator.name,
                exact: this.saveButtonLocator.exact,
            }).isEnabled();
            if (isSaveEnabled) {
                await this.saveChanges();
            }
            logger.info('[ext.BlockerAllowlistPage.clearAllDomains]: Allowlist cleared');
        } else {
            logger.info('[ext.BlockerAllowlistPage.clearAllDomains]: Allowlist already empty');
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
                        return !!el && (el.textContent || '').trim() === '';
                    },
                    this.editorAreaLocator,
                    { timeout: WAIT_LONG_MS },
                );
                return;
            } catch {
                logger.warn(`[ext.BlockerAllowlistPage.clearEditorWithRetry]: Editor not empty after clear attempt ${attempt + 1}`);
            }
        }
    }

    /**
     * Verify that specific domains are present in the allowlist
     *
     * @param domains Array of domains to verify
     *
     * @returns Object with verification results for each domain
     */
    async verifyDomainsPresent(domains: string[]): Promise<Record<string, boolean>> {
        const results: Record<string, boolean> = {};

        domains.forEach((domain) => {
            results[domain] = false;
        });

        try {
            await this.page.waitForFunction(
                (arg: { selector: string; expected: string[] }) => {
                    const el = document.querySelector(arg.selector);
                    if (!el) {
                        return false;
                    }
                    const text = el.textContent || '';
                    return arg.expected.every((d) => text.includes(d));
                },
                { selector: this.editorAreaLocator, expected: domains },
                { timeout: WAIT_LONG_MS },
            );
            domains.forEach((domain) => {
                results[domain] = true;
            });
        } catch {
            const content = await this.page.locator(this.editorAreaLocator).first().textContent();
            domains.forEach((domain) => {
                results[domain] = content?.includes(domain) || false;
            });
        }

        logger.info(`[ext.BlockerAllowlistPage.verifyDomainsPresent]: Allowlist verification: ${JSON.stringify(results)}`);
        return results;
    }

    /**
     * Verify that the allowlist page is loaded
     */
    async verifyPageLoaded(): Promise<void> {
        const editorContent = this.page.locator(this.editorAreaLocator).first();
        await editorContent.waitFor({ state: 'visible', timeout: WAIT_MEDIUM_MS });
        logger.info('[ext.BlockerAllowlistPage.verifyPageLoaded]: Allowlist page loaded');
    }

    /**
     * Count how many times each domain appears in the allowlist editor.
     * Uses CodeMirror .cm-line elements to count exact matches per line.
     *
     * @param domains Array of domain strings to count
     *
     * @returns Object mapping each domain to its occurrence count
     */
    async countDomainOccurrences(domains: string[]): Promise<Record<string, number>> {
        const results = await this.page.evaluate((expected: string[]) => {
            const lines = Array.from(document.querySelectorAll('.cm-line'));
            const lineTexts = lines.map((el) => (el.textContent || '').trim());
            const counts: Record<string, number> = {};
            expected.forEach((domain) => {
                counts[domain] = lineTexts.filter((text) => text === domain).length;
            });
            return counts;
        }, domains);
        logger.info(`[ext.BlockerAllowlistPage.countDomainOccurrences]: Domain occurrence counts: ${JSON.stringify(results)}`);
        return results;
    }

    /**
     * Get the error notification text from the snackbar.
     * Waits for the notification to appear (up to 4.5 s) before reading.
     *
     * @returns Notification text or null if no notification appeared
     */
    async getNotificationText(): Promise<string | null> {
        const notification = this.page.locator(this.notificationContentLocator);
        try {
            await notification.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        } catch {
            return null;
        }
        return notification.textContent();
    }

    /**
     * Close the error notification via the X button
     */
    async closeNotification(): Promise<void> {
        await this.page.locator(this.notificationCloseButtonLocator).click();
        await waitForHidden(this.page.locator(this.notificationContentLocator), WAIT_LONG_MS);
        logger.info('[ext.BlockerAllowlistPage.closeNotification]: Notification closed');
    }

    /**
     * Disable the allowlist main switch
     */
    async disableAllowlist(): Promise<void> {
        const checkbox = this.page.locator(this.allowlistSwitchLocator);
        const isChecked = await checkbox.isChecked();
        if (isChecked) {
            await checkbox.click({ force: true });
            await waitForCheckboxState(checkbox, false, WAIT_LONG_MS, 'Allowlist switch');
            await sleep(WAIT_STANDARD_MS); // rule propagation has no DOM signal
            logger.info('[ext.BlockerAllowlistPage.disableAllowlist]: Allowlist disabled');
        } else {
            logger.info('[ext.BlockerAllowlistPage.disableAllowlist]: Allowlist already disabled');
        }
    }

    /**
     * Enable the allowlist main switch
     */
    async enableAllowlist(): Promise<void> {
        const checkbox = this.page.locator(this.allowlistSwitchLocator);
        const isChecked = await checkbox.isChecked();
        if (!isChecked) {
            await checkbox.click({ force: true });
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, 'Allowlist switch');
            await sleep(WAIT_STANDARD_MS); // rule propagation has no DOM signal
            logger.info('[ext.BlockerAllowlistPage.enableAllowlist]: Allowlist enabled');
        } else {
            logger.info('[ext.BlockerAllowlistPage.enableAllowlist]: Allowlist already enabled');
        }
    }

    /**
     * Check if the allowlist main switch is enabled
     *
     * @returns true if the allowlist switch is checked
     */
    async isAllowlistSwitchEnabled(): Promise<boolean> {
        const isChecked = await this.page.locator(this.allowlistSwitchLocator).isChecked();
        logger.info(`[ext.BlockerAllowlistPage.isAllowlistSwitchEnabled]: Allowlist switch: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Verify that the inverted allowlist alert message is visible
     *
     * @returns true if the alert message is visible
     */
    async isInvertedAllowlistAlertVisible(): Promise<boolean> {
        const alertEl = this.page.locator(this.invertedAlertLocator);
        const isVisible = await alertEl.isVisible();
        logger.info(`[ext.BlockerAllowlistPage.isInvertedAllowlistAlertVisible]: Inverted allowlist alert visibility: ${isVisible}`);
        return isVisible;
    }

    /**
     * Click the Disable inversion link in the inverted allowlist alert
     */
    async clickDisableInversionLink(): Promise<void> {
        await this.page.getByRole(this.stopInvertingLinkLocator.role, {
            name: this.stopInvertingLinkLocator.name,
            exact: this.stopInvertingLinkLocator.exact,
        }).click();
        const alert = this.page.locator(this.invertedAlertLocator, { hasText: this.invertedAlertText });
        await waitForHidden(alert, WAIT_LONG_MS);
        logger.info('[ext.BlockerAllowlistPage.clickDisableInversionLink]: Clicked Disable inversion link');
    }

    /**
     * Click the kebab menu button to open or close the dropdown.
     */
    async clickKebabMenu(): Promise<void> {
        await clickForTarget(this.page.getByRole(this.kebabMenuButtonLocator.role, {
            name: this.kebabMenuButtonLocator.name,
            exact: this.kebabMenuButtonLocator.exact,
        }));
        await this.page.waitForSelector(this.menuLocator, { timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerAllowlistPage.clickKebabMenu]: Allowlist kebab menu clicked');
    }

    /**
     * Import allowlist domains from a .txt file via the kebab menu.
     * Opens the kebab menu, clicks Import, and selects the file via
     * the Playwright file chooser dialog.
     *
     * @param filePath Absolute path to the .txt file to import
     */
    async importFromFile(filePath: string): Promise<void> {
        await this.clickKebabMenu();
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await clickForTarget(this.page.getByRole(this.importMenuItemLocator.role, {
            name: this.importMenuItemLocator.name,
            exact: this.importMenuItemLocator.exact,
        }));
        const fileChooser = await fileChooserPromise;
        const contentBefore = (await this.page.locator(this.editorAreaLocator).first().textContent()) || '';
        await fileChooser.setFiles(filePath);
        const notification = this.page.locator(this.notificationContentLocator);
        try {
            await Promise.race([
                notification.waitFor({ state: 'visible', timeout: WAIT_LONG_MS }),
                this.page.waitForFunction(
                    (arg: { selector: string; before: string }) => {
                        const el = document.querySelector(arg.selector);
                        return !!el && (el.textContent || '') !== arg.before;
                    },
                    { selector: this.editorAreaLocator, before: contentBefore },
                    { timeout: WAIT_LONG_MS },
                ),
            ]);
        } catch {
            await sleep(WAIT_MEDIUM_MS);
        }
        logger.info(`[ext.BlockerAllowlistPage.importFromFile]: Imported allowlist from file: ${filePath}`);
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
        const importMenuItem = this.page.getByRole(this.importMenuItemLocator.role, {
            name: this.importMenuItemLocator.name,
            exact: this.importMenuItemLocator.exact,
        });
        await clickForTarget(importMenuItem);
        const fileChooser = await fileChooserPromise;
        const accept = await fileChooser.element().getAttribute('accept');
        await fileChooser.setFiles([]);
        logger.info(`[ext.BlockerAllowlistPage.getImportFileChooserAccept]: Import file chooser accepts: ${accept}`);
        return accept;
    }

    /**
     * Export allowlist domains via the kebab menu.
     * Opens the kebab menu, clicks Export, and saves the downloaded file.
     *
     * @returns Path to the downloaded .txt file
     */
    async exportAllowlist(): Promise<string> {
        await this.clickKebabMenu();

        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole(this.exportMenuItemLocator.role, {
            name: this.exportMenuItemLocator.name,
            exact: this.exportMenuItemLocator.exact,
        }).click();

        const download = await downloadPromise;
        const fileName = await download.suggestedFilename();
        const savePath = getDownloadPath(fileName);
        await download.saveAs(savePath);
        logger.info(`[ext.BlockerAllowlistPage.exportAllowlist]: Exported allowlist to: ${savePath}`);
        return savePath;
    }
}
