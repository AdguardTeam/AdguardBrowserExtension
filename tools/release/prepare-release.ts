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

import { patchChangelog } from './changelog';
import { isDirectRun } from './cli';
import { appendCwsRolloutMarker, parseCwsRolloutPercentage } from './cws-rollout';
import {
    appendStoreSelectionTaskList,
    parseStoreSelectionInputs,
    resolveStoreSelection,
    type StoreId,
} from './store-selection';
import { listTags, remoteTagExists } from './tags';
import {
    allocateVersion,
    composePackageVersion,
    formatHeadingVersion,
    formatManifestVersion,
    formatTag,
    getDnrPatchVersion,
    isNewerVersion,
    parseReleaseTag,
    ReleaseChannel,
    selectPreviousTag,
} from './version';

/* eslint-disable @typescript-eslint/naming-convention */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
/* eslint-enable @typescript-eslint/naming-convention */

const REPO_ROOT = path.resolve(__dirname, '../..');

/**
 * Parameters of the release preparation scenario.
 */
type RunPrepareReleaseParams = {
    tagInput: string;
    buildOverrideInput: string | undefined;
    rolloutInput: string | undefined;
    storeInputs: Record<StoreId, string | undefined>;
    repoRoot: string;
    outputFile: string | undefined;
};

/**
 * Prepares a release: allocates the next build number, bumps package.json and
 * patches CHANGELOG.md. Used by the prepare-release workflow and by the
 * executable integration test.
 *
 * The build number is a single monotonic counter stored as `build[0]` in the
 * package.json version. Every prepare-release consumes the next value unless
 * an explicit higher build override is supplied: a beta is tagged
 * `vX.Y.Z-beta.N` with manifest `X.Y.Z.N`, and a release is tagged `vX.Y.Z`
 * with manifest `X.Y.Z.(N+1)`, where `N` is the beta build number for the same
 * `X.Y.Z`. A release prepared after that beta therefore bumps the build by
 * one, which keeps it installable over the beta on the same store item.
 *
 * @param params Release preparation parameters.
 *
 * @throws Error when the requested tag is invalid, its beta number does not
 * match the allocated build number, the version is not newer than the current
 * package version, a required remote tag exists, a store selection input is
 * invalid, or the dnr-rulesets version cannot be parsed.
 */
export const runPrepareRelease = ({
    tagInput,
    buildOverrideInput,
    rolloutInput,
    storeInputs,
    repoRoot,
    outputFile,
}: RunPrepareReleaseParams): void => {
    const trimmedTagInput = tagInput.trim();
    if (!trimmedTagInput) {
        throw new Error('Usage: pnpm tsx tools/release/prepare-release.ts <vX.Y.Z[-beta.N]> [build]');
    }

    const rollout = parseCwsRolloutPercentage(rolloutInput);
    const selectionInputs = parseStoreSelectionInputs(storeInputs);

    const tag = parseReleaseTag(trimmedTagInput);
    const trimmedBuildOverride = buildOverrideInput?.trim();
    const buildOverride = trimmedBuildOverride ? Number(trimmedBuildOverride) : undefined;

    const packageJsonPath = path.join(repoRoot, 'package.json');
    const changelogPath = path.join(repoRoot, 'CHANGELOG.md');

    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const version = allocateVersion(tag, packageJson.version, buildOverride);
    const manifestVersion = formatManifestVersion(version);
    const headingVersion = formatHeadingVersion(version);

    if (!isNewerVersion(version, packageJson.version)) {
        throw new Error(
            `Version ${manifestVersion} is not newer than the current package version ${packageJson.version}`,
        );
    }

    const selection = resolveStoreSelection({
        channel: version.channel,
        eventName: 'workflow_dispatch',
        prBody: undefined,
        inputs: selectionInputs,
    });

    const candidateTag = formatTag(version);
    const requiredRemoteTags = [candidateTag];
    if (version.channel === ReleaseChannel.Beta) {
        requiredRemoteTags.push(formatTag({ ...version, channel: ReleaseChannel.Release }));
    }
    const existingRemoteTag = requiredRemoteTags.find((remoteTag) => remoteTagExists(repoRoot, remoteTag));
    if (existingRemoteTag) {
        throw new Error(
            `Cannot prepare ${candidateTag}: remote tag ${existingRemoteTag} already exists on origin. `
            + 'Choose a version that has not been released',
        );
    }

    const changelog = fs.readFileSync(changelogPath, 'utf-8');
    const today = new Date().toISOString().slice(0, 10);
    const tags = listTags(repoRoot);
    const previousTag = selectPreviousTag(tags, tag);
    const patchedChangelog = patchChangelog(changelog, version, today, previousTag);

    packageJson.version = composePackageVersion(version, getDnrPatchVersion());
    fs.writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 4)}\n`);
    fs.writeFileSync(changelogPath, patchedChangelog);

    appendCwsRolloutMarker(outputFile, rollout);
    appendStoreSelectionTaskList(outputFile, selection);

    console.log(`Prepared release ${candidateTag}:`);
    console.log(`  manifest version -> ${manifestVersion}`);
    console.log(`  package.json version -> ${packageJson.version}`);
    console.log(`  CHANGELOG.md heading -> [${headingVersion}] - ${today}`);
    console.log(`  CWS rollout -> ${rollout}%`);
    if (previousTag) {
        console.log(`  CHANGELOG.md compare link -> ${previousTag}...${candidateTag}`);
    } else {
        console.log('  CHANGELOG.md compare link -> not added, no previous tag found');
    }
};

/**
 * Reads the CLI arguments and environment and prepares the release.
 *
 * @throws Error when the tag argument is missing or preparation fails.
 */
const main = (): void => {
    const tagInput = process.argv[2]?.trim();
    if (!tagInput) {
        throw new Error('Usage: pnpm tsx tools/release/prepare-release.ts <vX.Y.Z[-beta.N]> [build]');
    }

    runPrepareRelease({
        tagInput,
        buildOverrideInput: process.argv[3]?.trim(),
        rolloutInput: process.env.ROLLOUT,
        storeInputs: {
            cws: process.env.STORE_CWS_INPUT,
            amo: process.env.STORE_AMO_INPUT,
            edge: process.env.STORE_EDGE_INPUT,
        },
        repoRoot: REPO_ROOT,
        outputFile: process.env.GITHUB_OUTPUT,
    });
};

if (isDirectRun(import.meta.url)) {
    try {
        main();
    } catch (error) {
        console.error(`Error preparing release: ${error instanceof Error ? error.message : error}`);
        process.exit(1);
    }
}
