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
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import {
    describe,
    expect,
    it,
} from 'vitest';

import { isDirectRun } from '../../../tools/release/cli';

describe('isDirectRun', () => {
    it('returns false when Node.js has no script argument', () => {
        const originalArgv1 = process.argv[1];

        try {
            process.argv.splice(1, 1);

            expect(isDirectRun(pathToFileURL(__filename).href)).toBe(false);
        } finally {
            if (originalArgv1 === undefined) {
                process.argv.splice(1, 1);
            } else {
                process.argv.splice(1, 0, originalArgv1);
            }
        }
    });

    it('returns false when the script path is missing or stdin', () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'release-cli-missing-'));
        const missingPath = path.join(dir, 'missing.ts');
        const originalArgv1 = process.argv[1];

        try {
            process.argv[1] = missingPath;
            expect(isDirectRun(pathToFileURL(missingPath).href)).toBe(false);

            process.argv[1] = '-';
            expect(isDirectRun(pathToFileURL(path.resolve('-')).href)).toBe(false);
        } finally {
            if (originalArgv1 === undefined) {
                process.argv.splice(1, 1);
            } else {
                process.argv[1] = originalArgv1;
            }
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('recognizes a script started through a symbolic link', () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'release-cli-'));
        const scriptPath = path.join(dir, 'script.ts');
        const linkPath = path.join(dir, 'script-link.ts');
        const originalArgv1 = process.argv[1];

        try {
            fs.writeFileSync(scriptPath, '');
            fs.symlinkSync(scriptPath, linkPath);
            process.argv[1] = linkPath;

            expect(isDirectRun(pathToFileURL(fs.realpathSync(scriptPath)).href)).toBe(true);
            expect(isDirectRun(pathToFileURL(path.join(dir, 'other.ts')).href)).toBe(false);
        } finally {
            if (originalArgv1 === undefined) {
                process.argv.splice(1, 1);
            } else {
                process.argv[1] = originalArgv1;
            }
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });
});
