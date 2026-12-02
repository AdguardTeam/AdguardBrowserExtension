/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Test registration for selected nightly E2E targets: a test is skipped
 * with a reason when the current target is not in its list.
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

import { test } from 'vitest';

import { type E2ENightlyTargetId, getSelectedTarget } from '../targets';
import { logger } from '../utils/logger';

/**
 * Checks whether a test is skipped on the selected target.
 *
 * @param targetIds Targets the test runs on.
 * @param selectedTargetId Target selected for the current run.
 *
 * @returns True when the selected target is not in the list.
 */
export const isSkippedOnTarget = (
    targetIds: E2ENightlyTargetId[],
    selectedTargetId: E2ENightlyTargetId,
): boolean => {
    return !targetIds.includes(selectedTargetId);
};

/**
 * Returns a test function that runs only on the listed targets.
 *
 * @param targetIds Targets the test runs on.
 * @param reason Reason the test is skipped on the other targets.
 *
 * @returns Test function with the skip condition applied.
 */
export const testForTargets = (
    targetIds: E2ENightlyTargetId[],
    reason: string,
): ReturnType<typeof test.skipIf> => {
    const selectedTargetId = getSelectedTarget().id;
    const isSkipped = isSkippedOnTarget(targetIds, selectedTargetId);

    if (isSkipped) {
        logger.info(`[ext.test-for-targets]: Skipped on ${selectedTargetId}: ${reason}`);
    }

    return test.skipIf(isSkipped);
};
