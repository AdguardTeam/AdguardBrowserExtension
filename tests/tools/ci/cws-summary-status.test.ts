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

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    describe,
    expect,
    it,
} from 'vitest';

const SCRIPT_PATH = path.resolve(__dirname, '../../../tools/ci/cws-summary-status.sh');

const ITEM_ID = 'apjcbfpjihpedihablmalmbbhjpklbdf';

/**
 * The stub `go-webext` installed into a fake bin dir. `FAKE_STATUS_OUTPUT`
 * steers the printed status and `FAKE_STATUS_FAIL=1` makes the call fail.
 */
const GO_WEBEXT_STUB = [
    '#!/usr/bin/env bash',
    'if [[ -n "$FAKE_STATUS_FAIL" ]]; then',
    '    echo "boom" >&2',
    '    exit 1',
    'fi',
    'printf \'%s\\n\' "$FAKE_STATUS_OUTPUT"',
    'exit 0',
    '',
].join('\n');

/**
 * Run the script with a stubbed `go-webext` on PATH.
 *
 * @param output Text the stub prints (newline separated).
 * @param fail Whether the stub should exit non-zero.
 * @param args Script arguments.
 *
 * @returns Exit code, stdout and stderr of the script.
 */
const runScript = (output: string, fail = false, args: string[] = [ITEM_ID]) => {
    const fakeBin = fs.mkdtempSync(path.join(os.tmpdir(), 'cws-summary-bin-'));

    try {
        const stubPath = path.join(fakeBin, 'go-webext');
        fs.writeFileSync(stubPath, GO_WEBEXT_STUB);
        fs.chmodSync(stubPath, 0o755);

        const result = spawnSync('bash', [SCRIPT_PATH, ...args], {
            encoding: 'utf-8',
            env: {
                ...process.env,
                PATH: `${fakeBin}:${process.env.PATH}`,
                CHROME_CLIENT_ID: 'client-id',
                CHROME_CLIENT_SECRET: 'client-secret',
                CHROME_REFRESH_TOKEN: 'refresh-token',
                CHROME_PUBLISHER_ID: 'publisher-id',
                CHROME_API_VERSION: 'v2',
                ...(fail ? { FAKE_STATUS_FAIL: '1' } : {}),
                FAKE_STATUS_OUTPUT: output,
            },
        });

        return {
            status: result.status,
            stdout: result.stdout,
            stderr: result.stderr,
        };
    } finally {
        fs.rmSync(fakeBin, { recursive: true, force: true });
    }
};

describe.skipIf(process.platform === 'win32')('cws-summary-status', () => {
    it('prints the reported status fields on one line', () => {
        const { status, stdout } = runScript([
            `Item ID: ${ITEM_ID}`,
            'Published State: PUBLISHED',
            'Submitted State: PENDING_REVIEW',
            'Rollout: 50%',
        ].join('\n'));

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('Published State: PUBLISHED; Submitted State: PENDING_REVIEW; Rollout: 50%');
    });

    it('omits fields the store does not report', () => {
        const { status, stdout } = runScript([
            'Published State: PUBLISHED',
            'Rollout: 100%',
        ].join('\n'));

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('Published State: PUBLISHED; Rollout: 100%');
    });

    it('prints only the submitted state when that is the only field', () => {
        const { status, stdout } = runScript('Submitted State: STAGED');

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('Submitted State: STAGED');
    });

    it('prints unavailable and exits 0 when go-webext fails', () => {
        const { status, stdout, stderr } = runScript('', true);

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('unavailable');
        expect(stderr).toContain('::warning::');
        expect(stderr).toContain('Chrome Web Store status unavailable');
    });

    it('prints unavailable and exits 0 on a store API error', () => {
        const { status, stdout, stderr } = runScript('Error: rate limit exceeded');

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('unavailable');
        expect(stderr).toContain('::warning::');
    });

    it('prints unavailable and exits 0 when the output has no state markers', () => {
        const { status, stdout } = runScript(`Item ID: ${ITEM_ID}`);

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('unavailable');
    });

    it('prints unavailable and exits 0 when all status fields are empty', () => {
        const { status, stdout } = runScript('Published State:');

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('unavailable');
    });

    it('does not treat item text containing unauthorized as an API error', () => {
        const { status, stdout } = runScript([
            `Item ID: ${ITEM_ID}`,
            'Published State: PUBLISHED',
            'Submitted State: PENDING_REVIEW',
            'Rollout: 100%',
            'Name: block unauthorized requests',
        ].join('\n'));

        expect(status).toBe(0);
        expect(stdout.trim()).toBe('Published State: PUBLISHED; Submitted State: PENDING_REVIEW; Rollout: 100%');
    });

    it('exits 2 when the item id is missing', () => {
        const { status, stderr } = runScript('', false, []);

        expect(status).toBe(2);
        expect(stderr).toContain('Usage');
    });
});
