/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Utilities for building extension page URLs in a browser-agnostic way.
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
 * Regular expression matching a Firefox internal extension UUID.
 */
const FIREFOX_UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Checks whether an extension ID looks like a Firefox internal UUID.
 *
 * Chromium extension IDs never contain dashes, while Firefox internal UUIDs
 * follow the `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx` format.
 *
 * @param extensionId Extension ID or UUID to check.
 *
 * @returns True when the ID is a Firefox internal UUID.
 */
export const isFirefoxExtensionId = (extensionId: string): boolean => {
    return FIREFOX_UUID_PATTERN.test(extensionId);
};

/**
 * Builds an absolute URL for an extension page for the current browser.
 *
 * The scheme is detected from the extension ID format, so callers do not need
 * to know the browser.
 *
 * @param extensionId Chromium extension ID or Firefox internal UUID.
 * @param pagePath Relative page path, e.g. `pages/options.html`.
 *
 * @returns Full extension page URL.
 */
export const buildExtensionUrl = (extensionId: string, pagePath: string): string => {
    const scheme = isFirefoxExtensionId(extensionId) ? 'moz-extension' : 'chrome-extension';

    return `${scheme}://${extensionId}/${pagePath}`;
};
