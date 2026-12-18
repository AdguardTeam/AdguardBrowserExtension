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

import { NPM_REGISTRY } from './dnr-rulesets-registry';

/**
 * Matches a prerelease pin (e.g. `6.0.0-beta.0`), which is selected explicitly
 * and must not be replaced by the stable channel.
 */
export const PRERELEASE_PIN_RE = /^\d+\.\d+\.\d+-/;

/**
 * Matches a range pin (`~` or `^`). An exact pin has no range prefix.
 */
export const RANGE_PIN_RE = /^[~^]/;

/**
 * Registry metadata for `@adguard/dnr-rulesets`.
 */
export type PackageMetadata = {
    versions?: Record<string, { dist?: { tarball?: string } }>;
    'dist-tags'?: Record<string, string>;
};

/**
 * Reports whether the pinned spec is exempt from a resources update: an
 * explicitly pinned prerelease is never replaced, and an exact pin on the
 * public npm registry was selected by the release flow and stays untouched.
 *
 * @param pinnedSpec Pinned dependency spec from package.json.
 * @param registry Resolved registry base URL.
 *
 * @returns `true` when the update must keep the pin unchanged.
 */
export const isPinExemptFromUpdate = (pinnedSpec: string, registry: string): boolean => {
    if (PRERELEASE_PIN_RE.test(pinnedSpec)) {
        return true;
    }
    return registry === NPM_REGISTRY && !RANGE_PIN_RE.test(pinnedSpec);
};

/**
 * Matches a stable `<major>.<minor>.<UTC timestamp>` release of the given line
 * (e.g. `6.0.20261007011026`); dev/prerelease builds such as
 * `5.0.2-dev.pr30.…` are excluded.
 *
 * @param line Target line, e.g. `6.0`.
 *
 * @returns Version-matching regular expression.
 */
const buildStableVersionRe = (line: string): RegExp => {
    const escapedLine = line.replace(/\./g, '\\.');
    return new RegExp(`^${escapedLine}\\.(\\d+)$`);
};

/**
 * Derives the target rulesets line (`major.minor`) from the dependency spec
 * pinned in package.json, e.g. `6.0.0` or `~6.0.20261007011026` -> `6.0`.
 *
 * @param spec Pinned dependency spec.
 *
 * @returns Target line.
 *
 * @throws Error when the spec carries no `major.minor` version.
 */
export const resolveTargetLine = (spec: string): string => {
    const match = /^[~^]?(\d+)\.(\d+)\./.exec(spec);
    if (!match) {
        throw new Error(`Cannot derive the dnr-rulesets line from the pinned spec "${spec}": expected a major.minor version`);
    }
    return `${match[1]}.${match[2]}`;
};

/**
 * Picks the version published under the `stable-<line>` dist-tag when it
 * matches the requested line. Artifact Keeper publishes the 6.0 line under
 * `stable-6.0`.
 *
 * @param distTags Registry `dist-tags` object, if any.
 * @param line Target line, e.g. `6.0`.
 *
 * @returns The tagged version, or `undefined` when the tag is missing or
 * points at another line.
 */
export const resolveStableDistTagVersion = (
    distTags: Record<string, string> | undefined,
    line: string,
): string | undefined => {
    const version = distTags?.[`stable-${line}`];
    if (!version || !buildStableVersionRe(line).test(version)) {
        return undefined;
    }
    return version;
};

/**
 * Picks the highest stable `<line>.<timestamp>` version out of a registry's
 * published-version list (e.g. AK metadata `versions` keys). This is what
 * pnpm's `@adguard/dnr-rulesets@~<line>` would resolve to.
 *
 * @param versions Published version strings.
 * @param line Target line, e.g. `6.0`.
 *
 * @returns The highest matching version, or `undefined` when none matches.
 */
export const resolveLatestStableVersion = (versions: string[], line: string): string | undefined => {
    const versionRe = buildStableVersionRe(line);
    let latest: string | undefined;
    let latestTimestamp = -1;
    for (const version of versions) {
        const match = versionRe.exec(version);
        if (!match) {
            continue;
        }
        const timestamp = Number(match[1]);
        if (timestamp > latestTimestamp) {
            latestTimestamp = timestamp;
            latest = version;
        }
    }
    return latest;
};

/**
 * Extracts the numeric build component of a stable `<line>.<timestamp>`
 * version (e.g. `6.0.20261008010951` -> `20261008010951`), used to compare
 * two versions of the same line.
 *
 * @param version Version string to parse.
 * @param line Target line, e.g. `6.0`.
 *
 * @returns The numeric component, or `undefined` when the version is not a
 * stable version of the line.
 */
const versionTimestamp = (version: string, line: string): number | undefined => {
    const match = buildStableVersionRe(line).exec(version);
    return match ? Number(match[1]) : undefined;
};

/**
 * Reports whether `candidate` is a strictly newer stable version of the line
 * than `current`, comparing the numeric timestamp component of both. Both
 * arguments may carry a range prefix.
 *
 * @param candidate Candidate version or pinned spec.
 * @param current Current version or pinned spec.
 * @param line Target line, e.g. `6.0`.
 *
 * @returns `true` when the candidate is strictly newer than `current`.
 */
export const isNewerStableVersion = (candidate: string, current: string, line: string): boolean => {
    const candidateTimestamp = versionTimestamp(candidate.replace(RANGE_PIN_RE, ''), line);
    const currentTimestamp = versionTimestamp(current.replace(RANGE_PIN_RE, ''), line);
    return candidateTimestamp !== undefined
        && currentTimestamp !== undefined
        && candidateTimestamp > currentTimestamp;
};

/**
 * Reports whether installing `candidate` would roll the pinned spec backwards
 * within the same line. Registry pointers (the `stable-<line>` dist-tag, the
 * npm `latest`) can lag behind a pin resolved from a newer build, and the
 * resources update must never downgrade the rulesets.
 *
 * @param candidate Resolved candidate version, e.g. `6.0.20261007011026`.
 * @param pinnedSpec Pinned dependency spec, e.g. `~6.0.20261008010951`.
 * @param line Target line, e.g. `6.0`.
 *
 * @returns `true` when the candidate is strictly older than the pin.
 */
export const wouldDowngrade = (candidate: string, pinnedSpec: string, line: string): boolean => {
    return isNewerStableVersion(pinnedSpec, candidate, line);
};

/**
 * Resolves the version to install from registry metadata: the `stable-<line>`
 * dist-tag when the registry publishes one, otherwise the newest published
 * stable version of the line.
 *
 * @param metadata Registry package metadata.
 * @param line Target line, e.g. `6.0`.
 *
 * @returns The resolved version, or `undefined` when the registry has no
 * stable version of the line.
 */
export const resolveTargetVersion = (metadata: PackageMetadata, line: string): string | undefined => {
    return resolveStableDistTagVersion(metadata['dist-tags'], line)
        ?? resolveLatestStableVersion(Object.keys(metadata.versions ?? {}), line);
};
