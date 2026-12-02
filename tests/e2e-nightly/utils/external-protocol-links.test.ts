/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for cancelling clicks on `abp:` and `adguard:` links.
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

import { cancelExternalProtocolNavigation } from './external-protocol-links';

/**
 * Clicks a link with the given address and reports whether the click was cancelled.
 *
 * @param href Address of the link.
 *
 * @returns True when the default action of the click was prevented.
 */
const isClickCancelled = (href: string): boolean => {
    const anchor = document.createElement('a');
    anchor.setAttribute('href', href);
    const label = document.createElement('span');
    anchor.append(label);
    document.body.append(anchor);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    label.dispatchEvent(event);
    anchor.remove();

    return event.defaultPrevented;
};

describe('cancelExternalProtocolNavigation', () => {
    cancelExternalProtocolNavigation();

    it('cancels a click on an abp: subscription link', () => {
        expect(isClickCancelled('abp:subscribe?location=https%3A%2F%2Fexample.org%2Ffilter.txt')).toBe(true);
    });

    it('cancels a click on an adguard: link', () => {
        expect(isClickCancelled('adguard:subscribe?location=https%3A%2F%2Fexample.org%2Ffilter.txt')).toBe(true);
    });

    it('leaves a click on a web link alone', () => {
        expect(isClickCancelled('#section')).toBe(false);
    });
});
