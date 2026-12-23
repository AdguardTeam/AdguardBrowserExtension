/* eslint-disable no-console */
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
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isDirectRun } from './cli';
import {
    parseStoreSelectionInputs,
    renderStoreSelectionOutputs,
    resolveStoreSelection,
    STORE_ENVIRONMENTS,
    STORE_IDS,
    type StoreResolution,
    type StoreSelection,
} from './store-selection';
import { remoteTagExists } from './tags';
import { ReleaseChannel } from './version';

/* eslint-disable @typescript-eslint/naming-convention */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
/* eslint-enable @typescript-eslint/naming-convention */

const REPO_ROOT = path.resolve(__dirname, '../..');

/**
 * Default GitHub REST API base URL.
 */
const DEFAULT_GITHUB_API_URL = 'https://api.github.com';

/**
 * One deployment lookup key: either the release-bump branch ref or the peeled
 * release commit SHA.
 */
export type DeploymentQuery =
    | { environment: string; ref: string; sha?: never }
    | { environment: string; sha: string; ref?: never };

/**
 * Deployment returned by the API adapter with its statuses newest first.
 */
export type DeploymentRecord = {
    id: number;
    environment: string;
    ref: string;
    sha: string;
    statuses: { state: string }[];
};

/**
 * Lists deployments for one lookup key.
 */
export type ListDeployments = (query: DeploymentQuery) => Promise<DeploymentRecord[]>;

/**
 * Raw deployment fields read from the GitHub REST API.
 */
type RawDeployment = {
    id: number;
    environment: string;
    ref: string;
    sha: string;
    statuses_url: string;
};

/**
 * Raw deployment status field read from the GitHub REST API.
 */
type RawDeploymentStatus = {
    state: string;
};

/**
 * Terminates the lookup for a failed, errored or inactive attempt that reached
 * `in_progress` without a success.
 */
const isTerminalStatus = (state: string): boolean => (
    state === 'failure' || state === 'error' || state === 'inactive'
);

/**
 * Creates an all-false store map.
 *
 * @returns Store selection with every key false.
 */
const createEmptySelection = (): StoreSelection => ({
    cws: false,
    amo: false,
    edge: false,
});

/**
 * Normalizes a tag ref by trimming whitespace and dropping the refs/tags/
 * prefix.
 *
 * @param value Raw tag or ref value.
 *
 * @returns Bare tag name.
 */
const normalizeTagRef = (value: string | undefined): string => (
    (value ?? '').trim().replace(/^refs\/tags\//, '')
);

/**
 * Checks that a tag dispatch uses the same tag in the selected workflow ref,
 * the dispatch ref input (or the selected ref when the input is empty) and the
 * resolved release tag.
 *
 * @param params Validation parameters.
 * @param params.eventName GitHub event name.
 * @param params.refType Value of `GITHUB_REF_TYPE`.
 * @param params.refName Value of `GITHUB_REF_NAME`.
 * @param params.inputRef Value of the `ref` dispatch input; empty uses the
 * selected workflow ref.
 * @param params.tag Resolved release tag from the changelog.
 *
 * @throws Error when a tag dispatch uses mismatched tags.
 */
export const validateDispatchTag = ({
    eventName,
    refType,
    refName,
    inputRef,
    tag,
}: {
    eventName: string;
    refType: string | undefined;
    refName: string | undefined;
    inputRef: string | undefined;
    tag: string;
}): void => {
    if (eventName !== 'workflow_dispatch' || refType !== 'tag') {
        return;
    }

    const selectedTag = normalizeTagRef(refName);
    const checkoutTag = normalizeTagRef(inputRef) || selectedTag;
    const resolvedTag = normalizeTagRef(tag);

    if (!resolvedTag || selectedTag !== resolvedTag || checkoutTag !== resolvedTag) {
        throw new Error(
            'A tag dispatch must use the same tag in Use workflow from, inputs.ref and the resolved release: '
            + `Use workflow from '${refName ?? ''}', inputs.ref '${inputRef ?? ''}', resolved tag '${tag}'`,
        );
    }
};

/**
 * Checks whether a deployment carries a terminal sequence: a terminal status
 * (`failure`, `error` or `inactive`) newer than an `in_progress` status of the
 * same deployment.
 *
 * Statuses are ordered newest first.
 *
 * @param states Deployment status states newest first.
 *
 * @returns True when a terminal sequence exists.
 */
const hasTerminalSequence = (states: string[]): boolean => {
    for (let newer = 0; newer < states.length; newer += 1) {
        if (!isTerminalStatus(states[newer] ?? '')) {
            continue;
        }

        for (let older = newer + 1; older < states.length; older += 1) {
            if (states[older] === 'in_progress') {
                return true;
            }
        }
    }

    return false;
};

/**
 * Checks whether a deployment has an active `in_progress` status, meaning an
 * `in_progress` without a newer terminal status in the same deployment.
 *
 * Statuses are ordered newest first.
 *
 * @param states Deployment status states newest first.
 *
 * @returns True when an active in-progress status exists.
 */
const hasActiveInProgress = (states: string[]): boolean => {
    let terminalNewer = false;

    for (const state of states) {
        if (isTerminalStatus(state)) {
            terminalNewer = true;
            continue;
        }
        if (state === 'in_progress' && !terminalNewer) {
            return true;
        }
    }

    return false;
};

/**
 * Formats a deployment lookup description for logs.
 *
 * @param query Deployment lookup key.
 *
 * @returns Log-safe description without credentials.
 */
const describeQuery = (query: DeploymentQuery): string => (
    query.ref !== undefined
        ? `environment=${query.environment} ref=${query.ref}`
        : `environment=${query.environment} sha=${query.sha}`
);

/**
 * Verifies that the returned deployments match the requested environment and
 * ref or sha.
 *
 * @param deployments Deployments returned by the API.
 * @param query Lookup key used for the request.
 *
 * @throws Error when a deployment does not match the lookup.
 */
const validateDeployments = (deployments: DeploymentRecord[], query: DeploymentQuery): void => {
    for (const deployment of deployments) {
        if (deployment.environment !== query.environment) {
            throw new Error(
                `Deployment ${deployment.id} environment '${deployment.environment}' does not match lookup '${query.environment}'`,
            );
        }

        if (query.ref !== undefined) {
            if (deployment.ref !== query.ref) {
                throw new Error(
                    `Deployment ${deployment.id} ref '${deployment.ref}' does not match lookup ref '${query.ref}'`,
                );
            }
            continue;
        }

        if (deployment.sha !== query.sha) {
            throw new Error(
                `Deployment ${deployment.id} sha '${deployment.sha}' does not match lookup sha '${query.sha}'`,
            );
        }
    }
};

/**
 * Validates a raw deployment array response.
 *
 * @param value Parsed JSON response.
 *
 * @returns The deployment array.
 *
 * @throws Error when the response is not an array.
 */
const asRawDeployments = (value: unknown): RawDeployment[] => {
    if (!Array.isArray(value)) {
        throw new Error('GitHub deployments response is not an array');
    }

    return value as RawDeployment[];
};

/**
 * Validates a raw deployment status array response.
 *
 * @param value Parsed JSON response.
 *
 * @returns The status array.
 *
 * @throws Error when the response is not an array.
 */
const asRawDeploymentStatuses = (value: unknown): RawDeploymentStatus[] => {
    if (!Array.isArray(value)) {
        throw new Error('GitHub deployment statuses response is not an array');
    }

    return value as RawDeploymentStatus[];
};

/**
 * Parses the `next` URL from a GitHub Link header.
 *
 * @param linkHeader Link header value.
 *
 * @returns The next page URL, or undefined when there is no next page.
 */
const parseNextLink = (linkHeader: string | null): string | undefined => {
    if (!linkHeader) {
        return undefined;
    }

    for (const part of linkHeader.split(',')) {
        const match = /<([^>]+)>\s*;\s*rel="?next"?/i.exec(part.trim());
        if (match?.[1]) {
            return match[1];
        }
    }

    return undefined;
};

/**
 * Adds the maximum page size to a paginated URL.
 *
 * @param url GitHub API URL.
 *
 * @returns URL with per_page=100.
 */
const withPerPage = (url: string): string => {
    const parsed = new URL(url);
    parsed.searchParams.set('per_page', '100');
    return parsed.toString();
};

/**
 * Resolves submitted and pending states for the selected supported stores by
 * reading GitHub Deployments for both release lookup keys.
 *
 * The release-bump branch ref is always queried. When the tag exists, the
 * peeled release commit SHA is queried as well and the results are merged.
 * A success in any attempt or key means the store is submitted. Without a
 * success, a terminal status (`failure`, `error` or `inactive`) newer than an
 * in_progress status of the same deployment makes the state unknown and
 * throws. An active in_progress status is unsubmitted and not pending.
 * Otherwise the store is pending.
 *
 * @param params Resolution parameters.
 * @param params.selection Selected stores.
 * @param params.channel Release channel.
 * @param params.tag Release tag.
 * @param params.headSha Peeled release commit from `git rev-parse HEAD^{commit}`.
 * @param params.tagExists Whether the release tag already exists on origin.
 * @param params.listDeployments Deployment lookup function.
 * @param params.log Log sink for requests and responses.
 *
 * @returns Selected, submitted and pending maps.
 *
 * @throws Error on a deployment lookup failure, a mismatched response or an
 * unknown terminal state.
 */
export const resolveStoreStates = async ({
    selection,
    channel,
    tag,
    headSha,
    tagExists,
    listDeployments,
    log,
}: {
    selection: StoreSelection;
    channel: ReleaseChannel;
    tag: string;
    headSha: string;
    tagExists: boolean;
    listDeployments: ListDeployments;
    log: (message: string) => void;
}): Promise<StoreResolution> => {
    const selected = createEmptySelection();
    const submitted = createEmptySelection();
    const pending = createEmptySelection();

    for (const store of STORE_IDS) {
        const environment = STORE_ENVIRONMENTS[store][channel];

        if (!selection[store] || environment === undefined) {
            continue;
        }
        selected[store] = true;

        const queries: DeploymentQuery[] = [
            { environment, ref: `release-bump/${tag}` },
        ];
        if (tagExists) {
            queries.push({ environment, sha: headSha });
        }

        const deployments: DeploymentRecord[] = [];
        for (const query of queries) {
            log(`Requesting deployments: ${describeQuery(query)}`);
            const response = await listDeployments(query);
            const responseForLog = response.map(({
                id,
                environment: deploymentEnvironment,
                ref,
                sha,
                statuses,
            }) => ({
                id,
                environment: deploymentEnvironment,
                ref,
                sha,
                statuses: statuses.map(({ state }) => state),
            }));
            log(`Received deployments: ${describeQuery(query)} ${JSON.stringify(responseForLog)}`);
            validateDeployments(response, query);
            deployments.push(...response);
        }

        if (deployments.some((deployment) => (
            deployment.statuses.some(({ state }) => state === 'success')
        ))) {
            submitted[store] = true;
            continue;
        }

        if (deployments.some((deployment) => (
            hasTerminalSequence(deployment.statuses.map(({ state }) => state))
        ))) {
            throw new Error(
                `Store ${store} has an unknown deployment state for ${tag} in ${environment}: `
                + 'an in_progress attempt ended with a terminal status without success',
            );
        }

        if (deployments.some((deployment) => (
            hasActiveInProgress(deployment.statuses.map(({ state }) => state))
        ))) {
            continue;
        }

        pending[store] = true;
    }

    return { selected, submitted, pending };
};

/**
 * Creates a GitHub REST API deployment lister that reads deployments and
 * their statuses with pagination.
 *
 * @param params Lister parameters.
 * @param params.repository Repository in owner/name format.
 * @param params.token GitHub API token.
 * @param params.fetchImpl Fetch implementation.
 *
 * @returns Deployment lookup function.
 */
export const createGitHubDeploymentLister = ({
    repository,
    token,
    fetchImpl,
}: {
    repository: string;
    token: string;
    fetchImpl: typeof fetch;
}): ListDeployments => {
    const baseUrl = (process.env.GITHUB_API_URL || DEFAULT_GITHUB_API_URL).replace(/\/+$/, '');
    const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
    };

    return async (query: DeploymentQuery): Promise<DeploymentRecord[]> => {
        const params = new URLSearchParams({
            environment: query.environment,
            per_page: '100',
        });
        if (query.ref !== undefined) {
            params.set('ref', query.ref);
        } else {
            params.set('sha', query.sha);
        }

        let nextUrl: string | undefined = `${baseUrl}/repos/${repository}/deployments?${params.toString()}`;
        const rawDeployments: RawDeployment[] = [];

        while (nextUrl) {
            const response = await fetchImpl(nextUrl, { headers });
            if (!response.ok) {
                throw new Error(
                    `GitHub deployments request failed with status ${response.status} ${response.statusText}`.trim(),
                );
            }
            rawDeployments.push(...asRawDeployments(await response.json()));
            nextUrl = parseNextLink(response.headers.get('link'));
        }

        const records: DeploymentRecord[] = [];
        for (const deployment of rawDeployments) {
            const statuses: { state: string }[] = [];
            let nextStatusesUrl: string | undefined = withPerPage(deployment.statuses_url);

            while (nextStatusesUrl) {
                const response = await fetchImpl(nextStatusesUrl, { headers });
                if (!response.ok) {
                    throw new Error(
                        `GitHub deployment statuses request failed with status ${response.status} ${response.statusText}`.trim(),
                    );
                }
                statuses.push(
                    ...asRawDeploymentStatuses(await response.json()).map(({ state }) => ({ state })),
                );
                nextStatusesUrl = parseNextLink(response.headers.get('link'));
            }

            records.push({
                id: deployment.id,
                environment: deployment.environment,
                ref: deployment.ref,
                sha: deployment.sha,
                statuses,
            });
        }

        return records;
    };
};

/**
 * Reads the peeled commit of HEAD.
 *
 * @returns Commit SHA from `git rev-parse 'HEAD^{commit}'`.
 *
 * @throws Error when git fails.
 */
export const readHeadSha = (): string => {
    const result = spawnSync('git', ['rev-parse', 'HEAD^{commit}'], { encoding: 'utf8' });

    if (result.error) {
        throw new Error(`Cannot resolve HEAD commit: ${result.error.message}`);
    }
    if (result.status !== 0) {
        const details = result.stderr.trim();
        throw new Error(`Cannot resolve HEAD commit${details ? `: ${details}` : ''}`);
    }

    const sha = result.stdout.trim();
    if (!sha) {
        throw new Error('git rev-parse HEAD^{commit} returned an empty commit');
    }

    return sha;
};

/**
 * Reads a release channel value from the environment.
 *
 * @param raw Raw channel value.
 *
 * @returns Release channel.
 *
 * @throws Error when the value is not release or beta.
 */
const parseReleaseChannel = (raw: string | undefined): ReleaseChannel => {
    if (raw === ReleaseChannel.Release) {
        return ReleaseChannel.Release;
    }
    if (raw === ReleaseChannel.Beta) {
        return ReleaseChannel.Beta;
    }

    throw new Error(`Invalid release channel: '${raw ?? ''}'`);
};

/**
 * Resolves the store selection and deployment state for the publish-release
 * workflow. Appends `selected=`, `submitted=` and `pending=` lines to
 * $GITHUB_OUTPUT, or prints them when no output file is set.
 *
 * @throws Error when an input is invalid, a deployment lookup fails or a
 * store has an unknown deployment state.
 */
export const main = async (): Promise<void> => {
    const tag = (process.env.TAG ?? '').trim();
    const channel = parseReleaseChannel(process.env.CHANNEL);
    const inputs = parseStoreSelectionInputs({
        cws: process.env.STORE_CWS_INPUT,
        amo: process.env.STORE_AMO_INPUT,
        edge: process.env.STORE_EDGE_INPUT,
    });

    validateDispatchTag({
        eventName: process.env.GITHUB_EVENT_NAME ?? '',
        refType: process.env.GITHUB_REF_TYPE,
        refName: process.env.GITHUB_REF_NAME,
        inputRef: process.env.REF_INPUT,
        tag,
    });

    const selection = resolveStoreSelection({
        channel,
        eventName: process.env.GITHUB_EVENT_NAME ?? '',
        prBody: process.env.PR_BODY,
        inputs,
    });

    const headSha = readHeadSha();
    const tagExists = remoteTagExists(REPO_ROOT, tag);

    const listDeployments = createGitHubDeploymentLister({
        repository: process.env.GITHUB_REPOSITORY ?? '',
        token: process.env.GITHUB_TOKEN ?? '',
        fetchImpl: fetch,
    });

    const resolution = await resolveStoreStates({
        selection,
        channel,
        tag,
        headSha,
        tagExists,
        listDeployments,
        log: (message) => console.log(message),
    });

    const outputs = renderStoreSelectionOutputs(resolution);
    const outputFile = process.env.GITHUB_OUTPUT;

    if (outputFile) {
        fs.appendFileSync(outputFile, `${outputs}\n`);
        return;
    }

    console.log(outputs);
};

if (isDirectRun(import.meta.url)) {
    try {
        await main();
    } catch (error) {
        console.error(`Error resolving store selection: ${error instanceof Error ? error.message : error}`);
        process.exitCode = 1;
    }
}
