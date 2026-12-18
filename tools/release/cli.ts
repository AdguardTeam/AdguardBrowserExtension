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

import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Checks whether a release tool module is the script Node.js was started
 * with, so importing the module in a test runs nothing.
 *
 * Node.js resolves symbolic links in the address of the module, but leaves the
 * path it was started with as typed, so the script path is resolved with
 * `fs.realpathSync` before the comparison.
 *
 * @param moduleUrl `import.meta.url` of the script.
 *
 * @returns True for direct CLI execution, false when the script path is
 * missing or cannot be resolved.
 */
export const isDirectRun = (moduleUrl: string): boolean => {
    const entry = process.argv[1];
    if (!entry) {
        return false;
    }

    try {
        return pathToFileURL(fs.realpathSync(entry)).href === moduleUrl;
    } catch {
        // A missing or non-file entry path (for example `-` from stdin) is not
        // a direct run.
        return false;
    }
};
