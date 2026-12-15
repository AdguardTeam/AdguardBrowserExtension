/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Vitest configuration for the nightly E2E suite: one browser target per
 * run, Allure and JUnit reports under the target report directory.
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

import { defineConfig } from 'vitest/config';

import { getReportDir, getSelectedTarget } from './targets';
import { TEST_TIMEOUT_MS } from './utils/time-utils';

/**
 * How many times a failed test runs again. The tests open live websites and
 * drive a real browser, so a single failure is more often a stall of the
 * environment than a regression. A test that passes on the retry does not fail
 * the run.
 */
const FAILED_TEST_RETRIES = 1;

const reportDir = getReportDir(getSelectedTarget().id);

export default defineConfig({
    test: {
        environment: 'node',
        include: ['tests/e2e-nightly/**/*.vitest.ts'],
        fileParallelism: false,
        retry: FAILED_TEST_RETRIES,
        testTimeout: TEST_TIMEOUT_MS,
        setupFiles: ['allure-vitest/setup', './tests/e2e-nightly/setup.ts'],
        globalSetup: './tests/e2e-nightly/global-setup.ts',
        reporters: [
            'verbose',
            ['allure-vitest/reporter', { resultsDir: path.join(reportDir, 'allure-results') }],
            ['junit', { outputFile: path.join(reportDir, 'junit.xml') }],
            // Lists the retried tests at the end of the run.
            './tools/browser-test/e2e/retry-reporter.ts',
        ],
    },
});
