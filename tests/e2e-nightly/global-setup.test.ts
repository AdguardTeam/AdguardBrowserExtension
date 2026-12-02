/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the nightly E2E global setup.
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

import globalSetup, { assertExtensionBuild } from './global-setup';
import type * as TargetsModule from './targets';
import { E2E_NIGHTLY_TARGETS, E2ENightlyTargetId } from './targets';
import type * as ChromiumUserAgentModule from './utils/chromium-user-agent';
import { E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY } from './utils/chromium-user-agent';

const mocks = vi.hoisted(() => ({
    readHeadlessChromiumUserAgent: vi.fn(),
    ensureFirefoxPatched: vi.fn(),
    firefoxExecutablePath: vi.fn(),
    getSelectedEnv: vi.fn(),
    getSelectedTarget: vi.fn(),
    getExtensionPath: vi.fn(),
}));

vi.mock('playwright', () => ({
    chromium: {
        launch: vi.fn(),
    },
    firefox: {
        executablePath: mocks.firefoxExecutablePath,
    },
}));

vi.mock('./utils/chromium-user-agent', async (importOriginal) => ({
    ...await importOriginal<typeof ChromiumUserAgentModule>(),
    readHeadlessChromiumUserAgent: mocks.readHeadlessChromiumUserAgent,
}));

vi.mock('./utils/firefox-patch', () => ({
    ensureFirefoxPatched: mocks.ensureFirefoxPatched,
}));

vi.mock('./targets', async (importOriginal) => ({
    ...await importOriginal<typeof TargetsModule>(),
    getSelectedEnv: mocks.getSelectedEnv,
    getSelectedTarget: mocks.getSelectedTarget,
    getExtensionPath: mocks.getExtensionPath,
}));

const HEADLESS_USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
    + 'HeadlessChrome/140.0.0.0 Safari/537.36';

const HEADED_USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
    + 'Chrome/140.0.0.0 Safari/537.36';

const chromeMv3Target = E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.ChromeMv3];

const firefoxMv2Target = E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.FirefoxMv2];

let emptyDir: string;

let buildDir: string;

beforeAll(() => {
    emptyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-nightly-empty-'));
    buildDir = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-nightly-build-'));
    fs.writeFileSync(path.join(buildDir, 'manifest.json'), '{}');
});

afterAll(() => {
    fs.rmSync(emptyDir, { recursive: true, force: true });
    fs.rmSync(buildDir, { recursive: true, force: true });
});

describe('assertExtensionBuild', () => {
    it('throws with the expected path when the build directory is missing', () => {
        const missingPath = path.join(emptyDir, 'chrome-mv3');

        expect(() => assertExtensionBuild(missingPath)).toThrow(missingPath);
    });

    it('accepts a directory that contains manifest.json', () => {
        expect(() => assertExtensionBuild(buildDir)).not.toThrow();
    });
});

describe('globalSetup', () => {
    beforeEach(() => {
        mocks.readHeadlessChromiumUserAgent.mockReset();
        mocks.ensureFirefoxPatched.mockReset();
        mocks.firefoxExecutablePath.mockReset();
        mocks.getSelectedEnv.mockReset();
        mocks.getSelectedTarget.mockReset();
        mocks.getExtensionPath.mockReset();

        mocks.readHeadlessChromiumUserAgent.mockResolvedValue(HEADLESS_USER_AGENT);
        mocks.ensureFirefoxPatched.mockResolvedValue(undefined);
        mocks.firefoxExecutablePath.mockReturnValue(path.join(buildDir, 'manifest.json'));
        mocks.getSelectedEnv.mockReturnValue('dev');
        mocks.getSelectedTarget.mockReturnValue(chromeMv3Target);
        mocks.getExtensionPath.mockReturnValue(buildDir);
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        delete process.env[E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY];
    });

    it('stores the headed user agent for a headless Chromium target', async () => {
        await globalSetup();

        expect(mocks.readHeadlessChromiumUserAgent).toHaveBeenCalledTimes(1);
        expect(process.env[E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY]).toBe(HEADED_USER_AGENT);
    });

    it('does not read the user agent when E2E_HEADLESS is false', async () => {
        vi.stubEnv('E2E_HEADLESS', 'false');

        await globalSetup();

        expect(mocks.readHeadlessChromiumUserAgent).not.toHaveBeenCalled();
        expect(process.env[E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY]).toBeUndefined();
    });

    it('does not read the user agent for the Firefox target', async () => {
        mocks.getSelectedTarget.mockReturnValue(firefoxMv2Target);

        await globalSetup();

        expect(mocks.readHeadlessChromiumUserAgent).not.toHaveBeenCalled();
        expect(process.env[E2E_NIGHTLY_CHROMIUM_USER_AGENT_KEY]).toBeUndefined();
    });
});
