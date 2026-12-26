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
    type MockInstance,
    vi,
} from 'vitest';

// Note: import from the `api` barrel first, it resolves circular imports between its modules.
import { CommonFilterApi, network } from '../../../../../Extension/src/background/api';
import { CommonFilterApiCommon } from '../../../../../Extension/src/background/api/filters/common/common-common';
import { FiltersStoragesAdapter } from '../../../../../Extension/src/background/storages/filters-adapter';
import {
    filterStateStorage,
    filterVersionStorage,
    settingsStorage,
} from '../../../../../Extension/src/background/storages';

const FILTER_ID = 1;

const filterHeader = [
    '! Title: Test filter',
    '! Description: Test filter',
    '! Version: 1.0.0.1',
    '! TimeUpdated: 2026-12-23T00:00:00+00:00',
    '! Expires: 4 days (update frequency)',
];

const filterRules = [...filterHeader, 'example.com##.ad'];

describe.skipIf(__IS_MV3__)('CommonFilterApi.loadFilterRulesFromBackend (MV2)', () => {
    let calls: string[];
    let adapterSetSpy: MockInstance;
    let adapterSetRawSpy: MockInstance;

    beforeEach(() => {
        calls = [];

        vi.spyOn(settingsStorage, 'get').mockReturnValue(false);
        vi.spyOn(network, 'downloadFilterRules').mockResolvedValue({
            filter: filterRules,
            rawFilter: filterRules.join('\n'),
            isPatchUpdateFailed: false,
        });
        vi.spyOn(CommonFilterApiCommon, 'getFilterMetadata').mockReturnValue({
            filterId: FILTER_ID,
            groupId: 1,
            name: 'Test filter',
            description: 'Test filter',
            homepage: '',
            version: '1.0.0.0',
            expires: 345600,
            timeUpdated: '2026-12-22T00:00:00+00:00',
            displayNumber: 1,
            diffPath: '',
            tags: [],
        } as unknown as ReturnType<typeof CommonFilterApiCommon.getFilterMetadata>);

        vi.spyOn(FiltersStoragesAdapter, 'getOriginal').mockResolvedValue(undefined);
        adapterSetSpy = vi.spyOn(FiltersStoragesAdapter, 'set').mockImplementation(async () => {
            calls.push('content');
        });
        adapterSetRawSpy = vi.spyOn(FiltersStoragesAdapter, 'setRaw').mockImplementation(async () => {
            calls.push('raw content');
        });

        vi.spyOn(filterStateStorage, 'get').mockReturnValue(undefined);
        vi.spyOn(filterStateStorage, 'set').mockImplementation(() => {
            calls.push('state');
        });
        vi.spyOn(filterVersionStorage, 'get').mockReturnValue(undefined);
        vi.spyOn(filterVersionStorage, 'set').mockImplementation(() => {
            calls.push('version');
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('stores the content before marking the filter as loaded', async () => {
        await CommonFilterApi.loadFilterRulesFromBackend({ filterId: FILTER_ID, ignorePatches: true }, true);

        expect(calls).toEqual(['content', 'raw content', 'state', 'version']);
    });

    it('does not mark the filter as loaded when the content cannot be stored', async () => {
        adapterSetSpy.mockRejectedValueOnce(new Error('Transaction failed'));

        await expect(
            CommonFilterApi.loadFilterRulesFromBackend({ filterId: FILTER_ID, ignorePatches: true }, true),
        ).rejects.toThrow('Transaction failed');

        expect(filterStateStorage.set).not.toHaveBeenCalled();
        expect(filterVersionStorage.set).not.toHaveBeenCalled();
    });

    it('does not mark the filter as loaded when the raw content cannot be stored', async () => {
        adapterSetRawSpy.mockRejectedValueOnce(new Error('Transaction failed'));

        await expect(
            CommonFilterApi.loadFilterRulesFromBackend({ filterId: FILTER_ID, ignorePatches: true }, true),
        ).rejects.toThrow('Transaction failed');

        expect(filterStateStorage.set).not.toHaveBeenCalled();
        expect(filterVersionStorage.set).not.toHaveBeenCalled();
    });

    it('does not change the filter state when the downloaded filter has no metadata', async () => {
        vi.spyOn(CommonFilterApiCommon, 'getFilterMetadata').mockReturnValue(undefined);

        await expect(
            CommonFilterApi.loadFilterRulesFromBackend({ filterId: FILTER_ID, ignorePatches: true }, true),
        ).rejects.toThrow(`Not found metadata for filter id ${FILTER_ID}`);

        expect(adapterSetSpy).not.toHaveBeenCalled();
        expect(filterStateStorage.set).not.toHaveBeenCalled();
        expect(filterVersionStorage.set).not.toHaveBeenCalled();
    });
});
