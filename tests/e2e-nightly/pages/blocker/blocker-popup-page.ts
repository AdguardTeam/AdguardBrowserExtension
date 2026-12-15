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
    type Locator,
} from 'playwright';

import {
    sleep,
    WAIT_STANDARD_MS,
    WAIT_TOGGLE_MS,
    WAIT_LONG_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_BLOCKER_TOGGLE_MS,
} from '../../utils/time-utils';
import { logger } from '../../utils/logger';
import { waitForAriaChecked, waitForElementText } from '../../utils/wait-utils';
import { buildExtensionUrl } from '../../utils/extension-url';
import { clickForTarget } from '../../utils/safe-click';
import { isFirefoxTarget } from '../../targets';

const isFirefox = isFirefoxTarget();

/**
 * Accessible names of the statistics filters of the popup
 */
export type StatisticsFilterName = 'Statistics category' | 'Statistics time period';

/**
 * Click a popup control without making the popup tab the active tab.
 *
 * The tests open the popup as a regular tab, while a real browser action popup
 * overlays the page and never replaces the active tab. A Playwright click on the
 * popup tab activates that tab in Firefox, so the popup re-resolves the current
 * tab as itself: a `moz-extension://` page is not filterable, the main state then
 * renders the "no filtering" control and the Resume button of the paused state
 * never appears. The native click dispatches the same event to the same handler
 * and leaves the website tab active.
 *
 * @param locator Control to click
 */
async function clickWithoutActivatingTab(locator: Locator): Promise<void> {
    await locator.evaluate((element) => (element as HTMLElement).click());
}

/**
 * Page Object for Blocker Extension Popup
 * Handles all interactions with the extension's popup.html page
 */
export class BlockerPopupPage {
    private readonly page: Page;

    private readonly extensionId: string;

    // Locators
    public readonly protectionToggle: Locator;

    public readonly protectionToggleLocator = { role: 'switch' as const, name: 'AdGuard protection', exact: true };

    public readonly protectionStatusTitleLocator = '.main__header--current-status--title';

    public readonly protectionStatusSubtitleLocator = '.main__header--current-status--subtitle';

    public readonly resumeButtonLocator = '.resume__wrapper .resume__btn';

    public readonly statisticsTabLocator = '#stats-tab';

    public readonly statisticsChartLocator = '.stats-chart';

    public readonly statisticsChartSvgLocator = '#chart svg';

    public readonly statisticsChartLineLocator = '#chart .c3-chart-lines path.c3-line-data1';

    public readonly statisticsChartPointLocator = '#chart .c3-event-rect';

    public readonly statisticsChartTooltipLocator = '#tooltip';

    public readonly statisticsTableRowLocator = '#stats-panel ul.stats__list li.stats__item';

    // The site-exception state renders this block instead of the main switch
    public readonly siteExceptionLocator = 'div.main__site-exception';

    constructor(page: Page, extensionId: string) {
        this.page = page;
        this.extensionId = extensionId;

        this.protectionToggle = this.page.getByRole(this.protectionToggleLocator.role, {
            name: this.protectionToggleLocator.name,
            exact: this.protectionToggleLocator.exact,
        });
    }

    /**
     * Navigate to the popup page
     */
    async goto(): Promise<void> {
        await this.page.goto(buildExtensionUrl(this.extensionId, 'pages/popup.html'));
    }

    /**
     * Check if protection is currently enabled
     *
     * @returns True if protection is enabled, false otherwise
     */
    async isProtectionEnabled(): Promise<boolean> {
        const ariaChecked = await this.protectionToggle.getAttribute('aria-checked');
        return ariaChecked === 'true';
    }

    /**
     * Enable protection (click toggle only if currently disabled)
     */
    async enableProtection(): Promise<void> {
        if (!(await this.isProtectionEnabled())) {
            if (isFirefox) {
                await clickWithoutActivatingTab(this.protectionToggle);
            } else {
                await this.protectionToggle.click();
            }
            await waitForAriaChecked(this.protectionToggle, true, WAIT_BLOCKER_TOGGLE_MS, 'AdGuard protection');
        }
    }

    /**
     * Disable protection (click toggle only if currently enabled)
     */
    async disableProtection(): Promise<void> {
        if (await this.isProtectionEnabled()) {
            if (isFirefox) {
                await clickWithoutActivatingTab(this.protectionToggle);
            } else {
                await this.protectionToggle.click();
            }
            await waitForAriaChecked(this.protectionToggle, false, WAIT_BLOCKER_TOGGLE_MS, 'AdGuard protection');
        }
    }

    /**
     * Wait until the popup header shows the expected protection status title and
     * return the rendered text. Pausing and resuming are rendered through a
     * transition state ("Pausing protection..." / "Resuming protection...") that
     * lasts at least half a second, so the final title cannot be read right after
     * the switch state changes.
     *
     * @param expectedTitle Expected status title
     * @param timeout Maximum wait time
     *
     * @returns The rendered status title
     */
    async waitForProtectionStatusTitle(expectedTitle: string, timeout = WAIT_BLOCKER_TOGGLE_MS): Promise<string> {
        await waitForElementText(
            this.page,
            this.protectionStatusTitleLocator,
            (text) => text === expectedTitle,
            timeout,
        );
        return this.getProtectionStatusTitle();
    }

    /**
     * Get the protection status title from the popup header
     *
     * @returns Trimmed status title, e.g. "Protection is paused"
     */
    async getProtectionStatusTitle(): Promise<string> {
        const title = this.page.locator(this.protectionStatusTitleLocator);
        await title.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        return ((await title.textContent()) ?? '').trim();
    }

    /**
     * Get the protection status subtitle from the popup header
     *
     * @returns Trimmed status subtitle, e.g. "for all websites"
     */
    async getProtectionStatusSubtitle(): Promise<string> {
        const subtitle = this.page.locator(this.protectionStatusSubtitleLocator);
        await subtitle.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        return ((await subtitle.textContent()) ?? '').trim();
    }

    /**
     * Check if the Resume button of the paused state is shown in the popup
     *
     * @returns True if the Resume button is visible, false otherwise
     */
    async isResumeButtonVisible(): Promise<boolean> {
        return this.page.locator(this.resumeButtonLocator).isVisible();
    }

    /**
     * Resume the paused protection with the Resume button and wait until the
     * protection switch reports the enabled state. The button is not clickable
     * while the popup renders the pausing transition, so the click itself waits
     * for the paused state.
     */
    async resumeProtection(): Promise<void> {
        const resumeButton = this.page.locator(this.resumeButtonLocator);
        await resumeButton.waitFor({ state: 'visible', timeout: WAIT_BLOCKER_TOGGLE_MS });
        if (isFirefox) {
            await clickWithoutActivatingTab(resumeButton);
        } else {
            await resumeButton.click();
        }
        await waitForAriaChecked(this.protectionToggle, true, WAIT_BLOCKER_TOGGLE_MS, 'AdGuard protection');
        logger.info('[ext.BlockerPopupPage.resumeProtection]: AdGuard protection resumed');
    }

    /**
     * Open the Statistics tab and wait for the statistics chart to render
     */
    async openStatisticsTab(): Promise<void> {
        await clickForTarget(this.page.locator(this.statisticsTabLocator));
        await this.page.locator(this.statisticsChartLocator).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await this.page.locator(this.statisticsChartSvgLocator).waitFor({ state: 'attached', timeout: WAIT_LONG_MS });
        logger.info('[ext.BlockerPopupPage.openStatisticsTab]: Statistics tab opened');
    }

    /**
     * Get the path of the line drawn on the statistics chart
     *
     * @returns The d attribute of the chart line
     */
    async getStatisticsChartPath(): Promise<string> {
        const line = this.page.locator(this.statisticsChartLineLocator);
        await line.waitFor({ state: 'attached', timeout: WAIT_LONG_MS });
        return (await line.getAttribute('d')) ?? '';
    }

    /**
     * Get the value of a point of the statistics chart. The value is read from
     * the c3 tooltip, because the chart scales itself to its maximum and hides
     * the y axis, so the line shape does not change with the selected category.
     *
     * @param index Zero-based index of the chart point
     *
     * @returns Number of the blocked requests in the point
     */
    async getStatisticsChartPointValue(index: number): Promise<number> {
        const point = this.page.locator(this.statisticsChartPointLocator).nth(index);
        const box = await point.boundingBox();
        if (!box) {
            throw new Error(`Statistics chart point ${index} is not rendered`);
        }
        await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        const tooltip = this.page.locator(this.statisticsChartTooltipLocator);
        await tooltip.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        const value = await tooltip.textContent();
        return Number((value ?? '').replace(/\D/g, ''));
    }

    /**
     * Get the values of all points of the statistics chart in their order
     *
     * @returns Numbers of the blocked requests per chart point
     */
    async getStatisticsChartPointValues(): Promise<number[]> {
        const pointCount = await this.page.locator(this.statisticsChartPointLocator).count();
        const values: number[] = [];
        for (let index = 0; index < pointCount; index += 1) {
            values.push(await this.getStatisticsChartPointValue(index));
        }
        return values;
    }

    /**
     * Get the categories table of the Statistics tab
     *
     * @returns Category names with the number of the blocked requests
     */
    async getStatisticsTable(): Promise<Array<{ name: string; value: number }>> {
        const rows = await this.page.locator(this.statisticsTableRowLocator).all();
        return Promise.all(rows.map(async (row) => {
            const name = (await row.locator('.stats__name').textContent() ?? '').trim();
            const value = await row.locator('.stats__value').textContent() ?? '';
            return { name, value: Number(value.replace(/\D/g, '')) };
        }));
    }

    /**
     * Get the total number of the blocked requests shown on the Statistics tab
     *
     * @returns Sum of the category values, 0 when the table is empty
     */
    async getStatisticsTotal(): Promise<number> {
        const categories = await this.getStatisticsTable();
        return categories.reduce((total, row) => total + row.value, 0);
    }

    /**
     * Open a statistics filter dropdown
     *
     * @param name Accessible name of the filter
     */
    async openStatisticsFilter(name: StatisticsFilterName): Promise<void> {
        await this.page.getByRole('combobox', { name, exact: true }).click();
        await this.page.getByRole('listbox', { name, exact: true })
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Get the options of a statistics filter dropdown
     *
     * @param name Accessible name of the filter
     *
     * @returns Trimmed option texts of the filter
     */
    async getStatisticsFilterOptions(name: StatisticsFilterName): Promise<string[]> {
        const options = await this.page
            .getByRole('listbox', { name, exact: true })
            .getByRole('option')
            .allTextContents();
        return options.map((option) => option.trim());
    }

    /**
     * Select an option of a statistics filter dropdown and wait for the chart animation
     *
     * @param name Accessible name of the filter
     * @param optionText Text of the option to select
     */
    async selectStatisticsFilterOption(name: StatisticsFilterName, optionText: string): Promise<void> {
        const listbox = this.page.getByRole('listbox', { name, exact: true });
        await listbox.getByRole('option', { name: optionText, exact: true }).click();
        await listbox.waitFor({ state: 'hidden', timeout: WAIT_LONG_MS });
        await sleep(WAIT_TOGGLE_MS);
    }

    /**
     * Wait until the popup shows the given website as the current one. The
     * popup resolves the active tab asynchronously after it is loaded, so the
     * current website text can appear with a delay.
     *
     * @param site Website text to wait for (e.g. a domain or about:blank)
     * @param timeout Maximum wait time
     */
    async waitForCurrentSite(site: string, timeout = WAIT_BLOCKER_TOGGLE_MS): Promise<void> {
        await this.page.locator('.main__header--current-site', { hasText: site })
            .first()
            .waitFor({ state: 'visible', timeout });
    }

    /**
     * Get the computed color of the green status icon shown in the popup when
     * filtering is unavailable on the current page.
     *
     * @returns CSS color value of the status icon
     */
    async getStatusIconColor(): Promise<string> {
        return this.page.locator('.main__no-filtering__icon')
            .evaluate((element) => getComputedStyle(element).color);
    }

    /**
     * Get the popup action buttons with their disabled state. In the
     * unavailable state the action buttons are not disabled via the disabled
     * attribute but receive the action--disabled class.
     *
     * @returns Action button names and whether each action is disabled
     */
    async getActionStates(): Promise<Array<{ name: string; disabled: boolean }>> {
        const actions = this.page.locator('.actions .action');
        await actions.first().waitFor({ state: 'visible', timeout: WAIT_BLOCKER_TOGGLE_MS });
        return actions.evaluateAll((buttons) => buttons.map((button) => ({
            name: (button.querySelector('.action__title')?.textContent ?? '').trim(),
            disabled: button.classList.contains('action--disabled'),
        })));
    }

    /**
     * Check whether the popup asked to close itself after
     * clickOpenFilteringLog(), which disables window.close() and records the
     * call instead.
     *
     * @returns True when the popup called window.close()
     */
    async isCloseRequested(): Promise<boolean> {
        return this.page.evaluate(() => document.documentElement.dataset.closeRequested === 'true');
    }

    /**
     * Get the id of the tab whose URL contains the given fragment.
     *
     * @param urlPart Part of the tab URL
     *
     * @returns Tab id or null when no matching tab is found
     */
    async getTabId(urlPart: string): Promise<number | null> {
        return this.page.evaluate((part) => new Promise<number | null>((resolve, reject) => {
            chrome.tabs.query({}, (tabs) => {
                const queryError = chrome.runtime.lastError;
                if (queryError) {
                    reject(new Error(queryError.message));
                    return;
                }
                resolve(tabs.find((tab) => tab.url?.includes(part))?.id ?? null);
            });
        }), urlPart);
    }

    /**
     * Get the toolbar action title of the tab whose URL contains the given
     * fragment. The title says whether the protection is enabled for the tab.
     * It says nothing about the action icon: the extension sets the icon
     * separately, and that call can fail on its own.
     *
     * @param urlPart Part of the tab URL
     *
     * @returns Action title or null when no matching tab is found
     */
    async getToolbarActionTitle(urlPart: string): Promise<string | null> {
        return this.page.evaluate((part) => new Promise<string | null>((resolve, reject) => {
            chrome.tabs.query({}, (tabs) => {
                const queryError = chrome.runtime.lastError;
                if (queryError) {
                    reject(new Error(queryError.message));
                    return;
                }
                const tab = tabs.find((item) => item.active && item.url?.includes(part))
                    ?? tabs.find((item) => item.url?.includes(part));
                if (!tab?.id) {
                    resolve(null);
                    return;
                }
                const action = chrome.action ?? chrome.browserAction;
                action.getTitle({ tabId: tab.id }, (title) => {
                    const titleError = chrome.runtime.lastError;
                    if (titleError) {
                        reject(new Error(titleError.message));
                    } else {
                        resolve(title);
                    }
                });
            });
        }), urlPart);
    }

    /**
     * Wait until the toolbar action title of the tab contains the expected
     * text, for example "Protection enabled". A failed read (the tab can be
     * momentarily unavailable while the popup is loading) is retried until the
     * timeout expires.
     *
     * @param urlPart Part of the tab URL
     * @param expectedText Text the action title should contain
     * @param timeout Maximum wait time
     *
     * @returns Last read action title or null when no matching tab is found
     */
    async waitForToolbarActionTitle(
        urlPart: string,
        expectedText: string,
        timeout = WAIT_EXTRA_LONG_MS,
    ): Promise<string | null> {
        const deadline = Date.now() + timeout;
        let title: string | null = null;
        let lastError: Error | undefined;
        while (Date.now() < deadline) {
            try {
                title = await this.getToolbarActionTitle(urlPart);
                lastError = undefined;
                if ((title ?? '').includes(expectedText)) {
                    return title;
                }
            } catch (error) {
                lastError = error as Error;
            }
            await sleep(WAIT_STANDARD_MS);
        }
        if (lastError) {
            throw lastError;
        }
        return title;
    }

    /**
     * Open the popup in an inactive tab of the window that contains the tab
     * with the given URL. The popup resolves the current tab via
     * tabs.query({ active: true, currentWindow: true }), so the target tab is
     * activated first and the popup is then rendered for it instead of showing
     * its own page.
     *
     * @param extensionId Extension ID
     * @param tabUrlPart Part of the URL of the tab the popup should be opened for
     *
     * @returns New popup page instance bound to that tab
     */
    async openForTab(extensionId: string, tabUrlPart: string): Promise<BlockerPopupPage> {
        const popupUrl = buildExtensionUrl(extensionId, 'pages/popup.html');
        const existingPages = new Set(this.page.context().pages());
        await this.page.evaluate(({ url, part }) => new Promise<void>((resolve, reject) => {
            chrome.tabs.query({}, (tabs) => {
                const queryError = chrome.runtime.lastError;
                if (queryError) {
                    reject(new Error(queryError.message));
                    return;
                }
                const candidates = tabs.filter((tab) => tab.url?.includes(part));
                const target = candidates.find((tab) => tab.active)
                    ?? candidates.reduce<chrome.tabs.Tab | undefined>(
                        (newest, tab) => ((tab.id ?? 0) > (newest?.id ?? 0) ? tab : newest),
                        undefined,
                    );
                if (target?.id === undefined || target.windowId === undefined) {
                    reject(new Error(`Tab with URL part "${part}" is not found`));
                    return;
                }
                chrome.tabs.update(target.id, { active: true }, () => {
                    const updateError = chrome.runtime.lastError;
                    if (updateError) {
                        reject(new Error(updateError.message));
                        return;
                    }
                    chrome.tabs.create({ url, active: false, windowId: target.windowId }, () => {
                        const createError = chrome.runtime.lastError;
                        if (createError) {
                            reject(new Error(createError.message));
                        } else {
                            resolve();
                        }
                    });
                });
            });
        }), { url: popupUrl, part: tabUrlPart });
        const page = await this.waitForPopupPage(popupUrl, existingPages);
        try {
            await page.waitForLoadState('domcontentloaded');
        } catch (error) {
            await page.close();
            throw error;
        }
        return new BlockerPopupPage(page, extensionId);
    }

    /**
     * Wait until the popup page is opened in the browser context.
     *
     * @param popupUrl URL of the popup page
     * @param existingPages Pages that were open before the popup was created
     * @param timeout Maximum wait time
     *
     * @returns The opened popup page
     */
    private async waitForPopupPage(
        popupUrl: string,
        existingPages: Set<Page>,
        timeout = WAIT_BLOCKER_TOGGLE_MS,
    ): Promise<Page> {
        const deadline = Date.now() + timeout;
        while (Date.now() < deadline) {
            const popupPage = this.page.context().pages()
                .find((candidate) => !existingPages.has(candidate) && candidate.url() === popupUrl);
            if (popupPage) {
                return popupPage;
            }
            await sleep(WAIT_TOGGLE_MS);
        }
        throw new Error(`The popup page was not opened within ${timeout}ms`);
    }

    /**
     * Click a popup action that opens a new tab and wait for that tab. The popup
     * closes itself right after sending the message, so window.close() is
     * disabled before the click: otherwise the popup tab can close before the
     * message reaches the background page.
     *
     * @param buttonTitle Title of the popup action button
     *
     * @returns The newly opened page
     */
    private async clickActionAndWaitForPage(buttonTitle: string): Promise<Page> {
        const button = this.page.locator(`.actions button[title="${buttonTitle}"]`);
        await button.waitFor({ state: 'visible', timeout: WAIT_BLOCKER_TOGGLE_MS });

        const openedPagePromise = this.page.context().waitForEvent('page', { timeout: WAIT_BLOCKER_TOGGLE_MS });
        try {
            await button.evaluate((element) => {
                window.close = () => {};
                (element as HTMLButtonElement).click();
            });
        } catch (error) {
            // Consume the pending page event so a failed click cannot leak an
            // unhandled rejection.
            await openedPagePromise.catch(() => {});
            throw error;
        }
        return openedPagePromise;
    }

    /**
     * Click the Check website security popup action and wait for the website
     * security report page
     *
     * @returns The newly opened website security report page
     */
    async clickCheckWebsiteSecurity(): Promise<Page> {
        return this.clickActionAndWaitForPage('Check website security');
    }

    /**
     * Click the Report an issue popup action and wait for the report page the
     * background opens for the current website
     *
     * @returns The newly opened report page
     */
    async clickReportIssue(): Promise<Page> {
        return this.clickActionAndWaitForPage('Report an issue');
    }

    /**
     * Read the manifest of the running extension
     *
     * @returns Extension version and manifest version
     */
    async getManifestInfo(): Promise<{ version: string; manifestVersion: number }> {
        return this.page.evaluate(() => {
            const manifest = chrome.runtime.getManifest();
            return {
                version: manifest.version,
                manifestVersion: Number(manifest.manifest_version),
            };
        });
    }

    /**
     * Click the Open filtering log button and wait until the filtering log window is opened.
     * The popup page is opened as a regular tab by tests, so the button is clicked via a
     * DOM click and window.close() is disabled first: a Playwright click would focus the
     * popup tab, which makes the extension open the log for the popup instead of the web
     * page, and the popup closing itself right after sending the message can drop it.
     *
     * @returns The newly opened filtering log page
     */
    async clickOpenFilteringLog(): Promise<Page> {
        const filteringLogPagePromise = this.page.context().waitForEvent('page');
        try {
            await this.page.evaluate(() => {
                window.close = () => {
                    document.documentElement.dataset.closeRequested = 'true';
                };
                const button = document.querySelector<HTMLButtonElement>('button[title="Open filtering log"]');
                if (!button) {
                    throw new Error('Open filtering log button not found');
                }
                button.click();
            });
        } catch (error) {
            // Consume the pending page event so a failed click cannot leak an
            // unhandled rejection.
            await filteringLogPagePromise.catch(() => {});
            throw error;
        }
        return filteringLogPagePromise;
    }

    /**
     * Check whether the popup renders the site-exception state, in which
     * filtering is disabled for the website by a document exception.
     *
     * @returns True when the site-exception block is visible
     */
    async isSiteExceptionVisible(): Promise<boolean> {
        return this.page.locator(this.siteExceptionLocator).isVisible();
    }

    /**
     * Read the text of the site-exception block of the popup, e.g. the reason
     * why filtering is disabled for the website.
     *
     * @returns Trimmed site-exception text, an empty string when the block is absent
     */
    async getSiteExceptionText(): Promise<string> {
        return ((await this.page.locator(this.siteExceptionLocator).textContent()) ?? '').trim();
    }

    /**
     * Wait until the popup renders the site-exception block with the expected
     * message. The popup resolves the active tab and the filtering state of
     * the website asynchronously after it is loaded, so the block can appear
     * with a delay, and another popup state means the filter is not applied.
     *
     * @param expectedMessage Message the popup should show
     * @param timeout Maximum wait time
     *
     * @returns The rendered site-exception text
     */
    async waitForSiteException(
        expectedMessage: string,
        timeout = WAIT_BLOCKER_TOGGLE_MS,
    ): Promise<string> {
        const siteException = this.page.locator(this.siteExceptionLocator);
        await siteException.waitFor({ state: 'visible', timeout });
        const text = (await siteException.textContent() ?? '').trim();
        if (text !== expectedMessage) {
            throw new Error(`The popup shows "${text}" instead of "${expectedMessage}" in the site-exception state`);
        }
        logger.info(`[ext.BlockerPopupPage.waitForSiteException]: Popup shows the site-exception message: ${text}`);
        return text;
    }

    /**
     * Bring the popup page to front
     */
    async bringToFront(): Promise<void> {
        await this.page.bringToFront();
    }

    /**
     * Close the popup page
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
     * Create a new instance of BlockerPopupPage
     *
     * @param context Browser context
     * @param extensionId Extension ID
     *
     * @returns New BlockerPopupPage instance
     */
    static async create(context: BrowserContext, extensionId: string): Promise<BlockerPopupPage> {
        const page = await context.newPage();
        const popupPage = new BlockerPopupPage(page, extensionId);
        await popupPage.goto();
        return popupPage;
    }
}
