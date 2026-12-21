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

/* eslint-disable no-restricted-syntax, no-console */

import { promises as fs } from 'node:fs';
import path from 'node:path';

import { NetworkRule, NetworkRuleOption } from '@adguard/tsurlfilter';

import { ALLOWED_RULES } from './allowlist';
import {
    BADFILTER_MODIFIER_NAME,
    DangerousRulePriority,
    getDangerousReplaceRulePriority,
} from './replace-rules';

export { DangerousRulePriority };

/**
 * Config for scanner.
 */
const config = {
    searchTerms: [
        /createElement/,
        /setAttribute/,
        /\.src/,
        /eval/,
    ],
    includePatterns: [
        '#%#',
        '#@%#',
    ],
    excludePatterns: [
        '//scriptlet',
        '#%#var AG_abortInlineScript',
    ],
    fileExtension: '.txt',
    excludeFileName: 'optimized',
};

/**
 * Scan's result type.
 * List of potentially dangerous rules that match the criteria and the file they were found in.
 */
export type ScanResult = {
    /**
     * Path to the file where the rule was found.
     */
    file: string;
    /**
     * Rule text.
     */
    text: string;
    /**
     * Priority of a dangerous `$replace` rule. Undefined for script rules.
     */
    priority?: DangerousRulePriority;
};

/**
 * Function to check if a line matches the criteria for a potentially dangerous rule.
 *
 * @param rowLine Line to check.
 *
 * @returns True if the line matches the criteria, false otherwise.
 */
export function isMatchingCriteria(rowLine: string): boolean {
    const line = rowLine.trim();

    // ignore comments
    if (line.startsWith('!')) {
        return false;
    }

    const include = config.includePatterns.some((pattern) => line.includes(pattern));
    if (!include) {
        return false;
    }

    const exclude = config.excludePatterns.some((pattern) => line.includes(pattern));
    if (exclude) {
        return false;
    }

    return config.searchTerms.some((regex) => regex.test(line));
}

/**
 * Parses a `$badfilter` rule line.
 *
 * @param line Filter rule line.
 *
 * @returns Parsed network rule with the `$badfilter` modifier, or null.
 */
function parseBadfilterRule(line: string): NetworkRule | null {
    const trimmedLine = line.trim();
    if (
        !trimmedLine
        || trimmedLine.startsWith('!')
        || !trimmedLine.includes('$')
        || !trimmedLine.toLowerCase().includes(BADFILTER_MODIFIER_NAME)
    ) {
        return null;
    }

    try {
        const rule = new NetworkRule(trimmedLine);
        return rule.isOptionEnabled(NetworkRuleOption.Badfilter) ? rule : null;
    } catch {
        return null;
    }
}

/**
 * Checks whether a domain list entry is a regular expression.
 *
 * @param domain Domain list entry.
 *
 * @returns True when the entry is a regex pattern.
 */
function isRegexDomainEntry(domain: string): boolean {
    return domain.length > 1 && domain.startsWith('/') && domain.endsWith('/');
}

/**
 * Normalizes a domain list entry for comparison.
 *
 * @param domain Domain list entry.
 *
 * @returns Normalized entry.
 */
function normalizeDomainEntry(domain: string): string {
    return isRegexDomainEntry(domain) ? domain : domain.toLowerCase();
}

/**
 * Checks whether a target domain list entry is fully covered by a badfilter domain list entry.
 *
 * Domain modifiers match the listed domain and its subdomains. Trailing wildcard entries of a
 * target use the existing wildcard-to-wildcard coverage rules. Coverage of a plain target by a
 * wildcard badfilter is conservatively treated as incomplete because the scanner cannot reproduce
 * tsurlfilter's public suffix resolution exactly. Regex entries are treated as covered only by an
 * identical regex entry to stay conservative.
 *
 * @param targetDomain Target permitted domain entry.
 * @param badfilterDomain Badfilter permitted domain entry.
 *
 * @returns True when every domain matched by the target entry is also matched by the badfilter entry.
 */
function isDomainEntryCoveredBy(targetDomain: string, badfilterDomain: string): boolean {
    const target = normalizeDomainEntry(targetDomain);
    const badfilter = normalizeDomainEntry(badfilterDomain);
    if (target === badfilter) {
        return true;
    }
    if (isRegexDomainEntry(target) || isRegexDomainEntry(badfilter)) {
        return false;
    }

    if (target.endsWith('*')) {
        if (!badfilter.endsWith('*')) {
            return false;
        }
        if (badfilter === '*') {
            return true;
        }
        if (!target.endsWith('.*') || !badfilter.endsWith('.*')) {
            return false;
        }
        const targetPrefix = target.slice(0, -2);
        const badfilterPrefix = badfilter.slice(0, -2);
        return targetPrefix === badfilterPrefix || targetPrefix.endsWith(`.${badfilterPrefix}`);
    }

    if (badfilter.endsWith('*')) {
        return false;
    }

    return target.endsWith(`.${badfilter}`);
}

/**
 * Checks whether a `$badfilter` rule fully disables a target rule on all its domains.
 *
 * A badfilter without `$domain` covers every target domain. A badfilter with `$domain` cannot
 * disable a global target. When both rules have a domain modifier, every permitted target domain
 * must be covered by the badfilter domain list. Domain restrictions (`~domain`) are only negated by
 * tsurlfilter when the whole rule texts match, so in that case the domain modifiers are identical.
 *
 * @param badfilterRule Parsed `$badfilter` rule.
 * @param rule Target network rule.
 *
 * @returns True when the badfilter covers all domains of the target rule.
 */
function doesBadfilterFullyDisableRule(badfilterRule: NetworkRule, rule: NetworkRule): boolean {
    const badfilterPermitted = badfilterRule.getPermittedDomains();
    const badfilterRestricted = badfilterRule.getRestrictedDomains();
    const targetPermitted = rule.getPermittedDomains();
    const targetRestricted = rule.getRestrictedDomains();

    if (badfilterPermitted === null && badfilterRestricted === null) {
        return true;
    }

    if (targetRestricted !== null || badfilterRestricted !== null) {
        return true;
    }

    if (targetPermitted === null || badfilterPermitted === null) {
        return false;
    }

    return targetPermitted.every((targetDomain) => badfilterPermitted.some((badfilterDomain) => (
        isDomainEntryCoveredBy(targetDomain, badfilterDomain)
    )));
}

/**
 * Checks whether a scanned `$replace` rule is disabled by a `$badfilter` rule that covers all its domains.
 *
 * @param match Scan result to check.
 * @param badfilterRules Parsed `$badfilter` rules from the same filter file.
 *
 * @returns True when the rule is disabled by a `$badfilter` rule.
 */
function isDisabledByBadfilter(match: ScanResult, badfilterRules: NetworkRule[]): boolean {
    if (match.priority === undefined) {
        return false;
    }

    try {
        const rule = new NetworkRule(match.text);
        return badfilterRules.some((badfilterRule) => (
            badfilterRule.negatesBadfilter(rule)
            && doesBadfilterFullyDisableRule(badfilterRule, rule)
        ));
    } catch {
        return false;
    }
}

/**
 * Searches for potentially dangerous rules in a file.
 *
 * `$badfilter` rules from this file are applied only to the rules from the same file.
 *
 * @param filePath Path to the file to search in.
 *
 * @returns Promise with an array of matches.
 */
async function searchInFile(filePath: string): Promise<ScanResult[]> {
    const content = await fs.readFile(filePath, 'utf8');
    const lines = content.split(/[\r\n]+/);
    const matches: ScanResult[] = [];
    const badfilterRules: NetworkRule[] = [];

    lines.forEach((line) => {
        if (ALLOWED_RULES.has(line.trim())) {
            return;
        }

        const badfilterRule = parseBadfilterRule(line);
        if (badfilterRule) {
            badfilterRules.push(badfilterRule);
            return;
        }

        if (isMatchingCriteria(line)) {
            matches.push({
                file: filePath,
                text: line.trim(),
            });
            return;
        }

        const priority = getDangerousReplaceRulePriority(line);
        if (priority !== null) {
            matches.push({
                file: filePath,
                text: line.trim(),
                priority,
            });
        }
    });

    if (badfilterRules.length === 0) {
        return matches;
    }

    return matches.filter((match) => !isDisabledByBadfilter(match, badfilterRules));
}

/**
 * Recursively scans a directory for potentially dangerous rules and returns an array of matches.
 *
 * @param directory Directory to scan.
 *
 * @returns Promise with an array of matches.
 */
async function scanDirectory(directory: string): Promise<ScanResult[]> {
    const files = await fs.readdir(directory);
    let allMatches: ScanResult[] = [];

    for (const file of files) {
        const fullPath = path.join(directory, file);
        const stat = await fs.stat(fullPath);

        if (stat.isDirectory()) {
            const directoryMatches = await scanDirectory(fullPath);
            allMatches = allMatches.concat(directoryMatches);
        } else if (fullPath.endsWith(config.fileExtension) && !fullPath.includes(config.excludeFileName)) {
            const fileMatches = await searchInFile(fullPath);
            allMatches = allMatches.concat(fileMatches);
        }
    }

    return allMatches;
}

/**
 * Recursively scans a directory for potentially dangerous rules and returns an array of matches.
 *
 * @param directoryToScan Directory to scan.
 *
 * @returns Promise with an array of matches.
 */
export async function scanner(directoryToScan: string): Promise<ScanResult[]> {
    let result: ScanResult[] = [];
    try {
        console.log(`Scanning directory: ${directoryToScan}`);
        result = await scanDirectory(directoryToScan);
    } catch (error) {
        console.error('Error scanning directory:', error);
    }
    return result;
}
