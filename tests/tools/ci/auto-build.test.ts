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

const SCRIPT_PATH = path.resolve(__dirname, '../../../tools/ci/auto-build.sh');
const SECRET_VALUE = 'test-tokenguard-key';
const BUILD_TXT_CONTENT = 'version=5.6.4+15.build.fixture\n';
const PACKAGE_JSON_INITIAL = '{"version":"5.6.4+15.build.fixture"}\n';
const GITIGNORE_EXCLUDES = 'build/\ntmp/\nnode_modules/\n';
const RESOURCES_ARGS = 'resources:mv3';
const CHECKER_CALL_PREFIX = 'tsx tools/skip-review/check-changes-for-cws ';
const BETA_BUILD_ARGS = 'beta chrome-mv3 --zip';
const RELEASE_BUILD_ARGS = 'release chrome-mv3 --zip';
const EDGE_BUILD_ARGS = 'release edge-mv3 --zip';
const BETA_DOWNLOAD_ARGS = 'tsx tools/skip-review/download-latest-extension-mv3 beta';
const RELEASE_DOWNLOAD_ARGS = 'tsx tools/skip-review/download-latest-extension-mv3 release';
const BETA_CHECKER_ARGS = `${CHECKER_CALL_PREFIX}./tmp/extension-beta-latest `
    + './build/beta/chrome-mv3 --standard-review';
const RELEASE_CHECKER_ARGS = `${CHECKER_CALL_PREFIX}./tmp/extension-release-latest `
    + './build/release/chrome-mv3 --standard-review';
const CONFIG_ARGS = 'config set store-dir /pnpm-store';
const PNPM_CALLS = [
    CONFIG_ARGS,
    RESOURCES_ARGS,
    'increment',
    BETA_BUILD_ARGS,
    RELEASE_BUILD_ARGS,
    EDGE_BUILD_ARGS,
    BETA_DOWNLOAD_ARGS,
    BETA_CHECKER_ARGS,
    RELEASE_DOWNLOAD_ARGS,
    RELEASE_CHECKER_ARGS,
];
const PRE_CHECK_CALLS = PNPM_CALLS.slice(0, PNPM_CALLS.indexOf(EDGE_BUILD_ARGS) + 1);
const PAYLOAD_ZIP_NAMES = [
    'chrome-mv3-beta.zip',
    'chrome-mv3-release.zip',
    'edge-mv3-release.zip',
] as const;

const DATE_STUB = [
    '#!/usr/bin/env bash',
    'echo "unexpected date invocation: $*" >&2',
    'exit 1',
    '',
].join('\n');

/* eslint-disable no-template-curly-in-string */
const PNPM_STUB = [
    '#!/usr/bin/env bash',
    'set -euo pipefail',
    'printf \'%s\\t%s\\t%s\\t%s\\t%s\\n\' \\',
    '    "$PWD" "$*" "${TOKENGUARD_API_KEY:-}" "${CWS_BETA_ITEM_ID:-}" \\',
    '    "${CWS_RELEASE_ITEM_ID:-}" >> "${STUB_PNPM_LOG}"',
    'case "$*" in',
    '    "config set store-dir /pnpm-store")',
    '        exit 0',
    '        ;;',
    '    "resources:mv3")',
    '        mkdir -p filters',
    '        printf \'resources\\n\' > filters/resources-updated.txt',
    '        exit "${STUB_RESOURCES_EXIT:-0}"',
    '        ;;',
    '    "increment")',
    '        printf \'%s\\n\' \'{"version":"5.6.5+16.build.fixture"}\' > package.json',
    '        mkdir -p filters',
    '        printf \'changed\\n\' > filters/changed.txt',
    '        exit "${STUB_INCREMENT_EXIT:-0}"',
    '        ;;',
    '    "beta chrome-mv3 --zip")',
    '        mkdir -p build/beta',
    '        printf \'beta\\n\' > build/beta/chrome-mv3.zip',
    '        exit "${STUB_BETA_BUILD_EXIT:-0}"',
    '        ;;',
    '    "release chrome-mv3 --zip")',
    '        mkdir -p build/release',
    '        printf \'release\\n\' > build/release/chrome-mv3.zip',
    '        exit "${STUB_RELEASE_BUILD_EXIT:-0}"',
    '        ;;',
    '    "release edge-mv3 --zip")',
    '        mkdir -p build/release',
    '        printf \'edge\\n\' > build/release/edge-mv3.zip',
    '        printf \'%s\\n\' \'version=5.6.4+15.build.fixture\' > build/release/build.txt',
    '        exit "${STUB_EDGE_BUILD_EXIT:-0}"',
    '        ;;',
    '    "tsx tools/skip-review/download-latest-extension-mv3 beta")',
    '        mkdir -p tmp/extension-beta-latest',
    '        exit "${STUB_BETA_DOWNLOAD_EXIT:-0}"',
    '        ;;',
    '    "tsx tools/skip-review/download-latest-extension-mv3 release")',
    '        mkdir -p tmp/extension-release-latest',
    '        exit "${STUB_RELEASE_DOWNLOAD_EXIT:-0}"',
    '        ;;',
    '    "tsx tools/skip-review/check-changes-for-cws "*)',
    '        exit "${STUB_CHECKER_EXIT:-0}"',
    '        ;;',
    'esac',
    'echo "unexpected pnpm invocation: $*" >&2',
    'exit 1',
    '',
].join('\n');
/* eslint-enable no-template-curly-in-string */

type FixtureOptions = {
    betaAvailable?: boolean;
    releaseAvailable?: boolean;
    checkerExit?: number;
    resourcesExit?: number;
    incrementExit?: number;
    betaBuildExit?: number;
    releaseBuildExit?: number;
    edgeBuildExit?: number;
    betaDownloadExit?: number;
    releaseDownloadExit?: number;
    secret?: string | null;
    secretDirectory?: boolean;
    envOverrides?: Record<string, string | undefined>;
};

type FailureCase = {
    step: string;
    options: FixtureOptions;
    lastCall: string;
    propertiesLines: string[];
    artifacts: string[];
};

type PnpmCall = {
    cwd: string;
    args: string;
    tokenguardApiKey: string;
    cwsBetaItemId: string;
    cwsReleaseItemId: string;
};

type RunResult = {
    status: number | null;
    output: string;
    calls: PnpmCall[];
    properties: string;
    propertiesLines: string[];
    artifacts: string[];
    zipContents: Record<string, string | null>;
    modified: string[];
    buildTxt: string | null;
};

/**
 * Check whether a logged pnpm call is the full resources update.
 *
 * @param call Logged pnpm call.
 *
 * @returns True when the call runs resources:mv3.
 */
const isResourcesCall = (call: PnpmCall): boolean => call.args === RESOURCES_ARGS;

/**
 * Check whether a logged pnpm call is the CWS scope checker.
 *
 * @param call Logged pnpm call.
 *
 * @returns True when the call runs the CWS scope checker.
 */
const isCheckerCall = (call: PnpmCall): boolean => call.args.startsWith(CHECKER_CALL_PREFIX);

/**
 * Assert that only the resources call received the TokenGuard secret.
 *
 * @param calls Logged pnpm calls.
 */
const expectSecretOnlyOnResources = (calls: PnpmCall[]) => {
    const resourcesCalls = calls.filter(isResourcesCall);
    expect(resourcesCalls).toHaveLength(1);
    expect(resourcesCalls[0]?.tokenguardApiKey).toBe(SECRET_VALUE);

    const otherCalls = calls.filter((call) => !isResourcesCall(call));
    expect(otherCalls.length).toBeGreaterThan(0);
    expect(otherCalls.every((call) => call.tokenguardApiKey === '')).toBe(true);
};

/**
 * List files under a directory as sorted POSIX-style relative paths.
 *
 * @param dir Directory to walk.
 *
 * @returns Relative file paths, or an empty list when the directory is missing.
 */
const listFiles = (dir: string): string[] => {
    if (!fs.existsSync(dir)) {
        return [];
    }
    const files: string[] = [];
    const walk = (current: string, prefix: string) => {
        for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
            const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
            if (entry.isDirectory()) {
                walk(path.join(current, entry.name), relative);
            } else {
                files.push(relative);
            }
        }
    };
    walk(dir, '');
    return files.sort();
};

/**
 * Parse the stub pnpm call log.
 *
 * @param logPath Path to the stub log file.
 *
 * @returns Parsed pnpm calls.
 */
const parsePnpmLog = (logPath: string): PnpmCall[] => {
    if (!fs.existsSync(logPath)) {
        return [];
    }
    return fs.readFileSync(logPath, 'utf-8')
        .split('\n')
        .filter((line) => line.length > 0)
        .map((line) => {
            const fields = line.split('\t');
            return {
                cwd: fields[0] ?? '',
                args: fields[1] ?? '',
                tokenguardApiKey: fields[2] ?? '',
                cwsBetaItemId: fields[3] ?? '',
                cwsReleaseItemId: fields[4] ?? '',
            };
        });
};

/**
 * Split a properties file into non-empty trimmed lines.
 *
 * @param properties Properties file content.
 *
 * @returns Non-empty property lines.
 */
const getPropertiesLines = (properties: string): string[] => properties
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

/**
 * Run the auto-build script in an isolated fixture with stubbed pnpm and date.
 *
 * @param options Fixture inputs and stub behavior.
 *
 * @returns Script exit status, combined output, logged calls and outputs.
 */
const runAutoBuild = (options: FixtureOptions = {}): RunResult => {
    const {
        betaAvailable = true,
        releaseAvailable = true,
        checkerExit = 0,
        resourcesExit = 0,
        incrementExit = 0,
        betaBuildExit = 0,
        releaseBuildExit = 0,
        edgeBuildExit = 0,
        betaDownloadExit = 0,
        releaseDownloadExit = 0,
        secret = SECRET_VALUE,
        secretDirectory = false,
        envOverrides,
    } = options;

    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'auto-build-'));
    try {
        const workDir = path.join(root, 'work');
        const outDir = path.join(root, 'out');
        const secretDir = path.join(root, 'secrets');
        const binDir = path.join(root, 'bin');
        const homeDir = path.join(root, 'home');
        const tmpDir = path.join(root, 'tmp');
        const secretPath = path.join(secretDir, 'TOKENGUARD_API_KEY');
        const logPath = path.join(root, 'pnpm.log');

        for (const dir of [workDir, outDir, secretDir, binDir, homeDir, tmpDir]) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(path.join(workDir, 'package.json'), PACKAGE_JSON_INITIAL);
        fs.writeFileSync(path.join(workDir, 'gitignore-excludes.txt'), GITIGNORE_EXCLUDES);

        const filtersDir = path.join(workDir, 'filters');
        fs.mkdirSync(filtersDir, { recursive: true });
        const preexistingPath = path.join(filtersDir, 'preexisting.txt');
        fs.writeFileSync(preexistingPath, 'preexisting\n');
        const oldTimestamp = new Date('2000-01-01T00:00:00.000Z');
        fs.utimesSync(preexistingPath, oldTimestamp, oldTimestamp);

        if (secretDirectory) {
            fs.mkdirSync(secretPath);
        } else if (secret !== null) {
            fs.writeFileSync(secretPath, secret);
        }

        const datePath = path.join(binDir, 'date');
        fs.writeFileSync(datePath, DATE_STUB);
        fs.chmodSync(datePath, 0o755);

        const pnpmPath = path.join(binDir, 'pnpm');
        fs.writeFileSync(pnpmPath, PNPM_STUB);
        fs.chmodSync(pnpmPath, 0o755);

        const env: NodeJS.ProcessEnv = {
            ...process.env,
            PATH: `${binDir}:${process.env.PATH ?? ''}`,
            HOME: homeDir,
            TMPDIR: tmpDir,
            OUTPUT_DIR: outDir,
            TOKENGUARD_API_KEY_FILE: secretPath,
            TOKENGUARD_BASE_URL: 'https://tokenguard.example.test/api/v1/',
            TOKENGUARD_MODEL: 'test-model',
            BETA_CHANNEL_AVAILABLE: betaAvailable ? 'true' : 'false',
            RELEASE_CHANNEL_AVAILABLE: releaseAvailable ? 'true' : 'false',
            CWS_BETA_ITEM_ID: 'beta-item-fixture',
            CWS_RELEASE_ITEM_ID: 'release-item-fixture',
            STUB_PNPM_LOG: logPath,
            STUB_CHECKER_EXIT: String(checkerExit),
            STUB_RESOURCES_EXIT: String(resourcesExit),
            STUB_INCREMENT_EXIT: String(incrementExit),
            STUB_BETA_BUILD_EXIT: String(betaBuildExit),
            STUB_RELEASE_BUILD_EXIT: String(releaseBuildExit),
            STUB_EDGE_BUILD_EXIT: String(edgeBuildExit),
            STUB_BETA_DOWNLOAD_EXIT: String(betaDownloadExit),
            STUB_RELEASE_DOWNLOAD_EXIT: String(releaseDownloadExit),
        };
        delete env.TOKENGUARD_API_KEY;

        for (const [key, value] of Object.entries(envOverrides ?? {})) {
            if (value === undefined) {
                delete env[key];
            } else {
                env[key] = value;
            }
        }

        const result = spawnSync('bash', [SCRIPT_PATH], {
            cwd: workDir,
            encoding: 'utf-8',
            env,
        });

        const propertiesPath = path.join(outDir, 'artifacts', 'cws-publish.properties');
        const properties = fs.existsSync(propertiesPath)
            ? fs.readFileSync(propertiesPath, 'utf-8')
            : '';
        const buildTxtPath = path.join(outDir, 'artifacts', 'build.txt');
        const buildTxt = fs.existsSync(buildTxtPath)
            ? fs.readFileSync(buildTxtPath, 'utf-8')
            : null;
        const zipContents: Record<string, string | null> = Object.fromEntries(
            PAYLOAD_ZIP_NAMES.map((name) => {
                const zipPath = path.join(outDir, 'artifacts', name);
                return [
                    name,
                    fs.existsSync(zipPath) ? fs.readFileSync(zipPath, 'utf-8') : null,
                ];
            }),
        );

        return {
            status: result.status,
            output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
            calls: parsePnpmLog(logPath),
            properties,
            propertiesLines: getPropertiesLines(properties),
            artifacts: listFiles(path.join(outDir, 'artifacts')),
            zipContents,
            modified: listFiles(path.join(outDir, 'modified')),
            buildTxt,
        };
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
};

const FAILURE_CASES: FailureCase[] = [
    {
        step: 'resources update',
        options: { resourcesExit: 7 },
        lastCall: RESOURCES_ARGS,
        propertiesLines: [],
        artifacts: [],
    },
    {
        step: 'increment',
        options: { incrementExit: 7 },
        lastCall: 'increment',
        propertiesLines: [],
        artifacts: [],
    },
    {
        step: 'Chrome beta build',
        options: { betaBuildExit: 7 },
        lastCall: BETA_BUILD_ARGS,
        propertiesLines: [],
        artifacts: [],
    },
    {
        step: 'Chrome release build',
        options: { releaseBuildExit: 7 },
        lastCall: RELEASE_BUILD_ARGS,
        propertiesLines: [],
        artifacts: [],
    },
    {
        step: 'Edge release build',
        options: { edgeBuildExit: 7 },
        lastCall: EDGE_BUILD_ARGS,
        propertiesLines: [],
        artifacts: [],
    },
    {
        step: 'beta download',
        options: { betaDownloadExit: 7 },
        lastCall: BETA_DOWNLOAD_ARGS,
        propertiesLines: ['expedited=false'],
        artifacts: ['cws-publish.properties'],
    },
    {
        step: 'release download',
        options: { releaseDownloadExit: 7 },
        lastCall: RELEASE_DOWNLOAD_ARGS,
        propertiesLines: ['expedited=false', 'beta-scope=ok'],
        artifacts: ['cws-publish.properties'],
    },
];

describe.skipIf(process.platform === 'win32')('auto-build.sh', () => {
    it('uses full resources and standard review', () => {
        const result = runAutoBuild();

        expect(result.status).toBe(0);

        const resourcesCalls = result.calls.filter(isResourcesCall);
        expect(resourcesCalls).toHaveLength(1);
        expect(resourcesCalls[0]?.args).toBe(RESOURCES_ARGS);
        expect(resourcesCalls[0]?.tokenguardApiKey).toBe(SECRET_VALUE);

        const betaDownload = result.calls.find((call) => call.args === BETA_DOWNLOAD_ARGS);
        expect(betaDownload?.cwsBetaItemId).toBe('beta-item-fixture');
        const releaseDownload = result.calls.find((call) => call.args === RELEASE_DOWNLOAD_ARGS);
        expect(releaseDownload?.cwsReleaseItemId).toBe('release-item-fixture');

        const checkerCalls = result.calls.filter(isCheckerCall);
        expect(checkerCalls.map((call) => call.args)).toEqual([BETA_CHECKER_ARGS, RELEASE_CHECKER_ARGS]);

        expect(result.propertiesLines).toEqual([
            'expedited=false',
            'beta-scope=ok',
            'release-scope=ok',
        ]);

        expect(result.artifacts).toContain('chrome-mv3-beta.zip');
        expect(result.artifacts).toContain('chrome-mv3-release.zip');
        expect(result.artifacts).toContain('edge-mv3-release.zip');
        expect(result.artifacts).toContain('cws-publish.properties');
        expect(result.zipContents).toEqual({
            'chrome-mv3-beta.zip': 'beta\n',
            'chrome-mv3-release.zip': 'release\n',
            'edge-mv3-release.zip': 'edge\n',
        });
        expect(result.buildTxt).toBe(BUILD_TXT_CONTENT);
    });

    it('collects exactly the files changed after the marker', () => {
        const result = runAutoBuild();

        expect(result.status).toBe(0);
        expect(result.modified).toEqual([
            'filters/changed.txt',
            'filters/resources-updated.txt',
            'package.json',
        ]);
    });

    it('records ineligible scope and keeps the Edge artifact', () => {
        const result = runAutoBuild({ checkerExit: 2 });

        expect(result.status).toBe(0);
        expect(result.propertiesLines).toEqual([
            'expedited=false',
            'beta-scope=ineligible',
            'release-scope=ineligible',
        ]);
        expect(result.artifacts).toContain('edge-mv3-release.zip');
        expect(result.output).toContain('publish will be skipped');
    });

    it.each([
        {
            channel: 'beta',
            betaAvailable: true,
            releaseAvailable: false,
            envOverrides: { CWS_RELEASE_ITEM_ID: undefined },
            calls: [...PRE_CHECK_CALLS, BETA_DOWNLOAD_ARGS, BETA_CHECKER_ARGS],
        },
        {
            channel: 'release',
            betaAvailable: false,
            releaseAvailable: true,
            envOverrides: { CWS_BETA_ITEM_ID: undefined },
            calls: [...PRE_CHECK_CALLS, RELEASE_DOWNLOAD_ARGS, RELEASE_CHECKER_ARGS],
        },
    ])('fails the build on a real scope checker error when only $channel is available', ({
        betaAvailable,
        releaseAvailable,
        envOverrides,
        calls,
    }) => {
        const result = runAutoBuild({
            betaAvailable,
            releaseAvailable,
            envOverrides,
            checkerExit: 1,
        });

        expect(result.status).toBe(1);
        expect(result.output).not.toContain(SECRET_VALUE);
        expect(result.calls.map((call) => call.args)).toEqual(calls);
        expectSecretOnlyOnResources(result.calls);
        expect(result.properties).not.toContain('-scope=');
        expect(result.propertiesLines).toEqual(['expedited=false']);
        expect(result.artifacts).toEqual(['cws-publish.properties']);
    });

    it('skips scope checks for unavailable channels', () => {
        const cases = [
            { betaAvailable: false, releaseAvailable: true },
            { betaAvailable: true, releaseAvailable: false },
            { betaAvailable: false, releaseAvailable: false },
        ];

        for (const { betaAvailable, releaseAvailable } of cases) {
            const envOverrides: Record<string, string | undefined> = {};
            if (!betaAvailable) {
                envOverrides.CWS_BETA_ITEM_ID = undefined;
            }
            if (!releaseAvailable) {
                envOverrides.CWS_RELEASE_ITEM_ID = undefined;
            }

            const result = runAutoBuild({ betaAvailable, releaseAvailable, envOverrides });

            expect(result.status).toBe(0);

            const betaDownload = result.calls.some((call) => call.args === BETA_DOWNLOAD_ARGS);
            const releaseDownload = result.calls.some((call) => call.args === RELEASE_DOWNLOAD_ARGS);
            const betaChecker = result.calls.some((call) => (
                isCheckerCall(call) && call.args.includes('./tmp/extension-beta-latest')
            ));
            const releaseChecker = result.calls.some((call) => (
                isCheckerCall(call) && call.args.includes('./tmp/extension-release-latest')
            ));

            expect(betaDownload).toBe(betaAvailable);
            expect(releaseDownload).toBe(releaseAvailable);
            expect(betaChecker).toBe(betaAvailable);
            expect(releaseChecker).toBe(releaseAvailable);

            const expectedLines = ['expedited=false'];
            if (betaAvailable) {
                expectedLines.push('beta-scope=ok');
            }
            if (releaseAvailable) {
                expectedLines.push('release-scope=ok');
            }
            expect(result.propertiesLines).toEqual(expectedLines);
            expect(result.artifacts).toContain('edge-mv3-release.zip');
        }
    });

    it('fails fast when the TokenGuard secret is missing or empty', () => {
        const secrets: Array<string | null> = [null, ''];

        for (const secret of secrets) {
            const result = runAutoBuild({ secret });

            expect(result.status).toBe(1);
            expect(result.calls.filter(isResourcesCall)).toHaveLength(0);
        }
    });

    it('fails fast when the TokenGuard secret path is not a readable file', () => {
        const result = runAutoBuild({ secretDirectory: true });

        expect(result.status).toBe(1);
        expect(result.output).toContain('TokenGuard secret file');
        expect(result.output).toContain('is missing or unreadable');
        expect(result.calls).toHaveLength(0);
    });

    it('fails fast when a required environment argument is missing or invalid', () => {
        const envCases: Array<{
            envOverrides: Record<string, string | undefined>;
            expectedMessage: string;
        }> = [
            {
                envOverrides: { TOKENGUARD_BASE_URL: undefined },
                expectedMessage: '❌ TOKENGUARD_BASE_URL build arg not provided',
            },
            {
                envOverrides: { TOKENGUARD_MODEL: undefined },
                expectedMessage: '❌ TOKENGUARD_MODEL build arg not provided',
            },
            {
                envOverrides: { BETA_CHANNEL_AVAILABLE: undefined },
                expectedMessage: '❌ BETA_CHANNEL_AVAILABLE must be \'true\' or \'false\'',
            },
            {
                envOverrides: { BETA_CHANNEL_AVAILABLE: 'yes' },
                expectedMessage: '❌ BETA_CHANNEL_AVAILABLE must be \'true\' or \'false\'',
            },
            {
                envOverrides: { CWS_BETA_ITEM_ID: undefined },
                expectedMessage: '❌ CWS_BETA_ITEM_ID build arg not provided',
            },
            {
                envOverrides: { RELEASE_CHANNEL_AVAILABLE: undefined },
                expectedMessage: '❌ RELEASE_CHANNEL_AVAILABLE must be \'true\' or \'false\'',
            },
            {
                envOverrides: { RELEASE_CHANNEL_AVAILABLE: 'yes' },
                expectedMessage: '❌ RELEASE_CHANNEL_AVAILABLE must be \'true\' or \'false\'',
            },
            {
                envOverrides: { CWS_RELEASE_ITEM_ID: undefined },
                expectedMessage: '❌ CWS_RELEASE_ITEM_ID build arg not provided',
            },
        ];

        for (const { envOverrides, expectedMessage } of envCases) {
            const result = runAutoBuild({ envOverrides });

            expect(result.status).toBe(1);
            expect(result.calls).toHaveLength(0);
            expect(result.output).toContain(expectedMessage);
        }
    });

    it('keeps the TokenGuard secret out of output while passing it to the resources update', () => {
        const result = runAutoBuild();

        expect(result.status).toBe(0);
        expect(result.output).not.toContain(SECRET_VALUE);
        expectSecretOnlyOnResources(result.calls);
    });

    it.each(FAILURE_CASES)(
        'preserves a $step failure and stops before later steps',
        ({
            options,
            lastCall,
            propertiesLines,
            artifacts,
        }) => {
            const result = runAutoBuild(options);
            const expectedCalls = PNPM_CALLS.slice(0, PNPM_CALLS.indexOf(lastCall) + 1);

            expect(result.status).toBe(7);
            expect(result.output).not.toContain(SECRET_VALUE);
            expect(result.calls.map((call) => call.args)).toEqual(expectedCalls);
            expectSecretOnlyOnResources(result.calls);
            expect(result.propertiesLines).toEqual(propertiesLines);
            expect(result.artifacts).toEqual(artifacts);
        },
    );
});
