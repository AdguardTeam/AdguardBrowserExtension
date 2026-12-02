/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the report paths of the nightly E2E suite.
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

import { E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId } from '../targets';

import {
    getAttachmentPath,
    getDownloadPath,
    getScreenshotsDir,
} from './test-utils';

describe('getScreenshotsDir', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('places failure screenshots under the report directory of the selected target', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.ChromeMv2);

        expect(getScreenshotsDir())
            .toBe(path.join('tests-reports', 'e2e-nightly', 'chrome-mv2', 'screenshots'));
    });
});

describe('getDownloadPath', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('places downloaded files under the report directory of the selected target', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.FirefoxMv2);

        expect(getDownloadPath('export.txt'))
            .toBe(path.join('tests-reports', 'e2e-nightly', 'firefox-mv2', 'downloads', 'export.txt'));
    });
});

describe('getAttachmentPath', () => {
    it('resolves a file in the attachments folder of the suite', () => {
        expect(getAttachmentPath('empty.txt'))
            .toBe(path.join(process.cwd(), 'tests', 'e2e-nightly', 'attachments', 'empty.txt'));
    });
});
