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

import { resolveDnrRulesetsRegistry } from '../resources/dnr-rulesets-registry';
import {
    isNewerStableVersion,
    isPinExemptFromUpdate,
    PRERELEASE_PIN_RE,
    RANGE_PIN_RE,
    resolveTargetLine,
    resolveTargetVersion,
    type PackageMetadata,
} from '../resources/dnr-rulesets-version';

/* eslint-disable @typescript-eslint/naming-convention */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
/* eslint-enable @typescript-eslint/naming-convention */

const REPO_ROOT = path.resolve(__dirname, '../..');
const PACKAGE_JSON_PATH = 'package.json';
const DNR_RULESETS_PACKAGE_NAME = '@adguard/dnr-rulesets';
const FETCH_TIMEOUT_MS = 15_000;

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
 * Runs the resources freshness check for the pinned MV3 DNR rulesets version.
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

    return checkMv3Freshness(repoRoot, env, fetchImpl);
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
            `::error::Stale resources detected: ${details}. Run "pnpm resources:mv3" and commit the updated resources.`,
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
