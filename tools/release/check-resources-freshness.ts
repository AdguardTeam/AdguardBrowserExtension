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

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { LOCAL_METADATA_FILE_NAME, REMOTE_METADATA_FILE_NAME } from '../../constants';
import { resolveDnrRulesetsRegistry } from '../resources/dnr-rulesets-registry';
import { EXTENSION_FILTERS_SERVER_URL_FORMAT, FILTERS_DEST } from '../resources/filters-paths';
import {
    isNewerStableVersion,
    isPinExemptFromUpdate,
    PRERELEASE_PIN_RE,
    RANGE_PIN_RE,
    resolveTargetLine,
    resolveTargetVersion,
    type PackageMetadata,
} from '../resources/dnr-rulesets-version';
import { MV2_BROWSERS } from '../resources/mv2-browsers';

/* eslint-disable @typescript-eslint/naming-convention */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
/* eslint-enable @typescript-eslint/naming-convention */

const REPO_ROOT = path.resolve(__dirname, '../..');
const PACKAGE_JSON_PATH = 'package.json';
const DNR_RULESETS_PACKAGE_NAME = '@adguard/dnr-rulesets';
const LOCAL_METADATA_PATH_FORMAT = `${FILTERS_DEST}/${LOCAL_METADATA_FILE_NAME}`;
const FETCH_TIMEOUT_MS = 15_000;

/**
 * Filter entry from a filters metadata file (`filters.js` upstream or
 * `filters.json` locally).
 */
export type FilterMetadata = {
    filterId: number;
    name?: string;
    version?: string;
    timeUpdated?: string;
};

/**
 * Parsed filters metadata: the fields the freshness check relies on.
 */
export type FiltersMetadata = {
    filters: FilterMetadata[];
};

/**
 * Stale MV2 filter entry reported by {@link findStaleMv2Filters}.
 */
export type StaleMv2Filter = {
    filterId: number;
    name?: string;
    localVersion?: string;
    upstreamVersion?: string;
    localTimeUpdated?: string;
    upstreamTimeUpdated?: string;
};

/**
 * Result of the MV3 staleness check.
 */
export type Mv3StaleResult = {
    /**
     * Whether the registry resolves a newer version of the pinned line.
     */
    stale: boolean;

    /**
     * Target line derived from the pinned spec, e.g. `7.0`.
     */
    line: string;

    /**
     * Resolved target version, or `undefined` when it cannot be determined.
     */
    targetVersion: string | undefined;
};

/**
 * Result of a freshness check.
 */
export type FreshnessReport = {
    /**
     * Human-readable stale source descriptions. Non-empty means exit code 1.
     */
    stale: string[];

    /**
     * Non-fatal messages (transport failures, skipped sources). The check stays
     * fail-open on these.
     */
    warnings: string[];

    /**
     * Sources that could not be checked and were skipped.
     */
    skipped: string[];
};

/**
 * Options for {@link checkResourcesFreshness} and {@link main}.
 */
export type FreshnessCheckOptions = {
    /**
     * Repository root override. Defaults to the repository this script lives
     * in.
     */
    repoRoot?: string;

    /**
     * Environment override. Defaults to `process.env`.
     */
    env?: NodeJS.ProcessEnv;

    /**
     * Fetch implementation override for tests.
     */
    fetchImpl?: typeof fetch;
};

/**
 * Parses raw filters metadata JSON (local `filters.json` or upstream
 * `filters.js`, which is JSON despite the extension).
 *
 * @param content Raw metadata content.
 *
 * @returns Parsed metadata with normalized filter entries.
 *
 * @throws {Error} When the content is not valid filters metadata.
 */
export const parseFiltersMetadata = (content: string): FiltersMetadata => {
    const parsed: unknown = JSON.parse(content);
    if (typeof parsed !== 'object' || parsed === null) {
        throw new Error('Invalid filters metadata: expected a JSON object');
    }

    const { filters } = parsed as { filters?: unknown };
    if (!Array.isArray(filters)) {
        throw new Error('Invalid filters metadata: missing "filters" array');
    }

    const normalized = filters.filter((entry): entry is FilterMetadata => (
        typeof entry === 'object'
        && entry !== null
        && typeof (entry as FilterMetadata).filterId === 'number'
    ));

    return { filters: normalized };
};

/**
 * Parses a `timeUpdated` value to a timestamp in milliseconds.
 *
 * @param value `timeUpdated` string, e.g. `2026-12-03T16:10:25+0000`.
 *
 * @returns Timestamp in milliseconds, or `undefined` when absent or invalid.
 */
const parseTimestamp = (value: string | undefined): number | undefined => {
    if (!value) {
        return undefined;
    }
    const timestamp = Date.parse(value);
    return Number.isNaN(timestamp) ? undefined : timestamp;
};

/**
 * Compares two dotted versions numerically (e.g. `2.1.10.32` vs `2.1.10.0`).
 *
 * @param left Left version.
 * @param right Right version.
 *
 * @returns Negative when left is older, positive when newer, zero when equal.
 */
const compareVersions = (left: string, right: string): number => {
    const leftParts = left.split('.');
    const rightParts = right.split('.');
    const length = Math.max(leftParts.length, rightParts.length);
    for (let index = 0; index < length; index += 1) {
        const leftRaw = leftParts[index];
        const rightRaw = rightParts[index];
        const leftNumber = leftRaw === undefined ? 0 : Number(leftRaw);
        const rightNumber = rightRaw === undefined ? 0 : Number(rightRaw);
        if (Number.isNaN(leftNumber) || Number.isNaN(rightNumber)) {
            if (leftRaw === rightRaw) {
                continue;
            }
            return (leftRaw ?? '') > (rightRaw ?? '') ? 1 : -1;
        }
        if (leftNumber !== rightNumber) {
            return leftNumber > rightNumber ? 1 : -1;
        }
    }
    return 0;
};

/**
 * Decides whether a local filter is stale compared to upstream: a later
 * upstream `timeUpdated` marks it stale, and equal or missing timestamps fall
 * back to comparing `version`.
 *
 * @param local Local filter entry.
 * @param upstream Upstream filter entry.
 *
 * @returns `true` when the upstream filter is newer.
 */
const isFilterStale = (local: FilterMetadata, upstream: FilterMetadata): boolean => {
    const localTimestamp = parseTimestamp(local.timeUpdated);
    const upstreamTimestamp = parseTimestamp(upstream.timeUpdated);
    if (localTimestamp !== undefined && upstreamTimestamp !== undefined && localTimestamp !== upstreamTimestamp) {
        return upstreamTimestamp > localTimestamp;
    }
    if (local.version !== undefined && upstream.version !== undefined) {
        return compareVersions(upstream.version, local.version) > 0;
    }
    return false;
};

/**
 * Finds local MV2 filters that are behind the upstream filters metadata. It
 * matches filters by `filterId` and ignores upstream filters absent locally
 * (new filters are not considered stale).
 *
 * @param local Local `filters.json` metadata.
 * @param upstream Upstream `filters.js` metadata.
 *
 * @returns Stale filters.
 */
export const findStaleMv2Filters = (
    local: FiltersMetadata,
    upstream: FiltersMetadata,
): StaleMv2Filter[] => {
    const localById = new Map(local.filters.map((filter) => [filter.filterId, filter]));
    const stale: StaleMv2Filter[] = [];

    for (const upstreamFilter of upstream.filters) {
        const localFilter = localById.get(upstreamFilter.filterId);
        if (!localFilter) {
            continue;
        }
        if (!isFilterStale(localFilter, upstreamFilter)) {
            continue;
        }
        stale.push({
            filterId: localFilter.filterId,
            name: upstreamFilter.name ?? localFilter.name,
            localVersion: localFilter.version,
            upstreamVersion: upstreamFilter.version,
            localTimeUpdated: localFilter.timeUpdated,
            upstreamTimeUpdated: upstreamFilter.timeUpdated,
        });
    }

    return stale;
};

/**
 * Reports whether the pinned `@adguard/dnr-rulesets` spec is stale compared to
 * registry metadata. Prerelease pins are never stale. The target version is
 * resolved with {@link resolveTargetVersion} (preferring the `stable-<line>`
 * dist-tag) and compared with the pin by its timestamp component using
 * {@link isNewerStableVersion}.
 *
 * @param pinnedSpec Pinned dependency spec from package.json, e.g.
 * `~7.0.20261214072853`.
 * @param metadata Registry package metadata.
 *
 * @returns Whether the pinned spec is stale, the target line, and the resolved
 * target version (if any).
 */
export const isMv3Stale = (pinnedSpec: string, metadata: PackageMetadata): Mv3StaleResult => {
    const line = resolveTargetLine(pinnedSpec);
    if (PRERELEASE_PIN_RE.test(pinnedSpec)) {
        return { stale: false, line, targetVersion: undefined };
    }
    const targetVersion = resolveTargetVersion(metadata, line);
    if (!targetVersion) {
        return { stale: false, line, targetVersion };
    }
    const pinnedVersion = pinnedSpec.replace(RANGE_PIN_RE, '');
    if (targetVersion === pinnedVersion) {
        return { stale: false, line, targetVersion };
    }
    const stale = isNewerStableVersion(targetVersion, pinnedVersion, line);
    return { stale, line, targetVersion };
};

/**
 * Resolves the repository root from options or the script location.
 *
 * @param options Check options.
 *
 * @returns Absolute repository root path.
 */
const resolveRepoRoot = (options: FreshnessCheckOptions): string => {
    if (options.repoRoot) {
        return path.resolve(options.repoRoot);
    }
    return REPO_ROOT;
};

/**
 * Fetches text over HTTP with the freshness-check timeout.
 *
 * @param fetchImpl Fetch implementation.
 * @param url URL to fetch.
 *
 * @returns Response body as text.
 *
 * @throws {Error} When the request fails, times out, or returns a non-2xx
 * status.
 */
const fetchText = async (fetchImpl: typeof fetch, url: string): Promise<string> => {
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (!response.ok) {
        throw new Error(`GET ${url} failed: HTTP ${response.status}`);
    }
    return response.text();
};

/**
 * Builds a human-readable warning/error reason from an unknown error.
 *
 * @param error Caught value.
 *
 * @returns Error message.
 */
const formatError = (error: unknown): string => {
    return error instanceof Error ? error.message : String(error);
};

/**
 * Describes one stale MV2 filter for the report.
 *
 * @param filter Stale filter entry.
 *
 * @returns Human-readable description.
 */
const describeStaleFilter = (filter: StaleMv2Filter): string => {
    const label = filter.name ? `${filter.name} (id ${filter.filterId})` : `filter ${filter.filterId}`;
    const local = `${filter.localVersion ?? 'unknown'} @ ${filter.localTimeUpdated ?? 'unknown'}`;
    const upstream = `${filter.upstreamVersion ?? 'unknown'} @ ${filter.upstreamTimeUpdated ?? 'unknown'}`;
    return `${label}: local ${local}, upstream ${upstream}`;
};

/**
 * Checks MV2 filter metadata freshness for every browser target. Network/HTTP
 * failures become warnings and skip the affected source; they never fail the
 * check.
 *
 * @param repoRoot Repository root.
 * @param fetchImpl Fetch implementation.
 *
 * @returns Stale entries, warnings, and skipped sources.
 */
const checkMv2Freshness = async (
    repoRoot: string,
    fetchImpl: typeof fetch,
): Promise<FreshnessReport> => {
    const stale: string[] = [];
    const warnings: string[] = [];
    const skipped: string[] = [];

    for (const browser of MV2_BROWSERS) {
        const localPath = path.join(
            repoRoot,
            LOCAL_METADATA_PATH_FORMAT.replace('%browser', browser),
        );
        const local = parseFiltersMetadata(fs.readFileSync(localPath, 'utf8'));
        const upstreamUrl = `${EXTENSION_FILTERS_SERVER_URL_FORMAT.replace('%browser', browser)}/${REMOTE_METADATA_FILE_NAME}`;

        let upstream: FiltersMetadata;
        try {
            upstream = parseFiltersMetadata(await fetchText(fetchImpl, upstreamUrl));
        } catch (error) {
            warnings.push(`Could not check MV2 ${browser} filters freshness (${formatError(error)}); skipping`);
            skipped.push(`MV2 ${browser} filters`);
            continue;
        }

        const staleFilters = findStaleMv2Filters(local, upstream);
        if (staleFilters.length > 0) {
            const details = staleFilters.map(describeStaleFilter).join(', ');
            stale.push(`MV2 ${browser} filters: ${details}`);
        }
    }

    return { stale, warnings, skipped };
};

/**
 * Checks the pinned `@adguard/dnr-rulesets` version against the registry.
 * Exact pins on the public npm registry and prerelease pins are not stale.
 * Network/HTTP failures become warnings and skip the source.
 *
 * @param repoRoot Repository root.
 * @param env Environment variables.
 * @param fetchImpl Fetch implementation.
 *
 * @returns Stale entries, warnings, and skipped sources.
 */
const checkMv3Freshness = async (
    repoRoot: string,
    env: NodeJS.ProcessEnv,
    fetchImpl: typeof fetch,
): Promise<FreshnessReport> => {
    const stale: string[] = [];
    const warnings: string[] = [];
    const skipped: string[] = [];
    const sourceLabel = `MV3 ${DNR_RULESETS_PACKAGE_NAME}`;

    const packageJsonPath = path.join(repoRoot, PACKAGE_JSON_PATH);
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8')) as {
        devDependencies?: Record<string, string>;
    };
    const pinnedSpec = packageJson.devDependencies?.[DNR_RULESETS_PACKAGE_NAME];
    if (!pinnedSpec) {
        throw new Error(`No ${DNR_RULESETS_PACKAGE_NAME} pin found in ${packageJsonPath}`);
    }

    const registry = resolveDnrRulesetsRegistry(env);
    if (isPinExemptFromUpdate(pinnedSpec, registry)) {
        return { stale, warnings, skipped };
    }

    const metadataUrl = `${registry}/${DNR_RULESETS_PACKAGE_NAME}`;
    let metadata: PackageMetadata;
    try {
        const content = await fetchText(fetchImpl, metadataUrl);
        const parsed: unknown = JSON.parse(content);
        if (typeof parsed !== 'object' || parsed === null) {
            throw new Error('registry metadata is not a JSON object');
        }
        metadata = parsed as PackageMetadata;
    } catch (error) {
        warnings.push(
            `Could not check MV3 ${DNR_RULESETS_PACKAGE_NAME} freshness from ${registry} (${formatError(error)}); skipping`,
        );
        skipped.push(sourceLabel);
        return { stale, warnings, skipped };
    }

    const result = isMv3Stale(pinnedSpec, metadata);
    if (!result.targetVersion) {
        warnings.push(
            `Could not resolve a stable ${result.line}.x version of ${DNR_RULESETS_PACKAGE_NAME} in ${registry}; skipping`,
        );
        skipped.push(sourceLabel);
        return { stale, warnings, skipped };
    }
    if (result.stale) {
        stale.push(
            `MV3 ${DNR_RULESETS_PACKAGE_NAME}: pinned ${pinnedSpec}, ${registry} resolves ${result.targetVersion}`,
        );
    }

    return { stale, warnings, skipped };
};

/**
 * Runs the resources freshness check: all four MV2 browser metadata files and
 * the pinned MV3 DNR rulesets version.
 *
 * @param options Check options.
 *
 * @returns Stale source descriptions and non-fatal warnings.
 */
export const checkResourcesFreshness = async (
    options: FreshnessCheckOptions = {},
): Promise<FreshnessReport> => {
    const env = options.env ?? process.env;
    const repoRoot = resolveRepoRoot(options);
    const fetchImpl = options.fetchImpl ?? fetch;

    const [mv2, mv3] = await Promise.all([
        checkMv2Freshness(repoRoot, fetchImpl),
        checkMv3Freshness(repoRoot, env, fetchImpl),
    ]);

    return {
        stale: [...mv2.stale, ...mv3.stale],
        warnings: [...mv2.warnings, ...mv3.warnings],
        skipped: [...mv2.skipped, ...mv3.skipped],
    };
};

/**
 * CLI entry point: prints GitHub annotations and returns the process exit code.
 * Transport failures are warnings; explicitly stale resources fail with exit
 * code 1.
 *
 * @param options Check options.
 *
 * @returns `0` when fresh or fail-open, `1` when stale resources are found.
 */
export const main = async (options: FreshnessCheckOptions = {}): Promise<number> => {
    const report = await checkResourcesFreshness(options);

    for (const warning of report.warnings) {
        console.log(`::warning::${warning}`);
    }

    if (report.stale.length > 0) {
        const details = report.stale.join('; ');
        console.log(
            `::error::Stale resources detected: ${details}. Run "pnpm resources:mv3 && pnpm resources" and commit the updated resources.`,
        );
        return 1;
    }

    if (report.skipped.length > 0) {
        console.log(
            `No stale resources detected (sources skipped: ${report.skipped.join(', ')}).`,
        );
        return 0;
    }

    console.log('No stale resources detected.');
    return 0;
};

if (process.argv[1]?.endsWith('check-resources-freshness.ts')) {
    main()
        .then((exitCode) => {
            process.exitCode = exitCode;
        })
        .catch((error) => {
            console.error(`Error checking resources freshness: ${formatError(error)}`);
            process.exitCode = 1;
        });
}
