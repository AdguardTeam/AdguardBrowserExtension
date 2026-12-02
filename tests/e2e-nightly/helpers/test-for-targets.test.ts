/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for skipping nightly E2E tests on selected targets.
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

import { E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId } from '../targets';

import { isSkippedOnTarget, testForTargets } from './test-for-targets';

const mocks = vi.hoisted(() => ({
    loggerInfo: vi.fn(),
}));

vi.mock('../utils/logger', () => ({
    logger: {
        info: mocks.loggerInfo,
    },
}));

beforeEach(() => {
    mocks.loggerInfo.mockReset();
});

afterEach(() => {
    vi.unstubAllEnvs();
});

describe('isSkippedOnTarget', () => {
    it('runs the test on a listed target', () => {
        expect(isSkippedOnTarget(
            [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
            E2ENightlyTargetId.ChromeMv2,
        )).toBe(false);
    });

    it('skips the test on a target that is not listed', () => {
        expect(isSkippedOnTarget(
            [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
            E2ENightlyTargetId.FirefoxMv2,
        )).toBe(true);
    });
});

describe('testForTargets', () => {
    it('logs the reason when the selected target is not listed', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.FirefoxMv2);

        testForTargets([E2ENightlyTargetId.ChromeMv3], 'reason text');

        expect(mocks.loggerInfo).toHaveBeenCalledTimes(1);
        expect(mocks.loggerInfo).toHaveBeenCalledWith('[ext.test-for-targets]: Skipped on firefox-mv2: reason text');
    });

    it('logs nothing when the selected target is listed', () => {
        vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId.ChromeMv3);

        testForTargets(
            [E2ENightlyTargetId.ChromeMv3, E2ENightlyTargetId.ChromeMv2],
            'reason text',
        );

        expect(mocks.loggerInfo).not.toHaveBeenCalled();
    });
});
