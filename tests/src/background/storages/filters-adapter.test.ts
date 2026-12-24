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

import browser, { type Storage } from 'webextension-polyfill';
import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    type MockInstance,
    vi,
} from 'vitest';

import { getRulesetId, getRulesetPath } from '@adguard/dnr-converter';
import { FiltersStorage as TsWebExtensionFiltersStorage } from '@adguard/tswebextension/filters-storage';
import { FilterList } from '@adguard/tswebextension';

import { mockLocalStorage } from '../../../helpers';
import { FiltersStoragesAdapter } from '../../../../Extension/src/background/storages/filters-adapter';
import { logger } from '../../../../Extension/src/common/logger';
import {
    FILTER_CONTENT_STORAGE_KEY,
    FILTER_STORAGE_KEY_COMBINER,
} from '../../../../Extension/src/background/storages/constants';
import {
    FiltersStorage as BrowserExtensionFiltersStorage,
    RawFiltersStorage,
    hybridStorage,
} from '../../../../Extension/src/background/storages';

const rawFilter = [
    '! Title: Test filter',
    '! Description: Test filter',
    '! Expires: 4 days (update frequency)',
    'example.com##.ad',
].join('\n');

const filter = new FilterList(rawFilter);

describe.skipIf(__IS_MV3__)('FiltersStoragesAdapter (MV2)', () => {
    let localStorage: Storage.StorageArea;

    beforeEach(() => {
        localStorage = mockLocalStorage();
    });

    afterEach(async () => {
        await localStorage.clear();
        await hybridStorage.clear();
    });

    it('set, get', async () => {
        await FiltersStoragesAdapter.set(1, filter);

        // Note: `get` reads the filter through `getFilterContent` and
        // `getConversionData`, so we don't need to test them separately
        const filterFromStorage = await FiltersStoragesAdapter.get(1);

        expect(filterFromStorage).not.toBeUndefined();

        expect(filterFromStorage?.getContent()).toEqual(filter.getContent());
        expect(filterFromStorage?.getConversionData()).toEqual(filter.getConversionData());
    });

    it.each([
        { title: 'null', value: null },
        { title: 'a non-string value', value: { not: 'a string' } },
    ])('treats stored content that is $title as missing', async ({ value }) => {
        const loggerErrorSpy = vi.spyOn(logger, 'error').mockImplementation(() => {});

        await FiltersStoragesAdapter.set(1, filter);

        // Simulates a value that the browser failed to read back correctly.
        const contentKey = `${FILTER_CONTENT_STORAGE_KEY}${FILTER_STORAGE_KEY_COMBINER}1`;
        await hybridStorage.set(contentKey, value);

        await expect(FiltersStoragesAdapter.getFilterContent(1)).resolves.toBeUndefined();
        // Must not return a filter list built from unusable content.
        await expect(FiltersStoragesAdapter.get(1)).resolves.toBeUndefined();
        expect(loggerErrorSpy).toHaveBeenCalled();

        loggerErrorSpy.mockRestore();
    });

    it('has', async () => {
        await FiltersStoragesAdapter.set(1, filter);
        await expect(FiltersStoragesAdapter.has(1)).resolves.toBeTruthy();
        await expect(FiltersStoragesAdapter.has(999)).resolves.toBeFalsy();
    });

    it('remove', async () => {
        await FiltersStoragesAdapter.set(1, filter);
        await expect(FiltersStoragesAdapter.has(1)).resolves.toBeTruthy();
        await FiltersStoragesAdapter.remove(1);
        await expect(FiltersStoragesAdapter.has(1)).resolves.toBeFalsy();

        // Nothing happens if we try to remove a non-existent filter
        await FiltersStoragesAdapter.remove(1);
    });

    it('setRaw', async () => {
        const filterId = 1;
        const rawFilterText = 'example.com##.ad\nexample.org##.banner';

        await FiltersStoragesAdapter.setRaw(filterId, rawFilterText);

        const result = await RawFiltersStorage.get(filterId);
        expect(result).toBe(rawFilterText);
    });
});

describe.skipIf(!__IS_MV3__)('FiltersStoragesAdapter (MV3)', () => {
    const staticFilterIds: ReadonlyArray<number> = [2, 3, 4];

    let localStorage: Storage.StorageArea;
    let getManifestSpy: MockInstance;
    let browserExtensionFiltersStorageSetSpy: MockInstance;
    let browserExtensionFiltersStorageRemoveSpy: MockInstance;
    let tsWebExtensionFiltersStorageHasSpy: MockInstance;
    let tsWebExtensionFiltersStorageGetRawFilterListSpy: MockInstance;
    let tsWebExtensionFiltersStorageGetConversionDataSpy: MockInstance;
    let rawFiltersStorageSetSpy: MockInstance;

    beforeEach(() => {
        localStorage = mockLocalStorage();

        browserExtensionFiltersStorageSetSpy = vi.spyOn(BrowserExtensionFiltersStorage, 'set');
        browserExtensionFiltersStorageRemoveSpy = vi.spyOn(BrowserExtensionFiltersStorage, 'remove');

        tsWebExtensionFiltersStorageHasSpy = vi.spyOn(TsWebExtensionFiltersStorage, 'has');

        tsWebExtensionFiltersStorageGetRawFilterListSpy = vi.spyOn(TsWebExtensionFiltersStorage, 'getRawFilterList');
        tsWebExtensionFiltersStorageGetConversionDataSpy = vi.spyOn(TsWebExtensionFiltersStorage, 'getConversionData');

        rawFiltersStorageSetSpy = vi.spyOn(RawFiltersStorage, 'set');

        // Mock static filters
        getManifestSpy = vi.spyOn(browser.runtime, 'getManifest').mockReturnValue({
            ...browser.runtime.getManifest(),
            declarative_net_request: {
                rule_resources: staticFilterIds.map((id) => ({
                    id: getRulesetId(id),
                    enabled: true,
                    path: getRulesetPath(id),
                })),
            },
        });
    });

    afterEach(async () => {
        await localStorage.clear();
        await hybridStorage.clear();

        browserExtensionFiltersStorageSetSpy.mockRestore();
        browserExtensionFiltersStorageRemoveSpy.mockRestore();

        tsWebExtensionFiltersStorageHasSpy.mockRestore();

        tsWebExtensionFiltersStorageGetRawFilterListSpy.mockRestore();
        tsWebExtensionFiltersStorageGetConversionDataSpy.mockRestore();

        rawFiltersStorageSetSpy.mockRestore();

        getManifestSpy.mockRestore();
    });

    it('staticFilterIds should be set correctly', async () => {
        // Trigger retrieval of static filters
        await FiltersStoragesAdapter.set(1, filter);

        const staticFilterIdsDescriptor = Object.getOwnPropertyDescriptor(FiltersStoragesAdapter, 'staticFilterIds');
        const cachedStaticFilterIds = staticFilterIdsDescriptor?.value;

        expect(cachedStaticFilterIds).toBeInstanceOf(Set);
        expect(cachedStaticFilterIds).toEqual(new Set(staticFilterIds));
    });

    it('set, get', async () => {
        await FiltersStoragesAdapter.set(1, filter);

        // Note: `get` reads the filter through `getFilterContent` and
        // `getConversionData`, so we don't need to test them separately
        const filterFromStorage = await FiltersStoragesAdapter.get(1);

        expect(filterFromStorage).not.toBeUndefined();

        expect(filterFromStorage?.getContent()).toEqual(filter.getContent());
        expect(filterFromStorage?.getConversionData()).toEqual(filter.getConversionData());
    });

    it('get should read static filters from the tswebextension storage', async () => {
        const staticFilterId = 2;

        tsWebExtensionFiltersStorageGetRawFilterListSpy.mockResolvedValue(filter.getContent());
        tsWebExtensionFiltersStorageGetConversionDataSpy.mockResolvedValue(filter.getConversionData());

        const filterFromStorage = await FiltersStoragesAdapter.get(staticFilterId);

        expect(tsWebExtensionFiltersStorageGetRawFilterListSpy).toHaveBeenCalledWith(staticFilterId);
        expect(tsWebExtensionFiltersStorageGetConversionDataSpy).toHaveBeenCalledWith(staticFilterId);

        expect(filterFromStorage).not.toBeUndefined();
        expect(filterFromStorage?.getContent()).toEqual(filter.getContent());
        expect(filterFromStorage?.getConversionData()).toEqual(filter.getConversionData());
        expect(filterFromStorage?.getOriginalRuleText(0)).toEqual('! Title: Test filter');
    });

    it('set should not save static filters', async () => {
        await FiltersStoragesAdapter.set(2, filter);

        expect(browserExtensionFiltersStorageSetSpy).not.toHaveBeenCalled();
    });

    it('set should log static-write skip at debug level, not warn', async () => {
        const debugSpy = vi.spyOn(logger, 'debug').mockImplementation(() => {});
        const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});

        await FiltersStoragesAdapter.set(2, filter);

        expect(warnSpy).not.toHaveBeenCalled();
        expect(debugSpy).toHaveBeenCalled();

        debugSpy.mockRestore();
        warnSpy.mockRestore();
    });

    it('setRaw should not save raw filter for static filters', async () => {
        await FiltersStoragesAdapter.setRaw(2, rawFilter);

        expect(rawFiltersStorageSetSpy).not.toHaveBeenCalled();
    });

    it('setRaw should save raw filter for non-static filters', async () => {
        await FiltersStoragesAdapter.setRaw(1, rawFilter);

        expect(rawFiltersStorageSetSpy).toHaveBeenCalledWith(1, rawFilter);
    });

    it('setRaw should log static-write skip at debug level, not warn', async () => {
        const debugSpy = vi.spyOn(logger, 'debug').mockImplementation(() => {});
        const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});

        await FiltersStoragesAdapter.setRaw(2, rawFilter);

        expect(warnSpy).not.toHaveBeenCalled();
        expect(debugSpy).toHaveBeenCalled();

        debugSpy.mockRestore();
        warnSpy.mockRestore();
    });

    it('has', async () => {
        await FiltersStoragesAdapter.set(1, filter);
        await expect(FiltersStoragesAdapter.has(1)).resolves.toBeTruthy();
        await expect(FiltersStoragesAdapter.has(999)).resolves.toBeFalsy();
    });

    it('has works for static filters', async () => {
        // We just need to check that the method was called with the correct argument
        await FiltersStoragesAdapter.has(2);

        expect(tsWebExtensionFiltersStorageHasSpy).toHaveBeenCalledWith(2);
    });

    it('remove', async () => {
        await FiltersStoragesAdapter.set(1, filter);
        await expect(FiltersStoragesAdapter.has(1)).resolves.toBeTruthy();
        await FiltersStoragesAdapter.remove(1);
        await expect(FiltersStoragesAdapter.has(1)).resolves.toBeFalsy();

        // Nothing happens if we try to remove a non-existent filter
        await FiltersStoragesAdapter.remove(1);
    });

    it('remove should not remove static filters', async () => {
        await FiltersStoragesAdapter.remove(2);

        expect(browserExtensionFiltersStorageRemoveSpy).not.toHaveBeenCalled();
    });

    it('remove should log static-write skip at debug level, not warn', async () => {
        const debugSpy = vi.spyOn(logger, 'debug').mockImplementation(() => {});
        const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});

        await FiltersStoragesAdapter.remove(2);

        expect(warnSpy).not.toHaveBeenCalled();
        expect(debugSpy).toHaveBeenCalled();

        debugSpy.mockRestore();
        warnSpy.mockRestore();
    });
});
