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

import { ReleaseChannel } from './version';

/**
 * Store identifiers in output order.
 */
export const STORE_IDS = ['cws', 'amo', 'edge'] as const;

/**
 * Allowed store selection keys.
 */
export type StoreId = typeof STORE_IDS[number];

/**
 * Store selection or per-store state map.
 */
export type StoreSelection = Record<StoreId, boolean>;

/**
 * Selection and deployment state resolved for the publish workflow.
 */
export type StoreResolution = {
    selected: StoreSelection;
    submitted: StoreSelection;
    pending: StoreSelection;
};

/**
 * Store environments by release channel. Edge has no beta environment.
 */
export const STORE_ENVIRONMENTS: Record<StoreId, Partial<Record<ReleaseChannel, string>>> = {
    cws: {
        [ReleaseChannel.Release]: 'chrome-webstore-release',
        [ReleaseChannel.Beta]: 'chrome-webstore-beta',
    },
    amo: {
        [ReleaseChannel.Release]: 'firefox-amo-release',
        [ReleaseChannel.Beta]: 'firefox-amo-beta',
    },
    edge: {
        [ReleaseChannel.Release]: 'edge-addons-release',
    },
};

/**
 * Human-readable store labels used in the release-bump PR task list.
 */
const STORE_LABELS: Record<StoreId, string> = {
    cws: 'CWS',
    amo: 'AMO',
    edge: 'Edge',
};

/**
 * Maps the exact task-list labels back to store identifiers.
 */
const LABEL_TO_STORE: Record<string, StoreId> = {
    CWS: 'cws',
    AMO: 'amo',
    Edge: 'edge',
};

/**
 * Exact store marker line, e.g. `- [x] CWS` or `- [ ] AMO`.
 */
const EXACT_MARKER_RE = /^- \[( |x)\] (CWS|AMO|Edge)$/;

/**
 * Looser task-list shape used to detect malformed store marker lines.
 */
const LOOSE_MARKER_RE = /^\s*-\s*\[[^\]]*\]\s*(?:CWS|AMO|Edge)\b/i;

/**
 * Prefix of the multiline store-selection output block.
 */
const STORE_SELECTION_OUTPUT_DELIMITER = '__STORE_SELECTION_EOF__';

/**
 * HTML comment placed before the store task-list in a generated release-bump
 * PR body. Its presence tells the parser that the body belongs to the store
 * selection feature, so missing marker lines are malformed, not legacy.
 */
export const STORE_SELECTION_SENTINEL = '<!-- adguard-store-selection -->';

/**
 * Parses a boolean workflow input for store selection.
 *
 * @param raw Raw input value.
 * @param name Input name for the error message.
 *
 * @returns True for `true` or an empty value, false for `false`.
 *
 * @throws Error when the value is neither `true` nor `false`.
 */
const parseBooleanInput = (raw: string | undefined, name: string): boolean => {
    const value = raw?.trim() ?? '';

    if (value === '' || value === 'true') {
        return true;
    }
    if (value === 'false') {
        return false;
    }

    throw new Error(`Store selection input ${name} must be 'true' or 'false', got '${raw}'`);
};

/**
 * Reads the three boolean store selection inputs of a workflow dispatch.
 *
 * @param inputs Raw input values keyed by store id.
 *
 * @returns Store selection with true defaults for empty values.
 *
 * @throws Error when an input is not `true` or `false`.
 */
export const parseStoreSelectionInputs = (
    inputs: Record<StoreId, string | undefined>,
): StoreSelection => ({
    cws: parseBooleanInput(inputs.cws, 'store-cws'),
    amo: parseBooleanInput(inputs.amo, 'store-amo'),
    edge: parseBooleanInput(inputs.edge, 'store-edge'),
});

/**
 * Parses the strict store task-list from a release-bump pull request body.
 *
 * @param body Pull request body.
 *
 * @returns Store selection, or undefined when the body has neither the store
 * selection sentinel nor store markers (a legacy pull request).
 *
 * @throws Error when the store markers are partial, duplicated or malformed,
 * or when the body has the store selection sentinel but no markers.
 */
export const parseStoreSelectionBody = (body: string | undefined): StoreSelection | undefined => {
    if (!body) {
        return undefined;
    }

    const hasSentinel = body.includes(STORE_SELECTION_SENTINEL);
    const values: Partial<Record<StoreId, boolean>> = {};
    let found = 0;

    for (const rawLine of body.split('\n')) {
        const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
        const match = EXACT_MARKER_RE.exec(line);

        if (match) {
            const mark = match[1];
            const label = match[2];

            if (mark === undefined || label === undefined) {
                throw new Error(`Invalid store marker line: '${line}'`);
            }

            const store = LABEL_TO_STORE[label];
            if (store === undefined) {
                throw new Error(`Invalid store marker line: '${line}'`);
            }
            if (values[store] !== undefined) {
                throw new Error(`Duplicate store marker for ${label}: '${line}'`);
            }

            values[store] = mark === 'x';
            found += 1;
            continue;
        }

        if (LOOSE_MARKER_RE.test(line)) {
            throw new Error(`Invalid store marker line: '${line}'`);
        }
    }

    if (found === 0) {
        if (hasSentinel) {
            throw new Error('Store selection markers are missing');
        }

        return undefined;
    }
    if (found !== STORE_IDS.length) {
        throw new Error(`Expected all three store markers, found ${found}`);
    }
    if (values.cws === undefined || values.amo === undefined || values.edge === undefined) {
        throw new Error('Expected all three store markers');
    }

    return {
        cws: values.cws,
        amo: values.amo,
        edge: values.edge,
    };
};

/**
 * Resolves the store selection from the source that matches the event.
 *
 * A `workflow_dispatch` run uses its inputs. Any other run (a merged
 * release-bump pull request) uses the pull request body:
 *
 * - a body with the store selection sentinel must carry all three store
 *   markers; a sentinel with no markers, for example a generated body whose
 *   marker lines were removed, throws;
 * - only a legacy body with neither the sentinel nor store markers selects all
 *   stores.
 *
 * Edge is always disabled on beta because it has no beta channel.
 *
 * @param params Resolution parameters.
 * @param params.channel Release channel.
 * @param params.eventName GitHub event name.
 * @param params.prBody Pull request body.
 * @param params.inputs Parsed dispatch inputs.
 *
 * @returns Resolved store selection.
 *
 * @throws Error when the pull request body has the sentinel without store
 * markers, or its store markers are partial, duplicated or malformed.
 */
export const resolveStoreSelection = ({
    channel,
    eventName,
    prBody,
    inputs,
}: {
    channel: ReleaseChannel;
    eventName: string;
    prBody: string | undefined;
    inputs: StoreSelection;
}): StoreSelection => {
    const selection: StoreSelection = eventName === 'workflow_dispatch'
        ? { ...inputs }
        : parseStoreSelectionBody(prBody) ?? { cws: true, amo: true, edge: true };

    if (channel === ReleaseChannel.Beta) {
        selection.edge = false;
    }

    return selection;
};

/**
 * Formats the store selection sentinel and the three store task-list lines for
 * the release-bump pull request.
 *
 * @param selection Store selection.
 *
 * @returns The sentinel followed by exactly three task-list lines.
 */
export const formatStoreSelectionTaskList = (selection: StoreSelection): string => [
    STORE_SELECTION_SENTINEL,
    ...STORE_IDS.map((store) => `- [${selection[store] ? 'x' : ' '}] ${STORE_LABELS[store]}`),
].join('\n');

/**
 * Appends the store-selection multiline output to a GitHub Actions output
 * file. Does nothing when no output file is set, as in a local run.
 *
 * @param outputFile Value of `$GITHUB_OUTPUT`.
 * @param selection Store selection.
 */
export const appendStoreSelectionTaskList = (
    outputFile: string | undefined,
    selection: StoreSelection,
): void => {
    if (!outputFile) {
        return;
    }

    fs.appendFileSync(
        outputFile,
        `store-selection<<${STORE_SELECTION_OUTPUT_DELIMITER}\n`
        + `${formatStoreSelectionTaskList(selection)}\n`
        + `${STORE_SELECTION_OUTPUT_DELIMITER}\n`,
    );
};

/**
 * Copies a store map with keys in the fixed cws, amo, edge order.
 *
 * @param selection Store map.
 *
 * @returns Ordered plain object for JSON serialization.
 */
const orderStoreMap = (selection: StoreSelection): Record<StoreId, boolean> => ({
    cws: selection.cws,
    amo: selection.amo,
    edge: selection.edge,
});

/**
 * Renders the resolver result as three GitHub Actions output lines.
 *
 * @param resolution Resolved store state maps.
 *
 * @returns `selected=`, `submitted=` and `pending=` lines with compact JSON.
 */
export const renderStoreSelectionOutputs = (resolution: StoreResolution): string => [
    `selected=${JSON.stringify(orderStoreMap(resolution.selected))}`,
    `submitted=${JSON.stringify(orderStoreMap(resolution.submitted))}`,
    `pending=${JSON.stringify(orderStoreMap(resolution.pending))}`,
].join('\n');
