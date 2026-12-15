/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Logger of the nightly E2E suite: categorized log levels written to the
 * process streams.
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

export const logger = {
    info: (msg: string) => process.stdout.write(`[INFO] ${msg}\n`),
    error: (msg: string) => process.stderr.write(`[ERROR] ${msg}\n`),
    debug: (msg: string) => {
        if (process.env.DEBUG) {
            process.stdout.write(`[DEBUG] ${msg}\n`);
        }
    },
    warn: (msg: string) => process.stderr.write(`[WARN] ${msg}\n`),
    step: (msg: string) => process.stdout.write(`[STEP] ${msg}\n`),
};
