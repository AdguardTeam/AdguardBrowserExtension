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

import * as scannerModule from '../../../../tools/resources/dangerous-rules/scanner';
import { DangerousRulePriority } from '../../../../tools/resources/dangerous-rules/scanner';
import { findDangerousRules } from '../../../../tools/resources/dangerous-rules';

const { createCompletionMock } = vi.hoisted(() => ({
    createCompletionMock: vi.fn(),
}));

vi.mock('openai', () => ({
    default: class MockOpenAI {
        chat = { completions: { create: createCompletionMock } };
    },
}));

describe('findDangerousRules – rules checked via TokenGuard', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.stubEnv('TOKENGUARD_BASE_URL', '');
        vi.stubEnv('TOKENGUARD_MODEL', '');
        createCompletionMock.mockResolvedValue({
            choices: [{ message: { content: 'Type: not dangerous\nReason: mock safe' } }],
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllEnvs();
    });

    test('sends a $replace candidate to TokenGuard and accepts a safe verdict', async () => {
        const rule = 'example.org$replace=/foo/bar/';
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
            priority: DangerousRulePriority.Normal,
        }]);

        await expect(findDangerousRules('fake-api-key')).resolves.toBeUndefined();

        expect(createCompletionMock).toHaveBeenCalledTimes(1);
        const request = createCompletionMock.mock.calls[0]?.[0] as {
            model: string;
            messages: Array<{ content: string }>;
        };
        expect(request.model).toBe('deepseek-flash');
        expect(request.messages[0]?.content).toContain('Example of dangerous $replace rules:');
        expect(request.messages[0]?.content).toContain('Example of safe $replace rules:');
        expect(request.messages[0]?.content).toContain('real hostname');
        expect(request.messages[0]?.content).toContain('||*');
        expect(request.messages[1]?.content).toContain(rule);
    });

    test('sends a script redirect candidate to TokenGuard and accepts a safe verdict', async () => {
        const rule = 'example.org#%#!function(){var a=new URL(document.location.href)'
            + '.searchParams.get("url");/^https?:\\/\\//i.test(a)&&location.replace(a)}();';
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
        }]);

        await expect(findDangerousRules('fake-api-key')).resolves.toBeUndefined();

        expect(createCompletionMock).toHaveBeenCalledTimes(1);
        const request = createCompletionMock.mock.calls[0]?.[0] as {
            messages: Array<{ content: string }>;
        };
        expect(request.messages[0]?.content).toContain(
            'For a destination value taken from a query parameter or hash, only http:// and https:// are allowed, '
            + 'and javascript:, data:, and vbscript: must be rejected.',
        );
        expect(request.messages[1]?.content).toContain(rule.split('#%#')[1]);
    });

    test('skips #@%# exception script rule and logs a warning', async () => {
        const rule = 'example.org#@%#'
            + 'location.assign(location.href.replace("watch.php","video.php"));';
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
        }]);
        const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        await expect(findDangerousRules('fake-api-key')).resolves.toBeUndefined();

        expect(createCompletionMock).not.toHaveBeenCalled();
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('Skipping exception script rule'));
        warnSpy.mockRestore();
        logSpy.mockRestore();
    });

    test('skips script rule with an empty script body and logs a warning', async () => {
        const rule = 'example.org#%#';
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
        }]);
        const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        await expect(findDangerousRules('fake-api-key')).resolves.toBeUndefined();

        expect(createCompletionMock).not.toHaveBeenCalled();
        expect(warnSpy).toHaveBeenCalledWith(
            expect.stringContaining('Skipping script rule with an empty script body'),
        );
        warnSpy.mockRestore();
        logSpy.mockRestore();
    });

    test('throws on script rule without #%# or #@%# separator', async () => {
        const rule = 'example.org';
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
        }]);

        await expect(findDangerousRules('fake-api-key')).rejects.toThrow(
            'without #%# or #@%# separator',
        );
        expect(createCompletionMock).not.toHaveBeenCalled();
    });

    test('throws when TokenGuard marks a script redirect candidate as dangerous', async () => {
        const rule = 'example.org#%#!function(){var a=new URL(document.location.href)'
            + '.searchParams.get("url");location.replace(a)}();';
        createCompletionMock.mockResolvedValue({
            choices: [{ message: { content: 'Type: dangerous\nReason: mock dangerous' } }],
        });
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
        }]);

        await expect(findDangerousRules('fake-api-key')).rejects.toThrow('Found dangerous rules');
    });

    test('throws when TokenGuard marks a $replace candidate as dangerous', async () => {
        const rule = 'example.org$replace=/<div>//';
        createCompletionMock.mockResolvedValue({
            choices: [{ message: { content: 'Type: dangerous\nReason: mock dangerous' } }],
        });
        vi.spyOn(scannerModule, 'scanner').mockResolvedValue([{
            file: 'filters/test.txt',
            text: rule,
            priority: DangerousRulePriority.Highest,
        }]);

        await expect(findDangerousRules('fake-api-key')).rejects.toThrow('Found dangerous rules');
    });
});
