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
    type Mock,
    vi,
} from 'vitest';

import { FilterList } from '@adguard/tswebextension';

import {
    AllowlistApi,
    CanvasProtectionApi,
    DocumentBlockApi,
    FiltersApi,
    SettingsApi,
    UserRulesApi,
} from '../../../../Extension/src/background/api';
import { Engine } from '../../../../Extension/src/background/engine/engine-mv2';
import { FiltersStoragesAdapter } from '../../../../Extension/src/background/storages/filters-adapter';
import { logger } from '../../../../Extension/src/common/logger';

const ENABLED_FILTER_IDS = [1, 2, 3];
const BROKEN_FILTER_ID = 2;

const createFilterList = (filterId: number): FilterList => new FilterList(`example.com##.ad-${filterId}`, filterId);

/**
 * Returns ids of the filters passed to the engine in the given configuration.
 *
 * @param call Arguments of the `start` or `configure` call.
 *
 * @returns Sorted filter ids.
 */
const getFilterIds = (call: unknown[] | undefined): number[] => {
    const [configuration] = (call ?? []) as [{ filters: { filterId: number }[] }?];

    return (configuration?.filters ?? []).map(({ filterId }) => filterId).sort();
};

describe.skipIf(__IS_MV3__)('Engine (MV2): filters with unavailable rules', () => {
    let engine: Engine;
    let start: Mock;
    let configure: Mock;
    let brokenFilterIsReadable: boolean;

    beforeEach(() => {
        engine = new Engine();
        // `createTsWebExtension` builds a real instance, so replace its
        // methods that would actually start the filtering.
        const startResult = { conversionErrors: [], canvasProtection: undefined };
        start = vi.spyOn(engine.api, 'start').mockResolvedValue(startResult as any) as unknown as Mock;
        configure = vi.spyOn(engine.api, 'configure').mockResolvedValue(startResult as any) as unknown as Mock;
        vi.spyOn(engine.api, 'getRulesCount').mockReturnValue(0);

        brokenFilterIsReadable = false;

        vi.spyOn(FiltersApi, 'getEnabledFilters').mockReturnValue(ENABLED_FILTER_IDS);
        vi.spyOn(FiltersApi, 'isFilterTrusted').mockReturnValue(true);
        vi.spyOn(FiltersStoragesAdapter, 'get').mockImplementation(async (filterId: number) => {
            if (filterId === BROKEN_FILTER_ID && !brokenFilterIsReadable) {
                return undefined;
            }

            return createFilterList(filterId);
        });
        vi.spyOn(SettingsApi, 'getTsWebExtConfiguration').mockReturnValue({} as any);
        vi.spyOn(AllowlistApi, 'isEnabled').mockReturnValue(false);
        vi.spyOn(UserRulesApi, 'isEnabled').mockReturnValue(false);
        vi.spyOn(DocumentBlockApi, 'getTrustedDomains').mockResolvedValue([]);
        vi.spyOn(CanvasProtectionApi, 'logResult').mockImplementation(() => {});
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('starts without the filter whose rules are unavailable and restores it afterwards', async () => {
        const restoreFilters = vi.spyOn(FiltersApi, 'restoreFilters').mockImplementation(async () => {
            brokenFilterIsReadable = true;
            return [BROKEN_FILTER_ID];
        });

        await engine.start();

        // The engine does not fail and starts with the filters it has.
        expect(start).toHaveBeenCalledTimes(1);
        expect(getFilterIds(start.mock.calls[0])).toEqual([1, 3]);

        // The missing filter is downloaded again and applied to the running engine.
        await vi.waitFor(() => expect(configure).toHaveBeenCalledTimes(1));
        expect(restoreFilters).toHaveBeenCalledWith([BROKEN_FILTER_ID]);
        expect(getFilterIds(configure.mock.calls[0])).toEqual([1, 2, 3]);
    });

    it('treats a filter as unavailable if reading it throws', async () => {
        vi.spyOn(logger, 'error').mockImplementation(() => {});
        vi.spyOn(FiltersStoragesAdapter, 'get').mockImplementation(async (filterId: number) => {
            if (filterId === BROKEN_FILTER_ID) {
                throw new Error('read failed');
            }

            return createFilterList(filterId);
        });
        const restoreFilters = vi.spyOn(FiltersApi, 'restoreFilters').mockResolvedValue([]);

        await engine.start();

        expect(getFilterIds(start.mock.calls[0])).toEqual([1, 3]);
        await vi.waitFor(() => expect(restoreFilters).toHaveBeenCalledWith([BROKEN_FILTER_ID]));
    });

    it('does not restore anything when all filters are readable', async () => {
        brokenFilterIsReadable = true;
        const restoreFilters = vi.spyOn(FiltersApi, 'restoreFilters');

        await engine.start();

        expect(getFilterIds(start.mock.calls[0])).toEqual([1, 2, 3]);
        expect(restoreFilters).not.toHaveBeenCalled();
        expect(configure).not.toHaveBeenCalled();
    });

    it('does not update the engine when no filter could be restored', async () => {
        vi.spyOn(logger, 'error').mockImplementation(() => {});
        const restoreFilters = vi.spyOn(FiltersApi, 'restoreFilters').mockResolvedValue([]);

        await engine.start();

        await vi.waitFor(() => expect(restoreFilters).toHaveBeenCalledTimes(1));
        await vi.waitFor(() => expect(logger.error).toHaveBeenCalled());
        expect(configure).not.toHaveBeenCalled();
    });

    it('keeps the engine running when restoring the filters fails', async () => {
        vi.spyOn(logger, 'error').mockImplementation(() => {});
        vi.spyOn(FiltersApi, 'restoreFilters').mockRejectedValue(new Error('offline'));

        await expect(engine.start()).resolves.toBeUndefined();

        await vi.waitFor(() => expect(logger.error).toHaveBeenCalled());
        expect(configure).not.toHaveBeenCalled();
    });

    it('does not try to restore filters on update, to avoid repeated downloads', async () => {
        const restoreFilters = vi.spyOn(FiltersApi, 'restoreFilters');

        await engine.update();

        expect(configure).toHaveBeenCalledTimes(1);
        expect(getFilterIds(configure.mock.calls[0])).toEqual([1, 3]);
        expect(restoreFilters).not.toHaveBeenCalled();
    });
});
