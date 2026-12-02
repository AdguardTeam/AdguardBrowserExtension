/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the Allure owner of the nightly E2E suite.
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
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { ALLURE_OWNER_ENV_KEY, setAllureOwner } from './allure-owner';

const mocks = vi.hoisted(() => ({
    owner: vi.fn(async () => {}),
}));

vi.mock('allure-js-commons', () => ({
    owner: mocks.owner,
}));

beforeEach(() => {
    mocks.owner.mockReset();
});

afterEach(() => {
    vi.unstubAllEnvs();
});

describe('setAllureOwner', () => {
    it('sets the owner from ALLURE_OWNER', async () => {
        vi.stubEnv(ALLURE_OWNER_ENV_KEY, 'nightly-owner');

        await setAllureOwner();

        expect(mocks.owner).toHaveBeenCalledWith('nightly-owner');
    });

    it('sets no owner when ALLURE_OWNER is not set', async () => {
        vi.stubEnv(ALLURE_OWNER_ENV_KEY, undefined);

        await setAllureOwner();

        expect(mocks.owner).not.toHaveBeenCalled();
    });

    it('sets no owner when ALLURE_OWNER is empty', async () => {
        vi.stubEnv(ALLURE_OWNER_ENV_KEY, '');

        await setAllureOwner();

        expect(mocks.owner).not.toHaveBeenCalled();
    });
});
