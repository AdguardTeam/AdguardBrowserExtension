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
 * You should have received a copy of the GNU General Public License along
 * with AdGuard Browser Extension. If not, see <http://www.gnu.org/licenses/>.
 */

import browser, { type Runtime } from 'webextension-polyfill';
import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { KEEP_ALIVE_PORT_NAME } from '../../../Extension/src/common/constants';
import { logger } from '../../../Extension/src/common/logger';
import { ConnectionHandler } from '../../../Extension/src/background/connection-handler';

/**
 * Creates a mocked keep-alive port.
 *
 * @returns Mocked port and its listeners.
 */
const createKeepAlivePort = () => {
    let onMessage: ((message: unknown) => void) | undefined;
    let onDisconnect: (() => void) | undefined;
    const port = {
        name: KEEP_ALIVE_PORT_NAME,
        onMessage: {
            addListener: vi.fn((listener: (message: unknown) => void) => {
                onMessage = listener;
            }),
        },
        onDisconnect: {
            addListener: vi.fn((listener: () => void) => {
                onDisconnect = listener;
            }),
        },
        postMessage: vi.fn(),
    };

    return {
        port: port as unknown as Runtime.Port,
        getOnMessage: () => onMessage,
        getOnDisconnect: () => onDisconnect,
    };
};

describe('ConnectionHandler', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('accepts messages on the keep-alive port regardless of payload', () => {
        let onConnect: ((port: Runtime.Port) => void) | undefined;
        vi.spyOn(browser.runtime.onConnect, 'addListener').mockImplementation((listener) => {
            onConnect = listener as (port: Runtime.Port) => void;
        });
        const errorSpy = vi.spyOn(logger, 'error');

        ConnectionHandler.init();

        const { port, getOnMessage, getOnDisconnect } = createKeepAlivePort();
        onConnect?.(port);

        const messageListener = getOnMessage();
        expect(messageListener).toBeDefined();
        messageListener?.(KEEP_ALIVE_PORT_NAME);
        messageListener?.(undefined);
        messageListener?.({ payload: 'ignored' });

        expect(errorSpy).not.toHaveBeenCalled();

        getOnDisconnect()?.();
    });
});
