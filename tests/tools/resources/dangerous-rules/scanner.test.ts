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

import {
    mkdtemp,
    rm,
    writeFile,
} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import {
    beforeEach,
    describe,
    test,
    expect,
    vi,
} from 'vitest';

import * as scannerModule from '../../../../tools/resources/dangerous-rules/scanner';
import {
    DangerousRulePriority,
    isMatchingCriteria,
    scanner,
} from '../../../../tools/resources/dangerous-rules/scanner';
import { findDangerousRules } from '../../../../tools/resources/dangerous-rules';

const { checkRuleSafetyMock } = vi.hoisted(() => ({
    checkRuleSafetyMock: vi.fn(),
}));

vi.mock('../../../../tools/resources/dangerous-rules/safety-checker', () => ({
    // eslint-disable-next-line @typescript-eslint/no-extraneous-class
    SafetyChecker: class {
        // eslint-disable-next-line class-methods-use-this
        async checkRuleSafety(ruleText: string) {
            return checkRuleSafetyMock(ruleText);
        }
    },
}));

/**
 * Writes a filter rule to a temporary file and scans it.
 *
 * @param rule Filter rule to scan.
 *
 * @returns Scanner findings for the rule.
 */
const scanRule = async (rule: string): Promise<scannerModule.ScanResult[]> => {
    const directory = await mkdtemp(path.join(os.tmpdir(), 'dangerous-rules-'));
    try {
        await writeFile(path.join(directory, 'filter.txt'), rule);
        return await scanner(directory);
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
};

describe('scanner', () => {
    describe('isMatchingCriteria', () => {
        test('should match a line with createElement and inclusion pattern', () => {
            const line = 'document.createElement("#%# filter rule")';
            expect(isMatchingCriteria(line)).toBe(true);
        });

        test('should not match a line without inclusion pattern', () => {
            const line = 'document.createElement("div")';
            expect(isMatchingCriteria(line)).toBe(false);
        });

        test('should not match a line with exclusion pattern', () => {
            const line = '//scriptlet document.createElement("div")';
            expect(isMatchingCriteria(line)).toBe(false);
        });

        test('should match a line with setAttribute and inclusion pattern', () => {
            const line = 'element.setAttribute("#@%# filter rule", "value")';
            expect(isMatchingCriteria(line)).toBe(true);
        });

        test('should match a line with location.assign and inclusion pattern', () => {
            const line = 'example.org#%#window.setTimeout(function(){location.assign(a)}, 0)';
            expect(isMatchingCriteria(line)).toBe(true);
        });

        test('should match a line with location.replace and inclusion pattern', () => {
            const line = 'example.org#%#!function(){location.replace(a)}();';
            expect(isMatchingCriteria(line)).toBe(true);
        });

        test('should not match a line with location.assign without inclusion pattern', () => {
            const line = 'example.org$script=location.assign(a)';
            expect(isMatchingCriteria(line)).toBe(false);
        });
    });

    describe('script redirect rules', () => {
        test.each([
            {
                name: 'wp.pl',
                rule: 'wp.pl#%#!function(){if(decodeURIComponent(location.href)'
                    + '.startsWith("https://www.wp.pl/?s=https://"))try{var a=(new URL(window.location.href))'
                    + '.searchParams.get("s");location.replace(a)}catch(b){}}();',
            },
            {
                name: 'ouo.io',
                rule: 'ouo.io#%#(()=>{if(location.href.includes("?s=http")){const a=location.href'
                    + '.split("?s=").slice(1);try{location.assign(decodeURIComponent(a))}catch(a){}}})();',
            },
            {
                name: 'vojkuhdtv.com',
                rule: 'vojkuhdtv.com#%#(()=>{if(!location.href.includes("/player.php?url="))return;'
                    + 'const a=new URLSearchParams(location.search).get("url");a&&location.assign(a)})();',
            },
            {
                name: 'hh3dhay.com',
                rule: 'hh3dhay.com#%#(()=>{if(location.href.includes("/embed/?link=")){'
                    + 'const i=new URL(location.href).searchParams.get("link");if(i)try{location.assign(i)}'
                    + 'catch(i){}}})();',
            },
        ])('should flag the AG-64120 script redirect rule ($name)', async ({ rule }) => {
            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
            });
            expect(results[0]?.priority).toBeUndefined();
        });

        test('should pass a protocol-checking redirect rule to TokenGuard', async () => {
            const rule = 'wp.pl#%#!function(){if(decodeURIComponent(location.href)'
                + '.startsWith("https://www.wp.pl/?s=https://"))try{var a=(new URL(window.location.href))'
                + '.searchParams.get("s");if(/^https?:\\/\\//i.test(a))location.replace(a)}catch(b){}}();';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]?.text).toBe(rule);
        });
    });

    describe('$replace rules', () => {
        test('should flag the AG-63894 rule with highest priority', async () => {
            const ticketRule = [
                String.raw`hentai-id.tv$replace=`,
                String.raw`/http:\/\/[\s\S]*s=http:\/\/www.hentai-id.tv\//http:\/\/www.hentai-id.tv\//`,
                ',~third-party,~stylesheet,~script,~xmlhttprequest,important',
            ].join('');

            const results = await scanRule(ticketRule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: ticketRule,
                priority: DangerousRulePriority.Highest,
            });
        });

        test('should not flag a host-anchored $replace rule', async () => {
            const results = await scanRule('||example.org^$replace=/foo/bar/');

            expect(results).toEqual([]);
        });

        test('should not flag a host-anchored $replace rule with a concrete domain', async () => {
            const results = await scanRule('||example.com^$replace=/foo/bar/');

            expect(results).toEqual([]);
        });

        test.each([
            {
                name: 'thothd',
                rule: '||thothd.*^$replace=/(protect_block:[\\s\\S]*?\')'
                    + '[\\s\\S]*?\'/\\$1\'/,document',
            },
            {
                name: 'kinox',
                rule: '||kinox.$document,replace=/<script type="text\\/javascript">'
                    + '\\(function\\(\\) \\{function prgcum[^\\n]+<\\/script>//',
            },
            {
                name: 'p7s1 prosieben',
                rule: 'config.player.p7s1.io/prosieben-de.js$replace=/"adScheduler":'
                    + '\\{"cobra":\\{"advertiser":"[\\s\\S]*?_[\\s\\S]*?"/'
                    + '"adScheduler":\\{"cobra":\\{"advertiser":"x"/,important',
            },
            {
                name: 'p7s1 sat1',
                rule: 'config.player.p7s1.io/sat1-de.js$replace=/"adScheduler":'
                    + '\\{"cobra":\\{"advertiser":"[\\s\\S]*?_[\\s\\S]*?"/'
                    + '"adScheduler":\\{"cobra":\\{"advertiser":"x"/,important',
            },
        ])('should not flag an allowlisted $replace rule ($name)', async ({ rule }) => {
            const results = await scanRule(rule);

            expect(results).toEqual([]);
        });

        test('should not flag a host-anchored $replace rule with a wildcard TLD and concrete label', async () => {
            const results = await scanRule('||yandex.*^$replace=/foo/bar/');

            expect(results).toEqual([]);
        });

        test.each([
            '||www.*^$replace=/foo/bar/',
            '||m.*^$replace=/foo/bar/',
            '||mobile.*^$replace=/foo/bar/',
            '||wap.*^$replace=/foo/bar/',
            '||web.*^$replace=/foo/bar/',
            '||app.*^$replace=/foo/bar/',
            '||api.*^$replace=/foo/bar/',
            '||com.*^$replace=/foo/bar/',
            '||example.*^$replace=/foo/bar/',
            '||foo.*^$replace=/foo/bar/',
            '||mail.*^$replace=/foo/bar/',
            '||cdn.*^$replace=/foo/bar/',
            '||img.*^$replace=/foo/bar/',
            '||static.*^$replace=/foo/bar/',
            '||www.mobile.*^$replace=/foo/bar/',
            '||www.app.*^$replace=/foo/bar/',
            '||www.api.*^$replace=/foo/bar/',
            '||www.web.*^$replace=/foo/bar/',
            '||m.web.*^$replace=/foo/bar/',
            '||www.*.com^$replace=/foo/bar/',
            '||mail.*.com^$replace=/foo/bar/',
        ])('should flag a wildcard TLD host anchor without enough concrete labels: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test.each([
            '||*.example.com^$replace=/foo/bar/',
            '||*.example.newtld^$replace=/foo/bar/',
            '||sub.example.*^$replace=/foo/bar/',
            '||www.example.*^$replace=/foo/bar/',
            '||example.com.*^$replace=/foo/bar/',
            '||www.*.example.com^$replace=/foo/bar/',
            '||sub.*.example.com^$replace=/foo/bar/',
            '||expressen.se*^$replace=/foo/bar/',
            '||expressen.se*/video$replace=/foo/bar/',
            '||EXAMPLE.COM^$replace=/foo/bar/',
            '||example.unknown^$replace=/foo/bar/',
            '||пример.рф^$replace=/foo/bar/',
            '||ПРИМЕР.РФ^$replace=/foo/bar/',
            '||xn--e1afmkfd.xn--p1ai^$replace=/foo/bar/',
            '||1.2.3.4^$replace=/foo/bar/',
            '||example.com.^$replace=/foo/bar/',
            '||localhost^$replace=/foo/bar/',
        ])('should not flag a scoped host anchor: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toEqual([]);
        });

        test('should flag a host anchor with a partial wildcard label', async () => {
            const rule = '||*a^$replace=/foo/bar/';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should flag a host anchor with a partial wildcard in a host label', async () => {
            const rule = '||foo*.com^$replace=/foo/bar/';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test.each([
            '||*com^$replace=/foo/bar/',
            '||www.se*^$replace=/foo/bar/',
            '||m.de*^$replace=/foo/bar/',
            '||www.github.io*^$replace=/foo/bar/',
            '||github.io*^$replace=/foo/bar/',
            '||blogspot.com*^$replace=/foo/bar/',
            '||herokuapp.com*^$replace=/foo/bar/',
            '||www.app*^$replace=/foo/bar/',
            '||www.com*^$replace=/foo/bar/',
            '||www.*com^$replace=/foo/bar/',
            '||mail.*com^$replace=/foo/bar/',
            '||expressen.*.se*^$replace=/foo/bar/',
            '||www.*.se*^$replace=/foo/bar/',
        ])('should flag a host anchor with an ambiguous or narrow wildcard scope: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test.each([
            '||*.com^$replace=/foo/bar/',
            '||*.COM^$replace=/foo/bar/',
            '||*.co.uk^$replace=/foo/bar/',
            '||com^$replace=/foo/bar/',
            '||com.^$replace=/foo/bar/',
            '||*.github.io^$replace=/foo/bar/',
            '||*.blogspot.com^$replace=/foo/bar/',
            '||*.herokuapp.com^$replace=/foo/bar/',
            '||*.newtld^$replace=/foo/bar/',
            '||*.invalidtld^$replace=/foo/bar/',
            '||*.localhost^$replace=/foo/bar/',
            '||newtld^$replace=/foo/bar/',
            '||*a.newtld^$replace=/foo/bar/',
            'example.org$replace=/foo/bar/,domain=com',
            'example.org$replace=/foo/bar/,domain=newtld',
            'example.org$replace=/foo/bar/,domain=*.COM',
            'example.org$replace=/foo/bar/,domain=*.github.io',
            'example.org$replace=/foo/bar/,domain=*.blogspot.com',
            'example.org$replace=/foo/bar/,domain=*.herokuapp.com',
            'example.org$replace=/foo/bar/,domain=*.newtld',
            'example.org$replace=/foo/bar/,domain=*.unknown',
        ])('should flag a public-suffix-only scope: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should not flag a $replace rule with a domain modifier', async () => {
            const results = await scanRule('example.org$replace=/foo/bar/,domain=example.com');

            expect(results).toEqual([]);
        });

        test.each([
            String.raw`example.org$replace=/foo/bar/,domain=/^[a-z]+\.com$/`,
            String.raw`example.org$replace=/foo/bar/,domain=/[a-z0-9]+\.(com|org)/`,
            'example.org$replace=/foo/bar/,domain=/foo/|example.com',
            'example.org$replace=/foo/bar/,domain=*|example.com',
            'example.org$replace=/foo/bar/,domain=www.*',
            'example.org$replace=/foo/bar/,domain=com.*',
            'example.org$replace=/foo/bar/,domain=example.*',
            'example.org$replace=/foo/bar/,domain=foo.*',
            'example.org$replace=/foo/bar/,domain=www.mobile.*',
            'example.org$replace=/foo/bar/,domain=www.app.*',
            'example.org$replace=/foo/bar/,domain=www.api.*',
            'example.org$replace=/foo/bar/,domain=www.web.*',
            'example.org$replace=/foo/bar/,domain=m.web.*',
            'example.org$replace=/foo/bar/,domain=www.se*',
            'example.org$replace=/foo/bar/,domain=m.de*',
            'example.org$replace=/foo/bar/,domain=www.github.io*',
            'example.org$replace=/foo/bar/,domain=github.io*',
            'example.org$replace=/foo/bar/,domain=www.app*',
            'example.org$replace=/foo/bar/,domain=expressen.*.se*',
            'example.org$replace=/foo/bar/,domain=www.*.com',
            'example.org$replace=/foo/bar/,domain=mail.*.com',
            'example.org$replace=/foo/bar/,domain=mail.*com',
        ])('should flag a rule with a non-concrete domain modifier: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test.each([
            'example.org$replace=/<div>//,domain=example.com,domain=*',
            'example.org$replace=/<div>//,domain=example.com,domain=~foo.com',
        ])('should flag a rule when the last domain modifier is not a concrete restriction: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Highest,
            });
        });

        test('should not flag a rule when the last domain modifier is a concrete restriction', async () => {
            const results = await scanRule('example.org$replace=/foo/bar/,domain=*,domain=example.com');

            expect(results).toEqual([]);
        });

        test('should not flag a rule with a scoped wildcard domain under an unknown suffix', async () => {
            const results = await scanRule('example.org$replace=/foo/bar/,domain=*.example.newtld');

            expect(results).toEqual([]);
        });

        test('should flag a rule with a wildcard-only domain modifier', async () => {
            const rule = 'example.org$replace=/foo/bar/,domain=*';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should flag a rule with a wildcard TLD domain modifier', async () => {
            const rule = 'example.org$replace=/foo/bar/,domain=*.com';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should flag a rule with a multi-label public suffix domain modifier', async () => {
            const rule = 'example.org$replace=/foo/bar/,domain=*.co.uk';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test.each([
            'example.org$replace=/foo/bar/,domain=sub.example.*',
            'example.org$replace=/foo/bar/,domain=www.example.*',
            'example.org$replace=/foo/bar/,domain=example.com.*',
            'example.org$replace=/foo/bar/,domain=yandex.*',
            'example.org$replace=/foo/bar/,domain=*.example.com',
            'example.org$replace=/foo/bar/,domain=www.*.example.com',
            'example.org$replace=/foo/bar/,domain=expressen.se*',
        ])('should not flag a rule with a scoped wildcard domain: %s', async (rule) => {
            const results = await scanRule(rule);

            expect(results).toEqual([]);
        });

        test('should flag an unanchored $replace rule without markup removal with normal priority', async () => {
            const rule = 'example.org$replace=/foo/bar/';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should flag an unanchored $replace rule that removes markup characters', async () => {
            const rule = 'example.org$replace=/<div>//';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Highest,
            });
        });

        test('should flag a wildcard host anchor rule as unanchored', async () => {
            const rule = '||*$replace=/foo/bar/';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should flag a rule with only negated domains as unconstrained', async () => {
            const rule = 'example.org$replace=/foo/bar/,domain=~foo.com';

            const results = await scanRule(rule);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });

        test('should not flag an allowlist $replace rule', async () => {
            const results = await scanRule('@@example.org$replace=/foo/bar/');

            expect(results).toEqual([]);
        });

        test('should not flag a $replace rule disabled by $badfilter', async () => {
            const rule = 'example.org$replace=/foo/bar/';
            const badfilterRule = `${rule},badfilter`;

            expect(await scanRule(rule)).toHaveLength(1);

            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toEqual([]);
        });

        test('should not flag a domain-scoped $replace rule disabled by an unscoped $badfilter', async () => {
            const rule = 'example.org$replace=/foo/bar/,domain=example.org|com';
            const badfilterRule = 'example.org$replace=/foo/bar/,badfilter';

            expect(await scanRule(rule)).toHaveLength(1);

            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toEqual([]);
        });

        test('should not flag a $replace rule when a $badfilter domain covers all target domains', async () => {
            const rule = 'example.org$replace=/foo/bar/,domain=example.org|example.com|com';
            const badfilterRule = 'example.org$replace=/foo/bar/,'
                + 'domain=example.org|example.com|example.net|com,badfilter';

            expect(await scanRule(rule)).toHaveLength(1);

            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toEqual([]);
        });

        test('should flag a $replace rule when a domain-scoped $badfilter targets a global rule', async () => {
            const rule = 'example.org$replace=/<div>//';
            const badfilterRule = `${rule},domain=example.com,badfilter`;

            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Highest,
            });
        });

        test('should flag a $replace rule when a $badfilter domain covers only part of target domains', async () => {
            const rule = 'example.org$replace=/<div>//,domain=example.*|example.org';
            const badfilterRule = 'example.org$replace=/<div>//,domain=example.org,badfilter';

            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Highest,
            });
        });

        test.each([
            {
                name: 'PSL mismatch with wildcard badfilter',
                rule: 'example.org$replace=/<div>//,domain=foo.blogspot.ae|com',
                badfilterRule: 'example.org$replace=/<div>//,domain=foo.*|com,badfilter',
                priority: DangerousRulePriority.Highest,
            },
            {
                name: 'IP target entry with wildcard badfilter',
                rule: 'example.org$replace=/foo/bar/,domain=1.2.3.4|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=com|*,badfilter',
                priority: DangerousRulePriority.Normal,
            },
            {
                name: 'plain target with wildcard badfilter',
                rule: 'example.org$replace=/foo/bar/,domain=example.co.uk|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=example.*|com,badfilter',
                priority: DangerousRulePriority.Normal,
            },
            {
                name: 'different regex entries',
                rule: String.raw`example.org$replace=/foo/bar/,domain=/^example\.com$/|com`,
                badfilterRule: String.raw`example.org$replace=/foo/bar/,domain=/^example\.org$/|com,badfilter`,
                priority: DangerousRulePriority.Normal,
            },
            {
                name: 'mismatched restricted domains',
                rule: 'example.org$replace=/foo/bar/,domain=~example.com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=~example.org,badfilter',
                priority: DangerousRulePriority.Normal,
            },
        ])('should flag a $replace rule when $badfilter domain coverage is incomplete ($name)', async ({
            rule,
            badfilterRule,
            priority,
        }) => {
            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority,
            });
        });

        test.each([
            {
                name: 'exact domain',
                rule: 'example.org$replace=/foo/bar/,domain=example.com|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=example.com|com,badfilter',
            },
            {
                name: 'case-normalized domain',
                rule: 'example.org$replace=/foo/bar/,domain=Example.COM|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=example.com|com,badfilter',
            },
            {
                name: 'plain parent domain',
                rule: 'example.org$replace=/foo/bar/,domain=sub.example.com|example.com|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=example.com|com,badfilter',
            },
            {
                name: 'wildcard target covered by *',
                rule: 'example.org$replace=/foo/bar/,domain=example.*|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=*|com,badfilter',
            },
            {
                name: 'wildcard target covered by parent wildcard',
                rule: 'example.org$replace=/foo/bar/,domain=sub.example.*|com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=example.*|com,badfilter',
            },
            {
                name: 'identical regex entries',
                rule: String.raw`example.org$replace=/foo/bar/,domain=/^example\.com$/`,
                badfilterRule: String.raw`example.org$replace=/foo/bar/,domain=/^example\.com$/,badfilter`,
            },
            {
                name: 'identical restricted domains',
                rule: 'example.org$replace=/foo/bar/,domain=~example.com',
                badfilterRule: 'example.org$replace=/foo/bar/,domain=~example.com,badfilter',
            },
        ])('should not flag a $replace rule when $badfilter domain coverage is complete ($name)', async ({
            rule,
            badfilterRule,
        }) => {
            expect(await scanRule(rule)).toHaveLength(1);

            const results = await scanRule(`${rule}\n${badfilterRule}`);

            expect(results).toEqual([]);
        });

        test('should not flag a $badfilter $replace rule itself', async () => {
            const results = await scanRule('example.org$replace=/foo/bar/,badfilter');

            expect(results).toEqual([]);
        });

        test('should flag a $replace rule when $badfilter is in another file', async () => {
            const rule = 'example.org$replace=/foo/bar/';
            const directory = await mkdtemp(path.join(os.tmpdir(), 'dangerous-rules-'));
            try {
                await writeFile(path.join(directory, 'target.txt'), rule);
                await writeFile(path.join(directory, 'badfilter.txt'), `${rule},badfilter`);

                const results = await scanner(directory);

                expect(results).toHaveLength(1);
                expect(results[0]).toMatchObject({
                    text: rule,
                    priority: DangerousRulePriority.Normal,
                });
            } finally {
                await rm(directory, { recursive: true, force: true });
            }
        });

        test('should flag a $replace rule when another rule is badfiltered', async () => {
            const rule = 'example.org$replace=/foo/bar/';

            const results = await scanRule(`${rule}\nexample.net$replace=/foo/bar/,badfilter`);

            expect(results).toHaveLength(1);
            expect(results[0]).toMatchObject({
                text: rule,
                priority: DangerousRulePriority.Normal,
            });
        });
    });
});

describe('findDangerousRules – isMV3 parameter', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        checkRuleSafetyMock.mockResolvedValue({ rule: '', type: 'not dangerous', reason: 'mock' });
    });

    test('when isMV3 is true, scanner is called only for directories ending with -mv3', async () => {
        const scannerSpy = vi
            .spyOn(scannerModule, 'scanner')
            .mockResolvedValue([]);

        await findDangerousRules('fake-api-key', true);

        const calledPaths = scannerSpy.mock.calls.map(([dir]) => path.basename(dir));
        expect(calledPaths.every((name) => name.endsWith('-mv3'))).toBe(true);
        expect(calledPaths).not.toContain('firefox');
        expect(calledPaths).not.toContain('chromium');
        expect(calledPaths).not.toContain('edge');
        expect(calledPaths).not.toContain('opera');

        scannerSpy.mockRestore();
    });

    test('when isMV3 is false, scanner is called once for the full filters path', async () => {
        const scannerSpy = vi
            .spyOn(scannerModule, 'scanner')
            .mockResolvedValue([]);

        await findDangerousRules('fake-api-key', false);

        expect(scannerSpy).toHaveBeenCalledTimes(1);
        expect(path.basename(scannerSpy.mock.calls[0]![0])).toBe('filters');

        scannerSpy.mockRestore();
    });

    test('when isMV3 is omitted, scanner is called once for the full filters path', async () => {
        const scannerSpy = vi
            .spyOn(scannerModule, 'scanner')
            .mockResolvedValue([]);

        await findDangerousRules('fake-api-key');

        expect(scannerSpy).toHaveBeenCalledTimes(1);
        expect(path.basename(scannerSpy.mock.calls[0]![0])).toBe('filters');

        scannerSpy.mockRestore();
    });

    test('passes $replace candidates to the safety checker', async () => {
        const rule = 'example.org$replace=/<div>//';
        const scannerSpy = vi
            .spyOn(scannerModule, 'scanner')
            .mockResolvedValue([{
                file: 'filters/test.txt',
                text: rule,
                priority: DangerousRulePriority.Highest,
            }]);

        await findDangerousRules('fake-api-key');

        expect(checkRuleSafetyMock).toHaveBeenCalledWith(rule);
        scannerSpy.mockRestore();
    });

    test('throws when safety checker marks a $replace rule dangerous', async () => {
        const rule = 'example.org$replace=/<div>//';
        checkRuleSafetyMock.mockResolvedValue({
            rule,
            type: 'dangerous',
            reason: 'mock dangerous',
        });
        const scannerSpy = vi
            .spyOn(scannerModule, 'scanner')
            .mockResolvedValue([{
                file: 'filters/test.txt',
                text: rule,
                priority: DangerousRulePriority.Highest,
            }]);

        await expect(findDangerousRules('fake-api-key')).rejects.toThrow('Found dangerous rules');

        scannerSpy.mockRestore();
    });

    test('reports all files for the same dangerous $replace rule', async () => {
        const rule = 'example.org$replace=/<div>//';
        const files = ['filters/first.txt', 'filters/second.txt'];
        checkRuleSafetyMock.mockResolvedValue({
            rule,
            type: 'dangerous',
            reason: 'mock dangerous',
        });
        const scannerSpy = vi
            .spyOn(scannerModule, 'scanner')
            .mockResolvedValue(files.map((file) => ({
                file,
                text: rule,
                priority: DangerousRulePriority.Highest,
            })));
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        let thrownError: unknown;
        try {
            await findDangerousRules('fake-api-key');
        } catch (error) {
            thrownError = error;
        }

        expect(thrownError).toBeInstanceOf(Error);
        const message = (thrownError as Error).message;
        expect(message).toContain('Found dangerous rules');
        expect(message).toContain(files[0]!);
        expect(message).toContain(files[1]!);
        expect(checkRuleSafetyMock).toHaveBeenCalledTimes(1);
        const logged = logSpy.mock.calls.map((args) => JSON.stringify(args)).join('\n');
        expect(logged).toContain(files[0]!);
        expect(logged).toContain(files[1]!);

        logSpy.mockRestore();
        scannerSpy.mockRestore();
    });
});
