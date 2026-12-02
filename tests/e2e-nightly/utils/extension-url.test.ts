/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for browser-agnostic extension page URLs.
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
} from 'vitest';

import { buildExtensionUrl, isFirefoxExtensionId } from './extension-url';

describe('buildExtensionUrl', () => {
    it('builds a chrome-extension URL for a Chromium extension id', () => {
        expect(buildExtensionUrl('abcdefghijklmnopabcdefghijklmnop', 'pages/options.html'))
            .toBe('chrome-extension://abcdefghijklmnopabcdefghijklmnop/pages/options.html');
    });

    it('builds a moz-extension URL for a Firefox UUID', () => {
        expect(buildExtensionUrl('01234567-89ab-cdef-0123-456789abcdef', 'pages/options.html'))
            .toBe('moz-extension://01234567-89ab-cdef-0123-456789abcdef/pages/options.html');
    });

    it('treats an upper-case UUID as a Firefox id', () => {
        expect(isFirefoxExtensionId('01234567-89AB-CDEF-0123-456789ABCDEF')).toBe(true);
        expect(buildExtensionUrl('01234567-89AB-CDEF-0123-456789ABCDEF', 'pages/options.html'))
            .toBe('moz-extension://01234567-89AB-CDEF-0123-456789ABCDEF/pages/options.html');
    });
});
