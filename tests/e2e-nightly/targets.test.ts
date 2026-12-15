/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the nightly E2E targets and selected-run helpers.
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

import path from 'node:path';

import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { BuildTargetEnv } from '../../constants';
import { BUILD_PATH } from '../../tools/constants';

import {
    E2E_NIGHTLY_ENV_KEY,
    E2E_NIGHTLY_TARGETS,
    E2E_NIGHTLY_TARGET_KEY,
    E2ENightlyBrowser,
    E2ENightlyTargetId,
    getExtensionPath,
    getReportDir,
    getSelectedEnv,
    getSelectedTarget,
    isFirefoxTarget,
    isMv3Target,
} from './targets';

describe('getExtensionPath', () => {
    it('resolves the chrome-mv3 build directory', () => {
        expect(getExtensionPath(BuildTargetEnv.Dev, E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.ChromeMv3]))
            .toBe(path.join(BUILD_PATH, 'dev', 'chrome-mv3'));
    });

    it('resolves the chrome-mv2 build directory', () => {
        expect(getExtensionPath(BuildTargetEnv.Dev, E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.ChromeMv2]))
            .toBe(path.join(BUILD_PATH, 'dev', 'chrome-mv2'));
    });

    it('resolves the firefox-amo build directory for firefox-mv2', () => {
        expect(getExtensionPath(BuildTargetEnv.Beta, E2E_NIGHTLY_TARGETS[E2ENightlyTargetId.FirefoxMv2]))
            .toBe(path.join(BUILD_PATH, 'beta', 'firefox-amo'));
    });
});

describe('getSelectedTarget', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('returns the target selected through the environment', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.FirefoxMv2);

        const target = getSelectedTarget();

        expect(target.browser).toBe(E2ENightlyBrowser.Firefox);
        expect(target.isMv3).toBe(false);
    });

    it('throws when no target is selected', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, '');

        expect(() => getSelectedTarget()).toThrow('pnpm test:e2e:nightly');
    });
});

describe('getSelectedEnv', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('returns the build env selected through the environment', () => {
        vi.stubEnv(E2E_NIGHTLY_ENV_KEY, BuildTargetEnv.Beta);

        expect(getSelectedEnv()).toBe(BuildTargetEnv.Beta);
    });

    it('throws when no build env is selected', () => {
        vi.stubEnv(E2E_NIGHTLY_ENV_KEY, '');

        expect(() => getSelectedEnv()).toThrow('pnpm test:e2e:nightly');
    });
});

describe('getReportDir', () => {
    it('places reports under tests-reports/e2e-nightly/<target>', () => {
        expect(getReportDir(E2ENightlyTargetId.ChromeMv2))
            .toBe(path.join('tests-reports', 'e2e-nightly', 'chrome-mv2'));
    });
});

describe('isFirefoxTarget', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('reports a Firefox target', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.FirefoxMv2);

        expect(isFirefoxTarget()).toBe(true);
    });

    it('reports a Chromium target', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.ChromeMv2);

        expect(isFirefoxTarget()).toBe(false);
    });
});

describe('isMv3Target', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('reports a Manifest V3 target', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.ChromeMv3);

        expect(isMv3Target()).toBe(true);
    });

    it('reports a Manifest V2 target', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.FirefoxMv2);

        expect(isMv3Target()).toBe(false);
    });
});
