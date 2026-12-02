/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Helper that waits until the extension has applied a settings or
 * filter change.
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

import { type Page } from 'playwright';

import { logger } from '../utils/logger';
import { WAIT_BLOCKER_TOGGLE_MS, WAIT_TOGGLE_MS } from '../utils/time-utils';

/**
 * Run a settings or filter change and wait until the extension has applied it.
 *
 * A change replaces the dynamic rules early in the update pipeline, but the
 * filtering engine that resolves them is rebuilt only at the end, so a page
 * opened in between still sees the previous state. The extension emits
 * `event.request.filter.updated` once the engine is rebuilt, which is the state
 * such a page shows.
 *
 * MV2 debounces settings-driven engine updates: the event arrives later than the
 * change, but it does arrive, and waiting for it is what makes the change usable
 * for the next page load.
 *
 * The change must trigger an engine update: an editor save needs the setting it
 * depends on to be on, and clearing an already empty list saves nothing.
 *
 * @param page Extension page that listens for the event
 * @param change Action that changes the settings or the filters
 * @param description Name of the change for the error message
 *
 * @returns The value the change resolved with
 */
export async function waitForFilterUpdate<T>(
    page: Page,
    change: () => Promise<T>,
    description = 'change',
): Promise<T> {
    await page.evaluate(async () => {
        const state = window as unknown as {
            filterUpdateCount?: number;
            filterUpdateBase?: number;
            filterUpdateListenerInstalled?: boolean;
        };
        state.filterUpdateCount = state.filterUpdateCount ?? 0;
        type AppMessage = { type?: string; data?: unknown[] | Record<string, unknown> };
        if (!state.filterUpdateListenerInstalled) {
            state.filterUpdateListenerInstalled = true;
            chrome.runtime.onMessage.addListener((message: AppMessage) => {
                // Every extension page receives every app message, and the data of
                // most of them is an object, so the payload may be read only for the
                // notifier message this listener understands. Firefox fails the
                // sender of a message when any listener throws, so destructuring a
                // foreign payload here breaks the other pages: e.g. the popup stays
                // in the loading state because its getTabInfoForPopup request is
                // rejected with this listener's TypeError.
                if (message.type !== 'notifyListeners' || !Array.isArray(message.data)) {
                    return;
                }
                const [event] = message.data;
                if (event === 'event.request.filter.updated') {
                    state.filterUpdateCount = (state.filterUpdateCount ?? 0) + 1;
                }
            });
            await chrome.runtime.sendMessage({
                handlerName: 'app',
                type: 'createEventListener',
                data: { events: ['event.request.filter.updated'] },
            });
        }
        state.filterUpdateBase = state.filterUpdateCount;
    });

    const result = await change();

    try {
        await page.waitForFunction(
            () => {
                const state = window as unknown as { filterUpdateCount?: number; filterUpdateBase?: number };
                return (state.filterUpdateCount ?? 0) > (state.filterUpdateBase ?? 0);
            },
            undefined,
            { timeout: WAIT_BLOCKER_TOGGLE_MS, polling: WAIT_TOGGLE_MS },
        );
    } catch (error) {
        throw new Error(
            `The extension did not emit event.request.filter.updated after the ${description}. `
            + 'The change must actually update the filtering engine. '
            + `${error instanceof Error ? error.message : String(error)}`,
        );
    }
    logger.info(`[ext.filter-update-helpers]: ${description} applied by the extension`);

    return result;
}
