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

export enum OptionsPageSections {
    general = '',
    filters = 'filters',
    stealth = 'stealth',
    allowlist = 'allowlist',
    userFilter = 'user-filter',
    miscellaneous = 'miscellaneous',
    ruleLimits = 'rule-limits',
    about = 'about',
}

/**
 * Query parameter of the Filters section which selects a filter group.
 */
export const FILTERS_GROUP_QUERY_PARAM = 'group';

/**
 * Query parameter of the Filters section with the URL of a custom filter.
 * The page opens the Add custom filter dialog with this URL.
 */
export const FILTERS_SUBSCRIBE_QUERY_PARAM = 'subscribe';

/**
 * Query parameter of the Filters section with the title of the custom filter
 * from {@link FILTERS_SUBSCRIBE_QUERY_PARAM}.
 */
export const FILTERS_TITLE_QUERY_PARAM = 'title';

/**
 * Query parameter of the Filters section with the host name of the website
 * whose subscription link opened the Add custom filter dialog.
 */
export const FILTERS_WEBSITE_QUERY_PARAM = 'website';

/**
 * Returns the options page route of a filter group.
 *
 * @param groupId Filter group id.
 *
 * @returns Route without a leading slash or hash, e.g. `filters?group=0`.
 */
export const getFiltersGroupPath = (groupId: number): string => {
    return `${OptionsPageSections.filters}?${FILTERS_GROUP_QUERY_PARAM}=${groupId}`;
};
