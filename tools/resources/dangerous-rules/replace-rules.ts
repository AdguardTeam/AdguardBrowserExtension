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

import { parse } from 'tldts';

import {
    type Modifier,
    NetworkRuleType,
    RuleCategory,
} from '@adguard/agtree';
import { DomainListParser, RuleParser } from '@adguard/agtree/parser';
import { splitByDelimiterWithEscapeCharacter } from '@adguard/tsurlfilter';

/**
 * Priority of a dangerous rule found by the scanner.
 */
export enum DangerousRulePriority {
    /**
     * The rule matches a broad scope and deserves review.
     */
    Normal = 'normal',
    /**
     * The rule can rewrite HTML markup characters or uses a greedy wildcard.
     */
    Highest = 'highest',
}

/**
 * Replacement rule modifier name.
 */
const REPLACE_MODIFIER_NAME = 'replace';

/**
 * Domain modifier name.
 */
const DOMAIN_MODIFIER_NAME = 'domain';

/**
 * Badfilter modifier name.
 */
export const BADFILTER_MODIFIER_NAME = 'badfilter';

/**
 * Host anchor prefix used by AdGuard network rules.
 */
const HOST_ANCHOR_PREFIX = '||';

/**
 * Characters that terminate the hostname part of a network rule pattern.
 */
const HOSTNAME_DELIMITERS = ['^', '/', '|', '?', '#'];

/**
 * Matches a domain label that contains a real hostname character.
 */
const REAL_HOSTNAME_CHARACTER_PATTERN = /[\p{L}\p{N}]/u;

/**
 * Matches a domain label that contains only wildcards.
 */
const WILDCARD_ONLY_LABEL_PATTERN = /^\*+$/;

/**
 * Loopback hostname that stays a concrete host despite the unrecognized suffix fallback.
 */
const LOCAL_HOSTNAME = 'localhost';

/**
 * Labels allowed as the only concrete label in a trailing wildcard-TLD host like `||yandex.*`.
 * They are also brand labels that tldts reports as ICANN TLDs.
 */
const CONCRETE_WILDCARD_TLD_LABELS = new Set(['yandex']);

/**
 * Subdomain labels shared by many unrelated sites.
 * A wildcard scope needs at least one distinctive label outside this set and public suffixes.
 */
const SHARED_SUBDOMAIN_LABELS = new Set(['www', 'm', 'mobile', 'wap', 'web', 'app', 'api']);

/**
 * Characters that can break HTML markup when a replacement removes or rewrites them.
 */
const MARKUP_CHARACTERS = ['"', '<', '>'];

/**
 * Matches a greedy wildcard that spans any character, including markup characters.
 */
const GREEDY_ANY_CHARACTER_PATTERN = /\[(?:\\s\\S|\\S\\s)\][*+](?!\?)/;

/**
 * Parsed parts of a `$replace` modifier value.
 */
type ParsedReplaceValue = {
    /**
     * Regular expression source.
     */
    pattern: string;
    /**
     * Replacement string.
     */
    replacement: string;
};

/**
 * Parses a `$replace` modifier value in `/regex/replacement/flags` format.
 *
 * @param rawValue Raw modifier value.
 *
 * @returns Parsed regex and replacement, or null when the value is empty.
 */
function parseReplaceValue(rawValue: string): ParsedReplaceValue | null {
    if (!rawValue) {
        return null;
    }

    const parts = splitByDelimiterWithEscapeCharacter(rawValue, '/', '\\', true, false);

    return {
        pattern: parts[0] ?? '',
        replacement: parts[1] ?? '',
    };
}

/**
 * Checks whether a regex or replacement touches HTML markup characters.
 *
 * @param value Regex source or replacement string.
 *
 * @returns True when the value contains a quote or an angle bracket.
 */
function containsMarkupCharacter(value: string): boolean {
    return MARKUP_CHARACTERS.some((character) => value.includes(character));
}

/**
 * Determines the priority of an unsafe `$replace` rule.
 *
 * @param replaceValue Raw `$replace` modifier value.
 *
 * @returns Priority of the rule.
 */
function getReplaceRulePriority(replaceValue: string): DangerousRulePriority {
    const parsed = parseReplaceValue(replaceValue);
    if (!parsed) {
        return DangerousRulePriority.Normal;
    }

    const removesMarkupCharacters = containsMarkupCharacter(parsed.pattern)
        || containsMarkupCharacter(parsed.replacement);
    const usesGreedyWildcard = GREEDY_ANY_CHARACTER_PATTERN.test(parsed.pattern);

    if (removesMarkupCharacters || usesGreedyWildcard) {
        return DangerousRulePriority.Highest;
    }

    return DangerousRulePriority.Normal;
}

/**
 * Extracts the hostname part from a network rule pattern.
 *
 * @param pattern Network rule pattern.
 *
 * @returns Hostname part, or null when the pattern does not start with a host anchor.
 */
function extractPatternHostname(pattern: string): string | null {
    if (!pattern.startsWith(HOST_ANCHOR_PREFIX)) {
        return null;
    }

    let hostnameEnd = pattern.length;
    for (const delimiter of HOSTNAME_DELIMITERS) {
        const delimiterIndex = pattern.indexOf(delimiter, HOST_ANCHOR_PREFIX.length);
        if (delimiterIndex !== -1 && delimiterIndex < hostnameEnd) {
            hostnameEnd = delimiterIndex;
        }
    }

    return pattern.slice(HOST_ANCHOR_PREFIX.length, hostnameEnd);
}

/**
 * Checks whether a host label is a public suffix or a private suffix recognized by tldts.
 *
 * @param label Host label.
 *
 * @returns True when tldts reports the label as a public suffix.
 */
function isPublicSuffixLabel(label: string): boolean {
    if (CONCRETE_WILDCARD_TLD_LABELS.has(label)) {
        return false;
    }

    const parsed = parse(label, { allowPrivateDomains: true });
    return Boolean(parsed.publicSuffix) && Boolean(parsed.isIcann || parsed.isPrivate);
}

/**
 * Finds the index of the last label that contains a wildcard.
 *
 * @param labels Host labels.
 *
 * @returns Index of the last wildcard label, or -1 when there are no wildcard labels.
 */
function findLastWildcardLabelIndex(labels: string[]): number {
    for (let index = labels.length - 1; index >= 0; index -= 1) {
        if (labels[index]!.includes('*')) {
            return index;
        }
    }
    return -1;
}

/**
 * Checks whether a hostname or domain pattern has at least one concrete host label.
 *
 * Literal hosts are scoped when a concrete label remains outside the public suffix.
 * Wildcard hosts are candidates by default and are scoped only by explicit rules:
 * - A trailing wildcard TLD requires at least two literal labels and a distinctive
 *   label that is neither a public suffix nor a shared subdomain prefix.
 *   `yandex.*` is an explicit single-label exception.
 * - A trailing partial wildcard in the final label is normalized and parsed together
 *   with the host, then needs a distinctive label outside the suffix. Leading or
 *   internal wildcards and earlier wildcard labels keep the host a candidate.
 * - A wildcard in a non-final label requires a distinctive label after the last
 *   wildcard, so `*.example.com` is scoped while `www.*.com` is a candidate.
 * An unrecognized final label is treated as a suffix, both for multi-label hosts
 * such as `*.newtld` and for single-label hosts such as `newtld`. The single-label
 * `localhost` host is an explicit exception and stays concrete.
 *
 * @param host Hostname or domain pattern.
 *
 * @returns True when the pattern has at least one concrete host label.
 */
function hasConcreteHostLabel(host: string): boolean {
    const labels = host.trim().toLowerCase().split('.').filter((label) => label !== '');
    if (labels.length === 0) {
        return false;
    }

    const isConcreteLabel = (label: string): boolean => (
        !label.includes('*') && REAL_HOSTNAME_CHARACTER_PATTERN.test(label)
    );
    const isDistinctiveLabel = (label: string): boolean => (
        isConcreteLabel(label)
        && !SHARED_SUBDOMAIN_LABELS.has(label)
        && !isPublicSuffixLabel(label)
    );

    const lastLabel = labels[labels.length - 1]!;
    if (WILDCARD_ONLY_LABEL_PATTERN.test(lastLabel)) {
        const prefixLabels = labels.slice(0, -1);
        if (prefixLabels.length === 1 && CONCRETE_WILDCARD_TLD_LABELS.has(prefixLabels[0]!)) {
            return true;
        }
        if (prefixLabels.length < 2 || prefixLabels.some((label) => !isConcreteLabel(label))) {
            return false;
        }
        return prefixLabels.some(isDistinctiveLabel);
    }

    if (lastLabel.includes('*')) {
        const prefixLabels = labels.slice(0, -1);
        if (prefixLabels.some((label) => !isConcreteLabel(label))) {
            return false;
        }

        const normalizedLastLabel = lastLabel.replace(/\*/g, '');
        if (!REAL_HOSTNAME_CHARACTER_PATTERN.test(normalizedLastLabel)) {
            return false;
        }

        const normalizedLabels = [...prefixLabels, normalizedLastLabel];
        const parsedNormalizedHost = parse(
            normalizedLabels.join('.'),
            { allowPrivateDomains: true },
        );
        const suffixLabelCount = parsedNormalizedHost.publicSuffix
            && (parsedNormalizedHost.isIcann || parsedNormalizedHost.isPrivate)
            ? parsedNormalizedHost.publicSuffix.split('.').length
            : 1;
        const scopeLabels = normalizedLabels.slice(
            0,
            normalizedLabels.length - suffixLabelCount,
        );

        return lastLabel.indexOf('*') === lastLabel.length - 1
            && scopeLabels.some(isDistinctiveLabel);
    }

    const hostWithoutWildcardLabels = labels
        .filter((label) => !label.includes('*'))
        .join('.');
    if (!hostWithoutWildcardLabels) {
        return false;
    }

    const parsed = parse(hostWithoutWildcardLabels, { allowPrivateDomains: true });
    let suffixLabelCount = 0;
    if (parsed.publicSuffix && (parsed.isIcann || parsed.isPrivate)) {
        suffixLabelCount = parsed.publicSuffix.split('.').length;
    } else if (!(labels.length === 1 && hostWithoutWildcardLabels === LOCAL_HOSTNAME)) {
        // Treat an unrecognized final label as a suffix, so `*.newtld` and `newtld` are not concrete.
        suffixLabelCount = 1;
    }

    const lastWildcardIndex = findLastWildcardLabelIndex(labels);
    if (lastWildcardIndex !== -1) {
        // After a non-final wildcard there must be a distinctive non-suffix label.
        const trailingLabels = labels.slice(
            lastWildcardIndex + 1,
            labels.length - suffixLabelCount,
        );
        return trailingLabels.some(isDistinctiveLabel);
    }

    const concreteLabels = labels.slice(0, labels.length - suffixLabelCount);

    return concreteLabels.some(isConcreteLabel);
}

/**
 * Checks whether a network rule pattern contains a real host after the `||` anchor.
 *
 * @param pattern Network rule pattern.
 *
 * @returns True when the pattern has a host anchor with at least one concrete host label.
 */
function hasRealHostAnchor(pattern: string): boolean {
    const hostname = extractPatternHostname(pattern);
    if (!hostname) {
        return false;
    }

    return hasConcreteHostLabel(hostname);
}

/**
 * Checks whether a domain list entry is a regular expression.
 *
 * @param value Domain list entry value.
 *
 * @returns True when the value is a regex pattern.
 */
function isRegexDomainValue(value: string): boolean {
    return value.length > 1 && value.startsWith('/') && value.endsWith('/');
}

/**
 * Checks whether a domain modifier restricts the rule only to concrete positive domains.
 *
 * Regex domain values are treated as non-concrete. Every positive domain must be
 * concretely scoped, so a wildcard combined with a concrete domain does not count
 * as a restriction.
 *
 * @param modifier Domain modifier to inspect.
 *
 * @returns True when the modifier restricts the rule to concrete positive domains.
 */
function hasPositiveDomainRestriction(modifier: Modifier): boolean {
    const domainValue = modifier.value?.value;
    if (!domainValue) {
        return false;
    }

    try {
        const domainList = DomainListParser.parse(domainValue, undefined, 0, '|');
        const positiveDomains = domainList.children.filter((domain) => !domain.exception);
        return positiveDomains.length > 0
            && positiveDomains.every((domain) => (
                !isRegexDomainValue(domain.value) && hasConcreteHostLabel(domain.value)
            ));
    } catch {
        return false;
    }
}

/**
 * Checks whether a filter rule is a dangerous `$replace` rule without a host anchor or domain constraint.
 *
 * @param rowLine Filter rule line to analyze.
 *
 * @returns Priority of the dangerous `$replace` rule, or null when the line is safe or not a `$replace` rule.
 */
export function getDangerousReplaceRulePriority(rowLine: string): DangerousRulePriority | null {
    const line = rowLine.trim();

    // Ignore comments and lines that cannot contain a replace modifier.
    if (!line || line.startsWith('!')) {
        return null;
    }
    if (!line.includes('$') || !line.toLowerCase().includes(REPLACE_MODIFIER_NAME)) {
        return null;
    }

    let ast;
    try {
        ast = RuleParser.parse(line);
    } catch {
        return null;
    }

    if (ast.category !== RuleCategory.Network || ast.type !== NetworkRuleType.NetworkRule) {
        return null;
    }

    // Allowlist rules do not apply $replace modifiers.
    if (ast.exception) {
        return null;
    }

    const modifiers = ast.modifiers?.children ?? [];

    // Badfilter rules disable other rules and are not applied themselves.
    if (modifiers.some(
        (modifier) => !modifier.exception
            && modifier.name.value.toLowerCase() === BADFILTER_MODIFIER_NAME,
    )) {
        return null;
    }

    const replaceModifier = modifiers.find(
        (modifier) => !modifier.exception
            && modifier.name.value.toLowerCase() === REPLACE_MODIFIER_NAME,
    );
    if (!replaceModifier) {
        return null;
    }

    const hasHostAnchor = hasRealHostAnchor(ast.pattern.value);
    // The engine applies the last `$domain` modifier when a rule repeats it.
    const effectiveDomainModifier = modifiers.findLast(
        (modifier) => !modifier.exception
            && modifier.name.value.toLowerCase() === DOMAIN_MODIFIER_NAME,
    );
    const hasDomainModifier = effectiveDomainModifier !== undefined
        && hasPositiveDomainRestriction(effectiveDomainModifier);
    if (hasHostAnchor || hasDomainModifier) {
        return null;
    }

    return getReplaceRulePriority(replaceModifier.value?.value ?? '');
}
