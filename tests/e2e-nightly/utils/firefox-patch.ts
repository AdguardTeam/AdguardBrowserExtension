/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Patch the bundled Playwright Firefox in place so Juggler can drive
 * `moz-extension://` pages.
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
 * Vendored from DuckDuckGo's `firefox-webext-playwright-harness`
 * (https://github.com/duckduckgo/firefox-webext-playwright-harness), Apache-2.0,
 * `ensureFirefoxPatched()` / `replaceExactlyOnce()`. It is the only known
 * workaround for Playwright's missing Firefox extension support
 * (microsoft/playwright#7297): Playwright's bundled Firefox bails out early on
 * `moz-extension://` frames in `JugglerFrameChild.jsm`, so `page.goto()` to an
 * extension page never commits.
 *
 * The patch is idempotent (marker in playwright.cfg) and version-locked: if the
 * needles stop matching a future Playwright Firefox build, it fails loudly
 * instead of silently writing a broken omni.ja.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

import JSZip from 'jszip';
import { firefox } from 'playwright';

const CFG_MARKER = '// --- Firefox Playwright Harness ---';

const ADDON_SETTINGS_FILE = 'modules/addons/AddonSettings.sys.mjs';

const JUGGLER_FRAME_CHILD_FILE = 'chrome/juggler/content/content/JugglerFrameChild.jsm';

const PATCH_LOCK_WAIT_MS = 60_000;

// Patching takes seconds, so an older lock was left by a killed process. The
// limit is shorter than the wait: a waiting run always gets past such a lock.
const PATCH_LOCK_STALE_MS = 30_000;

const PATCH_LOCK_POLL_MS = 500;

let firefoxPatched = false;

/**
 * Replaces exactly one occurrence of a needle in the content.
 *
 * @param content Content to modify.
 * @param needle Text to replace.
 * @param replacement Replacement text.
 * @param fileLabel Label of the patched file for error messages.
 *
 * @returns Content with the single occurrence replaced.
 *
 * @throws Error when the needle is missing or occurs more than once.
 */
export const replaceExactlyOnce = (
    content: string,
    needle: string,
    replacement: string,
    fileLabel: string,
): string => {
    const first = content.indexOf(needle);

    if (first === -1) {
        throw new Error(
            `Firefox patch needle not found in ${fileLabel}: ${JSON.stringify(needle)}. `
            + 'The harness is incompatible with this Playwright Firefox build.',
        );
    }

    if (content.indexOf(needle, first + needle.length) !== -1) {
        throw new Error(
            `Firefox patch needle occurs more than once in ${fileLabel}: ${JSON.stringify(needle)}. `
            + 'The harness is incompatible with this Playwright Firefox build.',
        );
    }

    return content.slice(0, first) + replacement + content.slice(first + needle.length);
};

/**
 * Acquires an exclusive lock directory, waiting for concurrent patch attempts
 * to finish and cleaning up locks left by a crashed process.
 *
 * @param lockPath Path of the lock directory to create.
 *
 * @throws Error when the lock is not acquired before the wait limit.
 */
const acquirePatchLock = async (lockPath: string): Promise<void> => {
    const deadline = Date.now() + PATCH_LOCK_WAIT_MS;
    let acquired = false;

    while (!acquired && Date.now() < deadline) {
        try {
            await fs.mkdir(lockPath);
            acquired = true;
        } catch {
            // Lock exists — clean it up when stale (crashed process), then retry.
            let lockGone = false;

            try {
                const stat = await fs.stat(lockPath);

                if (Date.now() - stat.mtimeMs > PATCH_LOCK_STALE_MS) {
                    await fs.rmdir(lockPath);
                    lockGone = true;
                }
            } catch {
                // Lock disappeared between stat and rmdir — retry immediately.
                lockGone = true;
            }

            if (!lockGone) {
                await new Promise((resolve) => {
                    setTimeout(resolve, PATCH_LOCK_POLL_MS);
                });
            }
        }
    }

    if (!acquired) {
        throw new Error(
            `Timed out waiting for the Firefox patch lock. Remove ${lockPath} if no other run is patching Firefox.`,
        );
    }
};

/**
 * Applies the omni.ja and playwright.cfg patches. Callers must hold the patch
 * lock and have verified the marker is absent.
 *
 * @param omniPath Path to omni.ja.
 * @param cfgPath Path to playwright.cfg.
 * @param cfgContent Current playwright.cfg content.
 *
 * @throws Error when the Firefox build does not contain the expected needles.
 */
const patchFirefoxInstall = async (
    omniPath: string,
    cfgPath: string,
    cfgContent: string,
): Promise<void> => {
    // Compute both replacements up front (asserting each needle matches exactly
    // once) BEFORE mutating the zip, so an incompatible Firefox build fails
    // loudly here rather than silently writing an unpatched omni.ja.
    const zip = await JSZip.loadAsync(await fs.readFile(omniPath));

    const addonSettingsFile = zip.file(ADDON_SETTINGS_FILE);

    if (!addonSettingsFile) {
        throw new Error(`${ADDON_SETTINGS_FILE} not found in omni.ja`);
    }

    const patchedAddonSettings = replaceExactlyOnce(
        await addonSettingsFile.async('string'),
        'makeConstant("EXPERIMENTS_ENABLED", false)',
        'makeConstant("EXPERIMENTS_ENABLED", true)',
        `omni.ja:${ADDON_SETTINGS_FILE}`,
    );

    const jugglerFrameChildFile = zip.file(JUGGLER_FRAME_CHILD_FILE);

    if (!jugglerFrameChildFile) {
        throw new Error(`${JUGGLER_FRAME_CHILD_FILE} not found in omni.ja`);
    }

    const patchedJugglerFrameChild = replaceExactlyOnce(
        await jugglerFrameChildFile.async('string'),
        'moz-extension://',
        'moz-extension-DISABLED://',
        `omni.ja:${JUGGLER_FRAME_CHILD_FILE}`,
    );

    zip.file(ADDON_SETTINGS_FILE, patchedAddonSettings);
    zip.file(JUGGLER_FRAME_CHILD_FILE, patchedJugglerFrameChild);

    // Write-to-temp + rename so a crash mid-write can't leave a truncated
    // omni.ja (Firefox would be unbootable until reinstalled). The cfg marker
    // below is written only after omni.ja is safely in place.
    const omniTmpPath = `${omniPath}.tmp-${process.pid}`;
    await fs.writeFile(omniTmpPath, await zip.generateAsync({ type: 'nodebuffer', compression: 'STORE' }));
    await fs.rename(omniTmpPath, omniPath);

    // Patch playwright.cfg: lock marionette.running for runtime experiment support.
    const cfgTmpPath = `${cfgPath}.tmp-${process.pid}`;
    const cfgFooter = [
        '',
        CFG_MARKER,
        'lockPref("marionette.running", true);',
        '// --- End Firefox Playwright Harness ---',
    ].join('\n');

    await fs.writeFile(cfgTmpPath, `${cfgContent}${cfgFooter}\n`);
    await fs.rename(cfgTmpPath, cfgPath);
};

/**
 * Patches the Playwright Firefox installation in place to allow Juggler to
 * interact with `moz-extension://` pages.
 *
 * Three files are patched (idempotently, using a marker in playwright.cfg):
 * 1. omni.ja — flip EXPERIMENTS_ENABLED from false to true;
 * 2. omni.ja — neuter JugglerFrameChild.jsm's `moz-extension://` early return;
 * 3. playwright.cfg — lock marionette.running so Cu.isInAutomation returns true.
 *
 * @throws Error when the patch is attempted from a Vitest worker or when the
 * installed Firefox build does not match the patch.
 */
export const ensureFirefoxPatched = async (): Promise<void> => {
    if (firefoxPatched) {
        return;
    }

    const binDir = path.dirname(firefox.executablePath());
    // macOS packages Firefox as an .app bundle: the binary lives in
    // Contents/MacOS while playwright.cfg and omni.ja live in Contents/Resources.
    // On Linux the binary and these resources share one directory.
    const firefoxDir = process.platform === 'darwin' ? path.join(binDir, '..', 'Resources') : binDir;
    const cfgPath = path.join(firefoxDir, 'playwright.cfg');
    const cfgContent = await fs.readFile(cfgPath, 'utf8');

    if (cfgContent.includes(CFG_MARKER)) {
        firefoxPatched = true;
        return;
    }

    // Parallel workers patching the same install concurrently could corrupt
    // omni.ja — the patch must be applied once, before workers start.
    if (process.env.VITEST_WORKER_ID !== undefined || process.env.VITEST_POOL_ID !== undefined) {
        throw new Error(
            "Playwright's bundled Firefox has not been patched for extension tests. "
            + 'Apply the patch from the Vitest global setup before workers start.',
        );
    }

    // Serialize the patch across processes (e.g. two CI jobs on the same agent)
    // with a lock directory, so omni.ja can never be patched twice.
    const omniPath = path.join(firefoxDir, 'omni.ja');
    const lockPath = `${omniPath}.patch-lock`;

    await acquirePatchLock(lockPath);

    try {
        // Double-checked locking: another process may have patched while we
        // waited for the lock.
        const currentCfg = await fs.readFile(cfgPath, 'utf8');

        if (currentCfg.includes(CFG_MARKER)) {
            return;
        }

        await patchFirefoxInstall(omniPath, cfgPath, currentCfg);
    } finally {
        await fs.rmdir(lockPath).catch(() => {});
    }

    firefoxPatched = true;
};
