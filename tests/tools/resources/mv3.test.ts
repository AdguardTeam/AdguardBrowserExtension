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
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { excludeUnsafeRules } from '@adguard/dnr-rulesets';

import { AssetsFiltersBrowser } from '../../../tools/constants';
import {
    LOCAL_RESOURCES_NONE,
    LOCAL_RESOURCES_OPTION,
    excludeAllMv3UnsafeRules,
    resolveLocalResourcesBrowsers,
} from '../../../tools/resources/mv3';

const dnrRulesetsMock = vi.hoisted(() => ({
    BrowserFilters: {
        ChromiumMv3: 'chromium-mv3',
        OperaMv3: 'opera-mv3',
        EdgeMv3: 'edge-mv3',
    },
    excludeUnsafeRules: vi.fn(),
}));

vi.mock('@adguard/dnr-rulesets', () => dnrRulesetsMock);

type Deferred = ReturnType<typeof Promise.withResolvers<void>>;

const createDeferredTuple = (): [Deferred, Deferred, Deferred] => [
    Promise.withResolvers<void>(),
    Promise.withResolvers<void>(),
    Promise.withResolvers<void>(),
];

type SequentialMock = {
    started: [Deferred, Deferred, Deferred];
    finished: [Deferred, Deferred, Deferred];
    calls: Parameters<typeof excludeUnsafeRules>[0][];
    activeCount: () => number;
    maxActiveCount: () => number;
};

const installSequentialMock = (): SequentialMock => {
    const started = createDeferredTuple();
    const finished = createDeferredTuple();
    const calls: Parameters<typeof excludeUnsafeRules>[0][] = [];
    let active = 0;
    let maxActive = 0;

    vi.mocked(excludeUnsafeRules).mockImplementation((args) => {
        const index = calls.length;
        const startedDeferred = started[index];
        const finishedDeferred = finished[index];
        if (!startedDeferred || !finishedDeferred) {
            throw new Error(`Unexpected excludeUnsafeRules call #${index}`);
        }
        calls.push(args);
        active += 1;
        maxActive = Math.max(maxActive, active);
        startedDeferred.resolve();
        return finishedDeferred.promise.finally(() => {
            active -= 1;
        });
    });

    return {
        started,
        finished,
        calls,
        activeCount: () => active,
        maxActiveCount: () => maxActive,
    };
};

afterEach(() => {
    vi.mocked(excludeUnsafeRules).mockReset();
});

describe('MV3 local resources options', () => {
    it('updates all MV3 targets without options', () => {
        expect(resolveLocalResourcesBrowsers([])).toEqual([
            AssetsFiltersBrowser.ChromiumMv3,
            AssetsFiltersBrowser.OperaMv3,
            AssetsFiltersBrowser.EdgeMv3,
        ]);
    });

    it('restricts the update to the listed targets', () => {
        expect(resolveLocalResourcesBrowsers(['--local-resources=edge-mv3']))
            .toEqual([AssetsFiltersBrowser.EdgeMv3]);
        expect(resolveLocalResourcesBrowsers(['--local-resources=edge-mv3,chromium-mv3']))
            .toEqual([AssetsFiltersBrowser.EdgeMv3, AssetsFiltersBrowser.ChromiumMv3]);
    });

    it('skips the update entirely with the none value', () => {
        expect(resolveLocalResourcesBrowsers([`${LOCAL_RESOURCES_OPTION}${LOCAL_RESOURCES_NONE}`])).toEqual([]);
    });

    it('accepts the none value with a trailing separator', () => {
        expect(resolveLocalResourcesBrowsers(['--local-resources=none,'])).toEqual([]);
    });

    it('ignores duplicated targets', () => {
        expect(resolveLocalResourcesBrowsers(['--local-resources=edge-mv3,edge-mv3']))
            .toEqual([AssetsFiltersBrowser.EdgeMv3]);
    });

    it('rejects an unsupported target', () => {
        expect(() => resolveLocalResourcesBrowsers(['--local-resources=chrome']))
            .toThrow('Unsupported browsers in --local-resources=chrome: chrome');
    });

    it('rejects an empty target list', () => {
        expect(() => resolveLocalResourcesBrowsers(['--local-resources=']))
            .toThrow('Empty --local-resources=');
    });

    it('rejects a malformed option without the value separator', () => {
        expect(() => resolveLocalResourcesBrowsers(['--local-resources', 'edge-mv3']))
            .toThrow('Malformed --local-resources: expected --local-resources=<browsers|none>');
    });

    it('rejects a repeated option', () => {
        expect(() => resolveLocalResourcesBrowsers(['--local-resources=edge-mv3', '--local-resources=opera-mv3']))
            .toThrow('Duplicate --local-resources option: --local-resources=edge-mv3 --local-resources=opera-mv3');
    });

    it('rejects a malformed occurrence after a valid one', () => {
        expect(() => resolveLocalResourcesBrowsers(['--local-resources=edge-mv3', '--local-resources', 'opera-mv3']))
            .toThrow('Malformed --local-resources: expected --local-resources=<browsers|none>');
    });

    it('rejects the removed skip flag with a migration hint', () => {
        expect(() => resolveLocalResourcesBrowsers(['--skip-local-resources']))
            .toThrow('--skip-local-resources was removed: use --local-resources=none instead');
    });

    it('rejects none combined with targets', () => {
        expect(() => resolveLocalResourcesBrowsers(['--local-resources=none,edge-mv3']))
            .toThrow('none must be the only value of --local-resources=');
    });
});

describe('MV3 unsafe rules exclusion', () => {
    it('processes browsers sequentially', async () => {
        const {
            started,
            finished,
            calls,
            activeCount,
            maxActiveCount,
        } = installSequentialMock();
        const pending = Symbol('pending');

        const runPromise = excludeAllMv3UnsafeRules();
        try {
            expect(excludeUnsafeRules).toHaveBeenCalledTimes(1);
            expect(activeCount()).toBe(1);

            finished[0].resolve();
            await started[1].promise;
            finished[1].resolve();
            await started[2].promise;

            expect(await Promise.race([runPromise, Promise.resolve(pending)])).toBe(pending);

            finished[2].resolve();
            await expect(runPromise).resolves.toBeUndefined();
            expect(maxActiveCount()).toBe(1);
            expect(activeCount()).toBe(0);
            expect(calls).toEqual([
                { dir: 'Extension/filters/chromium-mv3/declarative', limit: 4900 },
                { dir: 'Extension/filters/opera-mv3/declarative', limit: 4900 },
                { dir: 'Extension/filters/edge-mv3/declarative', limit: 4900 },
            ]);
        } finally {
            finished.forEach((deferred) => deferred.resolve());
            await Promise.allSettled([runPromise]);
        }
    });

    it('stops at the first browser failure', async () => {
        const {
            started,
            finished,
            calls,
            activeCount,
            maxActiveCount,
        } = installSequentialMock();
        const error = new Error('Unsafe rules limit exceeded');

        const runPromise = excludeAllMv3UnsafeRules();
        const rejectionExpectation = expect(runPromise).rejects.toBe(error);
        try {
            expect(excludeUnsafeRules).toHaveBeenCalledTimes(1);
            expect(activeCount()).toBe(1);

            finished[0].resolve();
            await started[1].promise;
            finished[1].reject(error);
            await rejectionExpectation;
            expect(excludeUnsafeRules).toHaveBeenCalledTimes(2);
            expect(activeCount()).toBe(0);
            expect(maxActiveCount()).toBe(1);
            expect(calls).toEqual([
                { dir: 'Extension/filters/chromium-mv3/declarative', limit: 4900 },
                { dir: 'Extension/filters/opera-mv3/declarative', limit: 4900 },
            ]);
        } finally {
            finished.forEach((deferred) => deferred.resolve());
            await Promise.allSettled([runPromise, rejectionExpectation]);
        }
    });
});
