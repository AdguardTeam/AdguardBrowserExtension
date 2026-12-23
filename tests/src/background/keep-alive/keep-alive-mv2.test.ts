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

import browser from 'webextension-polyfill';
import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { KEEP_ALIVE_PORT_NAME } from '../../../../Extension/src/common/constants';
import { KeepAlive } from '../../../../Extension/src/background/keep-alive/keep-alive-mv2';

/**
 * Creates a mocked port returned by the injected keep-alive script.
 *
 * @returns Mocked port.
 */
const createPort = () => ({
    onDisconnect: {
        addListener: vi.fn(),
    },
    postMessage: vi.fn(),
});

/**
 * Loads the keep-alive script injected into a page.
 *
 * @param code Script code injected by {@link KeepAlive.executeScriptOnTab}.
 *
 * @returns Mocked connect function which returns a new port on every call.
 */
const evaluateKeepAliveCode = (code: string) => {
    const connect = vi.fn(() => createPort());

    // The injected code runs in the page where `browser` is a global object.
    // eslint-disable-next-line @typescript-eslint/no-implied-eval -- evaluate the script injected into the page
    const run = new Function('browser', 'window', code);
    run({ runtime: { connect } }, window);

    return { connect };
};

describe.skipIf(__IS_MV3__)('KeepAlive (MV2)', () => {
    let executeScriptSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.useFakeTimers();
        executeScriptSpy = vi.spyOn(browser.tabs, 'executeScript').mockResolvedValue([]);
    });

    afterEach(() => {
        vi.useRealTimers();
        executeScriptSpy.mockRestore();
        // Clean up the guard installed by the injected script.
        Reflect.deleteProperty(window, 'keepAlive');
    });

    it('sends periodic messages over the keep-alive port to reset the event page idle timer', async () => {
        await KeepAlive.executeScriptOnTab([{ id: 1 } as browser.Tabs.Tab]);

        const injectedCode = executeScriptSpy.mock.calls[0]?.[1]?.code;
        expect(typeof injectedCode).toBe('string');

        const { connect } = evaluateKeepAliveCode(injectedCode as string);
        const port = connect.mock.results[0]?.value as ReturnType<typeof createPort>;

        expect(connect).toHaveBeenCalledWith({ name: KEEP_ALIVE_PORT_NAME });
        expect(port.postMessage).not.toHaveBeenCalled();

        // The heartbeat interval must be shorter than the Firefox event page
        // idle timeout, which is 30 seconds by default.
        vi.advanceTimersByTime(15000);

        expect(port.postMessage).toHaveBeenCalledTimes(1);
        expect(port.postMessage).toHaveBeenCalledWith(expect.any(String));
    });

    it('stops the heartbeat and reconnects when the port disconnects', async () => {
        await KeepAlive.executeScriptOnTab([{ id: 1 } as browser.Tabs.Tab]);

        const injectedCode = executeScriptSpy.mock.calls[0]?.[1]?.code;
        const { connect } = evaluateKeepAliveCode(injectedCode as string);
        const firstPort = connect.mock.results[0]?.value as ReturnType<typeof createPort>;

        const onDisconnect = firstPort.onDisconnect.addListener.mock.calls[0]?.[0] as () => void;
        onDisconnect();

        expect(connect).toHaveBeenCalledTimes(2);
        const secondPort = connect.mock.results[1]?.value as ReturnType<typeof createPort>;

        vi.advanceTimersByTime(15000);

        expect(firstPort.postMessage).not.toHaveBeenCalled();
        expect(secondPort.postMessage).toHaveBeenCalledTimes(1);
    });
});
