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

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { runPrepareRelease } from '../../../tools/release/prepare-release';
import {
    appendStoreSelectionTaskList,
    formatStoreSelectionTaskList,
    parseStoreSelectionBody,
    parseStoreSelectionInputs,
    renderStoreSelectionOutputs,
    resolveStoreSelection,
    STORE_IDS,
    STORE_SELECTION_SENTINEL,
    type StoreSelection,
} from '../../../tools/release/store-selection';
import { ReleaseChannel } from '../../../tools/release/version';

vi.mock('node:child_process', async (importOriginal) => {
    const actual = await importOriginal() as Record<string, unknown>;
    const spawnSyncMock = vi.fn();
    return {
        ...actual,
        spawnSync: spawnSyncMock,
        default: {
            ...actual,
            spawnSync: spawnSyncMock,
        },
    };
});

const ALL_SELECTED: StoreSelection = { cws: true, amo: true, edge: true };

const REPO_ROOT = path.resolve(__dirname, '../../..');
const REPO_PACKAGE_JSON_PATH = path.join(REPO_ROOT, 'package.json');
const REPO_CHANGELOG_PATH = path.join(REPO_ROOT, 'CHANGELOG.md');

describe('parseStoreSelectionBody', () => {
    it('parses only the exact store task-list markers', () => {
        const selection = parseStoreSelectionBody([
            'Release v5.6.0',
            '',
            '- [x] CWS',
            '- [ ] AMO',
            '- [x] Edge',
            '',
            'Merging this PR triggers publish.',
        ].join('\n'));

        expect(selection).toEqual({ cws: true, amo: false, edge: true });
    });

    it('ignores unrelated task-list entries', () => {
        const selection = parseStoreSelectionBody([
            '- [x] Update dependencies',
            '- [x] CWS',
            'CWS note mentioning AMO and Edge',
            '- [ ] AMO',
            '- [x] Another unrelated item',
            '- [ ] Edge',
        ].join('\n'));

        expect(selection).toEqual({ cws: true, amo: false, edge: false });
    });

    it('rejects partial duplicate and malformed store markers', () => {
        const invalidBodies = [
            '- [x] CWS',
            '- [x] CWS\n- [x] AMO',
            '- [x] CWS\n- [x] CWS\n- [ ] AMO\n- [ ] Edge',
            '- [X] CWS\n- [ ] AMO\n- [ ] Edge',
            '- [x] CWS extra\n- [ ] AMO\n- [ ] Edge',
            '- [x]  CWS\n- [ ] AMO\n- [ ] Edge',
            '-  [x] CWS\n- [ ] AMO\n- [ ] Edge',
            ' - [x] CWS\n- [ ] AMO\n- [ ] Edge',
            '- [x] CWS \n- [ ] AMO\n- [ ] Edge',
            '- [x] cws\n- [ ] AMO\n- [ ] Edge',
        ];

        for (const body of invalidBodies) {
            expect(() => parseStoreSelectionBody(body), body).toThrow();
        }
    });

    it('accepts an empty selection', () => {
        expect(parseStoreSelectionBody('- [ ] CWS\n- [ ] AMO\n- [ ] Edge'))
            .toEqual({ cws: false, amo: false, edge: false });
    });

    it('rejects a generated body whose three store marker lines were removed', () => {
        const generatedBody = [
            'Release v5.6.3',
            '',
            'Merging this PR triggers the publish-release workflow.',
            '',
            'Chrome Web Store rollout: 1%',
            '(release channel only. Edit the line above before merge to change it)',
            '',
            formatStoreSelectionTaskList(ALL_SELECTED),
            '(Stores to publish. Keep all three lines exactly as written.)',
        ].join('\n');
        const withoutMarkers = generatedBody
            .split('\n')
            .filter((line) => !/^- \[[ x]\] (CWS|AMO|Edge)$/.test(line))
            .join('\n');

        expect(withoutMarkers).toContain(STORE_SELECTION_SENTINEL);
        expect(() => parseStoreSelectionBody(withoutMarkers))
            .toThrow(/Store selection markers are missing/);
    });
});

describe('parseStoreSelectionInputs', () => {
    it('parses boolean inputs with true defaults and rejects other values', () => {
        expect(parseStoreSelectionInputs({ cws: 'true', amo: 'false', edge: '' }))
            .toEqual({ cws: true, amo: false, edge: true });
        expect(parseStoreSelectionInputs({ cws: undefined, amo: undefined, edge: undefined }))
            .toEqual({ cws: true, amo: true, edge: true });

        for (const value of ['yes', '1', 'TRUE', 'maybe']) {
            expect(() => parseStoreSelectionInputs({ cws: value, amo: 'true', edge: 'true' }))
                .toThrow();
        }
    });
});

describe('resolveStoreSelection', () => {
    it('uses dispatch inputs and ignores the pull request body', () => {
        const selection = resolveStoreSelection({
            channel: ReleaseChannel.Release,
            eventName: 'workflow_dispatch',
            prBody: '- [ ] CWS\n- [ ] AMO\n- [ ] Edge',
            inputs: { cws: true, amo: false, edge: true },
        });

        expect(selection).toEqual({ cws: true, amo: false, edge: true });
    });

    it('uses the pull request body for a merged release and defaults legacy bodies to all stores', () => {
        expect(resolveStoreSelection({
            channel: ReleaseChannel.Release,
            eventName: 'pull_request',
            prBody: '- [x] CWS\n- [ ] AMO\n- [x] Edge',
            inputs: { cws: false, amo: false, edge: false },
        })).toEqual({ cws: true, amo: false, edge: true });

        expect(resolveStoreSelection({
            channel: ReleaseChannel.Release,
            eventName: 'pull_request',
            prBody: undefined,
            inputs: { cws: false, amo: false, edge: false },
        })).toEqual(ALL_SELECTED);

        expect(resolveStoreSelection({
            channel: ReleaseChannel.Release,
            eventName: 'pull_request',
            prBody: 'Release v5.6.0\n\n- [x] Unrelated task',
            inputs: { cws: false, amo: false, edge: false },
        })).toEqual(ALL_SELECTED);
    });

    it('disables Edge on beta for both selection sources', () => {
        expect(resolveStoreSelection({
            channel: ReleaseChannel.Beta,
            eventName: 'workflow_dispatch',
            prBody: undefined,
            inputs: ALL_SELECTED,
        })).toEqual({ cws: true, amo: true, edge: false });

        expect(resolveStoreSelection({
            channel: ReleaseChannel.Beta,
            eventName: 'pull_request',
            prBody: '- [x] CWS\n- [x] AMO\n- [x] Edge',
            inputs: { cws: false, amo: false, edge: false },
        })).toEqual({ cws: true, amo: true, edge: false });
    });
});

describe('formatStoreSelectionTaskList', () => {
    it('formats and appends the sentinel and exactly three store markers', () => {
        expect(formatStoreSelectionTaskList({ cws: true, amo: false, edge: true }))
            .toBe('<!-- adguard-store-selection -->\n- [x] CWS\n- [ ] AMO\n- [x] Edge');

        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'store-selection-'));
        const outputFile = path.join(dir, 'output');

        fs.writeFileSync(outputFile, 'version=5.6.0\n');
        appendStoreSelectionTaskList(outputFile, { cws: true, amo: false, edge: true });

        expect(fs.readFileSync(outputFile, 'utf8')).toBe(
            'version=5.6.0\n'
            + 'store-selection<<__STORE_SELECTION_EOF__\n'
            + '<!-- adguard-store-selection -->\n'
            + '- [x] CWS\n'
            + '- [ ] AMO\n'
            + '- [x] Edge\n'
            + '__STORE_SELECTION_EOF__\n',
        );
        expect(() => appendStoreSelectionTaskList(undefined, ALL_SELECTED)).not.toThrow();
        fs.rmSync(dir, { recursive: true, force: true });
    });
});

describe('renderStoreSelectionOutputs', () => {
    it('renders selected submitted and pending JSON outputs', () => {
        const selection: StoreSelection = { cws: true, amo: false, edge: true };

        expect(renderStoreSelectionOutputs({
            selected: selection,
            submitted: { cws: true, amo: false, edge: false },
            pending: { cws: false, amo: false, edge: true },
        })).toBe([
            'selected={"cws":true,"amo":false,"edge":true}',
            'submitted={"cws":true,"amo":false,"edge":false}',
            'pending={"cws":false,"amo":false,"edge":true}',
        ].join('\n'));
        expect(STORE_IDS).toEqual(['cws', 'amo', 'edge']);
    });
});

describe('prepare-release', () => {
    it('prepare-release import with no argv entry is a no-op', async () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prepare-release-noop-'));
        const outputFile = path.join(dir, 'output');
        const originalArgv1 = process.argv[1];
        const originalOutput = process.env.GITHUB_OUTPUT;
        const spawnSyncMock = vi.mocked(spawnSync);
        const writeFileSpy = vi.spyOn(fs, 'writeFileSync');
        const appendFileSpy = vi.spyOn(fs, 'appendFileSync');
        const consoleErrorSpy = vi.spyOn(console, 'error');

        spawnSyncMock.mockReset();
        writeFileSpy.mockClear();
        appendFileSpy.mockClear();
        consoleErrorSpy.mockClear();

        try {
            process.argv.splice(1, 1);
            process.env.GITHUB_OUTPUT = outputFile;
            vi.resetModules();

            const module = await import('../../../tools/release/prepare-release');

            expect(module.runPrepareRelease).toBeTypeOf('function');
            expect(spawnSyncMock).not.toHaveBeenCalled();
            expect(writeFileSpy).not.toHaveBeenCalled();
            expect(appendFileSpy).not.toHaveBeenCalled();
            expect(consoleErrorSpy).not.toHaveBeenCalled();
            expect(fs.existsSync(outputFile)).toBe(false);
        } finally {
            if (originalArgv1 === undefined) {
                process.argv.splice(1, 1);
            } else {
                process.argv.splice(1, 0, originalArgv1);
            }
            if (originalOutput === undefined) {
                delete process.env.GITHUB_OUTPUT;
            } else {
                process.env.GITHUB_OUTPUT = originalOutput;
            }
            writeFileSpy.mockRestore();
            appendFileSpy.mockRestore();
            consoleErrorSpy.mockRestore();
            vi.resetModules();
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('prepare-release emits the store task-list consumed by the release PR', () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prepare-release-'));
        const packageJsonPath = path.join(dir, 'package.json');
        const changelogPath = path.join(dir, 'CHANGELOG.md');
        const outputFile = path.join(dir, 'output');
        const originalPackageJson = fs.readFileSync(REPO_PACKAGE_JSON_PATH, 'utf8');
        const originalChangelog = fs.readFileSync(REPO_CHANGELOG_PATH, 'utf8');
        const packageJson = {
            name: 'browser-extension',
            version: '5.6.3+12.build.20261214072853',
        };

        fs.writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 4)}\n`);
        fs.writeFileSync(changelogPath, [
            '# AdGuard Browser Extension Changelog',
            '',
            '## [Unreleased]',
            '',
            '### Added',
            '',
            '- Feature',
            '',
            '## [5.6.3.12] - 2026-12-14',
            '',
            '[5.6.3.12]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.2...v5.6.3',
            '',
        ].join('\n'));

        const spawnSyncMock = vi.mocked(spawnSync);
        spawnSyncMock.mockReset();
        spawnSyncMock.mockImplementation(() => ({
            status: 0,
            stdout: '',
            stderr: '',
        }) as ReturnType<typeof spawnSync>);

        try {
            runPrepareRelease({
                tagInput: 'v5.6.4',
                buildOverrideInput: undefined,
                rolloutInput: undefined,
                storeInputs: {
                    cws: 'true',
                    amo: 'false',
                    edge: 'true',
                },
                repoRoot: dir,
                outputFile,
            });

            const output = fs.readFileSync(outputFile, 'utf8');
            expect(output).toContain('rollout-marker=Chrome Web Store rollout: 1%\n');
            expect(output).toContain(
                'store-selection<<__STORE_SELECTION_EOF__\n'
                + '<!-- adguard-store-selection -->\n'
                + '- [x] CWS\n'
                + '- [ ] AMO\n'
                + '- [x] Edge\n'
                + '__STORE_SELECTION_EOF__\n',
            );

            const updatedPackageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
            expect(updatedPackageJson.version).toMatch(/^5\.6\.4\+13\.build\./);

            const updatedChangelog = fs.readFileSync(changelogPath, 'utf8');
            expect(updatedChangelog).toContain('## [Unreleased]');
            expect(updatedChangelog).toMatch(/## \[5\.6\.4\.13\] - \d{4}-\d{2}-\d{2}/);

            expect(fs.readFileSync(REPO_PACKAGE_JSON_PATH, 'utf8')).toBe(originalPackageJson);
            expect(fs.readFileSync(REPO_CHANGELOG_PATH, 'utf8')).toBe(originalChangelog);
            expect(spawnSyncMock.mock.calls.every(([command]) => command === 'git')).toBe(true);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });
});
