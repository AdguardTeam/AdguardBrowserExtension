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

/**
 * Number of components in a short version: major, minor and patch.
 */
const SHORT_VERSION_PART_COUNT = 3;

/**
 * Drops the build number from the extension version so that telemetry sees one
 * value per release instead of one per build.
 *
 * The manifest version is `major.minor.patch.build`, for example `5.6.2.9`. A
 * version that already has three components or fewer is returned unchanged.
 *
 * @param version Extension version, usually the manifest version.
 *
 * @returns Version without the build number, for example `5.6.2`.
 */
export const getShortVersion = (version: string): string => {
    const parts = version.split('.');

    if (parts.length <= SHORT_VERSION_PART_COUNT) {
        return version;
    }

    return parts.slice(0, SHORT_VERSION_PART_COUNT).join('.');
};
