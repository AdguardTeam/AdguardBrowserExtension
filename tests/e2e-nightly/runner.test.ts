/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Unit tests for the argument parsing of the nightly E2E runner.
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
    describe,
    expect,
    it,
} from 'vitest';

import { BuildTargetEnv } from '../../constants';

import { parseE2ENightlyArgs } from './runner';
import { E2ENightlyTargetId } from './targets';

describe('parseE2ENightlyArgs', () => {
    it('parses the build env and the target', () => {
        const args = parseE2ENightlyArgs(['beta', '--target', 'firefox-mv2']);

        expect(args.env).toBe(BuildTargetEnv.Beta);
        expect(args.targetId).toBe(E2ENightlyTargetId.FirefoxMv2);
        expect(args.vitestArgs).toEqual([]);
    });

    it('forwards the remaining arguments to Vitest unchanged', () => {
        const args = parseE2ENightlyArgs(['dev', '--target', 'chrome-mv3', '-t', '9319']);

        expect(args.vitestArgs).toEqual(['-t', '9319']);
    });

    it('rejects a run without a target', () => {
        expect(() => parseE2ENightlyArgs(['dev'])).toThrow();
    });

    it('rejects an unknown target', () => {
        expect(() => parseE2ENightlyArgs(['dev', '--target', 'opera-mv3'])).toThrow();
    });

    it('rejects an unknown build env', () => {
        expect(() => parseE2ENightlyArgs(['staging', '--target', 'chrome-mv3'])).toThrow();
    });
});
