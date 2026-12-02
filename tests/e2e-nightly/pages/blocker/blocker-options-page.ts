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
    type BrowserContext,
    type Download,
    type Locator,
} from 'playwright';

import {
    sleep,
    WAIT_SHORT_MS,
    WAIT_LONG_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_BLOCKER_TOGGLE_MS,
} from '../../utils/time-utils';
import { logger } from '../../utils/logger';
import { waitForCheckboxState, waitForHidden } from '../../utils/wait-utils';
import { waitForFilterUpdate } from '../../helpers/filter-update-helpers';
import { clickWithFallback, clickForTarget } from '../../utils/safe-click';
import { buildExtensionUrl } from '../../utils/extension-url';
import { getDownloadPath } from '../../utils/test-utils';
import { isFirefoxTarget } from '../../targets';

const isFirefox = isFirefoxTarget();

/**
 * Page Object for AdGuard Browser Extension Options Page
 * Handles navigation between different settings sections
 */
export class BlockerOptionsPage {
    private readonly page: Page;

    private readonly extensionId: string;

    constructor(page: Page, extensionId: string) {
        this.page = page;
        this.extensionId = extensionId;
    }

    public readonly contentLocator = '.content';

    public readonly checkboxLabelLocator = 'xpath=following-sibling::label[1]';

    public readonly ancestorLabelLocator = 'xpath=ancestor::label[1]';

    public readonly loadingOverlayLocator = '.loader__background';

    public readonly trackingProtectionCheckboxLocator = 'input#stealth-disable-stealth-mode';

    public readonly blockFingerprintingCheckboxLocator = 'input#stealth-block-fingerprinting';

    public readonly blockFingerprintingWarningLocator = '.stealth__attention';

    public readonly openFilteringLogButtonLocator = {
        role: 'button' as const,
        name: 'Open filtering log',
        exact: true,
    };

    public readonly doNotTrackCheckboxLocator = 'input#stealth-send-do-not-track';

    public readonly stripTrackingParametersCheckboxLocator = 'input#stripTrackingParameters';

    public readonly themeComboboxLocator = '#appearance-theme-combo';

    public readonly exportSettingsButtonLocator = 'button.button--link--green';

    public readonly fileInputLocator = 'input[type="file"]';

    public readonly settingsImportedTextLocator = 'Settings imported';

    public readonly settingsImportErrorTextLocator = 'Failed to import settings';

    public readonly showBlockedAdsCheckboxLocator = 'input#disable-show-page-statistic';

    public readonly invertedAllowlistCheckboxLocator = 'input#default-allowlist-mode';

    public readonly invertConfirmButtonLocator = { role: 'button' as const, name: 'Invert', exact: true };

    public readonly phishingProtectionCheckboxLocator = 'input#safebrowsing-disabled';

    public readonly dialogLocator = '[role="dialog"]';

    public readonly cancelButtonLocator = { role: 'button' as const, name: 'Cancel', exact: true };

    public readonly closeButtonLocator = 'button[title="Close"]';

    public readonly resetSettingsButtonLocator = 'button.links-menu__item.button--link--red';

    public readonly resetConfirmButtonLocator = { role: 'button' as const, name: 'Reset', exact: true };

    public readonly resetSuccessNotificationLocator = '.notification--success p';

    public readonly reportBugLinkLocator = { role: 'link' as const, name: 'Report a bug', exact: true };

    public readonly adGuardProductsLinkLocator = { role: 'link' as const, name: 'AdGuard products', exact: true };

    public readonly themeOptionRole = 'option';

    public readonly exportSettingsText = 'Export settings';

    public readonly resetSettingsText = 'Reset settings';

    public readonly settingsResetText = 'Settings have been reset';

    /**
     * Navigate to the options page
     */
    async goto(): Promise<void> {
        await this.page.goto(buildExtensionUrl(this.extensionId, 'pages/options.html'));
        await this.page.waitForLoadState('domcontentloaded');
        await this.waitForContent('general');
    }

    /**
     * Wait until the settings content of the opened section is rendered.
     *
     * The page draws it only after the background answers, and after a filter
     * change that answer can take longer than the section itself looks stuck for,
     * so the wait is generous and names the section when it gives up.
     *
     * @param section Section the page was asked to show
     */
    private async waitForContent(section: string): Promise<void> {
        try {
            await this.page.waitForSelector(this.contentLocator, {
                state: 'visible',
                timeout: WAIT_EXTENSION_LOAD_MS,
            });
        } catch (e) {
            throw new Error(`The options page did not render the "${section}" section: ${(e as Error).message}`);
        }
    }

    /**
     * Navigate to a specific section of the options page
     *
     * @param section Section name (general, filters, stealth, allowlist, user-filter, miscellaneous)
     */
    async navigateToSection(section: string): Promise<void> {
        await this.page.goto(buildExtensionUrl(this.extensionId, `pages/options.html#/${section}`));
        await this.page.waitForLoadState('domcontentloaded');
        await this.waitForContent(section);
        logger.info(`[ext.BlockerOptionsPage.navigateToSection]: Navigated to ${section} section`);
    }

    /**
     * Navigate to Miscellaneous section
     */
    async navigateToMiscellaneous(): Promise<void> {
        await this.navigateToSection('miscellaneous');
    }

    /**
     * Navigate to General section
     */
    async navigateToGeneral(): Promise<void> {
        await this.navigateToSection('general');
    }

    /**
     * Navigate to Filters section
     */
    async navigateToFilters(): Promise<void> {
        await this.navigateToSection('filters');
    }

    /**
     * Navigate to Stealth section
     */
    async navigateToStealth(): Promise<void> {
        await this.navigateToSection('stealth');
    }

    /**
     * Navigate to Allowlist section
     */
    async navigateToAllowlist(): Promise<void> {
        await this.navigateToSection('allowlist');
    }

    /**
     * Navigate to User Filter section
     */
    async navigateToUserFilter(): Promise<void> {
        await this.navigateToSection('user-filter');
    }

    /**
     * Navigate to About section
     */
    async navigateToAbout(): Promise<void> {
        await this.navigateToSection('about');
    }

    /**
     * Reload the current page
     */
    async reload(): Promise<void> {
        await this.page.reload();
        await this.page.waitForLoadState('domcontentloaded');
        await this.waitForContent(this.page.url().split('#/')[1] ?? 'current');
    }

    /**
     * Close the options page
     */
    async close(): Promise<void> {
        await this.page.close();
    }

    /**
     * Get the underlying Playwright Page object
     *
     * @returns The Playwright Page object
     */
    getPage(): Page {
        return this.page;
    }

    /**
     * Bring the page to front
     */
    async bringToFront(): Promise<void> {
        await this.page.bringToFront();
    }

    /**
     * Enable Tracking Protection (Stealth Mode)
     */
    async enableTrackingProtection(): Promise<void> {
        const checkbox = this.page.locator(this.trackingProtectionCheckboxLocator);
        const isChecked = await checkbox.isChecked();

        if (!isChecked) {
            logger.info('[ext.BlockerOptionsPage.enableTrackingProtection]: Enabling Tracking Protection');
            await this.clickSwitch(checkbox);
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, 'Tracking Protection');
            logger.info('[ext.BlockerOptionsPage.enableTrackingProtection]: Tracking Protection enabled');
        } else {
            logger.info('[ext.BlockerOptionsPage.enableTrackingProtection]: Tracking Protection already enabled');
        }
    }

    /**
     * Enable Tracking Protection and wait until the extension has applied it.
     *
     * Tracking protection is a setting: the background applies it by rebuilding
     * the whole filtering engine and reports the end of that rebuild with
     * `event.request.filter.updated`. The switch is drawn as on as soon as the
     * page has sent the change, so without this wait the rebuild is still in
     * flight when the next option is switched, and the event of this rebuild is
     * then taken for the event of the next change.
     */
    async enableTrackingProtectionAndWaitForEngine(): Promise<void> {
        const checkbox = this.page.locator(this.trackingProtectionCheckboxLocator);
        if (await checkbox.isChecked()) {
            logger.info('[ext.BlockerOptionsPage.enableTrackingProtectionAndWaitForEngine]: Tracking protection already enabled');
            return;
        }
        await waitForFilterUpdate(
            this.page,
            () => this.enableTrackingProtection(),
            'Tracking protection change',
        );
    }

    /**
     * Check whether the Tracking protection switch is on
     *
     * @returns True when the switch is on
     */
    async isTrackingProtectionEnabled(): Promise<boolean> {
        const isChecked = await this.page.locator(this.trackingProtectionCheckboxLocator).isChecked();
        logger.info(`[ext.BlockerOptionsPage.isTrackingProtectionEnabled]: Tracking protection status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Read from the extension storage whether Tracking Protection is enabled
     *
     * @returns True when the stored setting has Tracking Protection enabled
     */
    private async isTrackingProtectionStoredAsEnabled(): Promise<boolean> {
        return this.page.evaluate(() => new Promise<boolean>((resolve) => {
            chrome.storage.local.get(['adguard-settings'], (result) => {
                const settings = result['adguard-settings'] as Record<string, unknown> | undefined;
                resolve(settings?.['stealth-disable-stealth-mode'] === false);
            });
        }));
    }

    /**
     * Wait until the extension storage holds the enabled Tracking Protection
     * state. The settings page draws the master switch as on right after the
     * change is sent, while the background stores the value later, so another
     * page can still read the previous state right after the switch.
     *
     * @param timeout Maximum wait time
     */
    async waitForTrackingProtectionEnabled(timeout = WAIT_EXTRA_LONG_MS): Promise<void> {
        const deadline = Date.now() + timeout;
        while (Date.now() < deadline) {
            if (await this.isTrackingProtectionStoredAsEnabled()) {
                logger.info('[ext.BlockerOptionsPage.waitForTrackingProtectionEnabled]: Tracking Protection is stored as enabled');
                return;
            }
            await sleep(WAIT_SHORT_MS);
        }
        throw new Error(`Tracking Protection was not stored as enabled within ${timeout}ms`);
    }

    /**
     * Disable Tracking Protection (Stealth Mode)
     */
    async disableTrackingProtection(): Promise<void> {
        const checkbox = this.page.locator(this.trackingProtectionCheckboxLocator);
        await this.toggleCheckbox(checkbox, false, 'Tracking Protection');
    }

    /**
     * Get the Block fingerprinting checkbox.
     *
     * @returns Checkbox locator
     */
    getBlockFingerprintingCheckbox(): Locator {
        return this.page.locator(this.blockFingerprintingCheckboxLocator);
    }

    /**
     * Check whether Block fingerprinting is enabled.
     *
     * @returns True when the checkbox is checked
     */
    async isBlockFingerprintingEnabled(): Promise<boolean> {
        return this.getBlockFingerprintingCheckbox().isChecked();
    }

    /**
     * Check whether the Block fingerprinting toggle is shown with the given description.
     *
     * @param description Description text shown under the toggle
     *
     * @returns True when both the label and the description are visible
     */
    async isBlockFingerprintingToggleVisible(description: string): Promise<boolean> {
        const label = this.page.getByText('Block fingerprinting', { exact: true }).first();
        const descriptionLocator = this.page.getByText(description, { exact: true });
        return await label.isVisible() && await descriptionLocator.isVisible();
    }

    /**
     * Wait until the Block fingerprinting checkbox reaches the expected state.
     *
     * @param enabled Expected checked state
     * @param timeout Maximum wait
     */
    async waitForBlockFingerprintingState(enabled: boolean, timeout = WAIT_EXTRA_LONG_MS): Promise<void> {
        await waitForCheckboxState(
            this.getBlockFingerprintingCheckbox(),
            enabled,
            timeout,
            'Block fingerprinting',
        );
    }

    /**
     * Check whether the Block fingerprinting checkbox is disabled.
     *
     * @returns True when the checkbox has the disabled attribute
     */
    async isBlockFingerprintingCheckboxDisabled(): Promise<boolean> {
        return this.getBlockFingerprintingCheckbox().isDisabled();
    }

    /**
     * Enable Block fingerprinting.
     */
    async enableBlockFingerprinting(): Promise<void> {
        await this.toggleCheckbox(
            this.getBlockFingerprintingCheckbox(),
            true,
            'Block fingerprinting',
        );
    }

    /**
     * Disable Block fingerprinting.
     */
    async disableBlockFingerprinting(): Promise<void> {
        await this.toggleCheckbox(
            this.getBlockFingerprintingCheckbox(),
            false,
            'Block fingerprinting',
        );
    }

    /**
     * Check whether the Block fingerprinting user scripts warning is shown.
     *
     * @returns True when the warning is visible
     */
    async isBlockFingerprintingWarningVisible(): Promise<boolean> {
        return this.page.locator(this.blockFingerprintingWarningLocator).isVisible().catch(() => false);
    }

    /**
     * Read the Block fingerprinting user scripts warning text.
     *
     * @returns Warning text, or an empty string when the warning is absent
     */
    async getBlockFingerprintingWarningText(): Promise<string> {
        return (await this.page.locator(this.blockFingerprintingWarningLocator).innerText()).trim();
    }

    /**
     * Check whether the settings link of the Block fingerprinting warning is shown.
     *
     * @returns True when the link is visible
     */
    async isBlockFingerprintingWarningLinkVisible(): Promise<boolean> {
        return this.page.locator(`${this.blockFingerprintingWarningLocator} a`).isVisible().catch(() => false);
    }

    /**
     * Wait until the Block fingerprinting user scripts warning disappears.
     *
     * @param timeout Maximum wait
     */
    async waitForBlockFingerprintingWarningHidden(timeout = WAIT_LONG_MS): Promise<void> {
        await waitForHidden(this.page.locator(this.blockFingerprintingWarningLocator), timeout);
    }

    /**
     * Click the extension settings link inside the Block fingerprinting warning.
     *
     * @param context Browser context
     *
     * @returns The opened extension details page
     */
    async clickBlockFingerprintingWarningLink(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page', { timeout: WAIT_EXTRA_LONG_MS });
        await this.page.locator(`${this.blockFingerprintingWarningLocator} a`).click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerOptionsPage.clickBlockFingerprintingWarningLink]: Clicked the Block fingerprinting warning link');
        return newPage;
    }

    /**
     * Enable the "Ask websites not to track me" option, which sends the
     * Do-Not-Track and Global Privacy Control signals.
     */
    async enableDoNotTrack(): Promise<void> {
        const checkbox = this.page.locator(this.doNotTrackCheckboxLocator);
        const isChecked = await checkbox.isChecked();

        if (!isChecked) {
            logger.info('[ext.BlockerOptionsPage.enableDoNotTrack]: Enabling Do-Not-Track header');
            await this.clickSwitch(checkbox);
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, 'Do-Not-Track header');
            logger.info('[ext.BlockerOptionsPage.enableDoNotTrack]: Do-Not-Track header enabled');
        } else {
            logger.info('[ext.BlockerOptionsPage.enableDoNotTrack]: Do-Not-Track header already enabled');
        }
    }

    /**
     * Enable the "Remove tracking parameters from URLs" option, which turns on the
     * "AdGuard URL Tracking filter", and wait until the extension has applied it.
     *
     * The option is available only while Tracking protection is on. Enabling it
     * switches the filter on, and the filtering engine that resolves its
     * `$removeparam` rules is rebuilt afterwards, so a page opened in between keeps
     * its tracking parameters. The extension emits `event.request.filter.updated`
     * once the rebuild is done, which is the state such a page sees.
     *
     * The checkbox state is not a usable signal here: the settings page sets it
     * optimistically, before the extension has answered, and the MV2 and Firefox
     * builds show no "Applying changes..." overlay for this switch, so there is
     * nothing else on the page to wait for.
     *
     * The event carries no identity, so it proves only the rebuild of this
     * change: Tracking protection has to be applied before the switch is
     * clicked, otherwise its own rebuild satisfies this wait -
     * see {@link enableTrackingProtectionAndWaitForEngine}.
     */
    async enableRemoveTrackingParameters(): Promise<void> {
        const checkbox = this.page.locator(this.stripTrackingParametersCheckboxLocator);
        const isChecked = await checkbox.isChecked();

        if (!isChecked) {
            logger.info('[ext.BlockerOptionsPage.enableRemoveTrackingParameters]: Enabling Remove tracking parameters');
            await waitForFilterUpdate(
                this.page,
                () => this.clickSwitch(checkbox),
                'Remove tracking parameters change',
            );
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, 'Remove tracking parameters');
            logger.info('[ext.BlockerOptionsPage.enableRemoveTrackingParameters]: Remove tracking parameters enabled');
        } else {
            logger.info('[ext.BlockerOptionsPage.enableRemoveTrackingParameters]: Remove tracking parameters already enabled');
        }
    }

    /**
     * Check whether "Remove tracking parameters from URLs" is enabled.
     *
     * @returns True when the checkbox is checked
     */
    async isRemoveTrackingParametersEnabled(): Promise<boolean> {
        const isChecked = await this.page.locator(this.stripTrackingParametersCheckboxLocator).isChecked();
        logger.info(`[ext.BlockerOptionsPage.isRemoveTrackingParametersEnabled]: Remove tracking parameters status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Read the ids of the filters enabled in the extension settings
     *
     * @returns Enabled filter ids in ascending order
     */
    async getEnabledFilterIds(): Promise<number[]> {
        const filterIds = await this.page.evaluate(() => new Promise<number[]>((resolve) => {
            chrome.storage.local.get(['adguard-settings'], (result) => {
                const settings = result['adguard-settings'] as Record<string, unknown> | undefined;
                const filtersState = JSON.parse(
                    (settings?.['filters-state'] as string | undefined) ?? '{}',
                ) as Record<string, { enabled?: boolean }>;
                const enabled = Object.entries(filtersState)
                    .filter(([, filterState]) => filterState?.enabled === true)
                    .map(([filterId]) => Number(filterId))
                    .sort((first, second) => first - second);
                resolve(enabled);
            });
        }));
        logger.info(`[ext.BlockerOptionsPage.getEnabledFilterIds]: Enabled filters from storage: ${filterIds.join(', ')}`);
        return filterIds;
    }

    /**
     * Get the theme class of the page. The extension sets a class for the
     * dark and the light theme and none for the system theme, which follows
     * the color scheme of the browser.
     *
     * @returns 'dark-mode', 'light-mode', or null when the page has neither
     */
    async getThemeClass(): Promise<string | null> {
        return this.page.evaluate(() => {
            const { classList } = document.documentElement;
            return ['dark-mode', 'light-mode'].find((themeClass) => classList.contains(themeClass)) ?? null;
        });
    }

    /**
     * Check which color scheme the browser reports to the page, which is what
     * the system theme of the extension follows
     *
     * @returns True when the browser reports the dark color scheme
     */
    async isDarkColorSchemePreferred(): Promise<boolean> {
        const isDark = await this.page.evaluate(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
        logger.info(`[ext.BlockerOptionsPage.isDarkColorSchemePreferred]: The browser reports the ${isDark ? 'dark' : 'light'} color scheme`);
        return isDark;
    }

    /**
     * Get the background color the page is displayed with
     *
     * @returns Computed background color of the page body
     */
    async getBackgroundColor(): Promise<string> {
        const color = await this.page.evaluate(() => window.getComputedStyle(document.body).backgroundColor);
        logger.info(`[ext.BlockerOptionsPage.getBackgroundColor]: Page background color: ${color}`);
        return color;
    }

    /**
     * Get current theme from extension storage
     *
     * @returns Theme value: 'system', 'light', or 'dark'
     */
    async getThemeFromStorage(): Promise<string> {
        const theme = await this.page.evaluate(() => new Promise<string>((resolve) => {
            chrome.storage.local.get(['adguard-settings'], (result) => {
                const settings = result['adguard-settings'] as Record<string, unknown> | undefined;
                const value = settings?.['appearance-theme'] as string;
                resolve(value);
            });
        }));
        logger.info(`[ext.BlockerOptionsPage.getThemeFromStorage]: Current theme from storage: ${theme}`);
        return theme;
    }

    /**
     * Wait for theme value to change in storage
     *
     * @param expectedTheme Expected theme value
     */
    async waitForThemeInStorage(expectedTheme: string): Promise<void> {
        await this.page.evaluate(({ theme, timeout }) => new Promise<void>((resolve) => {
            const listener = (changes: Record<string, chrome.storage.StorageChange>, areaName: string) => {
                if (areaName === 'local' && changes['adguard-settings']) {
                    const newSettings = changes['adguard-settings'].newValue as Record<string, unknown> | undefined;
                    const newTheme = newSettings?.['appearance-theme'] as string;
                    if (newTheme === theme) {
                        chrome.storage.onChanged.removeListener(listener);
                        resolve();
                    }
                }
            };
            chrome.storage.onChanged.addListener(listener);

            setTimeout(() => {
                chrome.storage.onChanged.removeListener(listener);
                resolve();
            }, timeout);
        }), { theme: expectedTheme, timeout: WAIT_EXTRA_LONG_MS });

        logger.info(`[ext.BlockerOptionsPage.waitForThemeInStorage]: Theme changed to ${expectedTheme} in storage`);
    }

    /**
     * Read from the extension storage whether Phishing and malware protection is enabled
     *
     * @returns True when the stored setting has the protection enabled
     */
    private async isPhishingProtectionStoredAsEnabled(): Promise<boolean> {
        return this.page.evaluate(() => new Promise<boolean>((resolve) => {
            chrome.storage.local.get(['adguard-settings'], (result) => {
                const settings = result['adguard-settings'] as Record<string, unknown> | undefined;
                resolve(settings?.['safebrowsing-disabled'] === false);
            });
        }));
    }

    /**
     * Wait until the extension storage holds the expected Phishing and malware
     * protection state. The thank-you page sends the change to the background and
     * the settings page reads the stored value on load, so the General page can
     * still paint the previous state right after the switch.
     *
     * @param isEnabled Expected protection state
     * @param timeout Maximum wait time
     */
    async waitForPhishingProtectionStored(isEnabled: boolean, timeout = WAIT_EXTRA_LONG_MS): Promise<void> {
        const deadline = Date.now() + timeout;
        while (Date.now() < deadline) {
            const storedAsEnabled = await this.isPhishingProtectionStoredAsEnabled();
            if (storedAsEnabled === isEnabled) {
                logger.info(`[ext.BlockerOptionsPage.waitForPhishingProtectionStored]: Phishing and malware protection is stored as ${isEnabled ? 'enabled' : 'disabled'}`);
                return;
            }
            await sleep(WAIT_SHORT_MS);
        }
        const expectedState = isEnabled ? 'enabled' : 'disabled';
        throw new Error(`Phishing and malware protection was not stored as ${expectedState} within ${timeout}ms`);
    }

    /**
     * Select theme from dropdown
     *
     * @param theme Theme to select: 'system', 'light', or 'dark'
     */
    async selectTheme(theme: 'system' | 'light' | 'dark'): Promise<void> {
        let optionText: string = theme;
        if (theme === 'system') {
            optionText = 'System default';
        } else if (theme === 'light') {
            optionText = 'Light';
        } else if (theme === 'dark') {
            optionText = 'Dark';
        }

        const themeCombobox = this.page.locator(this.themeComboboxLocator);
        await themeCombobox.waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
        await themeCombobox.click();

        const themeOption = this.page.getByRole(this.themeOptionRole, { name: optionText, exact: true });
        await themeOption.waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
        await themeOption.click();

        await this.waitForThemeInStorage(theme);
        logger.info(`[ext.BlockerOptionsPage.selectTheme]: Selected theme: ${theme}`);
    }

    /**
     * Verify theme is applied in storage
     *
     * @param expectedTheme Expected theme: 'system', 'light', or 'dark'
     *
     * @returns True if theme matches expected
     */
    async verifyThemeApplied(expectedTheme: string): Promise<boolean> {
        const currentTheme = await this.getThemeFromStorage();
        const matches = currentTheme === expectedTheme;
        logger.info(`[ext.BlockerOptionsPage.verifyThemeApplied]: Theme verification: expected=${expectedTheme}, actual=${currentTheme}, matches=${matches}`);
        return matches;
    }

    /**
     * Export settings and save to a file
     *
     * @returns Path to the downloaded settings file
     */
    async exportSettings(): Promise<string> {
        const downloadPromise = this.page.waitForEvent('download');

        const exportButton = this.page.locator(this.exportSettingsButtonLocator, { hasText: this.exportSettingsText });
        await exportButton.click();
        logger.info('[ext.BlockerOptionsPage.exportSettings]: Clicked Export settings button');

        const download: Download = await downloadPromise;
        const fileName = await download.suggestedFilename();

        const savePath = getDownloadPath(fileName);
        await download.saveAs(savePath);

        logger.info(`[ext.BlockerOptionsPage.exportSettings]: Downloaded file: ${fileName}`);
        logger.info(`[ext.BlockerOptionsPage.exportSettings]: Settings exported to: ${savePath}`);
        return savePath;
    }

    /**
     * Import settings from a file
     *
     * @param filePath Path to the settings file to import
     * @param timeoutMs Maximum wait time for the import confirmation
     */
    async importSettings(filePath: string, timeoutMs = WAIT_BLOCKER_TOGGLE_MS): Promise<void> {
        const fileInput = this.page.locator(this.fileInputLocator);
        await fileInput.setInputFiles(filePath);

        const waitForNotification = (locator: Locator, text: string): Promise<string | null> => locator
            .waitFor({ state: 'visible', timeout: timeoutMs })
            .then(() => text)
            .catch(() => null);
        const notification = await Promise.race([
            waitForNotification(
                this.page.getByText(this.settingsImportedTextLocator, { exact: true }),
                this.settingsImportedTextLocator,
            ),
            waitForNotification(
                this.page.getByText(this.settingsImportErrorTextLocator, { exact: true }),
                this.settingsImportErrorTextLocator,
            ),
        ]);

        if (notification === this.settingsImportErrorTextLocator) {
            throw new Error(`Failed to import settings from ${filePath}`);
        }
        if (notification === null) {
            throw new Error(`The settings import from ${filePath} did not finish in ${timeoutMs}ms`);
        }

        logger.info(`[ext.BlockerOptionsPage.importSettings]: Settings imported from: ${filePath}`);
    }

    /**
     * Toggle checkbox to desired state
     *
     * @param checkbox Checkbox locator
     * @param enable True to enable, false to disable
     * @param featureName Name of the feature for logging
     */
    private async toggleCheckbox(checkbox: Locator, enable: boolean, featureName: string): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        const isChecked = await checkbox.isChecked();

        if (enable && !isChecked) {
            logger.info(`[ext.BlockerOptionsPage.toggleCheckbox]: Enabling ${featureName} option`);
            if (isFirefox) {
                await BlockerOptionsPage.clickToggle(checkbox, this.ancestorLabelLocator);
            } else {
                await this.clickSwitch(checkbox);
            }
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, featureName);
            logger.info(`[ext.BlockerOptionsPage.toggleCheckbox]: ${featureName} enabled`);
        } else if (!enable && isChecked) {
            logger.info(`[ext.BlockerOptionsPage.toggleCheckbox]: Disabling ${featureName} option`);
            if (isFirefox) {
                await BlockerOptionsPage.clickToggle(checkbox, this.ancestorLabelLocator);
            } else {
                await this.clickSwitch(checkbox);
            }
            await waitForCheckboxState(checkbox, false, WAIT_LONG_MS, featureName);
            logger.info(`[ext.BlockerOptionsPage.toggleCheckbox]: ${featureName} disabled`);
        } else {
            logger.info(`[ext.BlockerOptionsPage.toggleCheckbox]: ${featureName} already ${enable ? 'enabled' : 'disabled'}`);
        }
    }

    /**
     * Click a checkbox by clicking its visible ancestor <label> when available.
     * React controlled checkboxes revert force-clicked state on the next render;
     * clicking the <label> makes the browser natively dispatch a click on the
     * associated <input>, which React's onChange picks up properly.
     *
     * @param checkbox The checkbox Locator to toggle
     * @param ancestorLabelLocator XPath string to find the ancestor <label>
     */
    private static async clickToggle(checkbox: Locator, ancestorLabelLocator: string): Promise<void> {
        const label = checkbox.locator(ancestorLabelLocator);
        if (await label.count() > 0) {
            await clickWithFallback(label, { force: true });
        } else {
            await clickWithFallback(checkbox, { force: true });
        }
    }

    /**
     * Click a settings switch through its associated <label>.
     *
     * The checkbox input is visually clipped, so a forced click on it is lost
     * whenever the computed hit point does not land on the sibling <label> — for
     * example while the stealth section re-renders after a hash navigation or while
     * the options page shows the blocking "Applying changes..." overlay. Clicking
     * the label makes the action wait for a stable, actionable element and
     * activates the input natively, so React's onChange always fires.
     *
     * @param checkbox Checkbox input locator
     */
    private async clickSwitch(checkbox: Locator): Promise<void> {
        await this.page.locator(this.loadingOverlayLocator).waitFor({
            state: 'hidden',
            timeout: WAIT_EXTRA_LONG_MS,
        });
        const label = checkbox.locator(this.checkboxLabelLocator);
        if (await label.count() > 0) {
            await clickForTarget(label);
        } else {
            await clickForTarget(checkbox, { force: true });
        }
    }

    /**
     * Enable Show blocked ads count option
     */
    async enableShowBlockedAds(): Promise<void> {
        const checkbox = this.page.locator(this.showBlockedAdsCheckboxLocator);
        await this.toggleCheckbox(checkbox, true, 'Show blocked ads count');
    }

    /**
     * Disable Show blocked ads count option
     */
    async disableShowBlockedAds(): Promise<void> {
        const checkbox = this.page.locator(this.showBlockedAdsCheckboxLocator);
        await this.toggleCheckbox(checkbox, false, 'Show blocked ads count');
    }

    /**
     * Check if Show blocked ads count is enabled
     *
     * @returns true if show blocked ads count is enabled
     */
    async isShowBlockedAdsEnabled(): Promise<boolean> {
        const checkbox = this.page.locator(this.showBlockedAdsCheckboxLocator);
        const isChecked = await checkbox.isChecked();
        logger.info(`[ext.BlockerOptionsPage.isShowBlockedAdsEnabled]: Show blocked ads count status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Enable Inverted Allowlist mode
     * Enabling this feature requires confirming a modal dialog.
     */
    async enableInvertedAllowlist(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        const checkbox = this.page.locator(this.invertedAllowlistCheckboxLocator);
        const isChecked = await checkbox.isChecked();

        if (!isChecked) {
            logger.info('[ext.BlockerOptionsPage.enableInvertedAllowlist]: Enabling Inverted Allowlist mode');
            await clickForTarget(checkbox, { force: true });
            const confirmButton = this.page.getByRole(
                this.invertConfirmButtonLocator.role,
                { name: this.invertConfirmButtonLocator.name, exact: this.invertConfirmButtonLocator.exact },
            );
            await confirmButton.waitFor({ state: 'visible' });
            await clickForTarget(confirmButton);
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, 'Inverted Allowlist mode');
            logger.info('[ext.BlockerOptionsPage.enableInvertedAllowlist]: Inverted Allowlist mode enabled');
        } else {
            logger.info('[ext.BlockerOptionsPage.enableInvertedAllowlist]: Inverted Allowlist mode already enabled');
        }
    }

    /**
     * Disable Inverted Allowlist mode
     */
    async disableInvertedAllowlist(): Promise<void> {
        const checkbox = this.page.locator(this.invertedAllowlistCheckboxLocator);
        await this.toggleCheckbox(checkbox, false, 'Inverted Allowlist mode');
    }

    /**
     * Check if Inverted Allowlist mode is enabled
     *
     * @returns true if inverted allowlist mode is enabled
     */
    async isInvertedAllowlistEnabled(): Promise<boolean> {
        const checkbox = this.page.locator(this.invertedAllowlistCheckboxLocator);
        const isChecked = await checkbox.isChecked();
        logger.info(`[ext.BlockerOptionsPage.isInvertedAllowlistEnabled]: Inverted Allowlist mode status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Enable Phishing and malware protection
     */
    async enablePhishingProtection(): Promise<void> {
        await this.navigateToGeneral();
        const checkbox = this.page.locator(this.phishingProtectionCheckboxLocator);
        const isChecked = await checkbox.isChecked();

        if (!isChecked) {
            logger.info('[ext.BlockerOptionsPage.enablePhishingProtection]: Enabling Phishing and malware protection');
            await checkbox.click({ force: true });
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, 'Phishing and malware protection');
            logger.info('[ext.BlockerOptionsPage.enablePhishingProtection]: Phishing and malware protection enabled');
        } else {
            logger.info('[ext.BlockerOptionsPage.enablePhishingProtection]: Phishing and malware protection already enabled');
        }
    }

    /**
     * Disable Phishing and malware protection
     */
    async disablePhishingProtection(): Promise<void> {
        await this.navigateToGeneral();
        const checkbox = this.page.locator(this.phishingProtectionCheckboxLocator);
        const isChecked = await checkbox.isChecked();

        if (isChecked) {
            logger.info('[ext.BlockerOptionsPage.disablePhishingProtection]: Disabling Phishing and malware protection');
            await checkbox.click({ force: true });
            await waitForCheckboxState(checkbox, false, WAIT_LONG_MS, 'Phishing and malware protection');
            logger.info('[ext.BlockerOptionsPage.disablePhishingProtection]: Phishing and malware protection disabled');
        } else {
            logger.info('[ext.BlockerOptionsPage.disablePhishingProtection]: Phishing and malware protection already disabled');
        }
    }

    /**
     * Check whether Phishing and malware protection is enabled.
     *
     * The switch is bound to the inverted `safebrowsing-disabled` setting, so its
     * checked state is the enabled state of the protection.
     *
     * @returns True when the switch is checked
     */
    async isPhishingProtectionEnabled(): Promise<boolean> {
        const isChecked = await this.page.locator(this.phishingProtectionCheckboxLocator).isChecked();
        logger.info(`[ext.BlockerOptionsPage.isPhishingProtectionEnabled]: Phishing and malware protection status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Open the Invert allowlist confirmation modal by clicking the toggle (only if not already inverted)
     */
    async openInvertModal(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        const checkbox = this.page.locator(this.invertedAllowlistCheckboxLocator);
        const isChecked = await checkbox.isChecked();
        if (!isChecked) {
            await checkbox.click({ force: true });
            await this.page.waitForSelector(this.dialogLocator, { timeout: WAIT_LONG_MS });
            logger.info('[ext.BlockerOptionsPage.openInvertModal]: Invert allowlist modal opened');
        } else {
            logger.info('[ext.BlockerOptionsPage.openInvertModal]: Invert allowlist already enabled');
        }
    }

    /**
     * Check if the Invert allowlist confirmation modal is visible
     *
     * @returns true if modal is visible
     */
    async isInvertModalVisible(): Promise<boolean> {
        const isVisible = await this.page.locator(this.dialogLocator).isVisible().catch(() => false);
        logger.info(`[ext.BlockerOptionsPage.isInvertModalVisible]: Invert modal visibility: ${isVisible}`);
        return isVisible;
    }

    /**
     * Click Cancel in the Invert allowlist confirmation modal
     */
    async clickCancelOnInvertModal(): Promise<void> {
        const cancelBtn = this.page.getByRole(
            this.cancelButtonLocator.role,
            { name: this.cancelButtonLocator.name, exact: this.cancelButtonLocator.exact },
        );
        await cancelBtn.click();
        await waitForHidden(this.page.locator(this.dialogLocator), WAIT_LONG_MS);
        logger.info('[ext.BlockerOptionsPage.clickCancelOnInvertModal]: Clicked Cancel in Invert allowlist modal');
    }

    /**
     * Close the Invert allowlist confirmation modal via the X button
     */
    async closeInvertModal(): Promise<void> {
        await this.page.locator(this.closeButtonLocator).click();
        await waitForHidden(this.page.locator(this.dialogLocator), WAIT_LONG_MS);
        logger.info('[ext.BlockerOptionsPage.closeInvertModal]: Closed Invert allowlist modal via X');
    }

    /**
     * Open the Reset settings confirmation modal by clicking the Reset settings button
     */
    async openResetSettingsModal(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        const resetBtn = this.page.locator(this.resetSettingsButtonLocator, { hasText: this.resetSettingsText });
        await resetBtn.click();
        await this.page.waitForSelector(this.dialogLocator, { timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerOptionsPage.openResetSettingsModal]: Reset settings modal opened');
    }

    /**
     * Check if the Reset settings confirmation modal is visible
     *
     * @returns true if modal is visible
     */
    async isResetSettingsModalVisible(): Promise<boolean> {
        const isVisible = await this.page.locator(this.dialogLocator).isVisible().catch(() => false);
        logger.info(`[ext.BlockerOptionsPage.isResetSettingsModalVisible]: Reset settings modal visibility: ${isVisible}`);
        return isVisible;
    }

    /**
     * Click Cancel in the Reset settings confirmation modal
     */
    async clickCancelOnResetSettingsModal(): Promise<void> {
        const cancelBtn = this.page.getByRole(
            this.cancelButtonLocator.role,
            { name: this.cancelButtonLocator.name, exact: this.cancelButtonLocator.exact },
        );
        await cancelBtn.click();
        await waitForHidden(this.page.locator(this.dialogLocator), WAIT_LONG_MS);
        logger.info('[ext.BlockerOptionsPage.clickCancelOnResetSettingsModal]: Clicked Cancel in Reset settings modal');
    }

    /**
     * Close the Reset settings confirmation modal via the X button
     */
    async closeResetSettingsModal(): Promise<void> {
        await this.page.locator(this.closeButtonLocator).click();
        await waitForHidden(this.page.locator(this.dialogLocator), WAIT_LONG_MS);
        logger.info('[ext.BlockerOptionsPage.closeResetSettingsModal]: Closed Reset settings modal via X');
    }

    /**
     * Confirm reset settings by clicking Reset in the confirmation modal
     */
    async confirmResetSettings(): Promise<void> {
        const resetBtn = this.page.getByRole(
            this.resetConfirmButtonLocator.role,
            { name: this.resetConfirmButtonLocator.name, exact: this.resetConfirmButtonLocator.exact },
        );
        await resetBtn.click();
        await waitForHidden(this.page.locator(this.dialogLocator), WAIT_LONG_MS);
        logger.info('[ext.BlockerOptionsPage.confirmResetSettings]: Clicked Reset in Reset settings modal');
    }

    /**
     * Check if the "Settings have been reset" success notification is visible.
     * The reset enables the default settings and reconfigures the filters and the
     * filtering engine before the notification is shown, which takes seconds on a
     * CI runner (about 4 s measured), so the wait uses the engine-level budget
     * rather than the UI one.
     *
     * @param timeoutMs Maximum time to wait (default: WAIT_BLOCKER_TOGGLE_MS)
     *
     * @returns true if the notification became visible
     */
    async isResetSuccessNotificationVisible(timeoutMs: number = WAIT_BLOCKER_TOGGLE_MS): Promise<boolean> {
        const notification = this.page.locator(
            this.resetSuccessNotificationLocator,
            { hasText: this.settingsResetText },
        );
        try {
            await notification.waitFor({ state: 'visible', timeout: timeoutMs });
        } catch {
            logger.info('[ext.BlockerOptionsPage.isResetSuccessNotificationVisible]: Reset success notification did not appear');
            return false;
        }
        logger.info('[ext.BlockerOptionsPage.isResetSuccessNotificationVisible]: Reset success notification visible');
        return true;
    }

    /**
     * Clear the statistics in Additional settings and wait for the success notification
     */
    async clearStatistics(): Promise<void> {
        await this.page.getByRole('button', { name: 'Clear statistics', exact: true }).click();
        const dialog = this.page.getByRole('dialog');
        await dialog.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        const confirmButton = dialog.getByRole('button', { name: 'Clear', exact: true });
        await clickForTarget(confirmButton);
        const notification = this.page
            .locator('.notification--success p')
            .filter({ hasText: 'Statistics have been reset' });
        await notification.waitFor({ state: 'visible', timeout: WAIT_BLOCKER_TOGGLE_MS });
        logger.info('[ext.BlockerOptionsPage.clearStatistics]: Statistics cleared');
    }

    /**
     * Click the Report a bug link in the General section and return the new page.
     *
     * Chrome extensions cannot navigate their own pages to external URLs, so the
     * browser always opens external links in a new tab. Waiting for a 'page' event
     * is therefore the correct and only mechanism here — this is a platform contract,
     * not an implementation detail.
     *
     * @param context Browser context
     *
     * @returns New tab that the browser opened for the external link
     */
    async clickReportABug(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page', { timeout: WAIT_LONG_MS });
        const reportBugLink = this.page.getByRole(
            this.reportBugLinkLocator.role,
            { name: this.reportBugLinkLocator.name, exact: this.reportBugLinkLocator.exact },
        );
        await clickForTarget(reportBugLink);
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerOptionsPage.clickReportABug]: Clicked Report a bug link');
        return newPage;
    }

    /**
     * Get the AdGuard products link in the options page sidebar
     *
     * @returns Locator of the sidebar link
     */
    getAdGuardProductsLink(): Locator {
        return this.page.getByRole(
            this.adGuardProductsLinkLocator.role,
            { name: this.adGuardProductsLinkLocator.name, exact: this.adGuardProductsLinkLocator.exact },
        );
    }

    /**
     * Click the AdGuard products link in the options page sidebar and return the new page.
     *
     * The link has target="_blank", so the browser always opens it in a new tab.
     * Waiting for a 'page' event is therefore the correct and only mechanism here.
     *
     * @param context Browser context
     *
     * @returns New tab that the browser opened for the external link
     */
    async clickAdGuardProducts(context: BrowserContext): Promise<Page> {
        let newPagePromise: Promise<Page>;
        if (isFirefox) {
            newPagePromise = context.waitForEvent('page', { timeout: WAIT_EXTRA_LONG_MS * 2 });
            await clickWithFallback(this.getAdGuardProductsLink(), { timeout: WAIT_LONG_MS });
        } else {
            newPagePromise = context.waitForEvent('page', { timeout: WAIT_LONG_MS });
            await this.getAdGuardProductsLink().click();
        }
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerOptionsPage.clickAdGuardProducts]: Clicked AdGuard products link');
        return newPage;
    }

    /**
     * Click "Open filtering log" in Additional settings and return the new page.
     *
     * @param context Browser context
     *
     * @returns The opened filtering log page
     */
    async clickOpenFilteringLog(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page', { timeout: WAIT_EXTRA_LONG_MS });
        await this.page.getByRole(
            this.openFilteringLogButtonLocator.role,
            { name: this.openFilteringLogButtonLocator.name, exact: this.openFilteringLogButtonLocator.exact },
        ).click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerOptionsPage.clickOpenFilteringLog]: Opened the filtering log');
        return newPage;
    }
}
