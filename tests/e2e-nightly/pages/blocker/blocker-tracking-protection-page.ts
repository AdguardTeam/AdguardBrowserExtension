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

import { WAIT_LONG_MS, WAIT_EXTRA_LONG_MS } from '../../utils/time-utils';
import { waitForCheckboxState } from '../../utils/wait-utils';
import { logger } from '../../utils/logger';
import { clickForTarget } from '../../utils/safe-click';

/**
 * Page Object for AdGuard Browser Extension Tracking Protection (Stealth) Page
 * Handles tracking protection toggle operations
 */
export class BlockerTrackingProtectionPage {
    private readonly page: Page;

    // Locators
    public readonly trackingProtectionCheckboxLocator = 'input#stealth-disable-stealth-mode';

    public readonly doNotTrackCheckboxLocator = 'input#stealth-send-do-not-track';

    public readonly blockTrackersCheckboxLocator = 'input#blockKnownTrackers';

    public readonly removeXClientDataCheckboxLocator = 'input#stealth-remove-x-client';

    public readonly ancestorLabelLocator = 'xpath=ancestor::label[1]';

    public readonly siblingLabelLocator = 'xpath=following-sibling::label[1]';

    public readonly loadingOverlayLocator = '.loader__background';

    constructor(page: Page) {
        this.page = page;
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
            logger.info(`[ext.BlockerTrackingProtectionPage.toggleCheckbox]: Enabling ${featureName} option`);
            await this.clickSwitch(checkbox);
            await waitForCheckboxState(checkbox, true, WAIT_LONG_MS, featureName);
            logger.info(`[ext.BlockerTrackingProtectionPage.toggleCheckbox]: ${featureName} enabled`);
        } else if (!enable && isChecked) {
            logger.info(`[ext.BlockerTrackingProtectionPage.toggleCheckbox]: Disabling ${featureName} option`);
            await this.clickSwitch(checkbox);
            await waitForCheckboxState(checkbox, false, WAIT_LONG_MS, featureName);
            logger.info(`[ext.BlockerTrackingProtectionPage.toggleCheckbox]: ${featureName} disabled`);
        } else {
            logger.info(`[ext.BlockerTrackingProtectionPage.toggleCheckbox]: ${featureName} already ${enable ? 'enabled' : 'disabled'}`);
        }
    }

    /**
     * Click a settings switch through its associated <label>.
     *
     * The checkbox input is visually clipped, so a forced click on it is lost
     * whenever the computed hit point does not land on a label. Every switch
     * renders the shared Checkbox component, whose clipped input is followed by
     * a sibling <label class="checkbox__label"> with the same for= target; the
     * sub-settings additionally wrap the control in an outer
     * <label class="setting-checkbox">, which the ancestor branch covers. The
     * sibling label is preferred because it is the precise switch target.
     * Clicking it normally makes the action wait for a stable, actionable
     * element and activates the input natively, so React's onChange always
     * fires. The "Applying changes..." overlay is awaited first because it
     * swallows clicks while settings are being saved.
     *
     * @param checkbox Checkbox input locator
     */
    private async clickSwitch(checkbox: Locator): Promise<void> {
        await this.page.locator(this.loadingOverlayLocator).waitFor({
            state: 'hidden',
            timeout: WAIT_EXTRA_LONG_MS,
        });
        const siblingLabel = checkbox.locator(this.siblingLabelLocator);
        if (await siblingLabel.count() > 0) {
            await clickForTarget(siblingLabel);
            return;
        }
        const ancestorLabel = checkbox.locator(this.ancestorLabelLocator);
        if (await ancestorLabel.count() > 0) {
            // The label may be disabled (pointer-events:none) when the parent
            // toggle is off. force:true bypasses Playwright's actionability
            // check; the browser still dispatches a native click on the label,
            // which forwards to the input via the for= attribute.
            await clickForTarget(ancestorLabel, { force: true });
        } else {
            await clickForTarget(checkbox, { force: true });
        }
    }

    /**
     * Enable Tracking Protection (master switch)
     */
    async enableTrackingProtection(): Promise<void> {
        const checkbox = this.page.locator(this.trackingProtectionCheckboxLocator);
        await this.toggleCheckbox(checkbox, true, 'Tracking Protection');
    }

    /**
     * Enable the "Ask websites not to track me" option, which sends the
     * Do-Not-Track and Global Privacy Control signals.
     */
    async enableDoNotTrack(): Promise<void> {
        const checkbox = this.page.locator(this.doNotTrackCheckboxLocator);
        await this.toggleCheckbox(checkbox, true, 'Do-Not-Track header');
    }

    /**
     * Enable the Block trackers option
     */
    async enableBlockTrackers(): Promise<void> {
        const checkbox = this.page.locator(this.blockTrackersCheckboxLocator);
        await this.toggleCheckbox(checkbox, true, 'Block trackers');
    }

    /**
     * Disable the Block trackers option
     */
    async disableBlockTrackers(): Promise<void> {
        const checkbox = this.page.locator(this.blockTrackersCheckboxLocator);
        await this.toggleCheckbox(checkbox, false, 'Block trackers');
    }

    /**
     * Check if Block trackers is enabled
     *
     * @returns true if block trackers is enabled
     */
    async isBlockTrackersEnabled(): Promise<boolean> {
        const checkbox = this.page.locator(this.blockTrackersCheckboxLocator);
        const isChecked = await checkbox.isChecked();
        logger.info(`[ext.BlockerTrackingProtectionPage.isBlockTrackersEnabled]: Block trackers status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Enable the Remove X-Client-Data header option
     */
    async enableRemoveXClientData(): Promise<void> {
        const checkbox = this.page.locator(this.removeXClientDataCheckboxLocator);
        await this.toggleCheckbox(checkbox, true, 'Remove X-Client-Data header');
    }

    /**
     * Disable the Remove X-Client-Data header option
     */
    async disableRemoveXClientData(): Promise<void> {
        const checkbox = this.page.locator(this.removeXClientDataCheckboxLocator);
        await this.toggleCheckbox(checkbox, false, 'Remove X-Client-Data header');
    }

    /**
     * Check if Remove X-Client-Data header is enabled
     *
     * @returns true if remove X-Client-Data header is enabled
     */
    async isRemoveXClientDataEnabled(): Promise<boolean> {
        const checkbox = this.page.locator(this.removeXClientDataCheckboxLocator);
        const isChecked = await checkbox.isChecked();
        logger.info(`[ext.BlockerTrackingProtectionPage.isRemoveXClientDataEnabled]: Remove X-Client-Data header status: ${isChecked ? 'enabled' : 'disabled'}`);
        return isChecked;
    }

    /**
     * Verify that the Tracking Protection page is loaded
     */
    async verifyPageLoaded(): Promise<void> {
        const checkbox = this.page.locator(this.blockTrackersCheckboxLocator);
        await checkbox.waitFor({ state: 'visible', timeout: WAIT_EXTRA_LONG_MS });
        logger.info('[ext.BlockerTrackingProtectionPage.verifyPageLoaded]: Tracking Protection page loaded');
    }
}
