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

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

import {
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { getFormattedVersion } from '../../../tools/helpers';
import { extractLatestEntry } from '../../../tools/release/changelog';
import {
    createGitHubDeploymentLister,
    type DeploymentQuery,
    type DeploymentRecord,
    resolveStoreStates,
    validateDispatchTag,
} from '../../../tools/release/resolve-store-selection';
import {
    renderStoreSelectionOutputs,
    type StoreId,
    type StoreSelection,
} from '../../../tools/release/store-selection';
import {
    formatManifestVersion,
    formatTag,
    parseExtensionVersion,
    ReleaseChannel,
} from '../../../tools/release/version';

const REPO_ROOT = path.resolve(__dirname, '../../..');
const SCRIPT_PATH = path.resolve(REPO_ROOT, 'tools/release/resolve-store-selection.ts');
const RESOLVE_VERSION_PATH = path.resolve(REPO_ROOT, 'tools/release/resolve-version.ts');
const TSX_PATH = path.resolve(REPO_ROOT, 'node_modules/.bin/tsx');
const PACKAGE_JSON_PATH = path.join(REPO_ROOT, 'package.json');
const CHANGELOG_PATH = path.join(REPO_ROOT, 'CHANGELOG.md');

const TAG = 'v5.6.3';
const CWS_ENV = 'chrome-webstore-release';
const HEAD_SHA = 'd4f467026fd3e6bffe096c27ae83fbd405588ff4';
const V563_DEPLOYMENT_SHA = '49840788bb9fc93dca10c60909064fad627bc45f';

/**
 * Builds a store selection with every key false unless overridden.
 *
 * @param overrides Selected stores.
 *
 * @returns Store selection.
 */
const selectionOf = (overrides: Partial<StoreSelection> = {}): StoreSelection => ({
    cws: false,
    amo: false,
    edge: false,
    ...overrides,
});

/**
 * Builds a store selection with only one store selected.
 *
 * @param store Store id.
 *
 * @returns Store selection.
 */
const onlyStore = (store: StoreId): StoreSelection => ({
    cws: store === 'cws',
    amo: store === 'amo',
    edge: store === 'edge',
});

/**
 * Builds a deployment fixture record.
 *
 * @param fixture Deployment fields.
 *
 * @returns Deployment record.
 */
const makeDeployment = ({
    id = 1,
    environment = CWS_ENV,
    ref = `release-bump/${TAG}`,
    sha = 'a'.repeat(40),
    states = ['success'],
}: {
    id?: number;
    environment?: string;
    ref?: string;
    sha?: string;
    states?: string[];
} = {}): DeploymentRecord => ({
    id,
    environment,
    ref,
    sha,
    statuses: states.map((state) => ({ state })),
});

/**
 * Asserts the rendered output lines of a resolution.
 *
 * @param resolution Resolver result.
 * @param expected Expected lines.
 */
const expectOutputLines = (
    resolution: Parameters<typeof renderStoreSelectionOutputs>[0],
    expected: string[],
): void => {
    expect(renderStoreSelectionOutputs(resolution)).toBe(expected.join('\n'));
};

/**
 * Creates a temporary fake git executable for the CLI tests.
 *
 * @param options Fake responses.
 * @param options.headSha Value returned by rev-parse.
 * @param options.tagExists Whether ls-remote reports an existing tag.
 *
 * @returns Test environment and cleanup callback.
 */
const createFakeGit = ({
    headSha,
    tagExists,
}: {
    headSha: string;
    tagExists: boolean;
}): { env: Record<string, string>; cleanup: () => void } => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-store-git-'));
    const gitPath = path.join(dir, 'git');
    const script = [
        '#!/bin/sh',
        'if [ "$1" = "rev-parse" ]; then',
        `  echo "${headSha}"`,
        '  exit 0',
        'fi',
        'if [ "$1" = "ls-remote" ]; then',
        ...(tagExists ? ["  printf '0000000000000000000000000000000000000000\\trefs/tags/v5.6.3\\n'"] : []),
        '  exit 0',
        'fi',
        'exit 1',
        '',
    ].join('\n');

    fs.writeFileSync(gitPath, script, { mode: 0o755 });

    return {
        env: {
            PATH: `${dir}:${process.env.PATH ?? ''}`,
        },
        cleanup: () => {
            fs.rmSync(dir, { recursive: true, force: true });
        },
    };
};

/**
 * Response of the test HTTP server.
 */
type ServerResponse = {
    status: number;
    body?: unknown;
};

/**
 * Starts a local HTTP server for the CLI tests.
 *
 * @param handler Request handler.
 *
 * @returns Server URL and close callback.
 */
const startServer = async (
    handler: (url: URL) => ServerResponse,
): Promise<{ baseUrl: string; close: () => Promise<void> }> => {
    const server = http.createServer((request, response) => {
        const url = new URL(request.url ?? '/', 'http://127.0.0.1');
        const result = handler(url);
        response.statusCode = result.status;
        response.setHeader('content-type', 'application/json');
        if (result.body === undefined) {
            response.end();
            return;
        }
        response.end(JSON.stringify(result.body));
    });

    await new Promise<void>((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', () => resolve());
    });

    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('Test server has no port');
    }

    return {
        baseUrl: `http://127.0.0.1:${address.port}`,
        close: () => new Promise<void>((resolve, reject) => {
            server.close((error) => {
                if (error) {
                    reject(error);
                    return;
                }
                resolve();
            });
        }),
    };
};

/**
 * Runs the resolver CLI with the given environment.
 *
 * @param env Additional environment variables.
 * @param outputFile Value for `$GITHUB_OUTPUT`.
 *
 * @returns Process result.
 */
const runResolver = (
    env: Record<string, string>,
    outputFile?: string,
): Promise<{ code: number; stdout: string; stderr: string }> => (
    new Promise((resolve, reject) => {
        const childEnv: NodeJS.ProcessEnv = { ...process.env, ...env };
        if (outputFile === undefined) {
            delete childEnv.GITHUB_OUTPUT;
        } else {
            childEnv.GITHUB_OUTPUT = outputFile;
        }

        const child = spawn(TSX_PATH, [SCRIPT_PATH], {
            cwd: REPO_ROOT,
            env: childEnv,
        });
        let stdout = '';
        let stderr = '';

        child.stdout.setEncoding('utf8');
        child.stdout.on('data', (chunk: string) => {
            stdout += chunk;
        });
        child.stderr.setEncoding('utf8');
        child.stderr.on('data', (chunk: string) => {
            stderr += chunk;
        });
        child.on('error', reject);
        child.on('close', (code) => {
            resolve({ code: code ?? 1, stdout, stderr });
        });
    })
);

/**
 * Runs the resolver for a single store with default parameters.
 *
 * @param listDeployments Deployment lookup.
 * @param overrides Parameter overrides.
 *
 * @returns Resolution.
 */
const resolveCws = (
    listDeployments: (query: DeploymentQuery) => Promise<DeploymentRecord[]>,
    overrides: {
        selection?: StoreSelection;
        channel?: ReleaseChannel;
        tag?: string;
        headSha?: string;
        tagExists?: boolean;
        log?: (message: string) => void;
    } = {},
) => resolveStoreStates({
    selection: selectionOf({ cws: true }),
    channel: ReleaseChannel.Release,
    tag: TAG,
    headSha: HEAD_SHA,
    tagExists: false,
    listDeployments,
    log: () => {},
    ...overrides,
});

describe('validateDispatchTag', () => {
    it('requires the same tag for dispatch workflow and checkout ref', () => {
        const valid = {
            eventName: 'workflow_dispatch',
            refType: 'tag',
            refName: 'v5.6.3',
            inputRef: 'v5.6.3',
            tag: 'v5.6.3',
        };

        expect(() => validateDispatchTag(valid)).not.toThrow();
        expect(() => validateDispatchTag({ ...valid, refName: 'v5.6.4' })).toThrow();
        expect(() => validateDispatchTag({ ...valid, inputRef: 'v5.6.4' })).toThrow();
        expect(() => validateDispatchTag({ ...valid, tag: 'v5.6.4' })).toThrow();
        expect(() => validateDispatchTag({ ...valid, eventName: 'pull_request' })).not.toThrow();
        expect(() => validateDispatchTag({
            ...valid,
            refType: 'branch',
            refName: 'master',
            inputRef: 'master',
        })).not.toThrow();
    });

    it('uses the selected workflow ref when the ref input is empty', () => {
        const valid = {
            eventName: 'workflow_dispatch',
            refType: 'tag',
            refName: 'v5.6.3',
            inputRef: '',
            tag: 'v5.6.3',
        };

        expect(() => validateDispatchTag(valid)).not.toThrow();
        expect(() => validateDispatchTag({ ...valid, refName: 'v5.6.4' })).toThrow();
        expect(() => validateDispatchTag({ ...valid, inputRef: 'v5.6.4' })).toThrow();
        expect(() => validateDispatchTag({ ...valid, tag: 'v5.6.4' })).toThrow();
    });
});

describe('resolveStoreStates', () => {
    it('queries only the release-bump ref before tag creation', async () => {
        const calls: DeploymentQuery[] = [];
        const result = await resolveCws(async (query) => {
            calls.push(query);
            return [];
        });

        expect(calls).toEqual([{
            environment: CWS_ENV,
            ref: 'release-bump/v5.6.3',
        }]);
        expectOutputLines(result, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":false,"amo":false,"edge":false}',
            'pending={"cws":true,"amo":false,"edge":false}',
        ]);
    });

    it('combines ref and peeled HEAD sha lookups with OR semantics', async () => {
        const calls: DeploymentQuery[] = [];
        const result = await resolveCws(async (query) => {
            calls.push(query);
            if (query.ref !== undefined) {
                return [makeDeployment({ id: 1, states: ['queued'] })];
            }
            return [makeDeployment({ id: 2, sha: HEAD_SHA, states: ['success'] })];
        }, { tagExists: true });

        expect(calls).toEqual([
            { environment: CWS_ENV, ref: 'release-bump/v5.6.3' },
            { environment: CWS_ENV, sha: HEAD_SHA },
        ]);
        expectOutputLines(result, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":true,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('uses the exact environment for each selected store and channel', async () => {
        const cases: { store: StoreId; channel: ReleaseChannel; environment: string }[] = [
            { store: 'cws', channel: ReleaseChannel.Release, environment: 'chrome-webstore-release' },
            { store: 'cws', channel: ReleaseChannel.Beta, environment: 'chrome-webstore-beta' },
            { store: 'amo', channel: ReleaseChannel.Release, environment: 'firefox-amo-release' },
            { store: 'amo', channel: ReleaseChannel.Beta, environment: 'firefox-amo-beta' },
            { store: 'edge', channel: ReleaseChannel.Release, environment: 'edge-addons-release' },
        ];

        for (const { store, channel, environment } of cases) {
            const calls: DeploymentQuery[] = [];
            const result = await resolveCws(async (query) => {
                calls.push(query);
                return [];
            }, {
                selection: onlyStore(store),
                channel,
            });

            expect(calls, `${store} on ${channel}`).toEqual([{
                environment,
                ref: 'release-bump/v5.6.3',
            }]);
            expect(result.selected[store], `${store} selected`).toBe(true);
            expect(result.pending[store], `${store} pending`).toBe(true);
        }

        const betaEdgeCalls: DeploymentQuery[] = [];
        const betaEdge = await resolveCws(async (query) => {
            betaEdgeCalls.push(query);
            return [];
        }, {
            selection: onlyStore('edge'),
            channel: ReleaseChannel.Beta,
        });

        expect(betaEdgeCalls).toEqual([]);
        expectOutputLines(betaEdge, [
            'selected={"cws":false,"amo":false,"edge":false}',
            'submitted={"cws":false,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('does not query deployments for an empty selection', async () => {
        const listDeployments = vi.fn(async (): Promise<DeploymentRecord[]> => []);
        const result = await resolveCws(listDeployments, {
            selection: selectionOf(),
            tagExists: true,
        });

        expect(listDeployments).not.toHaveBeenCalled();
        expectOutputLines(result, [
            'selected={"cws":false,"amo":false,"edge":false}',
            'submitted={"cws":false,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('treats any success as submitted even after a later terminal status', async () => {
        for (const states of [
            ['failure', 'success'],
            ['error', 'success'],
            ['inactive', 'success'],
        ]) {
            const result = await resolveCws(async () => [makeDeployment({ states })]);

            expectOutputLines(result, [
                'selected={"cws":true,"amo":false,"edge":false}',
                'submitted={"cws":true,"amo":false,"edge":false}',
                'pending={"cws":false,"amo":false,"edge":false}',
            ]);
        }
    });

    it('treats waiting pending and queued as missing before the job starts', async () => {
        for (const state of ['waiting', 'pending', 'queued']) {
            const result = await resolveCws(async () => [makeDeployment({ states: [state] })]);

            expectOutputLines(result, [
                'selected={"cws":true,"amo":false,"edge":false}',
                'submitted={"cws":false,"amo":false,"edge":false}',
                'pending={"cws":true,"amo":false,"edge":false}',
            ]);
        }
    });

    it('rejects each terminal status after in_progress as unknown', async () => {
        for (const state of ['failure', 'error', 'inactive']) {
            await expect(resolveCws(async () => [makeDeployment({
                states: [state, 'in_progress'],
            })])).rejects.toThrow(/unknown deployment state/);
        }
    });

    it('treats in_progress and success as non-terminal statuses', async () => {
        const active = await resolveCws(async () => [makeDeployment({
            states: ['in_progress', 'in_progress'],
        })]);

        expectOutputLines(active, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":false,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);

        const submitted = await resolveCws(async () => [makeDeployment({
            states: ['success', 'in_progress'],
        })]);

        expectOutputLines(submitted, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":true,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('keeps a lone in_progress deployment unsubmitted and not pending', async () => {
        const result = await resolveCws(async () => [makeDeployment({
            states: ['in_progress'],
        })]);

        expectOutputLines(result, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":false,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('treats an empty deployment list as pending for a first publish', async () => {
        const result = await resolveCws(async () => []);

        expectOutputLines(result, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":false,"amo":false,"edge":false}',
            'pending={"cws":true,"amo":false,"edge":false}',
        ]);
    });

    it('allows retry after a terminal status without preceding in_progress', async () => {
        for (const state of ['failure', 'error', 'inactive']) {
            const result = await resolveCws(async () => [makeDeployment({ states: [state] })]);

            expectOutputLines(result, [
                'selected={"cws":true,"amo":false,"edge":false}',
                'submitted={"cws":false,"amo":false,"edge":false}',
                'pending={"cws":true,"amo":false,"edge":false}',
            ]);
        }
    });

    it('rejects a deployment response that does not match its lookup', async () => {
        await expect(resolveCws(async () => [makeDeployment({
            environment: 'chrome-webstore-beta',
        })])).rejects.toThrow(/environment/);

        await expect(resolveCws(async () => [makeDeployment({
            ref: 'release-bump/v5.6.2',
        })])).rejects.toThrow(/ref/);

        await expect(resolveCws(async (query) => {
            if (query.ref !== undefined) {
                return [makeDeployment({ id: 1, states: ['queued'] })];
            }
            return [makeDeployment({ id: 2, sha: 'other-sha', states: ['success'] })];
        }, { tagExists: true })).rejects.toThrow(/sha/);
    });

    it('logs ref and sha requests and responses', async () => {
        const logs: string[] = [];
        const result = await resolveCws(async (query) => {
            if (query.ref !== undefined) {
                return [makeDeployment({
                    id: 1,
                    environment: CWS_ENV,
                    ref: 'release-bump/v5.6.3',
                    sha: V563_DEPLOYMENT_SHA,
                    states: ['queued'],
                })];
            }
            return [makeDeployment({
                id: 2,
                environment: CWS_ENV,
                ref: 'release-bump/v5.6.3',
                sha: HEAD_SHA,
                states: ['success'],
            })];
        }, {
            tagExists: true,
            log: (message) => logs.push(message),
        });

        const joined = logs.join('\n');
        expect(joined).toContain(`environment=${CWS_ENV} ref=release-bump/v5.6.3`);
        expect(joined).toContain(`environment=${CWS_ENV} sha=${HEAD_SHA}`);
        expect(joined).toContain('"ref":"release-bump/v5.6.3"');
        expect(joined).toContain(`"sha":"${V563_DEPLOYMENT_SHA}"`);
        expect(joined).toContain(`"environment":"${CWS_ENV}"`);
        expect(joined).toContain('"statuses":["queued"]');
        expect(joined).toContain('"statuses":["success"]');
        expectOutputLines(result, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":true,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('resolves the v5.6.3 regression as submitted', async () => {
        const calls: DeploymentQuery[] = [];
        const result = await resolveCws(async (query) => {
            calls.push(query);
            if (query.ref === 'release-bump/v5.6.3') {
                return [makeDeployment({
                    id: 8533836667,
                    environment: CWS_ENV,
                    ref: 'release-bump/v5.6.3',
                    sha: V563_DEPLOYMENT_SHA,
                    states: ['success'],
                })];
            }
            return [];
        }, {
            tag: 'v5.6.3',
            headSha: HEAD_SHA,
            tagExists: true,
        });

        expect(calls).toEqual([
            { environment: CWS_ENV, ref: 'release-bump/v5.6.3' },
            { environment: CWS_ENV, sha: HEAD_SHA },
        ]);
        expectOutputLines(result, [
            'selected={"cws":true,"amo":false,"edge":false}',
            'submitted={"cws":true,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":false}',
        ]);
    });

    it('leaves only unsubmitted selected stores pending for a partial retry', async () => {
        const result = await resolveCws(async (query) => {
            if (query.environment === 'chrome-webstore-release') {
                return [makeDeployment({
                    id: 1,
                    environment: 'chrome-webstore-release',
                    states: ['success'],
                })];
            }
            if (query.environment === 'edge-addons-release') {
                return [makeDeployment({
                    id: 2,
                    environment: 'edge-addons-release',
                    states: ['success'],
                })];
            }
            return [makeDeployment({
                id: 3,
                environment: 'firefox-amo-release',
                states: ['queued'],
            })];
        }, { selection: selectionOf({ cws: true, amo: true, edge: true }) });

        expectOutputLines(result, [
            'selected={"cws":true,"amo":true,"edge":true}',
            'submitted={"cws":true,"amo":false,"edge":true}',
            'pending={"cws":false,"amo":true,"edge":false}',
        ]);
    });
});

describe('createGitHubDeploymentLister', () => {
    it('paginates deployment and status responses', async () => {
        const fetchCalls: string[] = [];
        const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
            const url = String(input);
            fetchCalls.push(url);

            if (url.includes('/deployments/1/statuses')) {
                if (url.includes('page=2')) {
                    return new Response(JSON.stringify([{ state: 'success' }]), { status: 200 });
                }
                return new Response(JSON.stringify([{ state: 'queued' }]), {
                    status: 200,
                    headers: {
                        link: '<https://api.github.com/repos/o/r/deployments/1/statuses?page=2>; rel="next"',
                    },
                });
            }
            if (url.includes('/deployments/2/statuses')) {
                return new Response(JSON.stringify([{ state: 'in_progress' }]), { status: 200 });
            }
            if (url.includes('page=2')) {
                return new Response(JSON.stringify([{
                    id: 2,
                    environment: CWS_ENV,
                    ref: 'release-bump/v5.6.3',
                    sha: 'b'.repeat(40),
                    statuses_url: 'https://api.github.com/repos/o/r/deployments/2/statuses',
                }]), { status: 200 });
            }
            return new Response(JSON.stringify([{
                id: 1,
                environment: CWS_ENV,
                ref: 'release-bump/v5.6.3',
                sha: 'a'.repeat(40),
                statuses_url: 'https://api.github.com/repos/o/r/deployments/1/statuses',
            }]), {
                status: 200,
                headers: {
                    link: '<https://api.github.com/repos/o/r/deployments?page=2>; rel="next"',
                },
            });
        }) as unknown as typeof fetch;

        const lister = createGitHubDeploymentLister({
            repository: 'o/r',
            token: 'secret-token',
            fetchImpl,
        });
        const records = await lister({
            environment: CWS_ENV,
            ref: 'release-bump/v5.6.3',
        });

        expect(records).toEqual([
            makeDeployment({
                id: 1,
                environment: CWS_ENV,
                sha: 'a'.repeat(40),
                states: ['queued', 'success'],
            }),
            makeDeployment({
                id: 2,
                environment: CWS_ENV,
                sha: 'b'.repeat(40),
                states: ['in_progress'],
            }),
        ]);
        expect(fetchCalls).toHaveLength(5);
        const firstUrl = new URL(fetchCalls[0] ?? '');
        expect(firstUrl.pathname).toBe('/repos/o/r/deployments');
        expect(firstUrl.searchParams.get('environment')).toBe(CWS_ENV);
        expect(firstUrl.searchParams.get('ref')).toBe('release-bump/v5.6.3');
        expect(firstUrl.searchParams.get('per_page')).toBe('100');
        expect(fetchCalls.every((url) => !url.includes('secret-token'))).toBe(true);
    });

    it('fails on deployment and status API errors', async () => {
        const failingDeployments = createGitHubDeploymentLister({
            repository: 'o/r',
            token: 'token',
            fetchImpl: vi.fn(async () => new Response('failed', {
                status: 500,
                statusText: 'Internal Server Error',
            })) as unknown as typeof fetch,
        });
        await expect(failingDeployments({
            environment: CWS_ENV,
            ref: 'release-bump/v5.6.3',
        })).rejects.toThrow(/status 500/);

        let requestCount = 0;
        const failingStatuses = createGitHubDeploymentLister({
            repository: 'o/r',
            token: 'token',
            fetchImpl: vi.fn(async () => {
                requestCount += 1;
                if (requestCount === 1) {
                    return new Response(JSON.stringify([{
                        id: 1,
                        environment: CWS_ENV,
                        ref: 'release-bump/v5.6.3',
                        sha: 'a'.repeat(40),
                        statuses_url: 'https://api.github.com/repos/o/r/deployments/1/statuses',
                    }]), { status: 200 });
                }
                return new Response('failed', {
                    status: 500,
                    statusText: 'Internal Server Error',
                });
            }) as unknown as typeof fetch,
        });
        await expect(failingStatuses({
            environment: CWS_ENV,
            ref: 'release-bump/v5.6.3',
        })).rejects.toThrow(/statuses request failed with status 500/);

        await expect(resolveCws(async () => {
            throw new Error('API down');
        })).rejects.toThrow('API down');
    });
});

describe('resolve-store-selection CLI', () => {
    it('module import does not execute the resolver CLI', async () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-store-import-'));
        const outputFile = path.join(dir, 'output');
        const originalExitCode = process.exitCode;
        const originalOutput = process.env.GITHUB_OUTPUT;
        const originalChannel = process.env.CHANNEL;
        const spawnSyncMock = vi.fn();
        const consoleLogSpy = vi.spyOn(console, 'log');
        const consoleErrorSpy = vi.spyOn(console, 'error');
        const fetchSpy = vi.spyOn(globalThis, 'fetch');

        spawnSyncMock.mockReset();
        consoleLogSpy.mockClear();
        consoleErrorSpy.mockClear();
        fetchSpy.mockClear();

        try {
            vi.resetModules();
            vi.doMock('node:child_process', () => ({
                spawnSync: spawnSyncMock,
                default: { spawnSync: spawnSyncMock },
            }));
            process.env.GITHUB_OUTPUT = outputFile;
            process.env.CHANNEL = 'invalid-channel';
            process.exitCode = undefined;

            const module = await import('../../../tools/release/resolve-store-selection');

            expect(module.resolveStoreStates).toBeTypeOf('function');
            expect(spawnSyncMock).not.toHaveBeenCalled();
            expect(fetchSpy).not.toHaveBeenCalled();
            expect(consoleLogSpy).not.toHaveBeenCalled();
            expect(consoleErrorSpy).not.toHaveBeenCalled();
            expect(process.exitCode).toBeUndefined();
            expect(fs.existsSync(outputFile)).toBe(false);
        } finally {
            vi.doUnmock('node:child_process');
            vi.resetModules();
            process.exitCode = originalExitCode;
            if (originalOutput === undefined) {
                delete process.env.GITHUB_OUTPUT;
            } else {
                process.env.GITHUB_OUTPUT = originalOutput;
            }
            if (originalChannel === undefined) {
                delete process.env.CHANNEL;
            } else {
                process.env.CHANNEL = originalChannel;
            }
            consoleLogSpy.mockRestore();
            consoleErrorSpy.mockRestore();
            fetchSpy.mockRestore();
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('resolver import with no argv entry is a no-op', async () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-store-noop-'));
        const outputFile = path.join(dir, 'output');
        const originalArgv1 = process.argv[1];
        const originalExitCode = process.exitCode;
        const originalOutput = process.env.GITHUB_OUTPUT;
        const originalChannel = process.env.CHANNEL;
        const spawnSyncMock = vi.fn();
        const consoleLogSpy = vi.spyOn(console, 'log');
        const consoleErrorSpy = vi.spyOn(console, 'error');
        const fetchSpy = vi.spyOn(globalThis, 'fetch');

        spawnSyncMock.mockReset();
        consoleLogSpy.mockClear();
        consoleErrorSpy.mockClear();
        fetchSpy.mockClear();

        try {
            process.argv.splice(1, 1);
            vi.resetModules();
            vi.doMock('node:child_process', () => ({
                spawnSync: spawnSyncMock,
                default: { spawnSync: spawnSyncMock },
            }));
            process.env.GITHUB_OUTPUT = outputFile;
            process.env.CHANNEL = 'invalid-channel';
            process.exitCode = undefined;

            const module = await import('../../../tools/release/resolve-store-selection');

            expect(module.resolveStoreStates).toBeTypeOf('function');
            expect(spawnSyncMock).not.toHaveBeenCalled();
            expect(fetchSpy).not.toHaveBeenCalled();
            expect(consoleLogSpy).not.toHaveBeenCalled();
            expect(consoleErrorSpy).not.toHaveBeenCalled();
            expect(process.exitCode).toBeUndefined();
            expect(fs.existsSync(outputFile)).toBe(false);
        } finally {
            if (originalArgv1 === undefined) {
                process.argv.splice(1, 1);
            } else {
                process.argv.splice(1, 0, originalArgv1);
            }
            vi.doUnmock('node:child_process');
            vi.resetModules();
            process.exitCode = originalExitCode;
            if (originalOutput === undefined) {
                delete process.env.GITHUB_OUTPUT;
            } else {
                process.env.GITHUB_OUTPUT = originalOutput;
            }
            if (originalChannel === undefined) {
                delete process.env.CHANNEL;
            } else {
                process.env.CHANNEL = originalChannel;
            }
            consoleLogSpy.mockRestore();
            consoleErrorSpy.mockRestore();
            fetchSpy.mockRestore();
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('writes resolved outputs to GITHUB_OUTPUT from the CLI', async () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-store-cli-'));
        const outputFile = path.join(dir, 'output');
        const fakeGit = createFakeGit({ headSha: HEAD_SHA, tagExists: true });
        const statusesByDeployment: Record<string, unknown[]> = {
            1: [{ state: 'success' }],
            2: [{ state: 'queued' }],
            3: [{ state: 'success' }],
        };
        let baseUrl = '';
        const server = await startServer((url) => {
            const deploymentStatusMatch = /\/deployments\/(\d+)\/statuses$/.exec(url.pathname);
            if (deploymentStatusMatch?.[1]) {
                return {
                    status: 200,
                    body: statusesByDeployment[deploymentStatusMatch[1]] ?? [],
                };
            }

            if (!url.pathname.endsWith('/deployments')) {
                return { status: 404, body: { message: 'not found' } };
            }

            const environment = url.searchParams.get('environment');
            const ref = url.searchParams.get('ref');
            const sha = url.searchParams.get('sha');
            if (environment === 'chrome-webstore-release' && ref === 'release-bump/v5.6.3') {
                return {
                    status: 200,
                    body: [{
                        id: 1,
                        environment,
                        ref,
                        sha: 'old-sha',
                        statuses_url: `${baseUrl}/repos/AdGuardSoftwareLimited/browser-extension/deployments/1/statuses`,
                    }],
                };
            }
            if (environment === 'firefox-amo-release' && ref === 'release-bump/v5.6.3') {
                return {
                    status: 200,
                    body: [{
                        id: 2,
                        environment,
                        ref,
                        sha: 'old-sha',
                        statuses_url: `${baseUrl}/repos/AdGuardSoftwareLimited/browser-extension/deployments/2/statuses`,
                    }],
                };
            }
            if (environment === 'edge-addons-release' && sha === HEAD_SHA) {
                return {
                    status: 200,
                    body: [{
                        id: 3,
                        environment,
                        ref: 'release-bump/v5.6.3',
                        sha: HEAD_SHA,
                        statuses_url: `${baseUrl}/repos/AdGuardSoftwareLimited/browser-extension/deployments/3/statuses`,
                    }],
                };
            }

            return { status: 200, body: [] };
        });
        baseUrl = server.baseUrl;

        try {
            const result = await runResolver({
                ...fakeGit.env,
                GITHUB_API_URL: server.baseUrl,
                GITHUB_REPOSITORY: 'AdGuardSoftwareLimited/browser-extension',
                GITHUB_TOKEN: 'secret-token',
                GITHUB_EVENT_NAME: 'pull_request',
                GITHUB_REF_TYPE: '',
                GITHUB_REF_NAME: '',
                REF_INPUT: '',
                TAG: 'v5.6.3',
                CHANNEL: 'release',
                PR_BODY: '- [x] CWS\n- [x] AMO\n- [x] Edge',
                STORE_CWS_INPUT: '',
                STORE_AMO_INPUT: '',
                STORE_EDGE_INPUT: '',
            }, outputFile);

            expect(result.code, result.stderr).toBe(0);
            expect(fs.readFileSync(outputFile, 'utf8')).toBe([
                'selected={"cws":true,"amo":true,"edge":true}',
                'submitted={"cws":true,"amo":false,"edge":true}',
                'pending={"cws":false,"amo":true,"edge":false}',
                '',
            ].join('\n'));
            expect(result.stdout).not.toContain('secret-token');
            expect(result.stderr).not.toContain('secret-token');
        } finally {
            await server.close();
            fakeGit.cleanup();
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }, 30000);

    it('resolves a tag dispatch with an empty ref input', async () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-store-tag-dispatch-'));
        const outputFile = path.join(dir, 'output');
        const fakeGit = createFakeGit({ headSha: HEAD_SHA, tagExists: false });

        try {
            const result = await runResolver({
                ...fakeGit.env,
                GITHUB_REPOSITORY: 'AdGuardSoftwareLimited/browser-extension',
                GITHUB_TOKEN: 'secret-token',
                GITHUB_EVENT_NAME: 'workflow_dispatch',
                GITHUB_REF_TYPE: 'tag',
                GITHUB_REF_NAME: 'v5.6.3',
                REF_INPUT: '',
                TAG: 'v5.6.3',
                CHANNEL: 'release',
                PR_BODY: '',
                STORE_CWS_INPUT: 'false',
                STORE_AMO_INPUT: 'false',
                STORE_EDGE_INPUT: 'false',
            }, outputFile);

            expect(result.code, result.stderr).toBe(0);
            expect(fs.readFileSync(outputFile, 'utf8')).toBe([
                'selected={"cws":false,"amo":false,"edge":false}',
                'submitted={"cws":false,"amo":false,"edge":false}',
                'pending={"cws":false,"amo":false,"edge":false}',
                '',
            ].join('\n'));
        } finally {
            fakeGit.cleanup();
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }, 30000);

    it('prints resolved outputs when GITHUB_OUTPUT is absent', async () => {
        const fakeGit = createFakeGit({ headSha: HEAD_SHA, tagExists: false });

        try {
            const result = await runResolver({
                ...fakeGit.env,
                GITHUB_REPOSITORY: 'AdGuardSoftwareLimited/browser-extension',
                GITHUB_TOKEN: 'secret-token',
                GITHUB_EVENT_NAME: 'pull_request',
                GITHUB_REF_TYPE: '',
                GITHUB_REF_NAME: '',
                REF_INPUT: '',
                TAG: 'v5.6.3',
                CHANNEL: 'release',
                PR_BODY: '- [ ] CWS\n- [ ] AMO\n- [ ] Edge',
                STORE_CWS_INPUT: '',
                STORE_AMO_INPUT: '',
                STORE_EDGE_INPUT: '',
            });

            expect(result.code, result.stderr).toBe(0);
            expect(result.stdout).toBe([
                'selected={"cws":false,"amo":false,"edge":false}',
                'submitted={"cws":false,"amo":false,"edge":false}',
                'pending={"cws":false,"amo":false,"edge":false}',
                '',
            ].join('\n'));
            expect(result.stdout).not.toContain('secret-token');
            expect(result.stderr).not.toContain('secret-token');
        } finally {
            fakeGit.cleanup();
        }
    }, 30000);

    it('exits 1 without outputs after a CLI error', async () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-store-error-'));
        const outputFile = path.join(dir, 'output');
        const fakeGit = createFakeGit({ headSha: HEAD_SHA, tagExists: false });
        const server = await startServer(() => ({
            status: 500,
            body: { message: 'server error' },
        }));

        try {
            const result = await runResolver({
                ...fakeGit.env,
                GITHUB_API_URL: server.baseUrl,
                GITHUB_REPOSITORY: 'AdGuardSoftwareLimited/browser-extension',
                GITHUB_TOKEN: 'secret-token',
                GITHUB_EVENT_NAME: 'pull_request',
                GITHUB_REF_TYPE: '',
                GITHUB_REF_NAME: '',
                REF_INPUT: '',
                TAG: 'v5.6.3',
                CHANNEL: 'release',
                PR_BODY: '- [x] CWS\n- [ ] AMO\n- [ ] Edge',
                STORE_CWS_INPUT: '',
                STORE_AMO_INPUT: '',
                STORE_EDGE_INPUT: '',
            }, outputFile);

            expect(result.code).toBe(1);
            expect(result.stdout).not.toContain('selected=');
            expect(result.stderr).toContain('Error resolving store selection');
            expect(result.stderr).toContain('status 500');
            expect(fs.existsSync(outputFile)).toBe(false);
            expect(result.stdout).not.toContain('secret-token');
            expect(result.stderr).not.toContain('secret-token');
        } finally {
            await server.close();
            fakeGit.cleanup();
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }, 30000);

    it('retry resolves the same tag and four-component build without prepare-release', () => {
        const originalChangelog = fs.readFileSync(CHANGELOG_PATH, 'utf8');
        const originalPackageJson = fs.readFileSync(PACKAGE_JSON_PATH, 'utf8');
        const expectedHeading = extractLatestEntry(originalChangelog).version;
        const expectedVersion = parseExtensionVersion(expectedHeading);
        const expectedTag = formatTag(expectedVersion);
        const expectedChannel = expectedVersion.channel;
        const expectedManifest = getFormattedVersion(JSON.parse(originalPackageJson).version);
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-version-retry-'));

        // The stable auto-build increments the package.json build counter
        // (e.g. 5.6.4+16) independently of the latest CHANGELOG heading
        // (5.6.4.15), which resolve-version rejects by design; the retry
        // scenario below applies only while the two agree, as they do on
        // master after prepare-release.
        const headingManifest = formatManifestVersion(expectedVersion);
        if (headingManifest !== expectedManifest) {
            try {
                const result = spawnSync(TSX_PATH, [RESOLVE_VERSION_PATH], {
                    cwd: REPO_ROOT,
                    env: {
                        ...process.env,
                        GITHUB_OUTPUT: path.join(dir, 'output'),
                    },
                    encoding: 'utf8',
                });

                expect(result.status).toBe(1);
                expect(result.stderr).toContain(
                    `Changelog version ${headingManifest} does not match package.json version`,
                );
                expect(fs.readFileSync(CHANGELOG_PATH, 'utf8')).toBe(originalChangelog);
                expect(fs.readFileSync(PACKAGE_JSON_PATH, 'utf8')).toBe(originalPackageJson);
            } finally {
                fs.rmSync(dir, { recursive: true, force: true });
            }
            return;
        }

        expect(headingManifest).toBe(expectedManifest);
        expect(expectedHeading.endsWith('-beta')).toBe(expectedVersion.channel === ReleaseChannel.Beta);

        const outputs: string[] = [];
        try {
            for (let run = 0; run < 2; run += 1) {
                const outputFile = path.join(dir, `output-${run}`);
                const result = spawnSync(TSX_PATH, [RESOLVE_VERSION_PATH], {
                    cwd: REPO_ROOT,
                    env: {
                        ...process.env,
                        GITHUB_OUTPUT: outputFile,
                    },
                    encoding: 'utf8',
                });

                expect(result.status, result.stderr).toBe(0);
                expect(result.stdout).toContain(`tag=${expectedTag}`);
                expect(result.stdout).toContain(`channel=${expectedChannel}`);

                const output = fs.readFileSync(outputFile, 'utf8');
                outputs.push(output);
                expect(output).toContain(
                    'notes<<__RESOLVE_EOF__\n',
                );
                expect(output).toContain('\n__RESOLVE_EOF__\n');

                expect(fs.readFileSync(CHANGELOG_PATH, 'utf8')).toBe(originalChangelog);
                expect(fs.readFileSync(PACKAGE_JSON_PATH, 'utf8')).toBe(originalPackageJson);
                expect(fs.readFileSync(CHANGELOG_PATH, 'utf8')).toContain(`## [${expectedHeading}]`);
                expect(getFormattedVersion(
                    JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf8')).version,
                )).toBe(expectedManifest);
            }

            const extractNotes = (output: string): string => {
                const match = /notes<<__RESOLVE_EOF__\n([\s\S]*?)\n__RESOLVE_EOF__\n/.exec(output);
                return match?.[1] ?? '';
            };
            expect(extractNotes(outputs[0] ?? '')).toBe(extractNotes(outputs[1] ?? ''));
            expect(outputs[0]).toBe(outputs[1]);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }, 30000);
});
