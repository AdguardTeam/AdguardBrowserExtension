/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file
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
    beforeAll,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { ImportConfiguration } from '../../../Extension/src/content-script/import-configuration';
import { MessageType, sendMessage } from '../../../Extension/src/common/messages';

vi.mock('../../../Extension/src/common/messages');

describe('ImportConfiguration', () => {
    let onPointerDown: (event: PointerEvent) => void;
    let link: HTMLAnchorElement;

    beforeAll(() => {
        const addEventListener = vi.spyOn(document, 'addEventListener');
        ImportConfiguration.init();
        onPointerDown = addEventListener.mock.calls[0]![1] as (event: PointerEvent) => void;
        addEventListener.mockRestore();
    });

    beforeEach(() => {
        vi.clearAllMocks();

        document.body.innerHTML = '';
        link = document.createElement('a');
        link.href = 'adguard:import_user_configuration?stealth.enabled=true';
        document.body.append(link);
    });

    // jsdom cannot create trusted events, so the listener gets a stand-in for the user's event.
    it('sends the configuration when the user presses an import link', () => {
        const event = {
            isTrusted: true,
            button: 0,
            target: link,
            preventDefault: vi.fn(),
            stopPropagation: vi.fn(),
        } as unknown as PointerEvent;

        onPointerDown(event);

        expect(event.preventDefault).toHaveBeenCalledOnce();
        expect(sendMessage).toHaveBeenCalledExactlyOnceWith({
            type: MessageType.ImportConfiguration,
            data: { queryString: 'stealth.enabled=true' },
        });
    });

    it('ignores a pointerdown dispatched on an import link by a page script', () => {
        const event = new MouseEvent('pointerdown', { bubbles: true, cancelable: true });

        link.dispatchEvent(event);

        expect(event.defaultPrevented).toBe(false);
        expect(sendMessage).not.toHaveBeenCalled();
    });
});
