/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Nightly E2E targets: the three builds the nightly suite runs against
 * and the helpers that read the selected run from the environment.
 *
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

import path from 'node:path';

import { type BuildTargetEnv } from '../../constants';
import { BROWSERS_CONF } from '../../tools/bundle/common-constants';
import { Browser, BUILD_PATH } from '../../tools/constants';

/**
 * Identifiers of the targets the nightly E2E suite runs against.
 */
export enum E2ENightlyTargetId {
    ChromeMv3 = 'chrome-mv3',
    ChromeMv2 = 'chrome-mv2',
    FirefoxMv2 = 'firefox-mv2',
}

/**
 * Browser engines the nightly E2E suite drives.
 */
export enum E2ENightlyBrowser {
    Chromium = 'chromium',
    Firefox = 'firefox',
}

/**
 * Description of one nightly E2E target.
 */
export type E2ENightlyTarget = {
    /**
     * Target identifier used on the command line and in the report paths.
     */
    id: E2ENightlyTargetId;

    /**
     * Build the extension is taken from.
     */
    buildTarget: Browser.ChromeMv3 | Browser.ChromeMv2 | Browser.FirefoxAmo;

    /**
     * Browser engine that loads the extension.
     */
    browser: E2ENightlyBrowser;

    /**
     * Whether the extension build uses manifest version 3.
     */
    isMv3: boolean;
};

/**
 * All nightly E2E targets by identifier.
 */
export const E2E_NIGHTLY_TARGETS: Record<E2ENightlyTargetId, E2ENightlyTarget> = {
    [E2ENightlyTargetId.ChromeMv3]: {
        id: E2ENightlyTargetId.ChromeMv3,
        buildTarget: Browser.ChromeMv3,
        browser: E2ENightlyBrowser.Chromium,
        isMv3: true,
    },
    [E2ENightlyTargetId.ChromeMv2]: {
        id: E2ENightlyTargetId.ChromeMv2,
        buildTarget: Browser.ChromeMv2,
        browser: E2ENightlyBrowser.Chromium,
        isMv3: false,
    },
    [E2ENightlyTargetId.FirefoxMv2]: {
        id: E2ENightlyTargetId.FirefoxMv2,
        buildTarget: Browser.FirefoxAmo,
        browser: E2ENightlyBrowser.Firefox,
        isMv3: false,
    },
};

/**
 * Environment variable key used to pass the selected build env to the Vitest process.
 */
export const E2E_NIGHTLY_ENV_KEY = 'E2E_NIGHTLY_ENV';

/**
 * Environment variable key used to pass the selected target to the Vitest process.
 */
export const E2E_NIGHTLY_TARGET_KEY = 'E2E_NIGHTLY_TARGET';

const USAGE_HINT = 'Run pnpm test:e2e:nightly <env> --target <target>';

/**
 * Returns the build env selected for the current run.
 *
 * @returns Selected build env.
 *
 * @throws Error if the build env is not selected.
 */
export const getSelectedEnv = (): BuildTargetEnv => {
    const env = process.env[E2E_NIGHTLY_ENV_KEY];

    if (!env) {
        throw new Error(`No nightly E2E build env selected. ${USAGE_HINT}.`);
    }

    return env as BuildTargetEnv;
};

/**
 * Returns the target selected for the current run.
 *
 * @returns Selected target.
 *
 * @throws Error if the target is not selected.
 */
export const getSelectedTarget = (): E2ENightlyTarget => {
    const targetId = process.env[E2E_NIGHTLY_TARGET_KEY];
    const target = E2E_NIGHTLY_TARGETS[targetId as E2ENightlyTargetId];

    if (!targetId || !target) {
        throw new Error(`No nightly E2E target selected. ${USAGE_HINT}.`);
    }

    return target;
};

/**
 * Checks whether the target selected for the current run is a Firefox target.
 *
 * @returns True when the selected target runs in Firefox.
 */
export const isFirefoxTarget = (): boolean => getSelectedTarget().browser === E2ENightlyBrowser.Firefox;

/**
 * Checks whether the target selected for the current run is a Manifest V3 build.
 *
 * @returns True when the selected target uses manifest version 3.
 */
export const isMv3Target = (): boolean => getSelectedTarget().isMv3;

/**
 * Returns the unpacked extension build directory for an env and a target.
 *
 * @param env Build env.
 * @param target Nightly E2E target.
 *
 * @returns Absolute path to the unpacked build.
 */
export const getExtensionPath = (env: BuildTargetEnv, target: E2ENightlyTarget): string => {
    return path.join(BUILD_PATH, env, BROWSERS_CONF[target.buildTarget].buildDir);
};

/**
 * Returns the directory where the reports of a target are written.
 *
 * @param targetId Target identifier.
 *
 * @returns Report directory relative to the repository root.
 */
export const getReportDir = (targetId: E2ENightlyTargetId): string => {
    return path.join('tests-reports', 'e2e-nightly', targetId);
};
