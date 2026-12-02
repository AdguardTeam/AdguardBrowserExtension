/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests of the extension launch helper of the nightly E2E suite.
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

import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { launchForTest } from './launched-extension';

const LAUNCH_TIMEOUT_MS = 180_000;

const mocks = vi.hoisted(() => ({
    launchExtension: vi.fn(),
    setTestContext: vi.fn(),
}));

vi.mock('../utils/browser-launch', () => ({
    EXTENSION_LAUNCH_TIMEOUT_MS: 180_000,
    launchExtension: mocks.launchExtension,
}));

vi.mock('../utils/test-context', () => ({
    setTestContext: mocks.setTestContext,
}));

vi.mock('../targets', () => ({
    getSelectedTarget: () => ({ id: 'chrome-mv3' }),
    getSelectedEnv: () => 'dev',
    getExtensionPath: () => '/build/dev/chrome-mv3',
}));

/**
 * Creates a browser context stub.
 *
 * @returns Context stub with a `close` spy.
 */
const createContext = (): { close: ReturnType<typeof vi.fn> } => ({
    close: vi.fn(async () => {}),
});

beforeEach(() => {
    mocks.launchExtension.mockReset();
    mocks.setTestContext.mockReset();
});

afterEach(() => {
    vi.useRealTimers();
});

describe('launchForTest', () => {
    it('registers the context of the launched extension for the teardown', async () => {
        const context = createContext();
        mocks.launchExtension.mockResolvedValue({ context, extensionId: 'extension-id' });

        const launched = await launchForTest('test name');

        expect(launched.extensionId).toBe('extension-id');
        expect(mocks.launchExtension).toHaveBeenCalledWith({ id: 'chrome-mv3' }, '/build/dev/chrome-mv3', {});
        expect(mocks.setTestContext).toHaveBeenCalledWith(context, 'test name');
    });

    it('passes the launch options to the launcher', async () => {
        mocks.launchExtension.mockResolvedValue({ context: createContext(), extensionId: 'extension-id' });

        await launchForTest('test name', { keepPostInstallPages: true });

        expect(mocks.launchExtension).toHaveBeenCalledWith(
            { id: 'chrome-mv3' },
            '/build/dev/chrome-mv3',
            { keepPostInstallPages: true },
        );
    });

    it('rejects when the launch does not finish in time', async () => {
        vi.useFakeTimers();
        mocks.launchExtension.mockReturnValue(new Promise(() => {}));

        const launchPromise = launchForTest('test name');
        const rejection = expect(launchPromise).rejects.toThrow('Extension launch timed out');
        await vi.advanceTimersByTimeAsync(LAUNCH_TIMEOUT_MS);

        await rejection;
        expect(mocks.setTestContext).not.toHaveBeenCalled();
    });

    it('closes a context that arrives after the launch timed out', async () => {
        vi.useFakeTimers();
        const context = createContext();
        let resolveLaunch!: (launched: { context: typeof context; extensionId: string }) => void;
        mocks.launchExtension.mockReturnValue(new Promise((resolve) => {
            resolveLaunch = resolve;
        }));

        const launchPromise = launchForTest('test name');
        const rejection = expect(launchPromise).rejects.toThrow('Extension launch timed out');
        await vi.advanceTimersByTimeAsync(LAUNCH_TIMEOUT_MS);
        await rejection;

        resolveLaunch({ context, extensionId: 'extension-id' });
        await vi.advanceTimersByTimeAsync(0);

        expect(context.close).toHaveBeenCalledTimes(1);
        expect(mocks.setTestContext).not.toHaveBeenCalled();
    });

    it('does not register a context when the launch fails', async () => {
        mocks.launchExtension.mockRejectedValue(new Error('launch failed'));

        await expect(launchForTest('test name')).rejects.toThrow('launch failed');
        expect(mocks.setTestContext).not.toHaveBeenCalled();
    });
});
