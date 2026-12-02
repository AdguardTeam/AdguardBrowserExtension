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
    WAIT_SHORT_MS,
    WAIT_LONG_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_FILTER_GROUP_APPLY_MS,
} from '../../utils/time-utils';
import { logger } from '../../utils/logger';
import { waitForCheckboxState } from '../../utils/wait-utils';
import { waitForFilterUpdate } from '../../helpers/filter-update-helpers';
import { clickForTarget } from '../../utils/safe-click';

/**
 * Page Object for AdGuard Browser Extension Filters Page
 * Handles filter enable/disable operations
 */
export class BlockerFiltersPage {
    private readonly page: Page;

    // Locators
    public readonly trustedCheckboxLocator = '[id="trusted"]';

    public readonly filterCheckboxLocator = 'input[type="checkbox"]';

    public readonly filterTitleInLocator = 'span.filter__title-in';

    public readonly filterTagLocator = '.filter__tag';

    public readonly filterLinkLocator = '.filter__link';

    public readonly filterRemoveButtonLocator = 'button.filter__remove';

    public readonly filterRowLocator = 'li';

    public readonly searchInputLocator = '#search__input';

    public readonly searchClearButtonLocator = '.search button.button';

    public readonly nothingFoundText = 'Nothing found';

    public readonly filterGroupLinkRole = 'link';

    public readonly filterCheckboxRole = 'checkbox';

    public readonly loadingOverlayLocator = '.loader__background';

    public readonly filtersContentLocator = '.content';

    // The Custom filters group is titled "Custom", its description is rendered
    // in a separate element, so the group is addressed by its exact title.
    public readonly customFiltersGroupName = 'Custom';

    public readonly addCustomFilterButtonText = 'Add custom filter';

    public readonly addCustomFilterDialogLocator = '[role="dialog"]';

    public readonly addCustomFilterInputLocator = 'input.add-custom-input__input';

    public readonly removeFilterDialogText = 'Remove this filter?';

    public readonly removeFilterConfirmButton = { role: 'button' as const, name: 'Remove', exact: true };

    public readonly removeFilterDialogCloseButton = { role: 'button' as const, name: 'Close', exact: true };

    // The Privacy group master switch is the first checkbox of the expanded
    // group; the background stores its state under the group id 2.
    private readonly privacyGroupId = '2';

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Get a filter group by name
     *
     * @param groupName Name of the filter group (e.g., 'Ad blocking', 'Privacy', 'Social Widgets')
     *
     * @returns The filter group locator
     */
    private getFilterGroup(groupName: string): Locator {
        return this.page.getByRole(this.filterGroupLinkRole, { name: groupName, exact: true });
    }

    /**
     * Expand a filter group by clicking on it
     *
     * @param groupName Name of the filter group to expand
     */
    async expandFilterGroup(groupName: string): Promise<void> {
        logger.info(`[ext.BlockerFiltersPage.expandFilterGroup]: Expanding ${groupName} filter group`);
        const group = this.getFilterGroup(groupName);
        await group.click();
        await this.page.waitForSelector(this.filterCheckboxLocator, { timeout: WAIT_LONG_MS });
    }

    /**
     * Enable the main switch of a filter group
     *
     * @param groupName Name of the filter group
     */
    async enableGroupSwitch(groupName: string): Promise<void> {
        const groupSwitch = this.page.getByRole(this.filterCheckboxRole, { name: groupName, exact: true });
        // Enabling a group applies its filters asynchronously; the overlay it
        // shows intercepts clicks until the change is applied.
        await this.page.locator(this.loadingOverlayLocator).waitFor({
            state: 'hidden',
            timeout: WAIT_EXTRA_LONG_MS,
        });
        await this.toggleCheckbox(groupSwitch, true, `${groupName} group switch`);
    }

    /**
     * Read the number of rules loaded into the filter engine, displayed on the
     * Filters page as "Rules: N". The value changes when an engine update is applied.
     *
     * @returns Rules count
     */
    async getEngineRulesCount(): Promise<number> {
        const text = await this.page.locator(this.filtersContentLocator).innerText();
        const match = text.match(/Rules:\s*([\d\s,]+)/);

        if (!match) {
            throw new Error('Filter engine rules count is not displayed on the Filters page');
        }

        return Number(match[1]?.replace(/[^\d]/g, ''));
    }

    /**
     * Wait until the filter engine rules count differs from the given value,
     * which means the filter changes have been applied by the engine.
     *
     * @param previousCount Rules count read before the filter change
     * @param timeout Total waiting time
     *
     * @returns Rules count after the update
     */
    async waitForEngineRulesCountChange(
        previousCount: number,
        timeout = WAIT_EXTENSION_LOAD_MS,
    ): Promise<number> {
        const deadline = Date.now() + timeout;
        const start = Date.now();
        let rulesCount = await this.getEngineRulesCount();

        while (rulesCount === previousCount && Date.now() < deadline) {
            await sleep(WAIT_SHORT_MS);
            rulesCount = await this.getEngineRulesCount();
        }

        if (rulesCount === previousCount) {
            throw new Error(`Filter engine rules count did not change from ${previousCount} within ${timeout}ms`);
        }

        const waitedMs = Date.now() - start;
        logger.info(`[ext.BlockerFiltersPage.waitForEngineRulesCountChange]: Filter engine rules count changed: ${previousCount} -> ${rulesCount} (waited ${waitedMs} ms)`);
        return rulesCount;
    }

    /**
     * Get all checkboxes excluding the trusted checkbox
     *
     * @returns The filter checkboxes locator
     */
    private getFilterCheckboxes(): Locator {
        return this.page
            .locator(this.filterCheckboxLocator)
            .filter({ hasNot: this.page.locator(this.trustedCheckboxLocator) });
    }

    /**
     * Toggle checkbox to desired state
     *
     * @param checkbox Checkbox locator
     * @param enable True to enable, false to disable
     * @param featureName Name of the feature for logging
     */
    protected async toggleCheckbox(checkbox: Locator, enable: boolean, featureName: string): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        const isChecked = await checkbox.isChecked();

        if (enable && !isChecked) {
            logger.info(`[ext.BlockerFiltersPage.toggleCheckbox]: Enabling ${featureName} option`);
            await clickForTarget(checkbox, { force: true });
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, featureName);
            logger.info(`[ext.BlockerFiltersPage.toggleCheckbox]: ${featureName} enabled`);
        } else if (!enable && isChecked) {
            logger.info(`[ext.BlockerFiltersPage.toggleCheckbox]: Disabling ${featureName} option`);
            await clickForTarget(checkbox, { force: true });
            await waitForCheckboxState(checkbox, false, WAIT_LONG_MS, featureName);
            logger.info(`[ext.BlockerFiltersPage.toggleCheckbox]: ${featureName} disabled`);
        } else {
            logger.info(`[ext.BlockerFiltersPage.toggleCheckbox]: ${featureName} already ${enable ? 'enabled' : 'disabled'}`);
        }
    }

    /**
     * Get the first checkbox in the current filter group
     *
     * @returns The first checkbox locator
     */
    private getFirstCheckbox(): Locator {
        return this.getFilterCheckboxes().first();
    }

    /**
     * Get the checkbox for a specific filter by name. hasText matches by substring because
     * filter display names are 'Rules for {name} test'. Internal helper for enable/disable/isEnabled.
     *
     * @param filterName Filter name as shown in the UI
     *
     * @returns Checkbox locator scoped to that filter's row
     */
    private getCheckboxByFilterName(filterName: string): Locator {
        const filterTitle = this.page.locator(this.filterTitleInLocator, { hasText: filterName });
        return this.page
            .locator(this.filterRowLocator)
            .filter({ has: filterTitle })
            .locator(this.filterCheckboxLocator);
    }

    /**
     * Enable a specific filter by its exact display name.
     *
     * @param filterName Exact filter name as shown in the UI
     */
    async enableFilterByName(filterName: string): Promise<void> {
        const checkbox = this.getCheckboxByFilterName(filterName);
        await this.toggleCheckbox(checkbox, true, filterName);
    }

    /**
     * Disable a specific filter by its exact display name.
     *
     * @param filterName Exact filter name as shown in the UI
     */
    async disableFilterByName(filterName: string): Promise<void> {
        const checkbox = this.getCheckboxByFilterName(filterName);
        await this.toggleCheckbox(checkbox, false, filterName);
    }

    /**
     * Enable the Privacy filter group master switch
     * The Privacy group must be the expanded group on the Filters page: the
     * switch is located as the first checkbox on the page, as every caller
     * expands the group beforehand.
     */
    async enablePrivacyGroup(): Promise<void> {
        const groupSwitch = this.getFirstCheckbox();
        const isChecked = await groupSwitch.isChecked();

        if (!isChecked) {
            logger.info('[ext.BlockerFiltersPage.enablePrivacyGroup]: Enabling Privacy group option');
            await groupSwitch.click({ force: true });
            await waitForCheckboxState(groupSwitch, true, WAIT_LONG_MS, 'Privacy group');
        } else {
            logger.info('[ext.BlockerFiltersPage.enablePrivacyGroup]: Privacy group already enabled');
        }
        await this.waitForPrivacyGroupStored(true);
    }

    /**
     * Disable the Privacy filter group master switch
     * The Privacy group must be the expanded group on the Filters page: the
     * switch is located as the first checkbox on the page, as every caller
     * expands the group beforehand.
     */
    async disablePrivacyGroup(): Promise<void> {
        const groupSwitch = this.getFirstCheckbox();
        const isChecked = await groupSwitch.isChecked();

        if (isChecked) {
            logger.info('[ext.BlockerFiltersPage.disablePrivacyGroup]: Disabling Privacy group option');
            await groupSwitch.click({ force: true });
            await waitForCheckboxState(groupSwitch, false, WAIT_LONG_MS, 'Privacy group');
        } else {
            logger.info('[ext.BlockerFiltersPage.disablePrivacyGroup]: Privacy group already disabled');
        }
        await this.waitForPrivacyGroupStored(false);
    }

    /**
     * Read from the extension storage whether the Privacy filter group is enabled
     *
     * @returns True when the stored group state has the group enabled
     */
    private async isPrivacyGroupStoredAsEnabled(): Promise<boolean> {
        return this.page.evaluate((groupId) => new Promise<boolean>((resolve) => {
            chrome.storage.local.get(['adguard-settings'], (result) => {
                const settings = result['adguard-settings'] as Record<string, unknown> | undefined;
                const groupsState = settings?.['groups-state'];
                if (typeof groupsState !== 'string') {
                    resolve(false);
                    return;
                }
                try {
                    const groups = JSON.parse(groupsState) as Record<string, { enabled?: boolean } | undefined>;
                    resolve(groups?.[groupId]?.enabled === true);
                } catch {
                    resolve(false);
                }
            });
        }), this.privacyGroupId);
    }

    /**
     * Wait until the extension storage holds the expected Privacy filter group
     * state. The group switch is painted optimistically and the background
     * commits it only after the group's filters are downloaded and installed,
     * which can take tens of seconds.
     *
     * @param isEnabled Expected group state
     * @param timeout Maximum wait time
     */
    async waitForPrivacyGroupStored(isEnabled: boolean, timeout = WAIT_FILTER_GROUP_APPLY_MS): Promise<void> {
        const deadline = Date.now() + timeout;
        while (Date.now() < deadline) {
            const storedAsEnabled = await this.isPrivacyGroupStoredAsEnabled();
            if (storedAsEnabled === isEnabled) {
                logger.info(`[ext.BlockerFiltersPage.waitForPrivacyGroupStored]: Privacy filter group is stored as ${isEnabled ? 'enabled' : 'disabled'}`);
                return;
            }
            await sleep(WAIT_SHORT_MS);
        }
        const expectedState = isEnabled ? 'enabled' : 'disabled';
        throw new Error(`Privacy filter group was not stored as ${expectedState} within ${timeout}ms`);
    }

    /**
     * Check if the Privacy filter group master switch is enabled
     * The Privacy group must be the expanded group on the Filters page: the
     * switch is located as the first checkbox on the page, as every caller
     * expands the group beforehand.
     *
     * @returns true if the switch is checked
     */
    async isPrivacyGroupEnabled(): Promise<boolean> {
        const groupSwitch = this.getFirstCheckbox();
        const isChecked = await groupSwitch.isChecked();
        logger.info(`[ext.BlockerFiltersPage.isPrivacyGroupEnabled]: Privacy group enabled: ${isChecked}`);
        return isChecked;
    }

    /**
     * Verify that the Ad blocking group is present
     */
    async verifyAdBlockingGroupPresent(): Promise<void> {
        const adBlockingGroup = this.getFilterGroup('Ad blocking');
        await adBlockingGroup.waitFor();
        logger.info('[ext.BlockerFiltersPage.verifyAdBlockingGroupPresent]: Ad blocking group found');
    }

    /**
     * Check if a filter has a #trusted tag. hasText matches by substring because
     * filter display names are 'Rules for {name} test'.
     *
     * @param filterName Filter name as shown in the UI
     *
     * @returns true if #trusted tag is present
     */
    async hasTrustedTag(filterName: string): Promise<boolean> {
        const filterTitle = this.page.locator(this.filterTitleInLocator, { hasText: filterName });
        const filterLi = this.page.locator(this.filterRowLocator).filter({ has: filterTitle });
        const trustedTag = filterLi.locator(this.filterTagLocator, { hasText: '#trusted' });
        const count = await trustedTag.count();
        logger.info(`[ext.BlockerFiltersPage.hasTrustedTag]: Filter "${filterName}" #trusted tag count: ${count}`);
        return count > 0;
    }

    /**
     * Click the "Go to homepage" link for a specific filter. hasText matches by substring because
     * filter display names are 'Rules for {name} test'.
     *
     * @param filterName Filter name as shown in the UI
     */
    async clickFilterHomepageLink(filterName: string): Promise<void> {
        const filterTitle = this.page.locator(this.filterTitleInLocator, { hasText: filterName });
        const filterLi = this.page.locator(this.filterRowLocator).filter({ has: filterTitle });
        await filterLi.locator(this.filterLinkLocator).click();
        logger.info(`[ext.BlockerFiltersPage.clickFilterHomepageLink]: Clicked homepage link for filter "${filterName}"`);
    }

    /**
     * Check if a filter is visible in the list
     *
     * @param filterName Filter name as shown in the UI
     *
     * @returns true if filter is visible
     */
    async isFilterVisible(filterName: string): Promise<boolean> {
        const filterRow = this.page.locator(this.filterTitleInLocator, { hasText: filterName });
        const visible = await filterRow.isVisible().catch(() => false);
        logger.info(`[ext.BlockerFiltersPage.isFilterVisible]: Filter "${filterName}" visible: ${visible}`);
        return visible;
    }

    /**
     * Check if a filter checkbox is checked
     *
     * @param filterName Filter name as shown in the UI
     *
     * @returns true if filter is enabled
     */
    async isFilterEnabled(filterName: string): Promise<boolean> {
        const checkbox = this.getCheckboxByFilterName(filterName);
        const isChecked = await checkbox.isChecked();
        logger.info(`[ext.BlockerFiltersPage.isFilterEnabled]: Filter "${filterName}" enabled: ${isChecked}`);
        return isChecked;
    }

    /**
     * Get the row of a custom filter. hasText matches by substring because
     * filter display names are 'Rules for {name} test'.
     *
     * @param filterName Filter name as shown in the UI
     *
     * @returns Row locator that contains the filter title
     */
    private getCustomFilterRow(filterName: string): Locator {
        const filterTitle = this.page.locator(this.filterTitleInLocator, { hasText: filterName });
        return this.page.locator(this.filterRowLocator).filter({ has: filterTitle });
    }

    /**
     * Get the title of the "Remove this filter?" confirmation dialog
     *
     * @returns Dialog title locator
     */
    private getRemoveFilterDialogTitle(): Locator {
        return this.page.getByText(this.removeFilterDialogText, { exact: true });
    }

    /**
     * Get the "Remove this filter?" confirmation dialog. Its buttons are looked
     * up inside it, because the page itself has a rate-notification "Close"
     * button and one "Remove" trash button per custom filter.
     *
     * @returns Dialog locator
     */
    private getRemoveFilterDialog(): Locator {
        return this.page.getByRole('dialog').filter({ hasText: this.removeFilterDialogText });
    }

    /**
     * Wait until the custom filters list shows the row of a filter
     *
     * @param filterName Filter name as shown in the UI
     *
     * @returns true if the row became visible
     */
    async waitForCustomFilterVisible(filterName: string): Promise<boolean> {
        try {
            await this.getCustomFilterRow(filterName).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
            return true;
        } catch {
            logger.info(`[ext.BlockerFiltersPage.waitForCustomFilterVisible]: Custom filter "${filterName}" did not appear in the list`);
            return false;
        }
    }

    /**
     * Open the "Remove this filter?" confirmation dialog of a custom filter
     *
     * @param filterName Filter name as shown in the UI
     */
    async openRemoveFilterDialog(filterName: string): Promise<void> {
        logger.info(`[ext.BlockerFiltersPage.openRemoveFilterDialog]: Opening the removal dialog of the custom filter "${filterName}"`);
        await clickForTarget(this.getCustomFilterRow(filterName).locator(this.filterRemoveButtonLocator));
        await this.getRemoveFilterDialogTitle().waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerFiltersPage.openRemoveFilterDialog]: Remove filter dialog opened');
    }

    /**
     * Check if the "Remove this filter?" confirmation dialog is visible
     *
     * @returns true if the dialog is visible
     */
    async isRemoveFilterDialogVisible(): Promise<boolean> {
        const visible = await this.getRemoveFilterDialogTitle().isVisible().catch(() => false);
        logger.info(`[ext.BlockerFiltersPage.isRemoveFilterDialogVisible]: Remove filter dialog visible: ${visible}`);
        return visible;
    }

    /**
     * Close the "Remove this filter?" confirmation dialog without removing the
     * filter, and wait until the dialog is gone
     */
    async closeRemoveFilterDialog(): Promise<void> {
        await clickForTarget(this.getRemoveFilterDialog().getByRole(this.removeFilterDialogCloseButton.role, {
            name: this.removeFilterDialogCloseButton.name,
            exact: this.removeFilterDialogCloseButton.exact,
        }));
        await this.getRemoveFilterDialogTitle().waitFor({ state: 'hidden', timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerFiltersPage.closeRemoveFilterDialog]: Closed Remove filter dialog');
    }

    /**
     * Remove an enabled custom filter through its confirmation dialog and wait
     * until the filter is gone and the extension has rebuilt the filtering
     * engine without its rules.
     *
     * An enabled-filter removal rebuilds the engine, and MV2 debounces that
     * rebuild, so the rules of the filter are live only until the update the
     * extension reports. The extension emits no update for a disabled filter.
     *
     * @param filterName Filter name as shown in the UI
     */
    async removeFilterByName(filterName: string): Promise<void> {
        logger.info(`[ext.BlockerFiltersPage.removeFilterByName]: Removing the custom filter "${filterName}"`);
        const filterRow = this.getCustomFilterRow(filterName);
        const dialogTitle = this.getRemoveFilterDialogTitle();

        await this.openRemoveFilterDialog(filterName);

        const confirmButton = this.getRemoveFilterDialog().getByRole(this.removeFilterConfirmButton.role, {
            name: this.removeFilterConfirmButton.name,
            exact: this.removeFilterConfirmButton.exact,
        });
        await waitForFilterUpdate(
            this.page,
            async () => {
                await clickForTarget(confirmButton);
                await dialogTitle.waitFor({ state: 'hidden', timeout: WAIT_EXTRA_LONG_MS });
                await filterRow.waitFor({ state: 'hidden', timeout: WAIT_EXTRA_LONG_MS });
            },
            'custom filter remove',
        );
        logger.info(`[ext.BlockerFiltersPage.removeFilterByName]: Custom filter "${filterName}" removed`);
    }

    /**
     * Open the "Custom filters" group of the Filters section. The group is
     * entered from its link on the filters page and is already open when that
     * link is not rendered.
     */
    async openCustomFiltersGroup(): Promise<void> {
        const groupLink = this.getFilterGroup(this.customFiltersGroupName);
        if (await groupLink.isVisible()) {
            logger.info(`[ext.BlockerFiltersPage.openCustomFiltersGroup]: Opening the ${this.customFiltersGroupName} filters group`);
            await clickForTarget(groupLink);
            await this.page.waitForFunction(
                () => window.location.hash.includes('group=0'),
                undefined,
                { timeout: WAIT_LONG_MS },
            );
        } else {
            logger.info('[ext.BlockerFiltersPage.openCustomFiltersGroup]: Custom filters group is already opened');
        }
        await this.page.getByRole('button', {
            name: this.addCustomFilterButtonText,
            exact: true,
        }).waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
        logger.info('[ext.BlockerFiltersPage.openCustomFiltersGroup]: Custom filters group opened');
    }

    /**
     * Add a custom filter from its URL with the product's "Add custom filter"
     * dialog, and wait until the filter is listed and its rules are applied.
     *
     * The dialog downloads the filter and switches to the step with its parsed
     * name, so a URL that returns a web page or does not respond keeps the
     * dialog on another step and the wait for the Add button fails there.
     *
     * @param url URL of the filter to add
     * @param title Filter name to set instead of the parsed one
     */
    async addCustomFilterByUrl(url: string, title?: string): Promise<void> {
        logger.info(`[ext.BlockerFiltersPage.addCustomFilterByUrl]: Adding custom filter from ${url}`);
        await this.openCustomFiltersGroup();
        // The page blocks its controls while a filter change is applied.
        await this.page.locator(this.loadingOverlayLocator).waitFor({
            state: 'hidden',
            timeout: WAIT_EXTRA_LONG_MS,
        });

        await clickForTarget(this.page.getByRole('button', {
            name: this.addCustomFilterButtonText,
            exact: true,
        }));
        const dialog = this.page.locator(this.addCustomFilterDialogLocator);
        await dialog.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });

        await dialog.locator(this.addCustomFilterInputLocator).fill(url);
        await clickForTarget(dialog.getByRole('button', { name: 'Next', exact: true }));

        // The URL is checked in the background, and only its approve step
        // renders the Add button that stores the filter.
        const addButton = dialog.getByRole('button', { name: 'Add', exact: true });
        await addButton.waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });

        if (title !== undefined) {
            await dialog.locator(this.addCustomFilterInputLocator).fill(title);
        }

        const filterName = title ?? url;
        // A new filter rebuilds the filtering engine, and MV2 debounces that
        // rebuild, so the rules of the filter are live only after the update the
        // extension reports.
        await waitForFilterUpdate(
            this.page,
            async () => {
                await clickForTarget(addButton);
                await dialog.waitFor({ state: 'hidden', timeout: WAIT_EXTRA_LONG_MS });
                await this.page
                    .locator(this.filterTitleInLocator, { hasText: filterName })
                    .waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
            },
            'custom filter add',
        );
        logger.info(`[ext.BlockerFiltersPage.addCustomFilterByUrl]: Custom filter "${filterName}" added`);
    }

    /**
     * Fill the search input on the filters page
     *
     * @param text Text to search for
     */
    async searchFilters(text: string): Promise<void> {
        const searchInput = this.page.locator(this.searchInputLocator);
        await searchInput.fill(text);
        await sleep(WAIT_SHORT_MS);
        logger.info(`[ext.BlockerFiltersPage.searchFilters]: Searched for: "${text}"`);
    }

    /**
     * Clear the search input by clicking the X button
     */
    async clearSearch(): Promise<void> {
        const clearButton = this.page.locator(this.searchClearButtonLocator);
        await clearButton.click();
        await sleep(WAIT_SHORT_MS);
        logger.info('[ext.BlockerFiltersPage.clearSearch]: Search cleared');
    }

    /**
     * Check if "Nothing found" empty state is visible
     *
     * @returns true if empty state is visible
     */
    async isNothingFoundVisible(): Promise<boolean> {
        const emptyState = this.page.getByText(this.nothingFoundText, { exact: true });
        const visible = await emptyState.isVisible().catch(() => false);
        logger.info(`[ext.BlockerFiltersPage.isNothingFoundVisible]: Nothing found visible: ${visible}`);
        return visible;
    }

    /**
     * Count visible custom filters on the page
     *
     * @returns Number of visible filter title elements
     */
    async getVisibleFilterCount(): Promise<number> {
        const count = await this.page.locator(this.filterTitleInLocator).count();
        logger.info(`[ext.BlockerFiltersPage.getVisibleFilterCount]: Visible filter count: ${count}`);
        return count;
    }
}
