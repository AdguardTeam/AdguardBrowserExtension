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

import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import {
    checkResourcesFreshness,
    isMv3Stale,
    main,
} from '../../../tools/release/check-resources-freshness';
import { resolveDnrRulesetsRegistry } from '../../../tools/resources/dnr-rulesets-registry';

const NPM_REGISTRY = 'https://registry.npmjs.org';
const NPM_METADATA_URL = `${NPM_REGISTRY}/@adguard/dnr-rulesets`;
const ARTIFACT_KEEPER_URL = 'https://ak.internal.example';
const AK_REGISTRY = `${ARTIFACT_KEEPER_URL}/npm/npm-internal`;
const AK_METADATA_URL = `${AK_REGISTRY}/@adguard/dnr-rulesets`;
const PIN_OLD = '~6.0.20261007011026';
const VERSION_OLD = '6.0.20261007011026';
const VERSION_NEW = '6.0.20261008010951';

const tempDirs: string[] = [];

/**
 * Creates a JSON response stub.
 *
 * @param body JSON-serializable body.
 * @param status HTTP status.
 *
 * @returns Response stub.
 */
const jsonResponse = (body: unknown, status = 200): Response => ({
    ok: status >= 200 && status < 300,
    status,
    text: async () => JSON.stringify(body),
}) as unknown as Response;

/**
 * Creates a fetch stub driven by a URL handler.
 *
 * @param respond Handler returning a response or throwing a network error.
 *
 * @returns Fetch implementation.
 */
const createFetchStub = (
    respond: (url: string) => Response | Promise<Response>,
): typeof fetch => vi.fn(async (url: string) => respond(url)) as unknown as typeof fetch;

/**
 * Creates a temporary repository with package.json.
 *
 * @param pin Pinned `@adguard/dnr-rulesets` spec.
 *
 * @returns Temporary repository root.
 */
const createTempRepo = (pin: string): string => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'resources-freshness-'));
    tempDirs.push(root);
    fs.writeFileSync(
        path.join(root, 'package.json'),
        JSON.stringify({ devDependencies: { '@adguard/dnr-rulesets': pin } }),
    );
    return root;
};

afterEach(() => {
    vi.restoreAllMocks();
    while (tempDirs.length > 0) {
        const dir = tempDirs.pop();
        if (dir) {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }
});

describe('resolveDnrRulesetsRegistry', () => {
    it('derives the Artifact Keeper npm registry path from ARTIFACT_KEEPER_URL', () => {
        expect(resolveDnrRulesetsRegistry({ ARTIFACT_KEEPER_URL })).toBe(AK_REGISTRY);
        expect(resolveDnrRulesetsRegistry({ ARTIFACT_KEEPER_URL: `${ARTIFACT_KEEPER_URL}/` })).toBe(AK_REGISTRY);
    });

    it('prefers an explicit DNR_RULESETS_REGISTRY', () => {
        expect(resolveDnrRulesetsRegistry({
            ARTIFACT_KEEPER_URL,
            DNR_RULESETS_REGISTRY: 'https://registry.example/npm',
        })).toBe('https://registry.example/npm');
    });

    it('falls back to the public npm registry', () => {
        expect(resolveDnrRulesetsRegistry({})).toBe(NPM_REGISTRY);
    });
});

describe('isMv3Stale', () => {
    it('marks a range pin stale when the stable dist-tag resolves a newer version', () => {
        const metadata = {
            'dist-tags': { 'stable-6.0': VERSION_NEW },
            versions: { [VERSION_OLD]: {}, [VERSION_NEW]: {} },
        };

        expect(isMv3Stale(PIN_OLD, metadata)).toEqual({
            stale: true,
            line: '6.0',
            targetVersion: VERSION_NEW,
        });
    });

    it('strips a caret range prefix like a tilde prefix', () => {
        const metadata = {
            'dist-tags': { 'stable-6.0': VERSION_NEW },
            versions: { [VERSION_NEW]: {} },
        };

        expect(isMv3Stale(`^${VERSION_OLD}`, metadata)).toEqual({
            stale: true,
            line: '6.0',
            targetVersion: VERSION_NEW,
        });
    });

    it('keeps a range pin fresh when the resolved version is equal or older', () => {
        expect(isMv3Stale(PIN_OLD, {
            'dist-tags': { 'stable-6.0': VERSION_OLD },
            versions: { [VERSION_OLD]: {} },
        })).toEqual({
            stale: false,
            line: '6.0',
            targetVersion: VERSION_OLD,
        });

        expect(isMv3Stale('~6.0.20261008010951', {
            'dist-tags': { 'stable-6.0': VERSION_OLD },
            versions: { [VERSION_OLD]: {}, [VERSION_NEW]: {} },
        })).toEqual({
            stale: false,
            line: '6.0',
            targetVersion: VERSION_OLD,
        });
    });

    it('never marks a prerelease pin stale', () => {
        const metadata = {
            'dist-tags': { 'stable-6.0': VERSION_NEW },
            versions: { [VERSION_NEW]: {} },
        };

        expect(isMv3Stale('6.0.0-beta.0', metadata)).toEqual({
            stale: false,
            line: '6.0',
            targetVersion: undefined,
        });
    });

    it('prefers the stable-<line> dist-tag over a newer published version (AK metadata)', () => {
        const metadata = {
            'dist-tags': { 'stable-6.0': VERSION_OLD },
            versions: { [VERSION_OLD]: {}, [VERSION_NEW]: {} },
        };

        expect(isMv3Stale(PIN_OLD, metadata)).toEqual({
            stale: false,
            line: '6.0',
            targetVersion: VERSION_OLD,
        });
    });

    it('falls back to the newest published version when the dist-tag is absent', () => {
        const metadata = {
            versions: { [VERSION_OLD]: {}, [VERSION_NEW]: {} },
        };

        expect(isMv3Stale(PIN_OLD, metadata)).toEqual({
            stale: true,
            line: '6.0',
            targetVersion: VERSION_NEW,
        });
    });

    it('marks an exact pin on AK stale when a newer dated build exists', () => {
        expect(isMv3Stale('6.0.0', {
            'dist-tags': { 'stable-6.0': VERSION_NEW },
            versions: { [VERSION_NEW]: {} },
        })).toEqual({
            stale: true,
            line: '6.0',
            targetVersion: VERSION_NEW,
        });

        expect(isMv3Stale(VERSION_OLD, {
            'dist-tags': { 'stable-6.0': VERSION_NEW },
            versions: { [VERSION_NEW]: {} },
        })).toEqual({
            stale: true,
            line: '6.0',
            targetVersion: VERSION_NEW,
        });
    });

    it('keeps an exact pin fresh when the resolved version matches it', () => {
        expect(isMv3Stale('6.0.0', {
            versions: { '6.0.0': {} },
        })).toEqual({
            stale: false,
            line: '6.0',
            targetVersion: '6.0.0',
        });
    });

    it('returns an undefined targetVersion when no stable version of the line exists', () => {
        expect(isMv3Stale(PIN_OLD, {
            versions: { '5.0.20260903144513': {} },
        })).toEqual({
            stale: false,
            line: '6.0',
            targetVersion: undefined,
        });
    });
});

describe('checkResourcesFreshness', () => {
    it('checks only the pinned DNR rulesets version and ignores MV2 filters', async () => {
        const root = createTempRepo(PIN_OLD);
        const requestedUrls: string[] = [];
        const fetchImpl = createFetchStub((url) => {
            requestedUrls.push(url);
            if (url === NPM_METADATA_URL) {
                return jsonResponse({ versions: { [VERSION_OLD]: {} } });
            }
            throw new Error(`Unexpected URL: ${url}`);
        });
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(exitCode).toBe(0);
        expect(requestedUrls).toEqual([NPM_METADATA_URL]);
        expect(logSpy).toHaveBeenCalledWith('No stale resources detected.');
    });

    it('checks MV3 range pins against the npm registry', async () => {
        const root = createTempRepo(PIN_OLD);
        const requestedUrls: string[] = [];
        const fetchImpl = createFetchStub((url) => {
            requestedUrls.push(url);
            if (url === NPM_METADATA_URL) {
                return jsonResponse({ versions: { [VERSION_OLD]: {}, [VERSION_NEW]: {} } });
            }
            throw new Error(`Unexpected URL: ${url}`);
        });
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(exitCode).toBe(1);
        expect(requestedUrls).toContain(NPM_METADATA_URL);
        const output = logSpy.mock.calls.map(([line]) => String(line)).join('\n');
        expect(output).toContain('::error::');
        expect(output).toContain('@adguard/dnr-rulesets');
        expect(output).toContain(VERSION_NEW);
    });

    it('checks MV3 against Artifact Keeper derived from ARTIFACT_KEEPER_URL', async () => {
        const root = createTempRepo(PIN_OLD);
        const requestedUrls: string[] = [];
        const fetchImpl = createFetchStub((url) => {
            requestedUrls.push(url);
            if (url === AK_METADATA_URL) {
                return jsonResponse({
                    'dist-tags': { 'stable-6.0': VERSION_NEW },
                    versions: { [VERSION_OLD]: {}, [VERSION_NEW]: {} },
                });
            }
            throw new Error(`Unexpected URL: ${url}`);
        });
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: { ARTIFACT_KEEPER_URL },
            fetchImpl,
        });

        expect(exitCode).toBe(1);
        expect(requestedUrls).toContain(AK_METADATA_URL);
        expect(requestedUrls).not.toContain(NPM_METADATA_URL);
        const output = logSpy.mock.calls.map(([line]) => String(line)).join('\n');
        expect(output).toContain(AK_REGISTRY);
    });

    it('does not check or fail an exact pin on the npm registry', async () => {
        const root = createTempRepo('6.0.0');
        const requestedUrls: string[] = [];
        const fetchImpl = createFetchStub((url) => {
            requestedUrls.push(url);
            throw new Error(`Unexpected URL: ${url}`);
        });

        const report = await checkResourcesFreshness({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(report).toEqual({ stale: [], warnings: [], skipped: [] });
        expect(requestedUrls).toEqual([]);
    });

    it('treats network errors as warnings and exits 0', async () => {
        const root = createTempRepo(PIN_OLD);
        const fetchImpl = createFetchStub(() => {
            throw new Error('getaddrinfo ENOTFOUND filters.adtidy.org');
        });
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(exitCode).toBe(0);
        const lines = logSpy.mock.calls.map(([line]) => String(line));
        const warnings = lines.filter((line) => line.startsWith('::warning::'));
        expect(warnings).toHaveLength(1);
        expect(warnings.some((line) => line.includes('@adguard/dnr-rulesets'))).toBe(true);
        expect(lines.some((line) => line.startsWith('::error::'))).toBe(false);
        expect(lines).toContain(
            'No stale resources detected (sources skipped: MV3 @adguard/dnr-rulesets).',
        );
    });

    it('warns and stays fresh when no stable MV3 version of the line is found', async () => {
        const root = createTempRepo(PIN_OLD);
        const fetchImpl = createFetchStub((url) => {
            if (url === NPM_METADATA_URL) {
                return jsonResponse({ versions: { '5.0.20260903144513': {} } });
            }
            throw new Error(`Unexpected URL: ${url}`);
        });
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(exitCode).toBe(0);
        const lines = logSpy.mock.calls.map(([line]) => String(line));
        expect(lines.some((line) => (
            line.startsWith('::warning::')
            && line.includes('Could not resolve a stable 6.0.x version of @adguard/dnr-rulesets')
        ))).toBe(true);
        expect(lines.some((line) => line.startsWith('::error::'))).toBe(false);
        expect(lines).toContain(
            'No stale resources detected (sources skipped: MV3 @adguard/dnr-rulesets).',
        );
    });

    it('treats HTTP errors as warnings and exits 0', async () => {
        const root = createTempRepo(PIN_OLD);
        const fetchImpl = createFetchStub(() => jsonResponse({}, 500));
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(exitCode).toBe(0);
        const output = logSpy.mock.calls.map(([line]) => String(line)).join('\n');
        expect(output).toContain('::warning::');
        expect(output).toContain('HTTP 500');
        expect(output).not.toContain('::error::');
    });

    it('ignores undocumented environment overrides for paths and upstream URL', async () => {
        const root = createTempRepo(PIN_OLD);
        const requestedUrls: string[] = [];
        const fetchImpl = createFetchStub((url) => {
            requestedUrls.push(url);
            if (url === NPM_METADATA_URL) {
                return jsonResponse({ versions: { [VERSION_OLD]: {} } });
            }
            throw new Error(`Unexpected URL: ${url}`);
        });

        const report = await checkResourcesFreshness({
            repoRoot: root,
            env: {
                ARTIFACT_KEEPER_URL: '',
                FRESHNESS_REPO_ROOT: '/nonexistent/resources-root',
                FRESHNESS_FILTERS_SERVER_URL: 'https://other.example/extension/%browser',
            } as NodeJS.ProcessEnv,
            fetchImpl,
        });

        expect(report).toEqual({ stale: [], warnings: [], skipped: [] });
        expect(requestedUrls).toEqual([NPM_METADATA_URL]);
    });

    it('exits 0 when the DNR rulesets pin is fresh', async () => {
        const root = createTempRepo(PIN_OLD);
        const fetchImpl = createFetchStub((url) => {
            if (url === NPM_METADATA_URL) {
                return jsonResponse({ versions: { [VERSION_OLD]: {} } });
            }
            throw new Error(`Unexpected URL: ${url}`);
        });
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const exitCode = await main({
            repoRoot: root,
            env: {},
            fetchImpl,
        });

        expect(exitCode).toBe(0);
        const output = logSpy.mock.calls.map(([line]) => String(line)).join('\n');
        expect(output).toContain('No stale resources detected.');
        expect(output).not.toContain('::warning::');
        expect(output).not.toContain('::error::');
    });
});
