/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Command line runner for the nightly E2E suite: validates the build env
 * and the target, then runs Vitest with the nightly config.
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

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import {
    Argument,
    Command,
    Option,
} from 'commander';

import { BuildTargetEnv } from '../../constants';
import { logError } from '../../tools/browser-test/logger';

import {
    E2E_NIGHTLY_ENV_KEY,
    E2E_NIGHTLY_TARGET_KEY,
    E2ENightlyTargetId,
    getReportDir,
} from './targets';

const TARGET_OPTION = '--target';

const VITEST_CONFIG_PATH = 'tests/e2e-nightly/vitest.config.ts';

/**
 * Parsed nightly E2E runner arguments.
 */
export type E2ENightlyArgs = {
    /**
     * Build env the extension build is taken from.
     */
    env: BuildTargetEnv;

    /**
     * Target the suite runs against.
     */
    targetId: E2ENightlyTargetId;

    /**
     * Arguments forwarded to Vitest unchanged.
     */
    vitestArgs: string[];
};

type E2ENightlyOptions = {
    target?: string;
};

/**
 * Parses nightly E2E runner arguments and leaves Vitest arguments untouched.
 *
 * @param args Raw command arguments without node executable and script path.
 *
 * @returns Parsed nightly E2E runner arguments.
 *
 * @throws Error if the arguments are invalid.
 */
export const parseE2ENightlyArgs = (args: string[]): E2ENightlyArgs => {
    const program = createE2ENightlyCommand();

    program.parse(args, { from: 'user' });

    const [envArg, ...restArgs] = program.args;
    const options = program.opts<E2ENightlyOptions>();

    return {
        env: envArg as BuildTargetEnv,
        targetId: options.target as E2ENightlyTargetId,
        vitestArgs: restArgs,
    };
};

/**
 * Removes the reports of the previous run of the target and runs the suite.
 *
 * @param rawArgs Raw command arguments without node executable and script path.
 *
 * @returns Vitest process exit code.
 */
export const runE2ENightly = async (rawArgs: string[]): Promise<number> => {
    let args: E2ENightlyArgs;

    try {
        args = parseE2ENightlyArgs(rawArgs);
    } catch (error: unknown) {
        if (error instanceof Error && 'exitCode' in error) {
            return (error as { exitCode: number }).exitCode;
        }

        throw error;
    }

    // Without this, allure-results of every past run accumulate in one directory.
    fs.rmSync(getReportDir(args.targetId), { recursive: true, force: true });

    const command = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm';
    const vitestArgs = [
        'exec',
        'vitest',
        'run',
        '--config',
        VITEST_CONFIG_PATH,
        ...args.vitestArgs,
    ];

    return spawnVitest(command, vitestArgs, {
        ...process.env,
        [E2E_NIGHTLY_ENV_KEY]: args.env,
        [E2E_NIGHTLY_TARGET_KEY]: args.targetId,
    });
};

/**
 * Creates Commander parser for nightly E2E runner arguments.
 *
 * @returns Configured command parser.
 */
const createE2ENightlyCommand = (): Command => {
    return new Command('pnpm test:e2e:nightly')
        .exitOverride()
        .configureOutput({
            // eslint-disable-next-line jsdoc/require-jsdoc
            writeOut: (str) => process.stdout.write(str),
            // eslint-disable-next-line jsdoc/require-jsdoc
            writeErr: (str) => process.stderr.write(str),
        })
        .showHelpAfterError(`Available envs: ${Object.values(BuildTargetEnv).map((env) => `"${env}"`).join(', ')}. Run with --help for full usage.`)
        .allowUnknownOption()
        .addArgument(
            new Argument('<env>', 'Build env the extension build is taken from.')
                .choices(Object.values(BuildTargetEnv)),
        )
        .addOption(
            new Option(`${TARGET_OPTION} <target>`, 'Target the nightly suite runs against.')
                .choices(Object.values(E2ENightlyTargetId))
                .makeOptionMandatory(),
        )
        .addHelpText('after', () => [
            '',
            'Examples:',
            '  pnpm test:e2e:nightly dev --target chrome-mv3',
            '  pnpm test:e2e:nightly beta --target firefox-mv2 -t "9319"',
        ].join('\n'));
};

/**
 * Spawns Vitest with inherited stdio.
 *
 * @param command Command to run.
 * @param args Command arguments.
 * @param env Environment variables.
 *
 * @returns Process exit code.
 */
const spawnVitest = (command: string, args: string[], env: NodeJS.ProcessEnv): Promise<number> => {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, {
            env,
            stdio: 'inherit',
        });

        child.on('error', reject);
        child.on('exit', (code) => {
            resolve(code ?? 1);
        });
    });
};

/**
 * Checks whether this module is executed directly.
 *
 * @returns True for direct CLI execution.
 */
const isDirectRun = (): boolean => {
    if (!process.argv[1]) {
        return false;
    }

    return import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
};

if (isDirectRun()) {
    try {
        process.exitCode = await runE2ENightly(process.argv.slice(2));
    } catch (error: unknown) {
        logError(error instanceof Error ? error.message : String(error));
        process.exitCode = 1;
    }
}
