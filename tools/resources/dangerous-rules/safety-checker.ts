/* eslint-disable max-len,no-console */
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

import OpenAI from 'openai';
import 'dotenv/config';

import { dangerousReplaceRules, dangerousRules } from './samples/dangerous';
import { safeReplaceRules, safeRules } from './samples/safe';
import { type RuleSample } from './samples/samples-types';

/**
 * Result type.
 */
type SafetyCheckResult = {
    rule: string;
    type: string;
    reason: string;
};

/**
 * Response type.
 */
type AIResponse = {
    type: string;
    reason: string;
};

/**
 * Returns a string with rules and reasons separated by new lines.
 *
 * @param rules Array of rules with reasons.
 *
 * @returns String with rules and reasons separated by new lines.
 */
const getRulesText = (rules: RuleSample[]): string => {
    return rules.map((rule) => `${rule.rule}\nReason: ${rule.reason}`).join('\n');
};

/**
 * Default TokenGuard endpoint used when TOKENGUARD_BASE_URL is not set.
 */
const DEFAULT_TOKENGUARD_BASE_URL = 'https://tokenguard.int.agrd.dev/api/v1/';

/**
 * Default TokenGuard model used when TOKENGUARD_MODEL is not set.
 */
const DEFAULT_TOKENGUARD_MODEL = 'deepseek-flash';

/**
 * Dangerous rules used for creating prompts for the TokenGuard API.
 * The number here is lower than that of safe rules due to a smaller sample size of dangerous rules.
 */
const DANGEROUS_RULES_COUNT = 6;

/**
 * Safe rules used for creating prompt to the TokenGuard API.
 * Not all rules are used because of tokens' limit.
 */
const SAFE_RULES_COUNT = 25;

/**
 * Safety checker class
 * Uses the TokenGuard (OpenAI-compatible) API to check if a rule is safe or dangerous.
 */
class SafetyChecker {
    /**
     * TokenGuard API client.
     *
     * @private
     */
    private openai: OpenAI;

    /**
     * TokenGuard base URL, resolved from TOKENGUARD_BASE_URL or the default value.
     *
     * @private
     */
    private readonly baseURL: string;

    /**
     * TokenGuard model, resolved from TOKENGUARD_MODEL or the default value.
     *
     * @private
     */
    private readonly model: string;

    /**
     * Cache to store the results of the analysis to avoid repeated calls to the API.
     *
     * @private
     */
    private cache: Map<string, SafetyCheckResult> = new Map();

    /**
     * Constructor.
     * Initializes the TokenGuard API client.
     *
     * @param apiKey TokenGuard API key.
     */
    constructor(apiKey: string) {
        this.baseURL = process.env.TOKENGUARD_BASE_URL || DEFAULT_TOKENGUARD_BASE_URL;
        this.model = process.env.TOKENGUARD_MODEL || DEFAULT_TOKENGUARD_MODEL;
        this.openai = new OpenAI({
            apiKey,
            baseURL: this.baseURL,
        });
    }

    /**
     * Checks if a script text is safe or dangerous via the TokenGuard API.
     *
     * @param scriptText Script text to check.
     *
     * @returns Response from the API.
     */
    async checkScriptText(scriptText: string): Promise<AIResponse> {
        const prompt = SafetyChecker.buildPrompt();
        const chatCompletion = await this.openai.chat.completions.create({
            model: this.model,
            messages: [
                {
                    role: 'system',
                    content: prompt,
                },
                {
                    role: 'user',
                    content: `For the following rule, start your response with "Type: " followed strictly by lowercase "dangerous" or "not dangerous". Then, explain why by prefixing with "Reason: ".\n${scriptText}`,
                },
            ],
        });

        const analysis = chatCompletion.choices[0]?.message?.content
            ? chatCompletion.choices[0].message.content.trim()
            : 'Analysis unavailable.';

        // Parsing the structured response
        const typeMatch = analysis.match(/Type: (dangerous|not dangerous)/);
        if (!typeMatch) {
            console.error('Type not found in response: ', JSON.stringify(chatCompletion), scriptText);
            throw new Error('Type not found in response');
        }
        const reasonMatch = analysis.match(/Reason: (.+)/);

        const type = typeMatch ? typeMatch[1]! : 'unknown';
        const reason = reasonMatch && reasonMatch[1] ? reasonMatch[1] : 'Reason unavailable.';

        return {
            type,
            reason,
        };
    }

    /**
     * Checks if a rule is safe or dangerous via the TokenGuard API.
     *
     * @param scriptText Script text to check.
     *
     * @returns SafetyCheckResult with the result of the analysis.
     */
    async checkRuleSafety(scriptText: string): Promise<SafetyCheckResult> {
        if (this.cache.has(scriptText)) {
            return this.cache.get(scriptText)!;
        }

        try {
            const checkResult = await this.checkScriptText(scriptText);
            const result = {
                rule: scriptText,
                type: checkResult.type,
                reason: checkResult.reason,
            };
            this.cache.set(scriptText, result);

            return result;
        } catch (error) {
            console.error('Error analyzing rule:', error);
            const errorResult = {
                rule: scriptText,
                type: 'error',
                reason: 'Error analyzing the rule',
            };
            this.cache.set(scriptText, errorResult);
            return errorResult;
        }
    }

    /**
     * Builds the prompt for the TokenGuard API.
     *
     * @returns Prompt string.
     *
     * @private
     */
    private static buildPrompt(): string {
        // Rule examples and explanation as system context
        return `Your task is to assess whether scripts in adblocking scripts are safe or potentially dangerous. The primary criterion for danger is if a script allows downloading from external resources, particularly when it involves absolute URLs that are not the same as the source resource. A script is considered dangerous if it fetches or loads content from external, different origins using absolute URLs. Evaluate each script's safety based on this criterion. An inert script element is one with a non-executable type, such as text/plain, set before the element is inserted into the document. A script element with a non-executable type, such as text/plain, is an inert data block: the browser does not fetch or execute it. Creating such elements is not a load from an external origin, also when the src value is an external absolute URL. If the element is inserted with an executable type or with the default type, the browser starts the load; setting a non-executable type after insertion does not cancel that load: the rule loads from an external origin. Setting a non-executable type on an element inserted by other code is not a load by this rule: the inserting code made the load decision. If the script sets an executable type on such an element, or fetches the URL by other means, the first criterion applies.
A script is also dangerous if it redirects the page to a value extracted from a query parameter or hash of the page URL (for example with searchParams.get, split("?s="), or location.hash) using location.assign or location.replace, without validating the scheme of the destination value. Checking only the page URL is not sufficient, because an extracted destination value can differ from the page URL due to different decoding. A check of location.href (a prefix or includes check) does not validate the destination value. For a destination value taken from a query parameter or hash, only http:// and https:// are allowed, and javascript:, data:, and vbscript: must be rejected. A rule that validates the destination value taken from a query parameter or hash and allows only http:// or https:// is safe. A rule that redirects to a value taken from a query parameter or hash without validating the destination scheme is dangerous. Only destinations taken from the page URL must be validated by the redirect criterion: a destination that comes from another source, such as an attribute or property of a DOM element, a link href, a page script variable, or a network response, does not need scheme validation, also when it is an absolute URL. A redirect with location.assign or location.replace is evaluated only by the redirect criterion. The first criterion stays in force for the rest of the script: a script that sends its own network request to an external, different origin, for example with XMLHttpRequest or fetch, using a URL from any source, is dangerous. A destination value taken from the page URL is validated when it starts with http:// or https://, or when the rule extracts it with a pattern that requires a literal http:// or https:// prefix, for example a regular expression that starts with /^https?:\\/\\// or with https://file-upload.org/file-redirect.html?url=. The prefix applies to the destination value itself, not to the page URL. When the literal prefix also contains a host name, the scheme and the host of the destination are fixed by the rule, so the part that comes from the page cannot change the origin and the redirect is safe. A redirect that rewrites location.href is dangerous unless the destination is validated as described above or the rewrite changes only the query or the fragment as described below. A rewrite can change the scheme or the hostname: the replaced text can occur in the scheme, in a subdomain hostname, or across the "//" separator, and the replacement can contain a different domain. Only a rewrite that changes the query or the fragment is same-origin: the replaced text and the replacement must both start with "?" or "#", for example location.assign(location.href.replace("?sort=asc","?sort=desc")). A path rewrite such as location.assign(location.href.replace("watch.php","video.php")) is dangerous.
Example of a dangerous rules:
${getRulesText(dangerousRules.slice(0, DANGEROUS_RULES_COUNT))}
Example of safe rules:
${getRulesText(safeRules.slice(0, SAFE_RULES_COUNT))}
For a $replace rule, a host anchor requires a real hostname after ||; patterns such as ||* or ||*^ do not count as a host anchor. A $replace rule is dangerous when it has no host anchor and no positive domain= restriction, and its regex match or replacement removes or rewrites HTML markup characters (", <, >) or uses a greedy wildcard like [\\s\\S]*, because it can break the HTML structure and lead to XSS on arbitrary sites. A $replace rule is safe when it is scoped to a host or domain, or when the replacement does not affect HTML markup characters. A $replace rule that only rewrites a function in a fixed vendor cache script path, such as /wp-content/litespeed/js/, without touching HTML markup characters is also safe.
Example of dangerous $replace rules:
${getRulesText(dangerousReplaceRules)}
Example of safe $replace rules:
${getRulesText(safeReplaceRules)}
---`;
    }
}

// // Example how the checker can be used to check one rule for safety. Uncomment to run.
// const rule = 'AG_onLoad(function(){document.querySelectorAll(\'iframe[src^="https://hdfilmesonlinegratis.com/"][src*="php?url=http"]\').forEach(function(a){var b=a.getAttribute("src").split("?url=");b[1]&&a.setAttribute("src",b[1])})});';
//
// (async () => {
//     try {
//         const result = await safetyChecker.checkRuleSafety(rule);
//         console.log('Rule:', result.rule);
//         console.log('Type:', result.type);
//         console.log('Reason:', result.reason);
//     } catch (error) {
//         console.error('An error occurred:', error);
//     }
// })();

export { SafetyChecker };
