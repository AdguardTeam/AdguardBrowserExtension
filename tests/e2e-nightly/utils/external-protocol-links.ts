/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Cancels clicks on `abp:` and `adguard:` links, so the browser does not
 * hand them to another application.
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
 * Stops the browser from handing a click on a subscription link to another
 * application. The extension reads such links on `pointerdown`, but the click
 * itself still navigates to the `abp:` or `adguard:` address, and on a machine
 * where an application is registered for these protocols the browser shows a
 * system dialog, even in headless mode. Without such an application the click
 * does nothing, so cancelling it keeps the runs the same everywhere.
 *
 * The function is evaluated in the page, so it must not use anything from
 * outside its own body.
 */
export const cancelExternalProtocolNavigation = (): void => {
    window.addEventListener('click', (event) => {
        const anchor = event.target instanceof Element ? event.target.closest('a') : null;
        const href = anchor?.getAttribute('href') ?? '';

        if (/^(abp|adguard):/i.test(href)) {
            event.preventDefault();
        }
    }, true);
};
