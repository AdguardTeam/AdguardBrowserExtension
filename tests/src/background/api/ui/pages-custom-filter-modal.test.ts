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
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';
import browser from 'webextension-polyfill';

import { pagesApi } from '../../../../../Extension/src/background/api/ui/pages';
import { TabsApi } from '../../../../../Extension/src/common/api/extension';
import { MessageType } from '../../../../../Extension/src/common/messages';

vi.mock('../../../../../Extension/src/background/storages/metadata');
vi.mock('../../../../../Extension/src/common/user-agent');
vi.mock('../../../../../Extension/src/common/user-scripts-api/user-scripts-api-mv3', async (importOriginal) => ({
    ...await importOriginal<object>(),
    isUserScriptsApiSupported: (): boolean => true,
}));

describe('PagesApi.openSettingsPageWithCustomFilterModal', () => {
    const originalTabsCreate = browser.tabs.create;

    beforeEach(() => {
        vi.spyOn(TabsApi, 'findOne').mockResolvedValue(undefined);
        vi.spyOn(TabsApi, 'focus').mockResolvedValue();
        vi.spyOn(TabsApi, 'reload').mockResolvedValue();

        // Cast is needed because sinon-chrome's mock types don't match
        // webextension-polyfill's function signatures.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        browser.tabs.create = vi.fn().mockResolvedValue({ id: 1 }) as any;
    });

    afterEach(() => {
        browser.tabs.create = originalTabsCreate;
        vi.restoreAllMocks();
    });

    /**
     * Sends a subscription message and returns the query of the options page
     * route which the background opened.
     *
     * @param data Subscription data from the content script.
     * @param data.url Custom filter URL.
     * @param data.title Custom filter title.
     * @param senderUrl URL of the frame with the subscription link.
     *
     * @returns Query parameters of the opened options page route.
     */
    const openModal = async (
        data: { url: string; title?: string },
        senderUrl = 'https://example.com/lists.html',
    ): Promise<URLSearchParams> => {
        await pagesApi.openSettingsPageWithCustomFilterModal(
            { type: MessageType.AddFilteringSubscription, data },
            { url: senderUrl },
        );

        const { url: openedUrl } = vi.mocked(browser.tabs.create).mock.calls[0]![0];

        // The options page reads the query of the route, which goes after the hash.
        return new URLSearchParams(openedUrl!.slice(openedUrl!.indexOf('?')));
    };

    it('keeps query syntax of the filter title inside the title parameter', async () => {
        const url = 'https://example.org/filter.txt';
        const title = 'Ads & trackers&subscribe=https://example.com/other.txt#filters';

        const query = await openModal({ url, title });

        expect(query.get('title')).toBe(title);
        expect(query.getAll('subscribe')).toEqual([url]);
    });

    it('passes the host name of the frame with the subscription link', async () => {
        const query = await openModal(
            { url: 'https://example.org/filter.txt' },
            'https://lists.example.com:8443/path/page.html?website=example.org#top',
        );

        expect(query.getAll('website')).toEqual(['lists.example.com']);
    });

    it('passes an internationalized host name in the Unicode form', async () => {
        const query = await openModal(
            { url: 'https://example.org/filter.txt' },
            'https://пример.рф/lists.html',
        );

        expect(query.getAll('website')).toEqual(['пример.рф']);
    });
});
