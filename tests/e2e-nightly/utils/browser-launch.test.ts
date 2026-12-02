/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the nightly E2E browser launch helpers.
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

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    afterAll,
    afterEach,
    beforeAll,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { CHROMIUM_MV2_FLAGS } from '../../../tools/browser-test/e2e/playwright-chromium';
import { E2E_NIGHTLY_TARGETS, E2ENightlyTargetId } from '../targets';

import {
    createChromiumLaunchArgs,
    launchExtension,
    parseFirefoxExtensionUuid,
} from './browser-launch';
import { E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY } from './chromium-user-agent';
import {
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_LONG_MS,
    WAIT_STANDARD_MS,
} from './time-utils';

const mocks = vi.hoisted(() => ({
    chromiumLaunchPersistentContext: vi.fn(),
    firefoxLaunchPersistentContext: vi.fn(),
    execFileSync: vi.fn(),
    enableUserScriptsPermission: vi.fn(),
    withExtension: vi.fn(),
    logWarning: vi.fn(),
}));

vi.mock('playwright', () => ({
    chromium: {
        launchPersistentContext: mocks.chromiumLaunchPersistentContext,
    },
    firefox: {
        executablePath: (): string => '/opt/playwright/firefox',
    },
}));

vi.mock('playwright-webextext', () => ({
    withExtension: mocks.withExtension,
}));

vi.mock('node:child_process', () => {
    const childProcess = { execFileSync: mocks.execFileSync };

    return { ...childProcess, default: childProcess };
});

vi.mock('../../../tools/browser-test/user-scripts-api', () => ({
    enableUserScriptsPermission: mocks.enableUserScriptsPermission,
}));

vi.mock('../../../tools/browser-test/logger', () => ({
    logInfo: vi.fn(),
    logWarning: mocks.logWarning,
}));

const GECKO_ID = 'e2e-nightly-extension';

const FIREFOX_UUID = '01234567-89ab-cdef-0123-456789abcdef';

const FIREFOX_ATTEMPT_TIMEOUT_MS = 30_000;

const FIREFOX_PROFILE_PREFIX = 'e2e-nightly-firefox-';

const PKILL_FAILURE_LOG_TEXT = 'Failed to kill';

const CHROMIUM_USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
    + 'Chrome/140.0.0.0 Safari/537.36';

const chromeMv3 = E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.ChromeMv3];

const chromeMv2 = E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.ChromeMv2];

const firefoxMv2 = E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.FirefoxMv2];

let buildDir: string;

/**
 * Creates a page test double.
 *
 * @param url Page address.
 *
 * @returns Page test double.
 */
const createPage = (url: string) => ({
    url: (): string => url,
    close: vi.fn(async () => {}),
});

/**
 * Creates a browser context test double.
 *
 * @param overrides Methods to override.
 *
 * @returns Context test double.
 */
const createContext = (overrides: Record<string, unknown> = {}) => ({
    pages: vi.fn(() => []),
    newPage: vi.fn(async () => createPage('about:blank')),
    waitForEvent: vi.fn(),
    serviceWorkers: vi.fn(() => []),
    close: vi.fn(async () => {}),
    ...overrides,
});

/**
 * Returns the options of a Chromium launch call with defaults.
 *
 * @param callIndex Launch call index.
 *
 * @returns Chromium launch options.
 */
const getChromiumLaunchOptions = (callIndex = 0): { headless: boolean; args: string[] } => {
    const options = mocks.chromiumLaunchPersistentContext.mock.calls[callIndex]?.[1] as
        { headless?: boolean; args?: string[] } | undefined;

    return {
        headless: options?.headless ?? false,
        args: options?.args ?? [],
    };
};

/**
 * Returns the options of a Firefox launch call with defaults.
 *
 * @param callIndex Launch call index.
 *
 * @returns Firefox launch options.
 */
const getFirefoxLaunchOptions = (callIndex = 0): { headless: boolean; slowMo?: number } => {
    const options = mocks.firefoxLaunchPersistentContext.mock.calls[callIndex]?.[1] as
        { headless?: boolean; slowMo?: number } | undefined;

    return {
        headless: options?.headless ?? false,
        slowMo: options?.slowMo,
    };
};

/**
 * Builds the `extensions.webextensions.uuids` preference line stored in prefs.js.
 *
 * @param mapping Add-on ID to UUID mapping.
 *
 * @returns prefs.js line.
 */
const createUuidsPreference = (mapping: Record<string, string>): string => {
    return `user_pref("extensions.webextensions.uuids", ${JSON.stringify(JSON.stringify(mapping))});`;
};

/**
 * Creates a Firefox launch mock that registers the add-on UUID in the profile.
 *
 * @param uuid Add-on UUID written to the profile.
 *
 * @returns Nothing.
 */
const prepareFirefoxLaunch = (uuid = FIREFOX_UUID): void => {
    mocks.firefoxLaunchPersistentContext.mockImplementationOnce(async (profileDir: string) => {
        fs.writeFileSync(
            path.join(profileDir, 'prefs.js'),
            createUuidsPreference({ [GECKO_ID]: `{${uuid}}` }),
        );

        return createContext();
    });
};

/**
 * Completes a launch that waits for the extension to load after the browser
 * start.
 *
 * @param launchPromise Launch promise.
 *
 * @returns Launch result.
 */
const settleLaunch = async <T>(launchPromise: Promise<T>): Promise<T> => {
    await vi.advanceTimersByTimeAsync(WAIT_EXTENSION_LOAD_MS);

    return launchPromise;
};

/**
 * Launches Chromium MV2 with the extension page already open.
 *
 * @returns Context test double and launch result.
 */
const launchChromeMv2 = async () => {
    vi.useFakeTimers();

    const context = createContext({
        pages: vi.fn(() => [
            createPage('about:blank'),
            createPage('chrome-extension://chromium-extension-id/pages/background.html'),
        ]),
    });

    mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

    const result = await settleLaunch(launchExtension(chromeMv2, buildDir));

    return { context, result };
};

/**
 * Launches Firefox with the first attempt timing out.
 *
 * @returns Result of the retry attempt.
 */
const launchAfterTimedOutAttempt = async () => {
    vi.useFakeTimers();
    mocks.firefoxLaunchPersistentContext.mockImplementationOnce(() => new Promise(() => {}));
    prepareFirefoxLaunch();

    const launchPromise = launchExtension(firefoxMv2, buildDir);
    await vi.advanceTimersByTimeAsync(FIREFOX_ATTEMPT_TIMEOUT_MS);

    return settleLaunch(launchPromise);
};

beforeAll(() => {
    buildDir = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-nightly-build-'));
    fs.writeFileSync(
        path.join(buildDir, 'manifest.json'),
        JSON.stringify({
            name: 'Nightly E2E extension',
            browser_specific_settings: { gecko: { id: GECKO_ID } },
        }),
    );
});

afterAll(() => {
    fs.rmSync(buildDir, { recursive: true, force: true });
});

beforeEach(() => {
    mocks.chromiumLaunchPersistentContext.mockReset();
    mocks.firefoxLaunchPersistentContext.mockReset();
    mocks.execFileSync.mockReset();
    mocks.enableUserScriptsPermission.mockReset();
    mocks.withExtension.mockReset();
    mocks.logWarning.mockReset();

    mocks.withExtension.mockReturnValue({ launchPersistentContext: mocks.firefoxLaunchPersistentContext });
    mocks.enableUserScriptsPermission.mockResolvedValue(true);
    vi.stubEnv(E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY, CHROMIUM_USER_AGENT);
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
});

describe('launchExtension for Chromium', () => {
    it('loads the unpacked extension and sets the en-US locale', async () => {
        vi.useFakeTimers();
        const context = createContext({
            serviceWorkers: vi.fn(() => [
                { url: (): string => 'chrome-extension://mv3-extension-id/service-worker.js' },
            ]),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        const launchPromise = launchExtension(chromeMv3, buildDir);
        await vi.advanceTimersByTimeAsync(WAIT_EXTRA_LONG_MS + WAIT_LONG_MS);
        const result = await launchPromise;

        const { args } = getChromiumLaunchOptions();
        expect(args).toContain(`--disable-extensions-except=${buildDir}`);
        expect(args).toContain(`--load-extension=${buildDir}`);
        expect(args).toContain('--lang=en-US');
        expect(result.extensionId).toBe('mv3-extension-id');
        expect(mocks.enableUserScriptsPermission).toHaveBeenCalledWith(expect.anything(), 'mv3-extension-id');
    });

    it('adds --headless=new for Chromium unless E2E_HEADLESS is false', async () => {
        await launchChromeMv2();

        expect(getChromiumLaunchOptions().args).toContain('--headless=new');
        expect(getChromiumLaunchOptions().headless).toBe(false);

        vi.stubEnv('E2E_HEADLESS', 'false');
        mocks.chromiumLaunchPersistentContext.mockClear();

        await launchChromeMv2();

        expect(getChromiumLaunchOptions().args).not.toContain('--headless=new');
        expect(getChromiumLaunchOptions().headless).toBe(false);
    });

    it('adds MV2 compatibility flags for chrome-mv2', () => {
        const args = createChromiumLaunchArgs(chromeMv2, buildDir);

        CHROMIUM_MV2_FLAGS.forEach((flag) => {
            expect(args).toContain(flag);
        });
    });

    it('adds no MV2 flags for chrome-mv3', () => {
        const args = createChromiumLaunchArgs(chromeMv3, buildDir);

        CHROMIUM_MV2_FLAGS.forEach((flag) => {
            expect(args).not.toContain(flag);
        });
    });

    it('passes the stored user agent to a headless Chromium', () => {
        const args = createChromiumLaunchArgs(chromeMv3, buildDir);
        const headlessIndex = args.indexOf('--headless=new');

        expect(args[headlessIndex + 1]).toBe(`--user-agent=${CHROMIUM_USER_AGENT}`);
    });

    it('does not override the user agent in headed mode', () => {
        vi.stubEnv('E2E_HEADLESS', 'false');

        const args = createChromiumLaunchArgs(chromeMv3, buildDir);

        expect(args.some((arg) => arg.startsWith('--user-agent='))).toBe(false);
    });

    it('throws when a headless Chromium has no stored user agent', () => {
        vi.stubEnv(E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY, undefined);

        expect(() => createChromiumLaunchArgs(chromeMv3, buildDir))
            .toThrow(E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY);
    });

    it('takes the MV2 extension id from the first chrome-extension page', async () => {
        const { context, result } = await launchChromeMv2();

        expect(result.extensionId).toBe('chromium-extension-id');
        expect(context.waitForEvent).not.toHaveBeenCalled();
    });

    it('waits for a chrome-extension page when none is open yet', async () => {
        vi.useFakeTimers();
        let pagePredicate: ((page: ReturnType<typeof createPage>) => boolean) | undefined;
        const context = createContext({
            pages: vi.fn(() => [createPage('about:blank')]),
            waitForEvent: vi.fn(async (_event: string, options: { predicate?: typeof pagePredicate }) => {
                pagePredicate = options.predicate;

                return createPage('chrome-extension://late-extension-id/pages/background.html');
            }),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        const result = await settleLaunch(launchExtension(chromeMv2, buildDir));

        expect(result.extensionId).toBe('late-extension-id');
        expect(context.waitForEvent).toHaveBeenCalledWith(
            'page',
            expect.objectContaining({ predicate: expect.any(Function) }),
        );
        expect(pagePredicate?.(createPage('about:blank'))).toBe(false);
        expect(pagePredicate?.(createPage('chrome-extension://late-extension-id/x.html'))).toBe(true);
    });

    it('retries the Chromium MV3 launch once when the service worker does not register', async () => {
        vi.useFakeTimers();
        const workerError = new Error('service worker did not appear');
        const firstContext = createContext({
            waitForEvent: vi.fn(async () => {
                throw workerError;
            }),
        });
        const secondContext = createContext({
            serviceWorkers: vi.fn(() => [
                { url: (): string => 'chrome-extension://retried-extension-id/service-worker.js' },
            ]),
        });
        mocks.chromiumLaunchPersistentContext
            .mockResolvedValueOnce(firstContext)
            .mockResolvedValueOnce(secondContext);

        const launchPromise = launchExtension(chromeMv3, buildDir);
        await vi.advanceTimersByTimeAsync(WAIT_EXTRA_LONG_MS + WAIT_LONG_MS);
        const result = await launchPromise;

        expect(result.extensionId).toBe('retried-extension-id');
        expect(firstContext.close).toHaveBeenCalledTimes(1);
        expect(mocks.chromiumLaunchPersistentContext).toHaveBeenCalledTimes(2);
        expect(mocks.logWarning).toHaveBeenCalledTimes(1);
        expect(mocks.logWarning).toHaveBeenCalledWith(expect.stringContaining('attempt 1/2'));
    });

    it('throws after two Chromium MV3 launch attempts without a service worker', async () => {
        const firstError = new Error('first service worker timeout');
        const lastError = new Error('second service worker timeout');
        const firstContext = createContext({
            waitForEvent: vi.fn(async () => {
                throw firstError;
            }),
        });
        const secondContext = createContext({
            waitForEvent: vi.fn(async () => {
                throw lastError;
            }),
        });
        mocks.chromiumLaunchPersistentContext
            .mockResolvedValueOnce(firstContext)
            .mockResolvedValueOnce(secondContext);

        await expect(launchExtension(chromeMv3, buildDir)).rejects.toThrow(lastError);

        expect(firstContext.close).toHaveBeenCalledTimes(1);
        expect(secondContext.close).toHaveBeenCalledTimes(1);
        expect(mocks.chromiumLaunchPersistentContext).toHaveBeenCalledTimes(2);
    });

    it('waits up to 60 seconds for the MV3 service worker', async () => {
        vi.useFakeTimers();
        const context = createContext({
            waitForEvent: vi.fn(async () => ({
                url: (): string => 'chrome-extension://waited-extension-id/service-worker.js',
            })),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        const launchPromise = launchExtension(chromeMv3, buildDir);
        await vi.advanceTimersByTimeAsync(WAIT_EXTRA_LONG_MS + WAIT_LONG_MS);
        const result = await launchPromise;

        expect(result.extensionId).toBe('waited-extension-id');
        expect(context.waitForEvent).toHaveBeenCalledWith('serviceworker', { timeout: WAIT_BLOCKER_TOGGLE_MS });
    });

    it('closes the Chromium context when enabling user scripts throws', async () => {
        vi.useFakeTimers();
        const permissionError = new Error('user scripts permission failed');
        const context = createContext({
            serviceWorkers: vi.fn(() => [{ url: (): string => 'chrome-extension://mv3-extension-id/service-worker.js' }]),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);
        mocks.enableUserScriptsPermission.mockRejectedValue(permissionError);

        const launchPromise = launchExtension(chromeMv3, buildDir);
        const assertion = expect(launchPromise).rejects.toThrow(permissionError);
        await vi.advanceTimersByTimeAsync(WAIT_EXTRA_LONG_MS);
        await assertion;

        expect(context.close).toHaveBeenCalledTimes(1);
        expect(mocks.chromiumLaunchPersistentContext).toHaveBeenCalledTimes(1);
    });

    it('waits for the extension to load after a chrome-mv2 launch', async () => {
        vi.useFakeTimers();
        const context = createContext({
            pages: vi.fn(() => [
                createPage('chrome-extension://chromium-extension-id/pages/background.html'),
            ]),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        let isSettled = false;
        const launchPromise = launchExtension(chromeMv2, buildDir).then((result) => {
            isSettled = true;

            return result;
        });

        await vi.advanceTimersByTimeAsync(WAIT_EXTENSION_LOAD_MS - 1);
        expect(isSettled).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        const result = await launchPromise;

        expect(result.extensionId).toBe('chromium-extension-id');
    });

    it('closes the post-install pages after the launch', async () => {
        vi.useFakeTimers();
        const aboutBlankPage = createPage('about:blank');
        const extensionPage = createPage('chrome-extension://chromium-extension-id/pages/background.html');
        const welcomePage = createPage('https://welcome.adguard.com/v2/thankyou.html');
        const thankyouPage = createPage('chrome-extension://chromium-extension-id/pages/thankyou.html');
        const context = createContext({
            pages: vi.fn(() => [aboutBlankPage, extensionPage, welcomePage, thankyouPage]),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        const result = await settleLaunch(launchExtension(chromeMv2, buildDir));

        expect(result.extensionId).toBe('chromium-extension-id');
        expect(welcomePage.close).toHaveBeenCalledTimes(1);
        expect(thankyouPage.close).toHaveBeenCalledTimes(1);
        expect(aboutBlankPage.close).not.toHaveBeenCalled();
        expect(extensionPage.close).not.toHaveBeenCalled();
    });

    it('keeps the post-install pages open when the launch asks for them', async () => {
        vi.useFakeTimers();
        const welcomePage = createPage('https://welcome.adguard.com/v2/thankyou.html');
        const context = createContext({
            pages: vi.fn(() => [
                createPage('chrome-extension://chromium-extension-id/pages/background.html'),
                welcomePage,
            ]),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        await settleLaunch(launchExtension(chromeMv2, buildDir, { keepPostInstallPages: true }));

        expect(welcomePage.close).not.toHaveBeenCalled();
    });

    it('closes the context when a post-install page cannot be closed', async () => {
        vi.useFakeTimers();
        const closeError = new Error('page close failed');
        const failingPage = createPage('https://welcome.adguard.com/v2/thankyou.html');
        failingPage.close.mockRejectedValue(closeError);
        const context = createContext({
            pages: vi.fn(() => [
                createPage('chrome-extension://chromium-extension-id/pages/background.html'),
                failingPage,
            ]),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        const launchPromise = launchExtension(chromeMv2, buildDir);
        const assertion = expect(launchPromise).rejects.toThrow(closeError);
        await vi.advanceTimersByTimeAsync(WAIT_EXTENSION_LOAD_MS);
        await assertion;

        expect(context.close).toHaveBeenCalledTimes(1);
    });

    it('closes the Chromium context when no extension page appears', async () => {
        const pageError = new Error('extension page did not appear');
        const context = createContext({
            pages: vi.fn(() => [createPage('about:blank')]),
            waitForEvent: vi.fn(async () => {
                throw pageError;
            }),
        });
        mocks.chromiumLaunchPersistentContext.mockResolvedValue(context);

        await expect(launchExtension(chromeMv2, buildDir)).rejects.toThrow(pageError);

        expect(context.close).toHaveBeenCalledTimes(1);
    });
});

describe('launchExtension for Firefox', () => {
    it('launches Firefox headless unless E2E_HEADLESS is false', async () => {
        vi.useFakeTimers();
        prepareFirefoxLaunch();
        const headlessResult = await settleLaunch(launchExtension(firefoxMv2, buildDir));

        expect(getFirefoxLaunchOptions().headless).toBe(true);
        expect(headlessResult.extensionId).toBe(FIREFOX_UUID);

        await headlessResult.context.close();

        vi.stubEnv('E2E_HEADLESS', 'false');
        mocks.firefoxLaunchPersistentContext.mockClear();
        prepareFirefoxLaunch();

        const headedResult = await settleLaunch(launchExtension(firefoxMv2, buildDir));

        expect(getFirefoxLaunchOptions().headless).toBe(false);

        await headedResult.context.close();
    });

    it('waits for the extension to load after a firefox-mv2 launch', async () => {
        vi.useFakeTimers();
        prepareFirefoxLaunch();

        let isSettled = false;
        const launchPromise = launchExtension(firefoxMv2, buildDir).then((result) => {
            isSettled = true;

            return result;
        });

        await vi.advanceTimersByTimeAsync(WAIT_EXTENSION_LOAD_MS - 1);
        expect(isSettled).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        const result = await launchPromise;

        expect(result.extensionId).toBe(FIREFOX_UUID);

        await result.context.close();
    });

    it('retries the Firefox launch once after a timed-out attempt', async () => {
        const result = await launchAfterTimedOutAttempt();

        expect(result.extensionId).toBe(FIREFOX_UUID);
        expect(mocks.firefoxLaunchPersistentContext).toHaveBeenCalledTimes(2);

        const pkillCall = mocks.execFileSync.mock.calls[0] as unknown[] | undefined;
        expect(pkillCall?.[0]).toBe('pkill');
        expect(pkillCall?.[1]).toEqual(['-f', expect.stringContaining(FIREFOX_PROFILE_PREFIX)]);

        await result.context.close();
    });

    it('closes a Firefox context that arrives after the attempt timed out', async () => {
        vi.useFakeTimers();

        const lateContext = createContext();
        let resolveLateAttempt: ((value: ReturnType<typeof createContext>) => void) | undefined;
        let lateProfileDir: string | undefined;

        mocks.firefoxLaunchPersistentContext.mockImplementationOnce(async (profileDir: string) => {
            lateProfileDir = profileDir;

            return new Promise<ReturnType<typeof createContext>>((resolve) => {
                resolveLateAttempt = resolve;
            });
        });
        prepareFirefoxLaunch();

        const launchPromise = launchExtension(firefoxMv2, buildDir);
        await vi.advanceTimersByTimeAsync(FIREFOX_ATTEMPT_TIMEOUT_MS);
        const result = await settleLaunch(launchPromise);

        expect(result.extensionId).toBe(FIREFOX_UUID);

        // The failed attempt's profile is already removed, so the add-on UUID
        // preference has to be written again before the late context arrives.
        fs.mkdirSync(lateProfileDir as string, { recursive: true });
        fs.writeFileSync(
            path.join(lateProfileDir as string, 'prefs.js'),
            createUuidsPreference({ [GECKO_ID]: `{${FIREFOX_UUID}}` }),
        );
        resolveLateAttempt?.(lateContext);
        await vi.advanceTimersByTimeAsync(WAIT_STANDARD_MS);

        expect(lateContext.close).toHaveBeenCalledTimes(1);

        await result.context.close();
        fs.rmSync(lateProfileDir as string, { recursive: true, force: true });
    });

    it('does not warn when pkill finds no process', async () => {
        mocks.execFileSync.mockImplementation(() => {
            throw Object.assign(new Error('Command failed: pkill'), { status: 1 });
        });

        const result = await launchAfterTimedOutAttempt();

        expect(mocks.execFileSync).toHaveBeenCalledWith(
            'pkill',
            ['-f', expect.stringContaining(FIREFOX_PROFILE_PREFIX)],
            expect.anything(),
        );
        expect(mocks.logWarning).not.toHaveBeenCalledWith(expect.stringContaining(PKILL_FAILURE_LOG_TEXT));

        await result.context.close();
    });

    it('warns when pkill fails for another reason', async () => {
        mocks.execFileSync.mockImplementation(() => {
            throw Object.assign(new Error('pkill: invalid option'), { status: 2 });
        });

        const result = await launchAfterTimedOutAttempt();

        expect(mocks.logWarning).toHaveBeenCalledWith(expect.stringContaining(PKILL_FAILURE_LOG_TEXT));

        await result.context.close();
    });

    it('throws after two failed Firefox launch attempts', async () => {
        const lastError = new Error('add-on installation failed');

        mocks.firefoxLaunchPersistentContext
            .mockRejectedValueOnce(new Error('first attempt failed'))
            .mockRejectedValueOnce(lastError);

        await expect(launchExtension(firefoxMv2, buildDir)).rejects.toThrow(lastError);
        expect(mocks.firefoxLaunchPersistentContext).toHaveBeenCalledTimes(2);
    });
});

describe('parseFirefoxExtensionUuid', () => {
    it('returns the add-on UUID from the uuids preference', () => {
        const prefsContent = createUuidsPreference({ [GECKO_ID]: `{${FIREFOX_UUID.toUpperCase()}}` });

        expect(parseFirefoxExtensionUuid(prefsContent, GECKO_ID)).toBe(FIREFOX_UUID);
    });

    it('returns null when the uuids preference is absent', () => {
        expect(parseFirefoxExtensionUuid('user_pref("browser.startup.homepage", "about:blank");', GECKO_ID))
            .toBeNull();
    });

    it('returns null when the add-on is not in the mapping', () => {
        const prefsContent = createUuidsPreference({ 'another-extension': `{${FIREFOX_UUID}}` });

        expect(parseFirefoxExtensionUuid(prefsContent, GECKO_ID)).toBeNull();
    });
});
