/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Wait durations and helpers used by the nightly E2E suite.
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
 * Resolves after the given number of milliseconds.
 *
 * @param milliseconds Delay in milliseconds.
 *
 * @returns Promise that resolves after the delay.
 */
export const sleep = (milliseconds: number): Promise<void> => new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
});

/**
 * Delay before keyboard-driven actions.
 */
export const WAIT_KEYBOARD_MS = 150;

/**
 * Delay after a toggle switch was clicked.
 */
export const WAIT_TOGGLE_MS = 500;

/**
 * Short delay for polling and UI settle checks.
 */
export const WAIT_SHORT_MS = 1000;

/**
 * Delay after an action whose result appears with a visible delay.
 */
export const WAIT_MEDIUM_MS = 1500;

/**
 * Delay after a standard UI action.
 */
export const WAIT_STANDARD_MS = 2000;

/**
 * Delay after a standard UI action that opens an additional panel.
 */
export const WAIT_EXTENDED_STANDARD_MS = 3000;

/**
 * Delay after an action that triggers a longer background operation.
 */
export const WAIT_LONG_MS = 4500;

/**
 * Delay after the browser was launched with the extension.
 */
export const WAIT_EXTRA_LONG_MS = 10_000;

/**
 * Delay after the extension build was loaded by the browser.
 */
export const WAIT_EXTENSION_LOAD_MS = 20_000;

/**
 * Timeout for the protection toggle and the related background operation.
 */
export const WAIT_BLOCKER_TOGGLE_MS = 60_000;

/**
 * Timeout for applying a whole filter group.
 */
export const WAIT_FILTER_GROUP_APPLY_MS = 3 * 60 * 1000;

/**
 * Timeout for a step that waits for a long-running operation.
 */
export const WAIT_LONG_WAIT_MS = 3 * 60 * 1000;

/**
 * Global test timeout: 20 minutes.
 */
export const TEST_TIMEOUT_MS = 20 * 60 * 1000;
