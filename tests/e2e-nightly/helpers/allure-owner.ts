/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Allure owner of the nightly E2E suite, read from the environment.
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

import { owner } from 'allure-js-commons';

/**
 * Environment variable key that holds the Allure owner.
 */
export const ALLURE_OWNER_ENV_KEY = 'ALLURE_OWNER';

/**
 * Sets the Allure owner when the environment variable is not empty.
 */
export const setAllureOwner = async (): Promise<void> => {
    const ownerName = process.env[ALLURE_OWNER_ENV_KEY];

    if (!ownerName) {
        return;
    }

    await owner(ownerName);
};
