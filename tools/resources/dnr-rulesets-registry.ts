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

/**
 * Public npm registry base URL.
 */
export const NPM_REGISTRY = 'https://registry.npmjs.org';

const ARTIFACT_KEEPER_NPM_INTERNAL_PATH = '/npm/npm-internal';

/**
 * Resolves the `@adguard/dnr-rulesets` registry URL from environment. An
 * explicit `DNR_RULESETS_REGISTRY` wins; otherwise `ARTIFACT_KEEPER_URL`
 * selects the internal Artifact Keeper npm registry
 * (`${ARTIFACT_KEEPER_URL}/npm/npm-internal`), which is what the workflows
 * set; an empty environment means the public npm registry.
 *
 * @param env Environment variables.
 *
 * @returns Registry base URL without a trailing slash.
 */
export const resolveDnrRulesetsRegistry = (env: NodeJS.ProcessEnv = process.env): string => {
    const configured = (env.DNR_RULESETS_REGISTRY ?? '').trim().replace(/\/+$/, '');
    if (configured) {
        return configured;
    }
    const artifactKeeperUrl = (env.ARTIFACT_KEEPER_URL ?? '').trim().replace(/\/+$/, '');
    if (artifactKeeperUrl) {
        return `${artifactKeeperUrl}${ARTIFACT_KEEPER_NPM_INTERNAL_PATH}`;
    }
    return NPM_REGISTRY;
};
