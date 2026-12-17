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
import os from 'node:os';
import path from 'node:path';

import {
    describe,
    expect,
    it,
} from 'vitest';

import {
    UsageError,
    allowExoticSubdeps,
    devPinOverrides,
    findConflicts,
    parseNumberedVersion,
    parseRunNumber,
    parseVersions,
    readArgFromArgs,
    selectRunSet,
    stripDevPins,
    upsertOverrides,
} from '../../tools/ci/use-dev-builds';
import type { PackageVersions } from '../../tools/ci/use-dev-builds';

const DEV_TARBALL = 'https://ak.int.agrd.dev/npm/npm-internal-dev/@adguard/tsurlfilter/-/tsurlfilter-6.1.0-dev.pr26.123.tgz';

/**
 * Create a throwaway checkout dir with the given pnpm-workspace.yaml content
 * and return its path (the caller is responsible for cleanup).
 *
 * @param workspace pnpm-workspace.yaml contents to write.
 *
 * @returns Absolute path to the temp checkout directory.
 */
const withWorkspaceFixture = (workspace: string): string => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'udb-test-'));
    fs.writeFileSync(path.join(dir, 'pnpm-workspace.yaml'), workspace);
    return dir;
};

/**
 * Build one package's registry version list for {@link selectRunSet}.
 *
 * @param pkg Package directory name without the `@adguard/` scope.
 * @param versions Raw registry versions for that package.
 *
 * @returns The `PackageVersions` entry.
 */
const dev = (pkg: string, ...versions: string[]): PackageVersions => ({
    name: `@adguard/${pkg}`,
    versions,
});

/**
 * Capture the message of a thrown error.
 *
 * @param fn Callback expected to throw.
 *
 * @returns The thrown error message.
 *
 * @throws {Error} When the callback does not throw.
 */
const errorOf = (fn: () => unknown): string => {
    try {
        fn();
    } catch (error) {
        return (error as Error).message;
    }
    throw new Error('expected the call to throw');
};

describe('parseNumberedVersion', () => {
    it('parses the run number of a run-numbered dev build', () => {
        expect(parseNumberedVersion('6.1.0-dev.pr26.123', '26')).toEqual({
            version: '6.1.0-dev.pr26.123',
            run: 123,
        });
    });

    it('rejects unnumbered and head-scoped versions (run-numbered-only cutover)', () => {
        expect(parseNumberedVersion('6.1.0-dev.pr26', '26')).toBeNull();
        expect(parseNumberedVersion('6.1.0-dev.pr26.2f5d9548', '26')).toBeNull();
    });

    it('never crosses the pr<N> boundary (pr1 vs pr12)', () => {
        expect(parseNumberedVersion('6.1.0-dev.pr12.123', '1')).toBeNull();
        expect(parseNumberedVersion('6.1.0-dev.pr1.123', '12')).toBeNull();
    });

    it('rejects non-strings and trailing segments', () => {
        expect(parseNumberedVersion(42, '26')).toBeNull();
        expect(parseNumberedVersion('6.1.0-dev.pr26.123.2f5d9548', '26')).toBeNull();
        expect(parseNumberedVersion('6.1.0-dev.pr26.abc', '26')).toBeNull();
    });
});

describe('selectRunSet', () => {
    it('selects the highest run across all packages and returns its exact versions', () => {
        const selected = selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.9', '6.1.0-dev.pr41.10'),
            dev('agtree', '5.2.0-dev.pr41.10', '5.1.0-dev.pr41.9'),
        ], '41', null);
        expect(selected).toEqual({
            run: 10,
            versions: {
                '@adguard/tsurlfilter': '6.1.0-dev.pr41.10',
                '@adguard/agtree': '5.2.0-dev.pr41.10',
            },
        });
    });

    it('compares run numbers numerically (10 beats 9) regardless of list order', () => {
        const selected = selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.10', '6.0.4-dev.pr41.9'),
            dev('agtree', '5.2.0-dev.pr41.9', '5.2.0-dev.pr41.10'),
        ], '41', null);
        expect(selected.run).toBe(10);
    });

    it('fails on an incomplete highest run instead of falling back to an older complete run', () => {
        const message = errorOf(() => selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.127', '6.0.4-dev.pr41.130'),
            dev('agtree', '5.2.0-dev.pr41.127'),
        ], '41', null));
        expect(message).toContain('PR #41 run 130 is incomplete');
        expect(message).toContain('missing @adguard/agtree');
        expect(message).toContain('Not falling back to an older run');
    });

    it('fails when the highest run exists only for a package other than tsurlfilter', () => {
        const message = errorOf(() => selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.127'),
            dev('agtree', '5.2.0-dev.pr41.127', '5.2.0-dev.pr41.130'),
        ], '41', null));
        expect(message).toContain('run 130');
        expect(message).toContain('missing @adguard/tsurlfilter');
    });

    it('pins the explicitly requested run', () => {
        const selected = selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.9', '6.0.4-dev.pr41.10'),
            dev('agtree', '5.2.0-dev.pr41.9', '5.2.0-dev.pr41.10'),
        ], '41', 9);
        expect(selected.run).toBe(9);
        expect(selected.versions['@adguard/tsurlfilter']).toBe('6.0.4-dev.pr41.9');
    });

    it('fails when the explicitly requested run is incomplete', () => {
        const message = errorOf(() => selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.127', '6.0.4-dev.pr41.130'),
            dev('agtree', '6.0.4-dev.pr41.127'),
        ], '41', 130));
        expect(message).toContain('run 130');
        expect(message).toContain('missing @adguard/agtree');
    });

    it('fails when the explicitly requested run does not exist', () => {
        const message = errorOf(() => selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41.127'),
        ], '41', 999));
        expect(message).toContain('no published builds for run 999');
    });

    it('ignores head-scoped and unnumbered legacy versions (run-numbered-only cutover)', () => {
        const message = errorOf(() => selectRunSet([
            dev('tsurlfilter', '6.0.4-dev.pr41', '6.0.4-dev.pr41.2f5d9548'),
            dev('agtree', '5.2.0-dev.pr41.2f5d9548'),
        ], '41', null));
        expect(message).toContain('no numbered -dev.pr41.<run> builds found');
    });
});

describe('parseVersions', () => {
    it('parses a JSON array of versions', () => {
        expect(parseVersions('@adguard/tsurlfilter', '["6.0.3","6.1.0-dev.pr26.2f5d9548"]')).toEqual([
            '6.0.3',
            '6.1.0-dev.pr26.2f5d9548',
        ]);
    });

    it('wraps a single non-array value', () => {
        expect(parseVersions('@adguard/tsurlfilter', '"6.0.3"')).toEqual(['6.0.3']);
    });

    it('treats empty output as no versions', () => {
        expect(parseVersions('@adguard/tsurlfilter', '')).toEqual([]);
    });

    it('fails loudly on unexpected output', () => {
        expect(() => parseVersions('@adguard/tsurlfilter', 'not json')).toThrow(UsageError);
    });
});

describe('parseRunNumber', () => {
    it('parses a workflow run number', () => {
        expect(parseRunNumber('123')).toBe(123);
    });

    it('rejects non-numeric values', () => {
        expect(() => parseRunNumber('abc')).toThrow(UsageError);
        expect(() => parseRunNumber('12.3')).toThrow(UsageError);
    });
});

describe('readArgFromArgs', () => {
    it('reads a value following the flag', () => {
        expect(readArgFromArgs(['--pr', '26'], '--pr')).toBe('26');
    });

    it('fails when the flag is missing', () => {
        expect(() => readArgFromArgs(['--pr', '26'], '--extension')).toThrow(UsageError);
    });

    it('fails when the value is flag-like', () => {
        expect(() => readArgFromArgs(['--extension', '--pr'], '--extension')).toThrow(UsageError);
    });
});

describe('devPinOverrides', () => {
    it('lists only -dev.pr overrides, ignoring stable and non-bridged pins', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            "  '@adguard/agtree': '4.2.1'",
            `  'some-other-pkg': '${DEV_TARBALL}'`,
            '',
        ].join('\n');
        expect(devPinOverrides(workspace)).toEqual(['@adguard/tsurlfilter', 'some-other-pkg']);
    });

    it('keeps scanning past column-zero comments and ignores inline comments after overrides:', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            'overrides: # keep in sync',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            '# between entries',
            `  '@adguard/agtree': '${DEV_TARBALL}'`,
            '',
            'allowBuilds:',
            '  esbuild: true',
            '',
        ].join('\n');
        expect(devPinOverrides(workspace)).toEqual(['@adguard/tsurlfilter', '@adguard/agtree']);
    });
});

describe('upsertOverrides', () => {
    it('creates the overrides key and keeps the existing settings', () => {
        const workspace = 'minimumReleaseAge: 10080\n';
        expect(upsertOverrides(workspace, { '@adguard/tsurlfilter': DEV_TARBALL })).toBe(
            'minimumReleaseAge: 10080\n'
            + '\n'
            + 'overrides:\n'
            + `  '@adguard/tsurlfilter': '${DEV_TARBALL}'\n`,
        );
    });

    it('replaces an existing pin and adds a new one without touching other keys', () => {
        const workspace = [
            'overrides:',
            "  '@adguard/agtree': '4.2.1'",
            '',
            'minimumReleaseAge: 10080',
            '',
        ].join('\n');
        const result = upsertOverrides(workspace, {
            '@adguard/agtree': DEV_TARBALL,
            '@adguard/tsurlfilter': DEV_TARBALL,
        });
        expect(result).toContain(`'@adguard/agtree': '${DEV_TARBALL}'`);
        expect(result).toContain(`'@adguard/tsurlfilter': '${DEV_TARBALL}'`);
        expect(result).toContain('minimumReleaseAge: 10080');
        expect(result.indexOf('@adguard/tsurlfilter')).toBeLessThan(result.indexOf('minimumReleaseAge'));
    });

    it('converts an inline empty map into a block map', () => {
        const workspace = 'overrides: {}\nminimumReleaseAge: 10080\n';
        expect(upsertOverrides(workspace, { '@adguard/tsurlfilter': DEV_TARBALL })).toBe(
            'overrides:\n'
            + `  '@adguard/tsurlfilter': '${DEV_TARBALL}'\n`
            + 'minimumReleaseAge: 10080\n',
        );
    });

    it('accepts an inline comment after overrides: and after an empty map', () => {
        const blockWorkspace = [
            'overrides: # keep in sync',
            "  '@adguard/agtree': '4.2.1'",
            '',
        ].join('\n');
        const blockResult = upsertOverrides(blockWorkspace, { '@adguard/tsurlfilter': DEV_TARBALL });
        expect(blockResult).toContain("  '@adguard/agtree': '4.2.1'");
        expect(blockResult).toContain(`  '@adguard/tsurlfilter': '${DEV_TARBALL}'`);

        const emptyWorkspace = 'overrides: {} # none yet\nminimumReleaseAge: 10080\n';
        expect(upsertOverrides(emptyWorkspace, { '@adguard/tsurlfilter': DEV_TARBALL })).toBe(
            'overrides:\n'
            + `  '@adguard/tsurlfilter': '${DEV_TARBALL}'\n`
            + 'minimumReleaseAge: 10080\n',
        );
    });

    it('reuses quoted top-level overrides keys instead of duplicating them', () => {
        for (const quotedKey of ['"overrides"', "'overrides'"]) {
            const workspace = [
                `${quotedKey}:`,
                "  '@adguard/tsurlfilter': '6.0.3'",
                '',
            ].join('\n');
            const result = upsertOverrides(workspace, { '@adguard/tsurlfilter': DEV_TARBALL });
            const overrideHeaders = result
                .split('\n')
                .filter((line) => /^(?:'overrides'|"overrides"|overrides)\s*:/.test(line));
            expect(overrideHeaders).toEqual([`${quotedKey}:`]);
            expect(result).toContain(`  '@adguard/tsurlfilter': '${DEV_TARBALL}'`);
        }
    });

    it('inserts a new key into a block map after a column-zero comment and before the next key', () => {
        const workspace = [
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            '# keep this comment',
            "  '@adguard/agtree': '4.2.1'",
            'minimumReleaseAge: 10080',
            '',
        ].join('\n');
        const result = upsertOverrides(workspace, { '@adguard/dnr-converter': DEV_TARBALL });
        const lines = result.split('\n');
        const newEntryIndex = lines.indexOf(`  '@adguard/dnr-converter': '${DEV_TARBALL}'`);
        const commentIndex = lines.indexOf('# keep this comment');
        const nextKeyIndex = lines.indexOf('minimumReleaseAge: 10080');
        expect(commentIndex).toBeGreaterThanOrEqual(0);
        expect(newEntryIndex).toBeGreaterThan(commentIndex);
        expect(newEntryIndex).toBeLessThan(nextKeyIndex);
        expect(result).toContain(`  '@adguard/tsurlfilter': '${DEV_TARBALL}'`);
        expect(result).toContain("  '@adguard/agtree': '4.2.1'");
    });

    it('rejects an inline map that already has entries', () => {
        const workspace = "overrides: {'@adguard/agtree': '4.2.1'}\n";
        expect(() => upsertOverrides(workspace, { '@adguard/tsurlfilter': DEV_TARBALL })).toThrow(UsageError);
    });

    it('preserves CRLF line endings', () => {
        const workspace = 'minimumReleaseAge: 10080\r\n';
        const result = upsertOverrides(workspace, { '@adguard/tsurlfilter': DEV_TARBALL });
        expect(result).toContain('\r\n');
        expect(result.replace(/\r\n/g, '\n')).toBe(
            'minimumReleaseAge: 10080\n'
            + '\n'
            + 'overrides:\n'
            + `  '@adguard/tsurlfilter': '${DEV_TARBALL}'\n`,
        );
    });
});

describe('allowExoticSubdeps', () => {
    it('adds the temporary opt-out when the setting is absent', () => {
        expect(allowExoticSubdeps('minimumReleaseAge: 10080\n')).toBe(
            'minimumReleaseAge: 10080\n'
            + '# Added by use-dev-builds.ts: dev overrides use tarball URLs.\n'
            + 'blockExoticSubdeps: false\n',
        );
    });

    it('keeps an existing false setting without adding the marker', () => {
        const workspace = 'blockExoticSubdeps: false\nminimumReleaseAge: 10080\n';
        expect(allowExoticSubdeps(workspace)).toBe(workspace);
    });

    it('rejects a stricter existing setting', () => {
        expect(() => allowExoticSubdeps('blockExoticSubdeps: true\n')).toThrow(UsageError);
    });

    it('reads quoted top-level blockExoticSubdeps keys', () => {
        const disabled = "'blockExoticSubdeps': false\nminimumReleaseAge: 10080\n";
        expect(allowExoticSubdeps(disabled)).toBe(disabled);
        expect(() => allowExoticSubdeps('"blockExoticSubdeps": true\n')).toThrow(UsageError);
    });

    it('preserves CRLF line endings', () => {
        expect(allowExoticSubdeps('minimumReleaseAge: 10080\r\n')).toBe(
            'minimumReleaseAge: 10080\r\n'
            + '# Added by use-dev-builds.ts: dev overrides use tarball URLs.\r\n'
            + 'blockExoticSubdeps: false\r\n',
        );
    });
});

describe('stripDevPins', () => {
    it('removes every dev pin and returns true', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            `  '@adguard/agtree': '${DEV_TARBALL}'`,
            "  '@adguard/dnr-converter': '1.1.2'",
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(true);
            const result = fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8');
            expect(result).toContain('minimumReleaseAge: 10080');
            expect(result).toContain("'@adguard/dnr-converter': '1.1.2'");
            expect(result).not.toContain('@adguard/tsurlfilter');
            expect(result).not.toContain('@adguard/agtree');
            expect(devPinOverrides(result)).toEqual([]);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('returns false and leaves the workspace untouched when no pins are present', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            'overrides:',
            "  '@adguard/tsurlfilter': '6.0.3'",
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(false);
            expect(fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8')).toBe(workspace);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('removes the temporary blockExoticSubdeps setting added with the pins', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            '# Added by use-dev-builds.ts: dev overrides use tarball URLs.',
            'blockExoticSubdeps: false',
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(true);
            const result = fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8');
            expect(result).toContain('minimumReleaseAge: 10080');
            expect(result).not.toContain('blockExoticSubdeps');
            expect(result).not.toContain('# Added by use-dev-builds.ts');
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('restores the original workspace byte-for-byte after pin and remove', () => {
        const original = 'minimumReleaseAge: 10080\n';
        const pinned = upsertOverrides(allowExoticSubdeps(original), {
            '@adguard/tsurlfilter': DEV_TARBALL,
            '@adguard/agtree': DEV_TARBALL,
        });
        const dir = withWorkspaceFixture(pinned);
        try {
            expect(stripDevPins(dir)).toBe(true);
            expect(fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8')).toBe(original);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('removes the temporary setting even when no dev entries remain', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            '# Added by use-dev-builds.ts: dev overrides use tarball URLs.',
            'blockExoticSubdeps: false',
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(true);
            expect(fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8')).toBe('minimumReleaseAge: 10080\n');
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('removes every dev pin when a column-zero comment sits between entries', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            '# note',
            `  '@adguard/agtree': '${DEV_TARBALL}'`,
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(true);
            const result = fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8');
            expect(devPinOverrides(result)).toEqual([]);
            expect(result).not.toContain('@adguard/tsurlfilter');
            expect(result).not.toContain('@adguard/agtree');
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('preserves non-dev selector overrides when removing dev pins', () => {
        const workspace = [
            'minimumReleaseAge: 10080',
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            "  qar@1>zoo: '2'",
            "  foo@^1.0.0: '3'",
            'allowBuilds:',
            '  esbuild: true',
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(true);
            const result = fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8');
            expect(result).toContain('overrides:');
            expect(result).toContain("  qar@1>zoo: '2'");
            expect(result).toContain("  foo@^1.0.0: '3'");
            expect(result).not.toContain('@adguard/tsurlfilter');
            expect(result).toContain('allowBuilds:');
            expect(devPinOverrides(result)).toEqual([]);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    it('keeps a pre-existing blockExoticSubdeps setting without the marker', () => {
        const workspace = [
            'blockExoticSubdeps: false',
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            '',
        ].join('\n');
        const dir = withWorkspaceFixture(workspace);
        try {
            expect(stripDevPins(dir)).toBe(true);
            const result = fs.readFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'utf8');
            expect(result).toContain('blockExoticSubdeps: false');
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });
});

describe('findConflicts', () => {
    const bridged = ['dnr-converter', 'css-tokenizer', 'agtree', 'tsurlfilter', 'dnr-rulesets', 'tswebextension'];

    it('reports non-dev overrides of the bridged set', () => {
        const workspace = [
            'overrides:',
            "  '@adguard/tsurlfilter': '6.0.3'",
            `  '@adguard/agtree': '${DEV_TARBALL}'`,
            '',
        ].join('\n');
        const conflicts = findConflicts(workspace, bridged);
        expect(conflicts).toHaveLength(1);
        expect(conflicts[0]).toContain('@adguard/tsurlfilter');
    });

    it('reports no conflicts when the bridged set only carries dev pins', () => {
        const workspace = [
            'overrides:',
            `  '@adguard/tsurlfilter': '${DEV_TARBALL}'`,
            `  '@adguard/agtree': '${DEV_TARBALL}'`,
            '',
        ].join('\n');
        expect(findConflicts(workspace, bridged)).toEqual([]);
    });

    it('reports non-dev overrides under a quoted top-level overrides key', () => {
        const workspace = [
            '"overrides":',
            "  '@adguard/tsurlfilter': '6.0.3'",
            '',
        ].join('\n');
        const conflicts = findConflicts(workspace, bridged);
        expect(conflicts).toHaveLength(1);
        expect(conflicts[0]).toContain('@adguard/tsurlfilter');
    });

    it('reports no conflicts when the workspace has no overrides', () => {
        expect(findConflicts('minimumReleaseAge: 10080\n', bridged)).toEqual([]);
    });
});
