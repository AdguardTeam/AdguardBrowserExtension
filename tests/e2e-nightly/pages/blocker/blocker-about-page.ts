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

import { type Page, type BrowserContext } from 'playwright';

import { logger } from '../../utils/logger';

/**
 * Page Object for AdGuard Browser Extension About Page
 */
export class BlockerAboutPage {
    private readonly page: Page;

    // Locators
    public readonly changelogLinkLocator = { role: 'link' as const, name: 'Changelog', exact: true };

    public readonly privacyPolicyLinkLocator = { role: 'link' as const, name: 'Privacy policy', exact: true };

    public readonly officialWebsiteLinkLocator = { role: 'link' as const, name: 'Official website', exact: true };

    public readonly discussAdGuardLinkLocator = { role: 'link' as const, name: 'Discuss AdGuard', exact: true };

    public readonly acknowledgmentsLinkLocator = { role: 'link' as const, name: 'Acknowledgments', exact: true };

    public readonly gitHubLinkLocator = { role: 'link' as const, name: 'GitHub', exact: true };

    public readonly versionInfoLocator = '.about__libs';

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Click Changelog link and return the new page
     *
     * @param context Browser context
     *
     * @returns New page that opens
     */
    async clickChangelog(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        const changelogLink = this.page.getByRole(this.changelogLinkLocator.role, {
            name: this.changelogLinkLocator.name,
            exact: this.changelogLinkLocator.exact,
        });
        await changelogLink.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerAboutPage.clickChangelog]: Clicked Changelog link');
        return newPage;
    }

    /**
     * Click Privacy Policy link and return the new page
     *
     * @param context Browser context
     *
     * @returns New page that opens
     */
    async clickPrivacyPolicy(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        const privacyLink = this.page.getByRole(this.privacyPolicyLinkLocator.role, {
            name: this.privacyPolicyLinkLocator.name,
            exact: this.privacyPolicyLinkLocator.exact,
        });
        await privacyLink.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerAboutPage.clickPrivacyPolicy]: Clicked Privacy policy link');
        return newPage;
    }

    /**
     * Click Official website link and return the new page
     *
     * @param context Browser context
     *
     * @returns New page that opens
     */
    async clickOfficialWebsite(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        const websiteLink = this.page.getByRole(this.officialWebsiteLinkLocator.role, {
            name: this.officialWebsiteLinkLocator.name,
            exact: this.officialWebsiteLinkLocator.exact,
        });
        await websiteLink.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerAboutPage.clickOfficialWebsite]: Clicked Official website link');
        return newPage;
    }

    /**
     * Click Discuss AdGuard link and return the new page
     *
     * @param context Browser context
     *
     * @returns New page that opens
     */
    async clickDiscussAdGuard(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        const discussLink = this.page.getByRole(this.discussAdGuardLinkLocator.role, {
            name: this.discussAdGuardLinkLocator.name,
            exact: this.discussAdGuardLinkLocator.exact,
        });
        await discussLink.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerAboutPage.clickDiscussAdGuard]: Clicked Discuss AdGuard link');
        return newPage;
    }

    /**
     * Click Acknowledgments link and return the new page
     *
     * @param context Browser context
     *
     * @returns New page that opens
     */
    async clickAcknowledgments(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        const acknowledgementsLink = this.page.getByRole(this.acknowledgmentsLinkLocator.role, {
            name: this.acknowledgmentsLinkLocator.name,
            exact: this.acknowledgmentsLinkLocator.exact,
        });
        await acknowledgementsLink.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerAboutPage.clickAcknowledgments]: Clicked Acknowledgments link');
        return newPage;
    }

    /**
     * Click GitHub link and return the new page
     *
     * @param context Browser context
     *
     * @returns New page that opens
     */
    async clickGitHub(context: BrowserContext): Promise<Page> {
        const newPagePromise = context.waitForEvent('page');
        const githubLink = this.page.getByRole(this.gitHubLinkLocator.role, {
            name: this.gitHubLinkLocator.name,
            exact: this.gitHubLinkLocator.exact,
        });
        await githubLink.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState('domcontentloaded');
        logger.info('[ext.BlockerAboutPage.clickGitHub]: Clicked GitHub link');
        return newPage;
    }

    /**
     * Get version information text
     *
     * @returns Version information text
     */
    async getVersionInfo(): Promise<string> {
        const versionList = this.page.locator(this.versionInfoLocator);
        const versionText = await versionList.textContent();
        logger.info(`[ext.BlockerAboutPage.getVersionInfo]: Version info: ${versionText}`);
        return versionText || '';
    }

    /**
     * Verify version fields are present
     *
     * @returns Object with boolean values for each version field
     */
    async verifyVersionFieldsPresent(): Promise<{
        hasTSWebExtension: boolean;
        hasTSUrlFilter: boolean;
        hasScriptlets: boolean;
        hasExtendedCss: boolean;
        hasDNRRulesets: boolean;
    }> {
        const versionText = await this.getVersionInfo();

        const hasTSWebExtension = versionText.includes('TSWebExtension v');
        const hasTSUrlFilter = versionText.includes('TSUrlFilter v');
        const hasScriptlets = versionText.includes('Scriptlets v');
        const hasExtendedCss = versionText.includes('ExtendedCss v');
        const hasDNRRulesets = versionText.includes('DNR rulesets v');

        logger.info(`[ext.BlockerAboutPage.verifyVersionFieldsPresent]: Version fields present: TSWebExtension=${hasTSWebExtension}, TSUrlFilter=${hasTSUrlFilter}, Scriptlets=${hasScriptlets}, ExtendedCss=${hasExtendedCss}, DNRRulesets=${hasDNRRulesets}`);

        return {
            hasTSWebExtension,
            hasTSUrlFilter,
            hasScriptlets,
            hasExtendedCss,
            hasDNRRulesets,
        };
    }
}
