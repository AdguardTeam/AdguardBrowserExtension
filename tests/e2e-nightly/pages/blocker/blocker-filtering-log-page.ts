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
    WAIT_TOGGLE_MS,
    WAIT_STANDARD_MS,
    WAIT_LONG_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_BLOCKER_TOGGLE_MS,
} from '../../utils/time-utils';
import { waitForHidden } from '../../utils/wait-utils';
import { clickForTarget, clickWithFallback } from '../../utils/safe-click';
import { logger } from '../../utils/logger';
import { isFirefoxTarget } from '../../targets';

const isFirefox = isFirefoxTarget();

const LOG_ROW_INDEX_OFFSET = 2;

/**
 * Filtering status of a filtering log row, derived from the row color class.
 */
export type FilteringLogRowStatus = 'regular' | 'modified' | 'blocked' | 'allowed' | 'allowed-stealth';

/**
 * Data of a filtering log row needed to verify the filtering log filters.
 */
export interface FilteringLogRowInfo {
    url: string;
    rule: string;
    isThirdParty: boolean;
    status: FilteringLogRowStatus;
}

/**
 * Identity of a filtering log row: the event id from the row's id attribute and
 * the text of one of its cells.
 */
export interface FilteringLogRow {
    id: string;
    text: string;
}

const ALLOWED_ROW_CLASS = 'light-green';
const BLOCKED_ROW_CLASS = 'red';

const ROW_STATUS_CLASSES: Array<{ className: string; status: FilteringLogRowStatus }> = [
    { className: ALLOWED_ROW_CLASS, status: 'allowed' },
    { className: BLOCKED_ROW_CLASS, status: 'blocked' },
    { className: 'yellow', status: 'modified' },
    { className: 'green', status: 'allowed-stealth' },
];

const THIRD_PARTY_INDICATOR_LOCATOR = '.tag--third_party';

/**
 * Get the selector of a filtering log filter tag.
 *
 * @param title Tag title
 * @param group Accessible name of the tag group
 *
 * @returns CSS selector of the tag button
 */
const getFilterTagSelector = (title: string, group?: string): string => {
    const tagSelector = `button[role="radio"][aria-label="${title}"]`;
    return group ? `[role="radiogroup"][aria-label="${group}"] ${tagSelector}` : tagSelector;
};

/**
 * Build a comparable key from request URLs that ignores the row order.
 *
 * @param urls Request URLs
 *
 * @returns Key that is equal for two views with the same set of URLs
 */
const getRowUrlsKey = (urls: string[]): string => [...urls].sort().join('\n');

/**
 * Check whether a filtering rule is a cosmetic one (element hiding, extended CSS,
 * scriptlet or CSS injection). The filtering log builds the rule cell of a
 * cosmetic event from the same text it shows in the request details, while for a
 * network event the row may show the matched source rules and the details the
 * assumed rule, so only a cosmetic rule allows comparing the two directly.
 *
 * @param rule Filtering rule text
 *
 * @returns True for cosmetic rules
 */
const isCosmeticRule = (rule: string): boolean => /#@?[$?%]{0,2}#/.test(rule);

/**
 * Page Object for AdGuard Filtering Log Page
 * Handles all interactions with the filtering-log.html page
 */
export class BlockerFilteringLogPage {
    private readonly page: Page;

    public readonly refreshButton: Locator;

    public readonly allPartyFilter: Locator;

    public readonly firstPartyFilter: Locator;

    public readonly thirdPartyFilter: Locator;

    public readonly regularFilter: Locator;

    public readonly allowedFilter: Locator;

    public readonly blockedFilter: Locator;

    public readonly modifiedFilter: Locator;

    public readonly userRulesFilter: Locator;

    public readonly htmlFilter: Locator;

    public readonly cssFilter: Locator;

    public readonly jsFilter: Locator;

    public readonly xhrFilter: Locator;

    public readonly imgFilter: Locator;

    public readonly mediaFilter: Locator;

    public readonly otherFilter: Locator;

    public readonly logTable: Locator;

    public readonly emptyStateMessage: Locator;

    public readonly tabsSelectorInput: Locator;

    public readonly tabsSelectorButton: Locator;

    public readonly eventsSearchInput: Locator;

    public readonly logRowLocator = '[role="row"].tr--tbody';

    public readonly clearLogButtonLocator = 'button.actions__clear';

    public readonly requestModalViewLocator = '.request-modal__view';

    public readonly requestModalBlockLocator = '.request-modal__block';

    public readonly requestModalUnblockLocator = '.request-modal__unblock';

    public readonly requestModalButtonLocator = 'button.request-modal__button';

    public readonly openInNewTabButtonText = 'Open in new tab';

    public readonly requestRuleTextareaLocator = 'textarea.request-modal__rule-text';

    public readonly ruleOptionsLocator = '.checkbox-wrapper';

    public readonly requestModalCloseButtonLocator = '.ReactModal__Content button[aria-label="Close"]';

    public readonly blockButtonText = 'Block';

    public readonly unblockButtonText = 'Unblock';

    public readonly blockAgainButtonText = 'Block again';

    public readonly deleteRuleButtonText = 'Delete rule';

    public readonly addRuleButtonText = 'Add';

    public readonly previewButtonText = 'Preview';

    public readonly beautifyButtonText = 'Beautify';

    public readonly backToRequestButtonText = 'Back to request';

    public readonly requestModalControlsLocator = '.request-modal__controls';

    public readonly previewTextLocator = 'div.request-modal__text pre code';

    public readonly previewImageLocator = 'img.request-image';

    public readonly preserveLogCheckboxLocator = 'input#preserveLog';

    public readonly preserveLogModalTitleText = 'Preserve log?';

    public readonly preserveLogModalConfirmText = 'Yes, preserve';

    public readonly preserveLogModalCancelText = 'Cancel';

    public readonly preserveLogModalCloseLocator = 'button[title="Close"]:visible';

    public readonly preserveLogDontShowAgainCheckboxLocator = 'input#preserve_log';

    public readonly preserveLogDontShowAgainLabelLocator = 'label[for="preserve_log"]';

    public readonly tabsSelectorListboxLocator = '#tabs-selector-listbox';

    public readonly tabsSelectorInputLocator = '#tabs-selector-input';

    public readonly tabsSelectorButtonLocator = '.search__btn';

    public readonly eventsSearchInputLocator = '.actions__search .search__input';

    public readonly logTableLocator = '[role="table"]';

    public readonly optionLocator = '[role="option"]';

    public readonly refreshButtonText = 'Refresh';

    public readonly allPartyFilterText = 'All';

    public readonly firstPartyFilterText = '1P';

    public readonly thirdPartyFilterText = '3P';

    public readonly regularFilterText = 'Regular';

    public readonly allowedFilterText = 'Allowed';

    public readonly blockedFilterText = 'Blocked';

    public readonly modifiedFilterText = 'Modified';

    public readonly userRulesFilterText = 'User rules';

    public readonly htmlFilterText = 'HTML';

    public readonly cssFilterText = 'CSS';

    public readonly jsFilterText = 'JS';

    public readonly xhrFilterText = 'XHR';

    public readonly imgFilterText = 'Img';

    public readonly imgFilterTagId = 'image';

    public readonly mediaFilterText = 'Media';

    public readonly otherFilterText = 'Other';

    public readonly modifiedTagLocator = 'button[role="radio"].tag--modified';

    public readonly modifiedTagCheckedLocator = 'button[role="radio"].tag--modified[aria-checked="true"]';

    public readonly logListLocator = '.filtering-log__inner .list';

    public readonly rowCellLocator = '[role="cell"].td';

    public readonly requestInfoLocator = '.request-modal__view .request-info';

    public readonly requestInfoKeyLocator = '.request-info__key';

    public readonly requestInfoValueLocator = '.request-info__value';

    public readonly requestInfoTextActionsLocator = '.request-modal__text-actions';

    public readonly textCollapserShortLocator = '.text-collapser__text-short';

    public readonly copyToClipboardLocator = '.copy-to-clipboard';

    public readonly copiedTooltipLocator = '#root-portal .tooltip--on';

    public readonly copiedTooltipText = 'Copied';

    public readonly showFullUrlButtonText = 'Show full URL';

    public readonly hideFullUrlButtonText = 'Hide full URL';

    public readonly showFullRuleButtonText = 'Show full rule';

    public readonly hideFullRuleButtonText = 'Hide full rule';

    public readonly requestUrlInfoTitle = 'URL';

    public readonly requestTypeInfoTitle = 'Type';

    public readonly requestSourceInfoTitle = 'Source';

    public readonly requestFilterInfoTitle = 'Filter';

    public readonly requestElementInfoTitle = 'Element';

    public readonly ruleInfoTitle = /^(Applied|Assumed) rule/i;

    private readonly urlCellIndex = 1;

    private readonly typeCellIndex = 2;

    private readonly ruleCellIndex = 3;

    private readonly thirdPartyIndicatorLocator = THIRD_PARTY_INDICATOR_LOCATOR;

    constructor(page: Page) {
        this.page = page;

        this.refreshButton = page.getByRole('button', { name: this.refreshButtonText, exact: true });
        this.tabsSelectorInput = page.locator(this.tabsSelectorInputLocator);
        this.tabsSelectorButton = page.locator(this.tabsSelectorButtonLocator);
        this.eventsSearchInput = page.locator(this.eventsSearchInputLocator);

        this.allPartyFilter = page.getByText(this.allPartyFilterText, { exact: true }).first();
        this.firstPartyFilter = page.getByText(this.firstPartyFilterText, { exact: true });
        this.thirdPartyFilter = page.getByText(this.thirdPartyFilterText, { exact: true });

        this.regularFilter = page.getByText(this.regularFilterText, { exact: true });
        this.allowedFilter = page.getByText(this.allowedFilterText, { exact: true });
        this.blockedFilter = page.getByText(this.blockedFilterText, { exact: true });
        this.modifiedFilter = page.getByText(this.modifiedFilterText, { exact: true });
        this.userRulesFilter = page.getByText(this.userRulesFilterText, { exact: true });

        this.htmlFilter = page.getByText(this.htmlFilterText, { exact: true });
        this.cssFilter = page.getByText(this.cssFilterText, { exact: true });
        this.jsFilter = page.getByText(this.jsFilterText, { exact: true });
        this.xhrFilter = page.getByText(this.xhrFilterText, { exact: true });
        this.imgFilter = page.getByText(this.imgFilterText, { exact: true });
        this.mediaFilter = page.getByText(this.mediaFilterText, { exact: true });
        this.otherFilter = page.getByText(this.otherFilterText, { exact: true });

        this.logTable = page.locator(this.logTableLocator);
        // The empty state is one composed sentence - "Nothing found. Disable filters
        // or reload the page to view log records" - with the actions as nested
        // buttons, so an exact `Nothing found` match never hits it and the check
        // silently reported "not empty" for an empty log.
        this.emptyStateMessage = page.getByText(/Nothing found\. Disable filters/).first();
    }

    async isLoaded(): Promise<boolean> {
        try {
            await this.refreshButton.waitFor({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }

    async close(): Promise<void> {
        await this.page.close();
    }

    getPage(): Page {
        return this.page;
    }

    async bringToFront(): Promise<void> {
        await this.page.bringToFront();
    }

    async refresh(): Promise<void> {
        await clickForTarget(this.refreshButton);
    }

    /**
     * Type the text into the events search field of the filtering log.
     *
     * @param value Text to search for
     */
    async fillEventsSearch(value: string): Promise<void> {
        await this.eventsSearchInput.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await this.eventsSearchInput.fill(value);
        await sleep(WAIT_TOGGLE_MS);
    }

    /**
     * Click the Preserve log checkbox. The first click opens the confirmation modal.
     */
    async clickPreserveLog(): Promise<void> {
        await this.page.locator(this.preserveLogCheckboxLocator).click({ force: true });
    }

    /**
     * Check whether the Preserve log checkbox is checked.
     *
     * @returns True when Preserve log is enabled
     */
    async isPreserveLogEnabled(): Promise<boolean> {
        return this.page.locator(this.preserveLogCheckboxLocator).isChecked();
    }

    /**
     * Wait until the Preserve log confirmation modal is shown.
     */
    async waitForPreserveLogModalVisible(): Promise<void> {
        await this.page.getByText(this.preserveLogModalTitleText, { exact: true })
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Check whether the Preserve log confirmation modal is shown.
     *
     * @returns True when the modal is visible
     */
    async isPreserveLogModalVisible(): Promise<boolean> {
        return this.page.getByText(this.preserveLogModalTitleText, { exact: true }).isVisible();
    }

    /**
     * Check whether the confirm button of the Preserve log modal is shown.
     *
     * @returns True when the confirm button is visible
     */
    async isPreserveLogConfirmButtonVisible(): Promise<boolean> {
        return this.page.getByRole('button', { name: this.preserveLogModalConfirmText, exact: true }).isVisible();
    }

    /**
     * Check whether the cancel button of the Preserve log modal is shown.
     *
     * @returns True when the cancel button is visible
     */
    async isPreserveLogCancelButtonVisible(): Promise<boolean> {
        return this.page.getByRole('button', { name: this.preserveLogModalCancelText, exact: true }).isVisible();
    }

    /**
     * Click the cancel button in the Preserve log modal and wait until it closes.
     */
    async cancelPreserveLogModal(): Promise<void> {
        await this.page.getByRole('button', { name: this.preserveLogModalCancelText, exact: true }).click();
        await waitForHidden(this.page.getByText(this.preserveLogModalTitleText, { exact: true }), WAIT_LONG_MS);
    }

    /**
     * Close the Preserve log modal via the X button and wait until it closes.
     */
    async closePreserveLogModal(): Promise<void> {
        await this.page.locator(this.preserveLogModalCloseLocator).click();
        await waitForHidden(this.page.getByText(this.preserveLogModalTitleText, { exact: true }), WAIT_LONG_MS);
    }

    /**
     * Check the "Don't show again" checkbox in the Preserve log modal.
     * The checkbox input is visually hidden (clipped), so the label is clicked instead.
     */
    async checkPreserveLogDontShowAgain(): Promise<void> {
        await this.page.locator(this.preserveLogDontShowAgainLabelLocator).click();
    }

    /**
     * Check whether the "Don't show again" checkbox in the Preserve log modal is checked.
     *
     * @returns True when the checkbox is checked
     */
    async isPreserveLogDontShowAgainChecked(): Promise<boolean> {
        return this.page.locator(this.preserveLogDontShowAgainCheckboxLocator).isChecked();
    }

    /**
     * Click the confirm button in the Preserve log modal and wait until it closes.
     */
    async confirmPreserveLogModal(): Promise<void> {
        await this.page.getByRole('button', { name: this.preserveLogModalConfirmText, exact: true }).click();
        await waitForHidden(this.page.getByText(this.preserveLogModalTitleText, { exact: true }), WAIT_LONG_MS);
    }

    async isEmptyState(): Promise<boolean> {
        return this.emptyStateMessage.isVisible();
    }

    async getLogEntryCount(): Promise<number> {
        const isEmptyStateVisible = await this.isEmptyState();
        if (isEmptyStateVisible) {
            return 0;
        }

        const rows = await this.page.locator(this.logRowLocator).count();
        return rows;
    }

    /**
     * Wait until the log has at least one entry.
     *
     * @param timeout Total waiting time
     *
     * @returns Number of log entries
     */
    async waitForLogEntries(timeout = WAIT_EXTRA_LONG_MS): Promise<number> {
        const deadline = Date.now() + timeout;
        let count = await this.getLogEntryCount();

        while (count === 0 && Date.now() < deadline) {
            await sleep(WAIT_STANDARD_MS);
            count = await this.getLogEntryCount();
        }

        return count;
    }

    /**
     * Get the number of requests displayed for the current filters and search.
     * The number is read from the ARIA row count of the virtualized table, so it
     * includes the rows outside the rendered window.
     *
     * @returns Number of displayed requests
     */
    async getDisplayedRequestCount(): Promise<number> {
        const table = this.page.locator(this.logTableLocator);

        if (await table.count() === 0) {
            return 0;
        }

        const rowCount = await table.getAttribute('aria-rowcount');
        return rowCount ? Math.max(Number(rowCount) - 1, 0) : 0;
    }

    /**
     * Get the URLs of all requests displayed for the current filters and search.
     * The table is virtualized, so the list is scrolled through and the URLs of
     * all rendered rows are collected.
     *
     * @returns Request URLs in the row order
     */
    async getDisplayedRequestUrls(): Promise<string[]> {
        const urls = new Map<number, string>();

        await this.scanRows(this.urlCellIndex, (row) => {
            urls.set(row.index, row.text);
            return false;
        });

        return [...urls.entries()]
            .sort(([firstIndex], [secondIndex]) => firstIndex - secondIndex)
            .map(([, url]) => url);
    }

    /**
     * Get the types of all requests displayed for the current filters and search.
     * The table is virtualized, so the list is scrolled through and the types of
     * all rendered rows are collected.
     *
     * @returns Request types in the row order
     */
    async getDisplayedRequestTypes(): Promise<string[]> {
        const types = new Map<number, string>();

        await this.scanRows(this.typeCellIndex, (row) => {
            types.set(row.index, row.text);
            return false;
        });

        return [...types.entries()]
            .sort(([firstIndex], [secondIndex]) => firstIndex - secondIndex)
            .map(([, type]) => type);
    }

    /**
     * Wait until the current filters and search leave no requests in the log.
     *
     * @param timeout Total waiting time
     *
     * @returns True when no requests are displayed
     */
    async waitForNoDisplayedRequests(timeout = WAIT_LONG_MS): Promise<boolean> {
        const deadline = Date.now() + timeout;
        let count = await this.getDisplayedRequestCount();

        while (count > 0 && Date.now() < deadline) {
            await sleep(WAIT_SHORT_MS);
            count = await this.getDisplayedRequestCount();
        }

        return count === 0;
    }

    /**
     * Wait until the rows displayed for the current filters match the predicate.
     *
     * @param predicate Called for the rows displayed at the moment
     * @param timeout Total waiting time
     *
     * @returns Rows displayed when the predicate matched
     */
    async waitForDisplayedRows(
        predicate: (rows: FilteringLogRowInfo[]) => boolean,
        timeout = WAIT_EXTRA_LONG_MS,
    ): Promise<FilteringLogRowInfo[]> {
        const deadline = Date.now() + timeout;
        let rows = await this.scanRowInfos();

        while (!predicate(rows) && Date.now() < deadline) {
            await sleep(WAIT_STANDARD_MS);
            rows = await this.scanRowInfos();
        }

        return rows;
    }

    /**
     * Wait until the rows displayed for the current filters differ from the given
     * URLs and stay the same between two consecutive scans.
     * The filtering log re-renders the virtualized list asynchronously after a filter
     * tag is clicked, so a scan started right after the click can still return the
     * previous view.
     *
     * @param previousUrls Request URLs of the previous view
     * @param timeout Total waiting time
     *
     * @returns Rows displayed when the view changed and settled
     */
    async waitForRowsChanged(
        previousUrls: string[],
        timeout = WAIT_EXTRA_LONG_MS,
    ): Promise<FilteringLogRowInfo[]> {
        const previousKey = getRowUrlsKey(previousUrls);
        const deadline = Date.now() + timeout;
        let rows = await this.scanRowInfos();

        while (Date.now() < deadline) {
            const key = getRowUrlsKey(rows.map((row) => row.url));

            if (key !== previousKey) {
                const nextRows = await this.scanRowInfos();

                if (getRowUrlsKey(nextRows.map((row) => row.url)) === key) {
                    return nextRows;
                }

                rows = nextRows;
            } else {
                await sleep(WAIT_STANDARD_MS);
                rows = await this.scanRowInfos();
            }
        }

        return rows;
    }

    /**
     * Select a tag of the filtering log filters and wait until it is selected.
     *
     * @param title Tag title (e.g. "1P", "Regular", "User rules")
     * @param group Accessible name of the tag group, required when the title is not unique (e.g. "All")
     */
    async selectFilterTag(title: string, group?: string): Promise<void> {
        const selector = getFilterTagSelector(title, group);
        await clickForTarget(this.page.locator(selector));
        await this.page
            .locator(`${selector}[aria-checked="true"]`)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await sleep(WAIT_TOGGLE_MS);
    }

    /**
     * Check whether a tag of the filtering log filters is selected.
     *
     * @param title Tag title (e.g. "1P", "Regular", "User rules")
     * @param group Accessible name of the tag group, required when the title is not unique (e.g. "All")
     *
     * @returns True when the tag is selected
     */
    async isFilterTagSelected(title: string, group?: string): Promise<boolean> {
        const tag = this.page.locator(getFilterTagSelector(title, group));
        const ariaChecked = await tag.getAttribute('aria-checked');
        return ariaChecked === 'true';
    }

    /**
     * Click the Clear log button (trash icon in actions)
     */
    async clearLog(): Promise<void> {
        await this.page.locator(this.clearLogButtonLocator).click();
    }

    /**
     * Click the request details row that contains the given URL fragment and
     * wait until the request details modal is shown.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     */
    async openRequestDetailsByUrl(urlPart: string): Promise<void> {
        const row = this.page.locator(this.logRowLocator).filter({ hasText: urlPart }).first();
        await row.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await clickForTarget(row);
        await this.page.locator(this.requestModalViewLocator).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Filter the log by modified requests and wait until the Modified tag is
     * selected.
     */
    async selectModifiedFilter(): Promise<void> {
        const modifiedTag = this.page.locator(this.modifiedTagLocator);
        await modifiedTag.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await clickForTarget(modifiedTag);
        await this.page.locator(this.modifiedTagCheckedLocator)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await sleep(WAIT_TOGGLE_MS);
    }

    /**
     * Select an event type filter and wait until its tag is checked. A plain
     * click leaves only the requests of the selected type in the log.
     *
     * @param tagId Class suffix of the filter tag (e.g. "html", "java_script")
     */
    async selectEventTypeFilter(tagId: string): Promise<void> {
        const tag = this.page.locator(`button[role="radio"].tag--${tagId}`);
        await tag.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await clickForTarget(tag);
        await this.page.locator(`button[role="radio"].tag--${tagId}[aria-checked="true"]`)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        await sleep(WAIT_TOGGLE_MS);
    }

    /**
     * Wait until the log shows a row whose URL is longer than the given length.
     * The log keeps receiving requests while it is open, so it is refreshed
     * while waiting; Refresh reloads the source page, so the log is filled again
     * from the reloaded page.
     *
     * @param minLength Minimal URL length
     * @param timeout Total waiting time
     *
     * @returns Id and URL of the row that was found
     */
    async waitForRowWithLongUrl(minLength: number, timeout = WAIT_EXTENSION_LOAD_MS): Promise<FilteringLogRow> {
        return this.waitForRowWithLongText(this.urlCellIndex, minLength, timeout);
    }

    /**
     * Wait until the log shows a row with a cosmetic rule (element hiding,
     * scriptlet or CSS injection) longer than the given length. The log keeps
     * receiving requests while it is open, so it is refreshed while waiting;
     * Refresh reloads the source page, so the log is filled again from the
     * reloaded page.
     *
     * @param minLength Minimal rule length
     * @param timeout Total waiting time
     *
     * @returns Id and rule of the row that was found
     */
    async waitForRowWithLongCosmeticRule(
        minLength: number,
        timeout = WAIT_EXTENSION_LOAD_MS,
    ): Promise<FilteringLogRow> {
        return this.waitForRowWithLongText(this.ruleCellIndex, minLength, timeout, isCosmeticRule);
    }

    /**
     * Open the request details of the event with the given id and wait until the
     * modal is shown for it.
     *
     * The row is addressed by its event id and not by its position: the log is
     * refetched every 300 ms and an event changes its filtering status when the
     * rule and the declarative rule data arrive, so the event at a given position
     * can be replaced by another one at any moment.
     *
     * @param id Event id of the row (the row's id attribute)
     */
    async openRequestDetailsById(id: string): Promise<void> {
        const row = await this.waitForRowVisible(id);
        await clickForTarget(row);
        await this.page.locator(this.requestModalViewLocator).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        // The selected event is the one the details are built from; the product
        // marks exactly that row as active, so this proves the modal belongs to
        // the row the test read the request data from.
        await this.page.locator(`${this.logRowLocator}[id="${id}"].tr--active`)
            .waitFor({ state: 'attached', timeout: WAIT_LONG_MS });
    }

    /**
     * Open the request details of the first displayed row with the given
     * filtering status and return that row.
     *
     * The row is addressed by its event id: the log is refetched continuously and
     * the virtualized list replaces its rendered window, so the status of the row
     * at a given position can change. White rows are regular requests, yellow ones
     * are filtered requests and red ones are blocked requests.
     *
     * @param status Filtering status of the row: "regular" for a white request,
     * "modified" for a yellow one, "blocked" for a red one
     * @param timeout Total waiting time for a row with the status to be displayed
     *
     * @returns Data of the row whose details were opened
     *
     * @throws {Error} When no row with the status is displayed within the timeout
     */
    async openRequestDetailsByStatus(
        status: FilteringLogRowStatus,
        timeout = WAIT_EXTENSION_LOAD_MS,
    ): Promise<FilteringLogRowInfo> {
        const deadline = Date.now() + timeout;

        for (;;) {
            const found = await this.findFirstRowWithStatus(status);

            if (found) {
                await this.openRequestDetailsById(found.id);
                return found.info;
            }

            if (Date.now() >= deadline) {
                const displayed = await this.scanRowInfos();
                const statuses = [...new Set(displayed.map((row) => row.status))];
                throw new Error(
                    `No ${status} request is displayed in the filtering log within ${timeout}ms; `
                    + `the displayed statuses are: ${statuses.join(', ') || 'none'}`,
                );
            }

            await sleep(WAIT_STANDARD_MS);
        }
    }

    /**
     * Wait until the row of the given event is rendered and visible.
     *
     * Finding the row and waiting for it to be visible cannot be done in one
     * pass: the log is refetched continuously and the virtualized list replaces
     * its rendered window, so a row that was rendered a moment ago can be gone
     * when the click needs it. Every attempt walks the list again; the deadline is
     * checked between the attempts.
     *
     * @param id Event id of the row
     *
     * @returns Locator of the visible row
     *
     * @throws {Error} When the row is not rendered within the budget
     */
    private async waitForRowVisible(id: string): Promise<Locator> {
        const deadline = Date.now() + WAIT_EXTENSION_LOAD_MS;
        const row = this.getRow(id);

        for (;;) {
            if (Date.now() >= deadline) {
                throw new Error(
                    `The filtering log row of event ${id} was not rendered within `
                    + `${WAIT_EXTENSION_LOAD_MS}ms`,
                );
            }

            await this.ensureRowRendered(id);

            try {
                await row.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
                return row;
            } catch {
                logger.warn(`[ext.BlockerFilteringLogPage.waitForRowVisible]: The filtering log row of event ${id} is not rendered anymore, looking for it again`);
                await sleep(WAIT_STANDARD_MS);
            }
        }
    }

    /**
     * Get the texts of all values of a request details section. The whole text
     * is kept in the DOM even when the section is collapsed, and a rule section
     * renders a separate value for each applied rule.
     *
     * @param title Section title (e.g. "URL")
     *
     * @returns Section value texts in the DOM order
     */
    async getRequestInfoTexts(title: string): Promise<string[]> {
        const section = this.getRequestInfo(title);
        const values = await section.locator(this.copyToClipboardLocator).allTextContents();

        if (values.length > 0) {
            return values.map((text) => text.trim());
        }

        const fallback = await section.locator(this.requestInfoValueLocator).allTextContents();
        return fallback.map((text) => text.trim());
    }

    /**
     * Get the text of a request details section.
     *
     * @param title Section title (e.g. "URL")
     *
     * @returns Text of the first section value
     */
    async getRequestInfoText(title: string): Promise<string> {
        const [text] = await this.getRequestInfoTexts(title);
        return text ?? '';
    }

    /**
     * Get the titles of the attribute sections of the request details.
     *
     * The product renders a section only when the request has a value for it, so
     * the titles are exactly the attributes the details show. A title may end with
     * a colon in the product locale ("Element:"), so the trailing colon is dropped
     * and a title compares equal to the locale string.
     *
     * @returns Section titles in the document order (e.g. "URL", "Type", "Source")
     */
    async getRequestInfoTitles(): Promise<string[]> {
        const titles = await this.page
            .locator(`${this.requestModalViewLocator} ${this.requestInfoKeyLocator}`)
            .allTextContents();

        return titles.map((title) => title.trim().replace(/:$/, ''));
    }

    /**
     * Get the texts of all values of the rule section of the request details.
     * A section renders a separate value for each applied rule.
     *
     * @returns Rule texts in the DOM order
     */
    async getRuleInfoTexts(): Promise<string[]> {
        const section = this.getRuleInfo();
        const values = await section.locator(this.copyToClipboardLocator).allTextContents();

        if (values.length > 0) {
            return values.map((text) => text.trim());
        }

        const fallback = await section.locator(this.requestInfoValueLocator).allTextContents();
        return fallback.map((text) => text.trim());
    }

    /**
     * Get the text of the rule section of the request details.
     *
     * @returns Text of the first rule value
     */
    async getRuleInfoText(): Promise<string> {
        const [text] = await this.getRuleInfoTexts();
        return text ?? '';
    }

    /**
     * Check whether the rule of the request details is collapsed into the short
     * version.
     *
     * @returns True when the short version of the rule is rendered
     */
    async isRuleInfoCollapsed(): Promise<boolean> {
        return (await this.getRuleInfo().locator(this.textCollapserShortLocator).count()) > 0;
    }

    /**
     * Wait until the rule section shows the button with the given text
     * (e.g. "Show full rule").
     *
     * @param buttonText Exact text of the button
     * @param timeout Total waiting time
     *
     * @returns True when the button became visible
     */
    async isRuleInfoButtonVisible(buttonText: string, timeout = WAIT_LONG_MS): Promise<boolean> {
        try {
            await this.getRuleInfoButton(buttonText).waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Click the button with the given text in the rule section
     * (e.g. "Show full rule").
     *
     * @param buttonText Exact text of the button
     */
    async clickRuleInfoButton(buttonText: string): Promise<void> {
        await clickForTarget(this.getRuleInfoButton(buttonText));
    }

    /**
     * Check whether the text of a request details section is collapsed into the
     * short version.
     *
     * @param title Section title (e.g. "URL")
     *
     * @returns True when the short version of the text is rendered
     */
    async isRequestInfoCollapsed(title: string): Promise<boolean> {
        return (await this.getRequestInfo(title).locator(this.textCollapserShortLocator).count()) > 0;
    }

    /**
     * Wait until the request details section shows the button with the given
     * text (e.g. "Show full URL").
     *
     * @param title Section title (e.g. "URL")
     * @param buttonText Exact text of the button
     * @param timeout Total waiting time
     *
     * @returns True when the button became visible
     */
    async isRequestInfoButtonVisible(
        title: string,
        buttonText: string,
        timeout = WAIT_LONG_MS,
    ): Promise<boolean> {
        try {
            await this.getRequestInfoButton(title, buttonText).waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Click the button with the given text in a request details section
     * (e.g. "Show full URL").
     *
     * @param title Section title (e.g. "URL")
     * @param buttonText Exact text of the button
     */
    async clickRequestInfoButton(title: string, buttonText: string): Promise<void> {
        await clickForTarget(this.getRequestInfoButton(title, buttonText));
    }

    /**
     * Click the text of a request details section to copy it to the clipboard.
     *
     * @param title Section title (e.g. "URL")
     */
    async clickRequestInfoCopyButton(title: string): Promise<void> {
        await clickForTarget(this.getRequestInfo(title).locator(this.copyToClipboardLocator).first());
    }

    /**
     * Check whether the request details show the "Open in new tab" button.
     *
     * @param timeout Total waiting time
     *
     * @returns True when the button became visible
     */
    async isOpenInNewTabButtonVisible(timeout = WAIT_LONG_MS): Promise<boolean> {
        try {
            await this.getOpenInNewTabButton().waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Click the "Open in new tab" button and return the page opened for the
     * request URL. The page belongs to the browser context, not to this page.
     *
     * @param timeout Total waiting time
     *
     * @returns The page that was opened for the request URL
     */
    async openRequestInNewTab(timeout = WAIT_LONG_MS): Promise<Page> {
        if (isFirefox) {
            // Playwright Firefox neither reports such a window through the context
            // "page" event (it only appears in `context.pages()`) nor finishes a
            // Playwright click on the button (the click then opens a second window), so
            // the page list is polled and the click is dispatched natively.
            const browserContext = this.page.context();
            const knownPages = new Set(browserContext.pages());

            await this.getOpenInNewTabButton().evaluate((button: HTMLElement) => button.click());

            const deadline = Date.now() + timeout;
            for (;;) {
                const opened = browserContext.pages().find(
                    (page) => !knownPages.has(page) && page.url() !== 'about:blank',
                );

                if (opened) {
                    logger.info(`[ext.BlockerFilteringLogPage.openRequestInNewTab]: The request was opened in a new tab: ${opened.url()}`);
                    return opened;
                }

                if (Date.now() >= deadline) {
                    throw new Error(`Opening the request in a new tab created no new page within ${timeout}ms`);
                }

                await sleep(WAIT_SHORT_MS);
            }
        } else {
            const newPagePromise = this.page.context().waitForEvent('page', { timeout });
            await this.getOpenInNewTabButton().click();
            const newPage = await newPagePromise;
            await newPage.waitForURL((url) => url.href !== 'about:blank', { timeout });
            logger.info(`[ext.BlockerFilteringLogPage.openRequestInNewTab]: The request was opened in a new tab: ${newPage.url()}`);
            return newPage;
        }
    }

    /**
     * Wait until the "Copied" tooltip is shown after a text has been copied.
     *
     * @returns Text of the shown tooltip
     */
    async waitForCopiedTooltip(): Promise<string> {
        const tooltip = this.page.locator(this.copiedTooltipLocator);
        await tooltip.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        return (await tooltip.textContent()) ?? '';
    }

    /**
     * Get the applied/assumed rule section of the request details.
     *
     * The modal renders several sections whose title contains "rule": "Applied
     * rules", "Assumed rules", "Original rules" and "DNR rule". The section built
     * from the event rule text is the applied/assumed one, and where both it and
     * the applied DNR rules are shown, the applied/assumed section comes first in
     * the document order.
     *
     * @returns Locator of the rule section
     */
    private getRuleInfo(): Locator {
        return this.page.locator(this.requestInfoLocator)
            .filter({ has: this.page.locator(this.requestInfoKeyLocator, { hasText: this.ruleInfoTitle }) })
            .first();
    }

    /**
     * Get the button with the given text in the rule section.
     *
     * @param buttonText Exact text of the button
     *
     * @returns Locator of the button
     */
    private getRuleInfoButton(buttonText: string): Locator {
        return this.getRuleInfo()
            .locator(this.requestInfoTextActionsLocator)
            .getByRole('button', { name: buttonText, exact: true });
    }

    /**
     * Get the locator of the log row of the given event.
     *
     * @param id Event id of the row
     *
     * @returns Locator of the row
     */
    private getRow(id: string): Locator {
        return this.page.locator(`${this.logRowLocator}[id="${id}"]`);
    }

    /**
     * Get the row of the given event, scrolling the virtualized list until the
     * row is rendered.
     *
     * @param id Event id of the row
     *
     * @returns Locator of the row
     */
    private async ensureRowRendered(id: string): Promise<Locator> {
        const row = this.getRow(id);

        if (await row.count() === 0) {
            await this.walkRenderedRows(
                () => this.getRenderedRowIds(),
                (rendered) => rendered.id === id,
            );
        }

        return row;
    }

    /**
     * Get the ids of the rendered log rows.
     *
     * @returns Row indexes in the whole log and the event ids of the rows
     */
    private async getRenderedRowIds(): Promise<Array<{ index: number; id: string }>> {
        return this.page.locator(this.logRowLocator).evaluateAll(
            (rows, offset) => rows.map((row) => ({
                index: Number(row.getAttribute('aria-rowindex')) - offset,
                id: row.id,
            })),
            LOG_ROW_INDEX_OFFSET,
        );
    }

    /**
     * Get the rendered log rows with the id of the event and the text of one of
     * their cells.
     *
     * @param cellIndex Zero-based cell index in a row
     *
     * @returns Row indexes in the whole log, event ids and cell texts
     */
    private async getRenderedRows(
        cellIndex: number,
    ): Promise<Array<{ id: string; index: number; text: string }>> {
        return this.page.locator(this.logRowLocator).evaluateAll(
            (rows, params) => rows.map((row) => {
                const cell = row.querySelectorAll(params.cellLocator)[params.cellIndex];
                return {
                    id: row.id,
                    index: Number(row.getAttribute('aria-rowindex')) - params.rowIndexOffset,
                    text: (cell?.textContent ?? '').trim(),
                };
            }),
            {
                cellIndex,
                cellLocator: this.rowCellLocator,
                rowIndexOffset: LOG_ROW_INDEX_OFFSET,
            },
        );
    }

    /**
     * Get the rendered log rows with the id of the event and their request data
     * and filtering status.
     *
     * @returns Row indexes in the whole log, event ids and their data
     */
    private async getRenderedRowInfos(): Promise<Array<{ id: string; index: number; info: FilteringLogRowInfo }>> {
        return this.page.locator(this.logRowLocator).evaluateAll(
            (rows, params) => rows.map((row) => {
                const cells = row.querySelectorAll(params.cellLocator);
                const cellText = (cellIndex: number) => (cells[cellIndex]?.textContent ?? '').trim();
                const rowClasses = (row.getAttribute('class') ?? '').split(/\s+/);
                const status = params.statusClasses.find(({ className }) => rowClasses.includes(className))?.status
                    ?? 'regular';

                return {
                    id: row.id,
                    index: Number(row.getAttribute('aria-rowindex')) - params.rowIndexOffset,
                    info: {
                        url: cellText(params.urlCellIndex),
                        rule: cellText(params.ruleCellIndex),
                        isThirdParty: row.querySelector(params.thirdPartyIndicatorLocator) !== null,
                        status,
                    },
                };
            }),
            {
                cellLocator: this.rowCellLocator,
                thirdPartyIndicatorLocator: this.thirdPartyIndicatorLocator,
                urlCellIndex: this.urlCellIndex,
                ruleCellIndex: this.ruleCellIndex,
                rowIndexOffset: LOG_ROW_INDEX_OFFSET,
                statusClasses: ROW_STATUS_CLASSES,
            },
        );
    }

    /**
     * Walk through the whole virtualized list and pass every rendered row to the
     * visitor. The list renders only the rows of the visible window, so it is
     * scrolled through from the top to the bottom.
     *
     * @param readRows Reads the rows of the rendered window
     * @param visitor Called for every rendered row, returns true to stop the walk
     */
    private async walkRenderedRows<Row extends { index: number }>(
        readRows: () => Promise<Row[]>,
        visitor: (row: Row) => boolean,
    ): Promise<void> {
        const list = this.page.locator(this.logListLocator);
        await list.evaluate((element) => {
            element.scrollTo(0, 0);
        });
        await sleep(WAIT_SHORT_MS);

        let offset = 0;

        for (;;) {
            const rows = await readRows();

            if (rows.some((row) => visitor(row))) {
                return;
            }

            const nextOffset = await list.evaluate((element, currentOffset) => {
                const maxOffset = element.scrollHeight - element.clientHeight;
                const target = Math.min(currentOffset + element.clientHeight, maxOffset);
                element.scrollTo(0, target);
                return target;
            }, offset);
            await sleep(WAIT_SHORT_MS);

            if (nextOffset === offset) {
                return;
            }

            offset = nextOffset;
        }
    }

    /**
     * Walk through the whole virtualized list and pass every rendered row with
     * the text of one of its cells to the visitor.
     *
     * @param cellIndex Zero-based cell index in a row
     * @param visitor Called for every rendered row, returns true to stop the walk
     */
    private async scanRows(
        cellIndex: number,
        visitor: (row: { id: string; index: number; text: string }) => boolean,
    ): Promise<void> {
        await this.walkRenderedRows(
            () => this.getRenderedRows(cellIndex),
            (row) => visitor(row),
        );
    }

    /**
     * Collect the data of all rows of the log, walking through the virtualized list.
     * The walk is repeated until the collected rows match the filtered row count of
     * the table, because the list is re-rendered when filters change or new requests
     * arrive and a single walk can then return only a part of the rows.
     *
     * @returns Row data in the log order
     */
    private async scanRowInfos(): Promise<FilteringLogRowInfo[]> {
        const deadline = Date.now() + WAIT_EXTRA_LONG_MS;
        let rows: FilteringLogRowInfo[] = [];

        for (;;) {
            const expectedCount = await this.getDisplayedRequestCount();
            const collected = new Map<number, FilteringLogRowInfo>();

            await this.walkRenderedRows(
                () => this.getRenderedRowInfos(),
                (row) => {
                    collected.set(row.index, row.info);
                    return false;
                },
            );

            rows = [...collected.entries()]
                .sort(([firstIndex], [secondIndex]) => firstIndex - secondIndex)
                .map(([, info]) => info);

            if (rows.length === expectedCount && expectedCount === await this.getDisplayedRequestCount()) {
                return rows;
            }

            if (Date.now() >= deadline) {
                return rows;
            }

            await sleep(WAIT_SHORT_MS);
        }
    }

    /**
     * Find the first row of the log with the given filtering status, walking the
     * virtualized list from the top.
     *
     * @param status Filtering status of the row
     *
     * @returns Event id and data of the row, or null when no such row is displayed
     */
    private async findFirstRowWithStatus(
        status: FilteringLogRowStatus,
    ): Promise<{ id: string; info: FilteringLogRowInfo } | null> {
        let found: { id: string; info: FilteringLogRowInfo } | null = null;

        await this.walkRenderedRows(
            () => this.getRenderedRowInfos(),
            (row) => {
                if (row.info.status === status) {
                    found = { id: row.id, info: row.info };
                    return true;
                }

                return false;
            },
        );

        return found;
    }

    /**
     * Find the first rendered row whose cell text is longer than the given
     * length and matches the predicate.
     *
     * @param cellIndex Zero-based cell index in a row
     * @param minLength Minimal cell text length
     * @param predicate Called with the cell text, returns true for a matching row
     *
     * @returns Event id and cell text of the row, or null when no such row exists
     */
    private async findRowWithLongText(
        cellIndex: number,
        minLength: number,
        predicate: (text: string) => boolean,
    ): Promise<FilteringLogRow | null> {
        let found: FilteringLogRow | null = null;

        await this.scanRows(cellIndex, (row) => {
            if (row.text.length > minLength && predicate(row.text)) {
                found = { id: row.id, text: row.text };
                return true;
            }

            return false;
        });

        return found;
    }

    /**
     * Wait until a row cell text is longer than the given length and matches the
     * predicate. The log keeps receiving requests while it is open, so it is
     * refreshed while waiting.
     *
     * @param cellIndex Zero-based cell index in a row
     * @param minLength Minimal text length
     * @param timeout Total waiting time
     * @param predicate Called with the cell text, returns true for a matching row
     *
     * @returns Event id and cell text of the row
     *
     * @throws {Error} When no matching row appeared within the timeout
     */
    private async waitForRowWithLongText(
        cellIndex: number,
        minLength: number,
        timeout: number,
        predicate: (text: string) => boolean = () => true,
    ): Promise<FilteringLogRow> {
        const deadline = Date.now() + timeout;

        for (;;) {
            const found = await this.findRowWithLongText(cellIndex, minLength, predicate);

            if (found) {
                return found;
            }

            if (Date.now() >= deadline) {
                throw new Error(
                    `No filtering log row with a cell longer than ${minLength} characters `
                    + `matching the condition appeared within ${timeout}ms`,
                );
            }

            await sleep(WAIT_STANDARD_MS);
            await this.refresh();
            await this.waitForLogEntries();
            await sleep(WAIT_STANDARD_MS);
        }
    }

    /**
     * Get a request details section by its title.
     *
     * @param title Section title (e.g. "URL")
     *
     * @returns Locator of the matching section
     */
    private getRequestInfo(title: string): Locator {
        return this.page.locator(this.requestInfoLocator)
            .filter({ has: this.page.locator(this.requestInfoKeyLocator, { hasText: title }) })
            .first();
    }

    /**
     * Get the button with the given text in a request details section.
     *
     * @param title Section title (e.g. "URL")
     * @param buttonText Exact text of the button
     *
     * @returns Locator of the button
     */
    private getRequestInfoButton(title: string, buttonText: string): Locator {
        return this.getRequestInfo(title)
            .locator(this.requestInfoTextActionsLocator)
            .getByRole('button', { name: buttonText, exact: true });
    }

    /**
     * Get the "Open in new tab" button of the request details.
     *
     * @returns Locator of the button
     */
    private getOpenInNewTabButton(): Locator {
        return this.page.getByRole('button', { name: this.openInNewTabButtonText, exact: true });
    }

    /**
     * Get a control button of the request details modal by its title. The title
     * of the button is the text it renders and the action it performs.
     *
     * @param buttonText Exact title of the button (e.g. "Block")
     *
     * @returns Locator of the button
     */
    private getRequestModalButton(buttonText: string): Locator {
        return this.page.locator(`${this.requestModalButtonLocator}[title="${buttonText}"]`);
    }

    /**
     * Check whether the Unblock button is shown in the request details modal.
     *
     * @returns True when the Unblock button is visible
     */
    async isUnblockButtonVisible(): Promise<boolean> {
        return this.page.getByRole('button', { name: this.unblockButtonText, exact: true }).isVisible();
    }

    /**
     * Check whether the Block again button is shown in the request details modal.
     *
     * @returns True when the Block again button is visible
     */
    async isBlockAgainButtonVisible(): Promise<boolean> {
        return this.page.getByRole('button', { name: this.blockAgainButtonText, exact: true }).isVisible();
    }

    /**
     * Check whether the Block button is shown in the request details modal. The
     * modal renders it for the requests that are not blocked, e.g. for the
     * requests allowed by an allowlist rule.
     *
     * @param timeout Total waiting time
     *
     * @returns True when the Block button became visible
     */
    async isBlockButtonVisible(timeout = WAIT_LONG_MS): Promise<boolean> {
        try {
            await this.getRequestModalButton(this.blockButtonText).waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Check whether the Delete rule button is shown in the request details modal.
     * The modal replaces the Block button with it when the blocking rule is
     * added to User rules.
     *
     * @returns True when the Delete rule button is visible
     */
    async isDeleteRuleButtonVisible(): Promise<boolean> {
        return this.getRequestModalButton(this.deleteRuleButtonText).isVisible();
    }

    /**
     * Click the Block button in the request details modal and wait until the
     * blocking rule wizard is shown.
     */
    async clickBlockButton(): Promise<void> {
        await clickForTarget(this.getRequestModalButton(this.blockButtonText));
        await this.page.locator(this.requestModalBlockLocator).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Click the Unblock button in the request details modal and wait until the
     * unblocking rule wizard is shown.
     */
    async clickUnblockButton(): Promise<void> {
        await clickForTarget(this.page.getByRole('button', { name: this.unblockButtonText, exact: true }));
        await this.page.locator(this.requestModalUnblockLocator).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Get the unblocking rule text from the request details modal textarea.
     *
     * @returns The rule text that is added to User rules
     */
    async getRequestRuleText(): Promise<string> {
        const textarea = this.page.locator(this.requestRuleTextareaLocator);
        await textarea.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        return textarea.inputValue();
    }

    /**
     * Click the Add button in the request details modal to apply the rule and
     * wait until the Block again button appears.
     */
    async clickAddRuleButton(): Promise<void> {
        await clickForTarget(this.page.getByRole('button', { name: this.addRuleButtonText, exact: true }));
        await this.page.getByRole('button', { name: this.blockAgainButtonText, exact: true })
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Click the Add button in the request details modal to apply the blocking
     * rule and wait until the Block button is replaced by the Delete rule
     * button.
     */
    async clickAddBlockingRuleButton(): Promise<void> {
        await clickForTarget(this.page.getByRole('button', { name: this.addRuleButtonText, exact: true }));
        await this.getRequestModalButton(this.deleteRuleButtonText)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Click the Block again button in the request details modal and wait until
     * the modal closes.
     */
    async clickBlockAgainButton(): Promise<void> {
        await clickForTarget(this.page.getByRole('button', { name: this.blockAgainButtonText, exact: true }));
        await this.page.locator(this.requestModalViewLocator).waitFor({ state: 'hidden', timeout: WAIT_LONG_MS });
    }

    /**
     * Close the request details modal via its X button and wait until the modal
     * closes.
     */
    async closeRequestDetails(): Promise<void> {
        await clickForTarget(this.page.locator(this.requestModalCloseButtonLocator));
        await this.page.locator(this.requestModalViewLocator).waitFor({ state: 'hidden', timeout: WAIT_LONG_MS });
    }

    /**
     * Check whether the rule options (checkboxes) are shown in the rule adding
     * window of the request details modal.
     *
     * @returns True when at least one rule option is visible
     */
    async isRuleOptionsVisible(): Promise<boolean> {
        return this.page.locator(this.ruleOptionsLocator).first().isVisible();
    }

    /**
     * Check whether a log row containing the given URL fragment is shown as
     * allowed (unblocked). Allowed rows have the light-green status class.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     *
     * @returns True when at least one matching row is allowed
     */
    async isRequestRowAllowed(urlPart: string): Promise<boolean> {
        return this.isRequestRowWithStatus(urlPart, ALLOWED_ROW_CLASS);
    }

    /**
     * Check whether a log row containing the given URL fragment is shown as
     * blocked. Blocked rows have the red status class.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     *
     * @returns True when at least one matching row is blocked
     */
    async isRequestRowBlocked(urlPart: string): Promise<boolean> {
        return this.isRequestRowWithStatus(urlPart, BLOCKED_ROW_CLASS);
    }

    /**
     * Refresh the page and wait until the row of the given request is shown as
     * allowed. The unblocking rule is applied asynchronously: the engine update
     * is debounced, so the first reload may still be processed with the old
     * rules. The page is reloaded again until the row is allowed or the timeout
     * expires.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     * @param timeout Total timeout for the reload attempts
     *
     * @returns True when the row is shown as allowed
     */
    async refreshAndWaitForRequestAllowed(urlPart: string, timeout = WAIT_EXTENSION_LOAD_MS): Promise<boolean> {
        return this.refreshAndWaitForRequestStatus(urlPart, ALLOWED_ROW_CLASS, 'allowed', timeout);
    }

    /**
     * Refresh the page and wait until the row of the given request is shown as
     * blocked. The blocking rule is applied asynchronously: the engine update is
     * debounced, so the first reload may still be processed with the old rules.
     * The page is reloaded again until the row is blocked or the timeout
     * expires.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     * @param timeout Total timeout for the reload attempts
     *
     * @returns True when the row is shown as blocked
     */
    async refreshAndWaitForRequestBlocked(urlPart: string, timeout = WAIT_EXTENSION_LOAD_MS): Promise<boolean> {
        return this.refreshAndWaitForRequestStatus(urlPart, BLOCKED_ROW_CLASS, 'blocked', timeout);
    }

    /**
     * Check whether a log row containing the given URL fragment has the given
     * status class. A request is logged anew on every page load, so the check
     * passes when at least one of its rows has the status.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     * @param statusClass Status class of the row (e.g. the allowed or the blocked one)
     *
     * @returns True when at least one matching row has the status class
     */
    private async isRequestRowWithStatus(urlPart: string, statusClass: string): Promise<boolean> {
        const rows = this.page.locator(this.logRowLocator).filter({ hasText: urlPart });
        const count = await rows.count();
        for (let i = 0; i < count; i += 1) {
            const rowClasses = ((await rows.nth(i).getAttribute('class')) || '').split(/\s+/);
            if (rowClasses.includes(statusClass)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Refresh the page and wait until the row of the given request has the
     * given status class. The rule change is applied asynchronously: the engine
     * update is debounced, so the first reload may still be processed with the
     * old rules. The page is reloaded again until the row has the status or the
     * timeout expires.
     *
     * @param urlPart Part of the request URL used to find the row (e.g., a domain)
     * @param statusClass Status class of the row (e.g. the allowed or the blocked one)
     * @param statusLabel Status name used in the log messages
     * @param timeout Total timeout for the reload attempts
     *
     * @returns True when the row has the status class
     */
    private async refreshAndWaitForRequestStatus(
        urlPart: string,
        statusClass: string,
        statusLabel: string,
        timeout: number,
    ): Promise<boolean> {
        const deadline = Date.now() + timeout;
        let hasStatus = false;
        let attempt = 0;

        while (!hasStatus && Date.now() < deadline) {
            attempt += 1;
            await this.refresh();

            const attemptDeadline = Date.now() + WAIT_LONG_MS;
            do {
                await sleep(WAIT_SHORT_MS);
                hasStatus = await this.isRequestRowWithStatus(urlPart, statusClass);
            } while (!hasStatus && Date.now() < attemptDeadline);

            logger.info(`[ext.BlockerFilteringLogPage.refreshAndWaitForRequestStatus]: Refresh attempt ${attempt}: request is ${statusLabel}: ${hasStatus}`);
        }

        return hasStatus;
    }

    /**
     * Check whether the request details modal is shown.
     *
     * @returns True when the request details modal is visible
     */
    async isRequestDetailsOpen(): Promise<boolean> {
        return this.page.locator(this.requestModalViewLocator).isVisible();
    }

    /**
     * Check whether the Preview button is shown in the request details modal.
     *
     * @returns True when the Preview button is visible
     */
    async isPreviewButtonVisible(): Promise<boolean> {
        return this.page.locator(this.requestModalControlsLocator)
            .getByRole('button', { name: this.previewButtonText, exact: true }).isVisible();
    }

    /**
     * Click the Preview button in the request details modal and wait until the
     * response preview is shown.
     */
    async clickPreviewButton(): Promise<void> {
        await clickForTarget(this.page.locator(this.requestModalControlsLocator)
            .getByRole('button', { name: this.previewButtonText, exact: true }));
        await this.page.getByRole('button', { name: this.backToRequestButtonText, exact: true })
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Check whether the response preview is shown. The Back to request button
     * is rendered only in the response preview.
     *
     * @returns True when the response preview is visible
     */
    async isPreviewOpened(): Promise<boolean> {
        return this.page.getByRole('button', { name: this.backToRequestButtonText, exact: true }).isVisible();
    }

    /**
     * Check whether the Beautify button is shown in the response preview.
     *
     * @returns True when the Beautify button is visible
     */
    async isBeautifyButtonVisible(): Promise<boolean> {
        return this.page.getByRole('button', { name: this.beautifyButtonText, exact: true }).isVisible();
    }

    /**
     * Click the Beautify button in the response preview.
     */
    async clickBeautifyButton(): Promise<void> {
        await clickForTarget(this.page.getByRole('button', { name: this.beautifyButtonText, exact: true }));
    }

    /**
     * Get the response text shown in the response preview.
     *
     * @returns The response text
     */
    async getPreviewText(): Promise<string> {
        const code = this.page.locator(this.previewTextLocator);
        await code.waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
        return (await code.textContent()) ?? '';
    }

    /**
     * Wait until the response preview text differs from the given text.
     *
     * @param textBefore The preview text before the expected change
     *
     * @returns The updated preview text
     */
    async waitForPreviewTextChange(textBefore: string): Promise<string> {
        const deadline = Date.now() + WAIT_LONG_MS;
        let text = await this.getPreviewText();
        while (text === textBefore && Date.now() < deadline) {
            await sleep(WAIT_STANDARD_MS);
            text = await this.getPreviewText();
        }
        return text;
    }

    /**
     * Click the Back to request button in the response preview and wait until
     * the request details modal is shown again.
     */
    async clickBackToRequestButton(): Promise<void> {
        await clickForTarget(this.page.getByRole('button', { name: this.backToRequestButtonText, exact: true }));
        await this.page.locator(this.requestModalViewLocator).waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Check whether the response image is shown in the response preview.
     *
     * @returns True when the image preview is visible
     */
    async isImagePreviewVisible(): Promise<boolean> {
        return this.page.locator(this.previewImageLocator).isVisible();
    }

    /**
     * Wait until the response image is shown in the response preview.
     */
    async waitForImagePreviewVisible(): Promise<void> {
        await this.page.locator(this.previewImageLocator)
            .waitFor({ state: 'visible', timeout: WAIT_LONG_MS });
    }

    /**
     * Select a source tab from the dropdown
     *
     * @param tabName Partial or full name of the tab to select (e.g., "AdGuard")
     */
    async selectSourceTab(tabName: string): Promise<void> {
        const deadline = Date.now() + WAIT_BLOCKER_TOGGLE_MS;
        let availableOptions: string[] = [];

        while (Date.now() < deadline) {
            await this.tabsSelectorInput.waitFor({ state: 'visible', timeout: 10000 });
            await clickWithFallback(this.tabsSelectorInput);

            const listbox = this.page.locator(this.tabsSelectorListboxLocator);
            let isDropdownOpen = true;

            try {
                await listbox.waitFor({ state: 'visible', timeout: 5000 });
            } catch {
                isDropdownOpen = false;
            }

            if (!isDropdownOpen) {
                logger.info('[ext.BlockerFilteringLogPage.selectSourceTab]: The source tab dropdown did not open, retrying');
                await this.page.keyboard.press('Escape');
                await sleep(WAIT_STANDARD_MS);
            } else {
                const allOptions = await listbox.locator(this.optionLocator).all();
                availableOptions = [];

                for (let i = 0; i < allOptions.length; i += 1) {
                    const option = allOptions[i];
                    const text = await option!.textContent();
                    if (text) {
                        availableOptions.push(text.trim());
                        if (text.toLowerCase().includes(tabName.toLowerCase())) {
                            await clickWithFallback(option!);
                            await waitForHidden(listbox, WAIT_LONG_MS);
                            return;
                        }
                    }
                }

                logger.info(`[ext.BlockerFilteringLogPage.selectSourceTab]: Tab "${tabName}" is not in the list yet (${availableOptions.join(', ')}), retrying`);
                await this.page.keyboard.press('Escape');
                await sleep(WAIT_STANDARD_MS);
            }
        }

        const errorMsg = `Could not find option with text containing: "${tabName}". `
            + `Available options: ${availableOptions.join(', ')}`;
        throw new Error(errorMsg);
    }
}
