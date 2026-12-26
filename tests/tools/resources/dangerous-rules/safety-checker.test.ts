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
    afterEach,
    beforeEach,
    describe,
    expect,
    test,
    vi,
} from 'vitest';

import { SafetyChecker } from '../../../../tools/resources/dangerous-rules/safety-checker';

const { openAIConstructorMock, createCompletionMock } = vi.hoisted(() => ({
    openAIConstructorMock: vi.fn(),
    createCompletionMock: vi.fn(),
}));

vi.mock('openai', () => ({
    default: class MockOpenAI {
        chat = { completions: { create: createCompletionMock } };

        constructor(...args: unknown[]) {
            openAIConstructorMock(...args);
        }
    },
}));

describe('SafetyChecker TokenGuard configuration', () => {
    beforeEach(() => {
        createCompletionMock.mockResolvedValue({
            choices: [{ message: { content: 'Type: not dangerous\nReason: ok' } }],
        });
    });

    afterEach(() => {
        vi.clearAllMocks();
        vi.unstubAllEnvs();
    });

    test('uses TokenGuard default baseURL and model when env vars are not set', async () => {
        vi.stubEnv('TOKENGUARD_BASE_URL', '');
        vi.stubEnv('TOKENGUARD_MODEL', '');
        const checker = new SafetyChecker('test-key');

        expect(openAIConstructorMock).toHaveBeenCalledWith({
            apiKey: 'test-key',
            baseURL: 'https://tokenguard.int.agrd.dev/api/v1/',
        });

        await checker.checkScriptText('test rule');

        expect(createCompletionMock).toHaveBeenCalledWith(expect.objectContaining({
            model: 'deepseek-flash',
        }));
    });

    test('respects TOKENGUARD_BASE_URL and TOKENGUARD_MODEL overrides', async () => {
        vi.stubEnv('TOKENGUARD_BASE_URL', 'https://example.com/api/v1/');
        vi.stubEnv('TOKENGUARD_MODEL', 'custom-model');

        const checker = new SafetyChecker('test-key');

        expect(openAIConstructorMock).toHaveBeenCalledWith({
            apiKey: 'test-key',
            baseURL: 'https://example.com/api/v1/',
        });

        await checker.checkScriptText('test rule');

        expect(createCompletionMock).toHaveBeenCalledWith(expect.objectContaining({
            model: 'custom-model',
        }));
    });

    test('includes redirect protocol rules and samples in the prompt', async () => {
        vi.stubEnv('TOKENGUARD_BASE_URL', '');
        vi.stubEnv('TOKENGUARD_MODEL', '');
        const checker = new SafetyChecker('test-key');

        await checker.checkScriptText('test rule');

        const request = createCompletionMock.mock.calls[0]?.[0] as {
            messages: Array<{ content: string }>;
        };
        const prompt = request.messages[0]?.content ?? '';

        expect(prompt).toContain('location.assign or location.replace');
        expect(prompt).toContain('Checking only the page URL is not sufficient');
        expect(prompt).toContain(
            'an extracted destination value can differ from the page URL due to different decoding',
        );
        expect(prompt).toContain(
            'A check of location.href (a prefix or includes check) does not validate the destination value',
        );
        expect(prompt).toContain(
            'a value extracted from a query parameter or hash of the page URL',
        );
        expect(prompt).toContain(
            'For a destination value taken from a query parameter or hash, only http:// and https:// are allowed, '
            + 'and javascript:, data:, and vbscript: must be rejected.',
        );
        expect(prompt).toContain(
            'Only destinations taken from the page URL must be validated by the redirect criterion',
        );
        expect(prompt).toContain(
            'a destination that comes from another source, such as an attribute or property of a DOM element, '
            + 'a link href, a page script variable, or a network response, does not need scheme validation, '
            + 'also when it is an absolute URL',
        );
        expect(prompt).toContain(
            'A redirect with location.assign or location.replace is evaluated only by the redirect criterion',
        );
        expect(prompt).toContain(
            'a script that sends its own network request to an external, different origin, for example with '
            + 'XMLHttpRequest or fetch, using a URL from any source, is dangerous',
        );
        expect(prompt).not.toContain('out of scope and is not dangerous');
        expect(prompt).not.toContain('also when the value is taken from a page attribute or the page URL');
        expect(prompt).not.toContain('from another source and allows only http://');
        expect(prompt).toContain(
            'A redirect that rewrites location.href is dangerous unless the destination is validated '
            + 'as described above or the rewrite changes only the query or the fragment as described below.',
        );
        expect(prompt).toContain(
            'A rewrite can change the scheme or the hostname: the replaced text can occur in the scheme, '
            + 'in a subdomain hostname, or across the "//" separator, '
            + 'and the replacement can contain a different domain.',
        );
        expect(prompt).toContain(
            'Only a rewrite that changes the query or the fragment is same-origin: '
            + 'the replaced text and the replacement must both start with "?" or "#", for example '
            + 'location.assign(location.href.replace("?sort=asc","?sort=desc")).',
        );
        expect(prompt).toContain(
            'A path rewrite such as location.assign(location.href.replace("watch.php","video.php")) is dangerous.',
        );
        expect(prompt).not.toContain('pinned to domains');
        expect(prompt).toContain(
            'location.assign(location.href.replace("?sort=asc","?sort=desc"));',
        );
        expect(prompt).toContain(
            '(()=>{if(location.href.includes("/watch.php?id="))',
        );
        expect(prompt).not.toContain('#%#');
        expect(prompt).toContain('creates iframes with some other sources');
        expect(prompt).toContain('manipulates the href, but the source remains the same.');
        expect(prompt).toContain(
            'A destination value taken from the page URL is validated when it starts with http:// or https://',
        );
        expect(prompt).toContain('requires a literal http:// or https:// prefix');
        expect(prompt).toContain(
            'takes the destination from a page attribute, which is out of the redirect criterion',
        );
        expect(prompt).toContain('assigns the href of the clicked link, which is read from a DOM element');
        expect(prompt).toContain('searchParams.get("s");location.replace(a)}catch(b){}');
        expect(prompt).toContain('/^https?:\\/\\//i.test(a)&&location.replace(a)');
        expect(prompt).toContain(
            'A script element with a non-executable type, such as text/plain, is an inert data block: '
            + 'the browser does not fetch or execute it.',
        );
        expect(prompt).toContain(
            'Creating such elements is not a load from an external origin, also when the src value is an '
            + 'external absolute URL.',
        );
        expect(prompt).toContain(
            'If the script sets an executable type on such an element, or fetches the URL by other means, '
            + 'the first criterion applies.',
        );
        expect(prompt).toContain('set before the element is inserted into the document');
        expect(prompt).toContain('setting a non-executable type after insertion does not cancel that load');
        expect(prompt).toContain('the inserting code made the load decision');
        expect(prompt).toContain('e.type="text/plain"');
        expect(prompt).toContain(
            'the script elements are inert data blocks, the browser does not fetch or execute them',
        );
    });

    test('throws when the model response does not contain a type', async () => {
        vi.stubEnv('TOKENGUARD_BASE_URL', '');
        vi.stubEnv('TOKENGUARD_MODEL', '');
        createCompletionMock.mockResolvedValue({
            choices: [{ message: { content: 'unexpected response without a type' } }],
        });

        const checker = new SafetyChecker('test-key');

        await expect(checker.checkScriptText('test rule')).rejects.toThrow('Type not found in response');
    });
});
