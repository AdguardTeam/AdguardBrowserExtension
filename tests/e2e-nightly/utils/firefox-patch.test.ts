/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the single-occurrence replacement used by the Playwright
 * Firefox patch.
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
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { replaceExactlyOnce } from './firefox-patch';

vi.mock('playwright', () => ({
    firefox: {
        executablePath: (): string => '',
    },
}));

describe('replaceExactlyOnce', () => {
    it('replaces the single occurrence of the needle', () => {
        expect(replaceExactlyOnce('lock marionette', 'marionette', 'juggler', 'playwright.cfg'))
            .toBe('lock juggler');
    });

    it('throws an incompatible-build error when the needle is missing', () => {
        const fileLabel = 'omni.ja:modules/addons/AddonSettings.sys.mjs';

        expect(() => replaceExactlyOnce('nothing to patch', 'needle', 'replacement', fileLabel))
            .toThrow(`${fileLabel}`);
        expect(() => replaceExactlyOnce('nothing to patch', 'needle', 'replacement', fileLabel))
            .toThrow('incompatible with this Playwright Firefox build');
    });

    it('throws an incompatible-build error when the needle occurs more than once', () => {
        expect(() => replaceExactlyOnce('needle and needle', 'needle', 'replacement', 'playwright.cfg'))
            .toThrow('incompatible with this Playwright Firefox build');
    });
});
