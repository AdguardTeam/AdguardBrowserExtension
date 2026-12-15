/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Browser launch helpers for the nightly E2E suite: one entry point that
 * launches a target with the unpacked extension build loaded.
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

/*
 * Chromium loads the extension through command-line switches
 * (`--load-extension`), which Firefox does not support. Firefox add-ons are
 * installed as temporary add-ons over the remote debugging protocol (handled by
 * `playwright-webextext`), and the internal `moz-extension://` UUID is resolved
 * from the profile preference `extensions.webextensions.uuids`.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    chromium,
    firefox,
    type BrowserContext,
    type Page,
} from 'playwright';
import { withExtension } from 'playwright-webextext';

import { CHROMIUM_MV2_FLAGS } from '../../../tools/browser-test/e2e/playwright-chromium';
import { withTimeout } from '../../../tools/browser-test/e2e/with-timeout';
import { logInfo, logWarning } from '../../../tools/browser-test/logger';
import { enableUserScriptsPermission } from '../../../tools/browser-test/user-scripts-api';
import { E2ENightlyBrowser, type E2ENightlyTarget } from '../targets';

import {
    sleep,
    WAIT_BLOCKER_TOGGLE_MS,
    WAIT_EXTENSION_LOAD_MS,
    WAIT_EXTRA_LONG_MS,
    WAIT_KEYBOARD_MS,
    WAIT_LONG_MS,
    WAIT_STANDARD_MS,
} from './time-utils';
import {
    CHROMIUM_HEADLESS_ARG,
    getStoredChromiumUserAgent,
    isChromiumHeadless,
} from './chromium-user-agent';

/**
 * Result of a browser launch with the extension loaded.
 */
export type ExtensionLaunchResult = {
    context: BrowserContext;
    extensionId: string;
};

/**
 * Options of a browser launch with the extension loaded.
 */
export type ExtensionLaunchOptions = {
    /**
     * Leaves the pages the extension opens after installation open. They are
     * closed by default, so a test starts without them.
     */
    keepPostInstallPages?: boolean;
};

/**
 * Timeout for one extension launch, in milliseconds.
 */
export const EXTENSION_LAUNCH_TIMEOUT_MS = 180_000;

/**
 * Number of Chromium MV3 launch attempts before giving up.
 */
const CHROMIUM_MV3_LAUNCH_MAX_ATTEMPTS = 2;

/**
 * Timeout for a single Firefox launch attempt, in milliseconds. The RDP add-on
 * handshake in `playwright-webextext` has no timeout of its own and can hang.
 */
const FIREFOX_LAUNCH_TIMEOUT_MS = 30_000;

/**
 * Number of Firefox launch attempts before giving up.
 */
const FIREFOX_LAUNCH_MAX_ATTEMPTS = 2;

/**
 * Prefix of the temporary Firefox profile directory.
 */
const FIREFOX_PROFILE_PREFIX = 'e2e-nightly-firefox-';

/**
 * Chromium extension URL prefix.
 */
const CHROME_EXTENSION_PREFIX = 'chrome-extension://';

/**
 * Address parts of the pages the extension opens after installation.
 */
export const POST_INSTALL_PAGE_URL_PARTS = ['welcome.adguard.com', 'thankyou.html'];

/**
 * Build manifest fields used by the Firefox launcher.
 */
type ExtensionManifest = {
    browser_specific_settings: {
        gecko: {
            id: string;
        };
    };
    name: string;
};

/**
 * Creates Chromium launch arguments for the unpacked extension build.
 *
 * @param target Nightly E2E target.
 * @param extensionPath Path to the unpacked extension build.
 *
 * @returns Chromium launch arguments.
 */
export const createChromiumLaunchArgs = (target: E2ENightlyTarget, extensionPath: string): string[] => {
    const args = [
        `--disable-extensions-except=${extensionPath}`,
        `--load-extension=${extensionPath}`,
        '--lang=en-US',
    ];

    if (isChromiumHeadless()) {
        args.push(CHROMIUM_HEADLESS_ARG, `--user-agent=${getStoredChromiumUserAgent()}`);
    }

    if (!target.isMv3) {
        args.push(...CHROMIUM_MV2_FLAGS);
    }

    return args;
};

/**
 * Parses the extension UUID out of the `extensions.webextensions.uuids`
 * preference.
 *
 * @param prefsContent Content of the profile's prefs.js.
 * @param geckoId Add-on ID to look up.
 *
 * @returns Extension UUID without braces, lower-case, or null when absent.
 */
export const parseFirefoxExtensionUuid = (prefsContent: string, geckoId: string): string | null => {
    const match = prefsContent.match(/user_pref\("extensions\.webextensions\.uuids",\s*"(.*)"\);/);

    if (!match?.[1]) {
        return null;
    }

    // The pref value is a JSON string stored with escaped quotes in prefs.js.
    const rawValue = match[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\');

    try {
        const mapping = JSON.parse(rawValue) as Record<string, string>;
        const uuid = mapping[geckoId];

        if (!uuid) {
            return null;
        }

        return uuid.replace(/[{}]/g, '').toLowerCase();
    } catch (error) {
        logWarning(`Failed to parse extensions.webextensions.uuids: ${error instanceof Error ? error.message : String(error)}`);

        return null;
    }
};

/**
 * Launches a browser with the unpacked extension build loaded.
 *
 * @param target Nightly E2E target.
 * @param extensionPath Path to the unpacked extension build.
 * @param options Launch options.
 *
 * @returns Browser context and the extension ID.
 *
 * @throws Error when the extension does not load.
 */
export const launchExtension = async (
    target: E2ENightlyTarget,
    extensionPath: string,
    options: ExtensionLaunchOptions = {},
): Promise<ExtensionLaunchResult> => {
    let result: ExtensionLaunchResult;

    if (target.browser === E2ENightlyBrowser.Firefox) {
        result = await launchFirefoxWithExtension(extensionPath);
    } else if (target.isMv3) {
        result = await launchChromiumMv3(target, extensionPath);
    } else {
        result = await launchChromiumMv2(target, extensionPath);
    }

    try {
        if (!target.isMv3) {
            await sleep(WAIT_EXTENSION_LOAD_MS);
        }

        if (!options.keepPostInstallPages) {
            await closePostInstallPages(result.context);
        }

        return result;
    } catch (error) {
        await result.context.close().catch(() => {});

        throw error;
    }
};

/**
 * Launches Chromium with the unpacked extension build.
 *
 * @param target Nightly E2E target.
 * @param extensionPath Path to the unpacked extension build.
 *
 * @returns Browser context.
 */
const launchChromiumContext = (target: E2ENightlyTarget, extensionPath: string): Promise<BrowserContext> => {
    return chromium.launchPersistentContext('', {
        // The window is not shown, but the full browser is required: the
        // headless shell does not load extensions.
        headless: false,
        slowMo: WAIT_KEYBOARD_MS,
        args: createChromiumLaunchArgs(target, extensionPath),
    });
};

/**
 * Launches Chromium MV3, takes the extension ID from the service worker and
 * enables the user scripts permission required by the extension page.
 *
 * A cold browser can register the service worker later than the wait timeout,
 * so the launch is retried from scratch once. A failure after the service
 * worker appeared is not retried.
 *
 * @param target Nightly E2E target.
 * @param extensionPath Path to the unpacked extension build.
 *
 * @returns Browser context and the extension ID.
 *
 * @throws Error when the extension does not load or the user scripts
 * permission cannot be enabled.
 */
const launchChromiumMv3 = async (
    target: E2ENightlyTarget,
    extensionPath: string,
): Promise<ExtensionLaunchResult> => {
    let lastError: Error | undefined;
    let launched: ExtensionLaunchResult | undefined;

    for (let attempt = 1; attempt <= CHROMIUM_MV3_LAUNCH_MAX_ATTEMPTS; attempt += 1) {
        const context = await launchChromiumContext(target, extensionPath);

        try {
            const worker = context.serviceWorkers()[0]
                ?? await context.waitForEvent('serviceworker', { timeout: WAIT_BLOCKER_TOGGLE_MS });
            launched = { context, extensionId: new URL(worker.url()).hostname };
            break;
        } catch (error) {
            lastError = error instanceof Error ? error : new Error(String(error));
            await context.close().catch(() => {});
            logWarning(`Extension service worker did not register (attempt ${attempt}/${CHROMIUM_MV3_LAUNCH_MAX_ATTEMPTS}): ${lastError.message}`);
        }
    }

    if (!launched) {
        throw lastError ?? new Error('The extension service worker did not register');
    }

    const { context, extensionId } = launched;

    try {
        logInfo(`Extension ID: ${extensionId}`);
        await sleep(WAIT_EXTRA_LONG_MS);

        const page = await context.newPage();
        const isPermissionEnabled = await enableUserScriptsPermission(page, extensionId);

        await sleep(WAIT_LONG_MS);
        await page.close();

        if (!isPermissionEnabled) {
            throw new Error(`Failed to enable the user scripts permission for the extension ${extensionId}`);
        }

        return { context, extensionId };
    } catch (error) {
        // Anything after the context launch can throw: never leave the browser
        // running, and keep the original error.
        await context.close().catch(() => {});

        throw error;
    }
};

/**
 * Closes the pages the extension opens after installation.
 *
 * @param context Browser context.
 *
 * @throws Error when a page cannot be closed.
 */
const closePostInstallPages = async (context: BrowserContext): Promise<void> => {
    const postInstallPages = context.pages().filter(
        (page) => POST_INSTALL_PAGE_URL_PARTS.some((urlPart) => page.url().includes(urlPart)),
    );

    await Promise.all(postInstallPages.map((page) => page.close()));
};

/**
 * Launches Chromium MV2 and takes the extension ID from the first extension
 * page.
 *
 * Background pages are not used: the Playwright API for them and the related
 * event stopped working in newer Playwright versions.
 *
 * @param target Nightly E2E target.
 * @param extensionPath Path to the unpacked extension build.
 *
 * @returns Browser context and the extension ID.
 *
 * @throws Error when the extension page does not appear.
 */
const launchChromiumMv2 = async (
    target: E2ENightlyTarget,
    extensionPath: string,
): Promise<ExtensionLaunchResult> => {
    const context = await launchChromiumContext(target, extensionPath);

    try {
        const extensionId = await getMv2ExtensionId(context);

        logInfo(`Extension ID: ${extensionId}`);

        return { context, extensionId };
    } catch (error) {
        // Anything after the context launch can throw: never leave the browser
        // running, and keep the original error.
        await context.close().catch(() => {});

        throw error;
    }
};

/**
 * Waits for the MV2 extension page and reads the extension ID from its address.
 *
 * @param context Browser context.
 *
 * @returns Extension ID.
 */
const getMv2ExtensionId = async (context: BrowserContext): Promise<string> => {
    const isExtensionPage = (page: Page): boolean => page.url().startsWith(CHROME_EXTENSION_PREFIX);
    const openedPage = context.pages().find(isExtensionPage);

    if (openedPage) {
        return new URL(openedPage.url()).hostname;
    }

    const extensionPage = await context.waitForEvent('page', { predicate: isExtensionPage });

    return new URL(extensionPage.url()).hostname;
};

/**
 * Resolves the internal moz-extension UUID of an installed temporary add-on.
 *
 * Primary source: the `extensions.webextensions.uuids` preference in the
 * profile's prefs.js, polled because Firefox writes preferences asynchronously.
 * Fallback: the Internal UUID shown on the about:debugging page.
 *
 * @param profileDir Profile directory passed to launchPersistentContext.
 * @param geckoId Add-on ID declared in browser_specific_settings.gecko.id.
 * @param displayName Add-on name from manifest.json (used by the fallback).
 * @param context Launched browser context.
 *
 * @returns Extension UUID without braces, lower-case.
 *
 * @throws Error when the UUID cannot be resolved.
 */
const resolveFirefoxExtensionUuid = async (
    profileDir: string,
    geckoId: string,
    displayName: string,
    context: BrowserContext,
): Promise<string> => {
    const prefsPath = path.join(profileDir, 'prefs.js');
    const deadline = Date.now() + 20_000;

    while (Date.now() < deadline) {
        if (fs.existsSync(prefsPath)) {
            const uuid = parseFirefoxExtensionUuid(fs.readFileSync(prefsPath, 'utf-8'), geckoId);

            if (uuid) {
                return uuid;
            }
        }

        await sleep(WAIT_STANDARD_MS);
    }

    logWarning(`extensions.webextensions.uuids not found in ${prefsPath}, trying about:debugging`);
    const uuid = await resolveUuidFromAboutDebugging(context, displayName);

    if (uuid) {
        return uuid;
    }

    throw new Error(
        `Unable to resolve the Firefox extension UUID for the add-on "${geckoId}". `
        + 'The add-on may have failed to load; check the browser console.',
    );
};

/**
 * Fallback UUID resolution: reads the Internal UUID from the about:debugging
 * page.
 *
 * @param context Launched browser context.
 * @param displayName Add-on name to look up (when known).
 *
 * @returns Extension UUID without braces, lower-case, or null when not found.
 */
const resolveUuidFromAboutDebugging = async (
    context: BrowserContext,
    displayName: string,
): Promise<string | null> => {
    const page = await context.newPage();

    try {
        await page.goto('about:debugging#/runtime/this-firefox');
        await page.waitForLoadState('domcontentloaded');
        await sleep(WAIT_STANDARD_MS);

        // Collect every UUID-like string shown on the page and, when the add-on
        // name is known, the one from the element that mentions it.
        const found = await page.locator('body').evaluate((body, name) => {
            const pattern = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
            const uuids = (body.textContent ?? '').match(pattern) ?? [];

            if (uuids.length <= 1) {
                return { uuids, matched: null };
            }

            // about:debugging renders one card per add-on, so the innermost
            // element that contains the add-on name holds its UUID.
            const candidates = Array.from(body.querySelectorAll('*'))
                .filter((element) => (element.textContent ?? '').includes(name))
                .sort((a, b) => (a.textContent?.length ?? 0) - (b.textContent?.length ?? 0));
            const matchedUuid = candidates
                .map((element) => (element.textContent ?? '').match(pattern))
                .find((candidate) => candidate !== null);

            return { uuids, matched: matchedUuid?.[0] ?? null };
        }, displayName);

        if (found.matched) {
            return found.matched.toLowerCase();
        }

        if (found.uuids.length === 1) {
            return found.uuids[0]?.toLowerCase() ?? null;
        }

        if (found.uuids.length > 1) {
            logWarning(`Multiple extensions found on about:debugging, using the first UUID (${found.uuids[0]})`);

            return found.uuids[0]?.toLowerCase() ?? null;
        }

        return null;
    } catch (error) {
        logWarning(`Failed to read the extension UUID from about:debugging: ${error instanceof Error ? error.message : String(error)}`);

        return null;
    } finally {
        await page.close().catch(() => {});
    }
};

/**
 * Launches Firefox once with the unpacked add-on installed as a temporary
 * add-on.
 *
 * @param extensionPath Path to the unpacked add-on directory.
 * @param geckoId Add-on ID from the manifest.
 * @param displayName Add-on name from the manifest.
 * @param profileDir Profile directory for this attempt.
 *
 * @returns Browser context and the extension UUID.
 */
const launchFirefoxOnce = async (
    extensionPath: string,
    geckoId: string,
    displayName: string,
    profileDir: string,
): Promise<ExtensionLaunchResult> => {
    const context = await withExtension(firefox, extensionPath).launchPersistentContext(profileDir, {
        headless: process.env.E2E_HEADLESS !== 'false',
        slowMo: WAIT_KEYBOARD_MS,
        firefoxUserPrefs: {
            'intl.accept_languages': 'en-US',
            // Required for temporary add-on install and content-script injection.
            'xpinstall.signatures.required': false,
            'extensions.autoDisableScopes': 0,
            'extensions.enabledScopes': 15,
        },
    });

    let extensionId: string;

    try {
        extensionId = await resolveFirefoxExtensionUuid(profileDir, geckoId, displayName, context);
    } catch (error) {
        // Never leak a running browser when the add-on did not register.
        await context.close().catch(() => {});
        throw error;
    }

    logInfo(`Extension UUID: ${extensionId}`);

    return { context, extensionId };
};

/**
 * Launches Firefox with the unpacked add-on installed as a temporary add-on.
 *
 * Each attempt is bounded by a timeout and a stuck browser is killed before
 * retrying once, because the RDP handshake in `playwright-webextext` can hang.
 *
 * @param extensionPath Path to the unpacked add-on directory.
 *
 * @returns Browser context and the extension UUID.
 *
 * @throws Error when both launch attempts fail.
 */
const launchFirefoxWithExtension = async (extensionPath: string): Promise<ExtensionLaunchResult> => {
    const manifest = JSON.parse(
        fs.readFileSync(path.join(extensionPath, 'manifest.json'), 'utf-8'),
    ) as ExtensionManifest;
    const geckoId = manifest.browser_specific_settings.gecko.id;

    let lastError: unknown;

    for (let attempt = 1; attempt <= FIREFOX_LAUNCH_MAX_ATTEMPTS; attempt += 1) {
        const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), FIREFOX_PROFILE_PREFIX));
        const attemptPromise = launchFirefoxOnce(extensionPath, geckoId, manifest.name, profileDir);

        try {
            const result = await withTimeout(
                attemptPromise,
                FIREFOX_LAUNCH_TIMEOUT_MS,
                `Firefox launch timed out after ${FIREFOX_LAUNCH_TIMEOUT_MS} ms`,
            );

            // The profile is needed only while the browser runs: remove it
            // together with the context, otherwise a full suite run leaves its
            // profiles in the system temp directory.
            const closeContext = result.context.close.bind(result.context);

            result.context.close = async (): Promise<void> => {
                try {
                    await closeContext();
                } finally {
                    removeFirefoxProfileDir(profileDir);
                }
            };

            return result;
        } catch (error) {
            // `withTimeout` does not cancel the attempt: close a context that
            // arrives after the timeout, so a slow start cannot leave a browser
            // running.
            attemptPromise.then((late) => late.context.close()).catch(() => {});

            killFirefoxProcessesForProfile(profileDir);
            removeFirefoxProfileDir(profileDir);
            lastError = error;

            logWarning(
                `Firefox launch attempt ${attempt} failed: ${error instanceof Error ? error.message : String(error)}`,
            );
        }
    }

    throw lastError;
};

/**
 * Kills the Firefox processes that use the given profile after a timed-out
 * launch, so a stuck RDP handshake cannot leak browsers.
 *
 * @param profileDir Profile directory of the stuck launch.
 */
const killFirefoxProcessesForProfile = (profileDir: string): void => {
    try {
        // No shell: the pattern is a unique absolute profile path.
        execFileSync('pkill', ['-f', profileDir], { stdio: 'ignore' });
    } catch (error) {
        // `pkill` exits with status 1 when no process matched, which is the
        // normal case after a failed (not hung) launch.
        if ((error as { status?: unknown }).status === 1) {
            return;
        }

        // Best-effort cleanup only — never fail the launch because of it.
        logWarning(`Failed to kill Firefox processes using ${profileDir}: ${error instanceof Error ? error.message : String(error)}`);
    }
};

/**
 * Removes a temporary Firefox profile directory.
 *
 * @param profileDir Profile directory to remove.
 */
const removeFirefoxProfileDir = (profileDir: string): void => {
    try {
        fs.rmSync(profileDir, { recursive: true, force: true });
    } catch (error) {
        // Best-effort cleanup only — never fail a launch because of it.
        logWarning(`Failed to remove the Firefox profile ${profileDir}: ${error instanceof Error ? error.message : String(error)}`);
    }
};
