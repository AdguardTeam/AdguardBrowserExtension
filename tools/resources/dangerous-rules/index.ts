/* eslint-disable no-restricted-syntax, no-console */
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

import path from 'node:path';
import { readdirSync } from 'node:fs';

import { scanner } from './scanner';
import { SafetyChecker } from './safety-checker';

const FILTERS_PATH = './Extension/filters';

const MV3_DIR_NAME_SUFFIX = '-mv3';

/**
 * Result of a dangerous `$replace` rule check with every file where the rule was found.
 */
type ReplaceRuleCheckResult = {
    rule: string;
    type: string;
    reason: string;
    files: string[];
};

/**
 * Separator between rule domains and the script body for script rules.
 */
const SCRIPT_RULE_SEPARATOR = /#@?%#/;

/**
 * Extracts the script text from a script rule.
 *
 * @param ruleText Filter rule text.
 *
 * @returns Script text, or null when the rule must be skipped.
 *
 * @throws Error if the rule has no script rule separator.
 */
const parseScriptRule = (ruleText: string): string | null => {
    const separatorMatch = SCRIPT_RULE_SEPARATOR.exec(ruleText);
    if (!separatorMatch) {
        throw new Error(`Script rule without #%# or #@%# separator reached the checker: ${ruleText}`);
    }

    if (separatorMatch[0] === '#@%#') {
        console.warn(`Skipping exception script rule (#@%#): ${ruleText}`);
        return null;
    }

    const scriptText = ruleText.slice(separatorMatch.index + separatorMatch[0].length).trim();
    if (!scriptText) {
        console.warn(`Skipping script rule with an empty script body: ${ruleText}`);
        return null;
    }

    return scriptText;
};

/**
 * Validator function to check for potentially dangerous rules.
 *
 * @param tokenGuardApiKey TokenGuard API key.
 * @param isMV3 When true, only filter directories whose names end with `-mv3` are scanned.
 *
 * @throws Error if dangerous rules are found.
 */
export const findDangerousRules = async (tokenGuardApiKey: string, isMV3 = false): Promise<void> => {
    const safetyChecker = new SafetyChecker(tokenGuardApiKey);

    let potentialDangerousRules;
    if (isMV3) {
        const mv3Dirs = readdirSync(FILTERS_PATH, { withFileTypes: true })
            .filter((entry) => entry.isDirectory() && entry.name.endsWith(MV3_DIR_NAME_SUFFIX))
            .map((entry) => entry.name);
        const scanResults = await Promise.all(
            mv3Dirs.map((dir) => scanner(path.join(FILTERS_PATH, dir))),
        );
        potentialDangerousRules = scanResults.flat();
    } else {
        potentialDangerousRules = await scanner(FILTERS_PATH);
    }

    // Extracting script text from each rule for analysis with the TokenGuard API
    const scriptTexts: string[] = [];
    potentialDangerousRules
        .filter((rule) => rule.priority === undefined)
        .forEach((rule) => {
            const scriptText = parseScriptRule(rule.text);
            if (scriptText !== null) {
                scriptTexts.push(scriptText);
            }
        });

    // Removing duplicates to optimize the checking process
    const uniqScriptTexts = [...new Set(scriptTexts)];

    console.log(
        'Number of found unique script texts in the rules that are potentially dangerous:',
        uniqScriptTexts.length,
    );

    console.log('Analyzing script texts...');
    const results = [];
    let rulesLeft = uniqScriptTexts.length; // Initialize the counter with the total number of rules

    for (const rule of uniqScriptTexts) {
        const result = await safetyChecker.checkRuleSafety(rule);
        if (result.type === 'error') {
            throw new Error(`An error occurred while checking the rule: ${rule}`);
        }
        results.push(result);

        // Decrement the counter and log the number of rules left
        rulesLeft -= 1;
        console.log(`Rules left to check: ${rulesLeft}`);
    }

    // Grouping unique $replace candidates by rule text to preserve every source file
    const replaceRuleFiles = new Map<string, string[]>();
    potentialDangerousRules
        .filter((rule) => rule.priority !== undefined)
        .forEach((rule) => {
            const files = replaceRuleFiles.get(rule.text) ?? [];
            if (!files.includes(rule.file)) {
                files.push(rule.file);
            }
            replaceRuleFiles.set(rule.text, files);
        });

    const replaceResults: ReplaceRuleCheckResult[] = [];
    let replaceRulesLeft = replaceRuleFiles.size;
    if (replaceRuleFiles.size > 0) {
        console.log(
            'Number of found unique $replace rules that are potentially dangerous:',
            replaceRuleFiles.size,
        );
        console.log('Analyzing $replace rules...');

        for (const [rule, files] of replaceRuleFiles) {
            const result = await safetyChecker.checkRuleSafety(rule);
            if (result.type === 'error') {
                const filesText = files.join(', ');
                throw new Error(`An error occurred while checking the rule: ${rule} (files: ${filesText})`);
            }
            replaceResults.push({ ...result, files });

            // Decrement the counter and log the number of rules left
            replaceRulesLeft -= 1;
            console.log(`Rules left to check: ${replaceRulesLeft}`);
        }
    }

    // Identifying and logging any dangerous rules
    const dangerousReplaceRules = replaceResults
        .filter((result) => result.type === 'dangerous');
    const dangerousRules = [
        ...results.filter((result) => result.type === 'dangerous'),
        ...dangerousReplaceRules,
    ];
    if (dangerousRules.length > 0) {
        console.log('Dangerous rules found:', dangerousRules);
        console.log('Please report them to the filter developers');
        const dangerousFiles = [...new Set(
            dangerousReplaceRules.flatMap((result) => result.files),
        )];
        const filesSuffix = dangerousFiles.length > 0
            ? ` (files: ${dangerousFiles.join(', ')})`
            : '';
        throw new Error(`Found dangerous rules${filesSuffix}`);
    } else {
        console.log('No dangerous rules found');
    }
};
