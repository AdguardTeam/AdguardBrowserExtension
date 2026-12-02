/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the test context of the nightly E2E suite.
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

import { type BrowserContext } from 'playwright';
import {
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

const mocks = vi.hoisted(() => ({
    captureAllPages: vi.fn(),
    loggerError: vi.fn(),
}));

vi.mock('./test-utils', () => ({
    captureAllPages: mocks.captureAllPages,
}));

vi.mock('./logger', () => ({
    logger: {
        error: mocks.loggerError,
    },
}));

type TestContextModule = {
    setTestContext: (context: BrowserContext, testName: string) => void;
    finishTestContext: (isFailed: boolean) => Promise<void>;
};

let testContextModule: TestContextModule;

/**
 * Creates a browser context test double.
 *
 * @returns Context test double.
 */
const createContext = () => ({
    close: vi.fn(async () => {}),
});

beforeEach(async () => {
    mocks.captureAllPages.mockReset();
    mocks.captureAllPages.mockResolvedValue([]);
    mocks.loggerError.mockReset();

    vi.resetModules();
    testContextModule = await import('./test-context');
});

describe('finishTestContext', () => {
    it('captures screenshots before closing the context of a failed test', async () => {
        const context = createContext();
        testContextModule.setTestContext(context as unknown as BrowserContext, 'failing test');

        await testContextModule.finishTestContext(true);

        expect(mocks.captureAllPages).toHaveBeenCalledWith(context, 'failing test', 'error');
        expect(context.close).toHaveBeenCalledTimes(1);

        const captureOrder = mocks.captureAllPages.mock.invocationCallOrder[0] as number;
        const closeOrder = context.close.mock.invocationCallOrder[0] as number;
        expect(captureOrder).toBeLessThan(closeOrder);
    });

    it('closes the context of a passed test without screenshots', async () => {
        const context = createContext();
        testContextModule.setTestContext(context as unknown as BrowserContext, 'passing test');

        await testContextModule.finishTestContext(false);

        expect(mocks.captureAllPages).not.toHaveBeenCalled();
        expect(context.close).toHaveBeenCalledTimes(1);
    });

    it('closes the context when the screenshot capture fails', async () => {
        const captureError = new Error('capture failed');
        mocks.captureAllPages.mockRejectedValue(captureError);
        const context = createContext();
        testContextModule.setTestContext(context as unknown as BrowserContext, 'failing test');

        await expect(testContextModule.finishTestContext(true)).resolves.toBeUndefined();

        expect(context.close).toHaveBeenCalledTimes(1);
    });

    it('does not throw when closing the context fails', async () => {
        const closeError = new Error('close failed');
        const context = createContext();
        context.close.mockRejectedValue(closeError);
        testContextModule.setTestContext(context as unknown as BrowserContext, 'passing test');

        await expect(testContextModule.finishTestContext(false)).resolves.toBeUndefined();

        expect(mocks.loggerError).toHaveBeenCalledWith(expect.stringContaining(closeError.message));
    });

    it('forgets the context after finishing', async () => {
        const context = createContext();
        testContextModule.setTestContext(context as unknown as BrowserContext, 'passing test');

        await testContextModule.finishTestContext(false);
        await testContextModule.finishTestContext(false);

        expect(context.close).toHaveBeenCalledTimes(1);
    });
});
