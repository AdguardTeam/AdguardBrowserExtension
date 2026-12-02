/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file What the nightly E2E scripts share when they run as a workflow step:
 * step outputs, the run summary and the entry point.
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

import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Formats a step output the way the `GITHUB_OUTPUT` file expects it.
 *
 * @param {string} name Output name.
 * @param {string} value Output value.
 *
 * @returns {string} Lines to append to the file. A multi-line value goes
 * between two lines of a delimiter that cannot occur in the value.
 */
export const formatOutput = (name, value) => {
    if (!value.includes('\n')) {
        return `${name}=${value}\n`;
    }

    const delimiter = `ghadelimiter_${randomUUID()}`;

    return `${name}<<${delimiter}\n${value}\n${delimiter}\n`;
};

/**
 * Creates the writers of step outputs and of the run summary.
 *
 * @param {NodeJS.ProcessEnv} env Environment of the workflow step.
 *
 * @returns {{
 *     writeOutput: (name: string, value: string) => void,
 *     writeSummary: (markdown: string) => void,
 * }} Writers that append to the files GitHub Actions gives to the step.
 */
export const createWorkflowWriters = (env) => ({
    writeOutput: (name, value) => fs.appendFileSync(env.GITHUB_OUTPUT, formatOutput(name, value)),
    writeSummary: (markdown) => fs.appendFileSync(env.GITHUB_STEP_SUMMARY, markdown),
});

/**
 * Writes a line to the log of the workflow step.
 *
 * @param {string} line Line to write.
 */
export const logLine = (line) => {
    process.stdout.write(`${line}\n`);
};

/**
 * Runs a script entry point when its module is the one Node.js was started
 * with, so that importing the module in a test runs nothing.
 *
 * @param {string} moduleUrl `import.meta.url` of the script.
 * @param {() => Promise<void>} main Entry point of the script.
 */
export const runAsScript = async (moduleUrl, main) => {
    // Node.js resolves symbolic links in the address of the module, but leaves
    // the path it was started with as typed.
    if (!process.argv[1] || pathToFileURL(fs.realpathSync(process.argv[1])).href !== moduleUrl) {
        return;
    }

    try {
        await main();
    } catch (error) {
        process.stderr.write(`::error::${error instanceof Error ? error.message : String(error)}\n`);
        process.exitCode = 1;
    }
};
