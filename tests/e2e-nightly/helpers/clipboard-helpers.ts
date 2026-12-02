/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file Helper that reads the browser clipboard through a paste into a
 * page.
 *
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

import { type BrowserContext } from 'playwright';

import { getPasteHotkey } from '../utils/test-utils';
import {
    sleep,
    WAIT_KEYBOARD_MS,
    WAIT_MEDIUM_MS,
} from '../utils/time-utils';
import { logger } from '../utils/logger';

const PASTE_TARGET_ID = 'clipboard-paste-target';

/**
 * Reads the clipboard by pasting it into a textarea of a blank page.
 *
 * The extension pages cannot read the clipboard directly: `navigator.clipboard`
 * asks for a permission in Chromium and returns a rejected promise in Firefox,
 * so the copied text is verified the same way a user does it — by pasting it.
 * The paste is triggered by the platform paste shortcut, which does not require
 * any permission.
 *
 * @param context Playwright browser context
 *
 * @returns Text that was pasted from the clipboard
 */
export async function pasteClipboardIntoTextarea(context: BrowserContext): Promise<string> {
    const page = await context.newPage();

    try {
        // The textarea is injected instead of using `setContent()`: on Firefox
        // `setContent()` on a blank page waits for a load event that never fires.
        await page.evaluate((targetId) => {
            document.body.innerHTML = `<textarea id="${targetId}" style="width: 600px; height: 200px;"></textarea>`;
        }, PASTE_TARGET_ID);
        await page.bringToFront();
        await sleep(WAIT_MEDIUM_MS);

        const target = page.locator(`#${PASTE_TARGET_ID}`);
        // The paste shortcut only needs the textarea to be focused. A synthetic
        // click on a freshly injected textarea sometimes hangs in Firefox until
        // the action timeout, so the textarea is focused directly.
        await target.focus();
        await sleep(WAIT_KEYBOARD_MS);
        await page.keyboard.press(getPasteHotkey());
        await sleep(WAIT_MEDIUM_MS);

        const pastedText = await target.inputValue();
        logger.info(`[ext.clipboard-helpers]: Pasted ${pastedText.length} characters from the clipboard`);
        return pastedText;
    } finally {
        await page.close();
    }
}
