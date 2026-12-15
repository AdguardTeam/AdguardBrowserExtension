/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Constants of the adblocker E2E tests: selectors, expected texts and
 * timing values.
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

/**
 * Readiness attempts for the blocker status right after the extension install:
 * each attempt reloads the test page after a pause, so a slow engine start does
 * not fail the first status check. 15 attempts give the engine roughly 30-45 s,
 * above the observed slow CI starts and far below the per-test timeout.
 */
export const BLOCKER_STARTUP_MAX_ATTEMPTS = 15;

/**
 * Title of the test case on the test cases site that the custom filter tests
 * subscribe to.
 */
export const GENERIC_HIDE_TEST_TITLE = 'Generic hide rules';

export const MIN_EXPECTED_FILTER_BUTTONS = 10;

export const FILTERING_LOG_SOURCE_TAB_TITLE_LENGTH = 20;

export const FILTERING_LOG_LONG_URL_MIN_LENGTH = 250;
export const FILTERING_LOG_LONG_RULE_MIN_LENGTH = 1000;

export const FILTERING_LOG_MODIFICATION_LABELS = [
    'REMOVEHEADER',
    'REMOVEPARAM',
    'URLTRANSFORM',
];

export const FILTERING_LOG_EVENT_TYPE_FILTERS = [
    { title: 'HTML', tagId: 'html', types: ['HTML'] },
    { title: 'CSS', tagId: 'css', types: ['CSS'] },
    { title: 'JS', tagId: 'java_script', types: ['JavaScript'] },
    { title: 'XHR', tagId: 'xmlhttprequest', types: ['XHR'] },
    { title: 'Img', tagId: 'image', types: ['Image'] },
    { title: 'Media', tagId: 'media', types: ['Media'] },
    {
        title: 'Other',
        tagId: 'other',
        types: [
            'Other',
            'Font',
            'WebSocket',
            'WebRTC',
            'CSP',
            'CSP report',
            'Permissions Policy',
            'Cookie',
            'Ping',
        ],
    },
];

export const EXAMPLE_ORG_URL = 'https://example.org';
export const WELCOME_PAGE_URL = 'https://welcome.adguard.com/v2/thankyou.html';
export const WELCOME_PAGE_URL_FIREFOX = 'https://welcome.adguard.com/v4/firefox/thankyou.html?show_telemetry_consent=true';

/**
 * Link of the "AdGuard products" item in the options page sidebar. The href is
 * built by the extension `Forward` helper and is identical in the MV3 Chromium,
 * MV2 Chromium and MV2 Firefox builds.
 */
export const ADGUARD_PRODUCTS_LINK_URL = 'https://link.adtidy.org/forward.html'
    + '?app=browser_extension&action=other_products&from=options_screen';

/**
 * Parameters that the link.adtidy.org forward service appends to the products
 * page URL. `aid` and `source` are the same for the MV3, MV2 and Firefox
 * builds; `clid` is random on every request and is not asserted.
 */
export const ADGUARD_PRODUCTS_AID = '138214';
export const ADGUARD_PRODUCTS_SOURCE = 'adguard_extension';

/**
 * UTM parameters that link.adtidy.org appends for Chromium browsers only.
 * A Firefox user agent receives neither the `clid` nor the `utm_*` parameters.
 */
export const ADGUARD_PRODUCTS_UTM_PARAMS: Record<string, string> = {
    utm_campaign: 'other_products',
    utm_medium: 'options_screen',
    utm_source: 'browser_extension',
};

export const EXAMPLE_ORG_BLOCK_RULE = 'example.org^$document';

export const BLOCKED_BY_ADGUARD_TEXT = 'Access is blocked by AdGuard';

export const POPUP_GREEN_STATUS_COLOR = 'rgb(103, 178, 121)';

export const STATISTICS_CATEGORY_FILTER_NAME = 'Statistics category';
export const STATISTICS_PERIOD_FILTER_NAME = 'Statistics time period';
export const STATISTICS_CATEGORY_NAMES = ['Ads', 'Trackers', 'Social media', 'CDN', 'Other'];
export const STATISTICS_ALL_CATEGORIES_NAME = 'All';
export const STATISTICS_DEFAULT_PERIOD_NAME = '7 days';
export const STATISTICS_PERIOD_NAMES = ['24 hours', STATISTICS_DEFAULT_PERIOD_NAME, '30 days', '1 year'];

/**
 * Host and addresses of the pages and the filter list written for this suite.
 */
export const FIXTURE_PAGES_HOST = 'testcases.agrd.dev';
export const FIXTURE_PAGES_URL = `https://${FIXTURE_PAGES_HOST}/E2E/`;
export const FIXTURE_ADS_PAGE_URL = `${FIXTURE_PAGES_URL}ads`;
export const FIXTURE_DETECTOR_PAGE_URL = `${FIXTURE_PAGES_URL}detector`;
export const FIXTURE_INTERFERE_FILTER_URL = `${FIXTURE_PAGES_URL}interfere.txt`;

/**
 * Addresses of the AdGuard test cases site and of its "Element hiding rules"
 * filter list.
 */
export const TEST_CASES_SITE_URL = `https://${FIXTURE_PAGES_HOST}/`;
export const ELEMENT_HIDING_RULES_FILTER_URL = `${TEST_CASES_SITE_URL}Filters/element-hiding-rules/test-element-hiding-rules.txt`;
