/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the target-aware click helper of the nightly E2E suite.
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

import { type Locator } from 'playwright';
import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { E2E_NIGHTLY_TARGET_KEY, E2ENightlyTargetId } from '../targets';

import { WAIT_EXTRA_LONG_MS } from './time-utils';

type FakeLocator = {
    click: ReturnType<typeof vi.fn>;
    evaluate: ReturnType<typeof vi.fn>;
};

/**
 * Creates a stand-in locator that records click and evaluate calls.
 *
 * @returns Stand-in locator.
 */
const createLocator = (): FakeLocator => ({
    click: vi.fn().mockResolvedValue(undefined),
    evaluate: vi.fn().mockResolvedValue(undefined),
});

/**
 * Loads the module for a target, because the module reads the target on import.
 *
 * @param targetId Target identifier to select.
 *
 * @returns Imported click helpers.
 */
const loadSafeClick = async (targetId: E2ENightlyTargetId) => {
    vi.stubEnv(E2E_NIGHTLY_TARGET_KEY, targetId);
    vi.resetModules();

    return import('./safe-click');
};

/**
 * Creates the Playwright timeout error the fallback reacts to.
 *
 * @returns Timeout error.
 */
const createTimeoutError = (): Error => new Error('locator.click: Timeout 10000ms exceeded.');

describe('clickForTarget', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('clicks the locator directly on a Chromium target', async () => {
        const { clickForTarget } = await loadSafeClick(E2ENightlyTargetId.ChromeMv3);
        const locator = createLocator();

        await clickForTarget(locator as unknown as Locator, { force: true });

        expect(locator.click).toHaveBeenCalledTimes(1);
        expect(locator.click).toHaveBeenCalledWith({ force: true });
        expect(locator.evaluate).not.toHaveBeenCalled();
    });

    it('passes no options to the direct click when none are given', async () => {
        const { clickForTarget } = await loadSafeClick(E2ENightlyTargetId.ChromeMv2);
        const locator = createLocator();

        await clickForTarget(locator as unknown as Locator);

        expect(locator.click).toHaveBeenCalledWith(undefined);
        expect(locator.evaluate).not.toHaveBeenCalled();
    });

    it('does not fall back on a Chromium target when the click times out', async () => {
        const { clickForTarget } = await loadSafeClick(E2ENightlyTargetId.ChromeMv3);
        const locator = createLocator();
        const error = createTimeoutError();
        locator.click.mockRejectedValueOnce(error);

        await expect(clickForTarget(locator as unknown as Locator)).rejects.toBe(error);
        expect(locator.evaluate).not.toHaveBeenCalled();
    });

    it('uses the fallback click timeout on Firefox', async () => {
        const { clickForTarget } = await loadSafeClick(E2ENightlyTargetId.FirefoxMv2);
        const locator = createLocator();

        await clickForTarget(locator as unknown as Locator);

        expect(locator.click).toHaveBeenCalledWith({ timeout: WAIT_EXTRA_LONG_MS, force: undefined });
    });

    it('falls back to a native click on Firefox when the click times out', async () => {
        const { clickForTarget } = await loadSafeClick(E2ENightlyTargetId.FirefoxMv2);
        const locator = createLocator();
        locator.click.mockRejectedValueOnce(createTimeoutError());

        await expect(clickForTarget(locator as unknown as Locator)).resolves.toBeUndefined();
        expect(locator.evaluate).toHaveBeenCalledTimes(1);
    });
});
