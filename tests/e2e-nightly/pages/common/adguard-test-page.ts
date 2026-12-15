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

import { errors, type Page } from 'playwright';

import { captureScreenshot } from '../../utils/test-utils';
import {
    sleep,
    WAIT_TOGGLE_MS,
    WAIT_STANDARD_MS,
    WAIT_LONG_MS,
    WAIT_EXTRA_LONG_MS,
} from '../../utils/time-utils';
import { waitForElementText } from '../../utils/wait-utils';
import { logger } from '../../utils/logger';

/**
 * State of the marker element the test page derives the blocker status from.
 */
enum AdBlockerMarkerState {
    /**
     * The extension's cosmetic rule hides the marker: the rules are applied.
     */
    Hidden = 'hidden',

    /**
     * The marker stayed visible for the whole wait: the rules are not applied.
     */
    Visible = 'visible',

    /**
     * The marker is not on the page or could not be read. The page did not
     * load or was replaced during the wait, so this proves neither state.
     */
    Missing = 'missing',
}

/**
 * Page Object for https://adguard.com/en/test.html
 * This page is used to verify VPN and DNS status
 */
export class AdguardTestPage {
    private page: Page;

    public readonly url = 'https://adguard.com/en/test.html';

    // Locators
    public readonly adBlockerStatusLocator = "[data-testid='blocker-status']";

    // Marker element the page derives the AdGuard extension status from: it is
    // hidden by the extension's cosmetic rule `adguard.com##.hello_from_adguard_ext`
    private readonly adBlockerMarkerLocator = '.hello_from_adguard_ext';

    public readonly vpnStatusLocator = "[data-testid='vpn-status']";

    public readonly vpnIpLocator = "[data-testid='vpn-ip']";

    public readonly vpnLocationLocator = "[data-testid='vpn-country']";

    public readonly dnsStatusLocator = "[data-testid='dns-status']";

    public readonly dnsConfigLocator = "[data-testid='dns-server']";

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate to the test page and wait for content to load
     */
    async goto(): Promise<void> {
        await this.page.goto(this.url);
        await this.page.waitForLoadState('domcontentloaded');
        // Wait until the page finishes its checks and fills in the status
        await waitForElementText(
            this.page,
            this.adBlockerStatusLocator,
            (text) => text.length > 0,
            WAIT_EXTRA_LONG_MS,
        );
    }

    /**
     * Get VPN status text
     *
     * @returns Status text like "Running" or "Not running"
     */
    async getVpnStatus(): Promise<string> {
        // Wait until the page fills in the status before reading it
        await waitForElementText(
            this.page,
            this.vpnStatusLocator,
            (text) => text.length > 0,
            WAIT_EXTRA_LONG_MS,
        );
        const status = await this.page.locator(this.vpnStatusLocator).locator('visible=true').textContent();
        return status?.trim() || '';
    }

    /**
     * Check if VPN is running
     *
     * @returns true if VPN status is "Running"
     */
    async isVpnRunning(): Promise<boolean> {
        const status = await this.getVpnStatus();
        return status === 'Running';
    }

    /**
     * Get IP address from VPN section
     *
     * @returns IP address string (e.g., "IP: 103.113.71.42")
     */
    async getIpAddress(): Promise<string> {
        // Wait for IP element to be visible before reading
        try {
            await this.page.locator(this.vpnIpLocator).waitFor({ state: 'visible', timeout: 30000 });
        } catch (error) {
            await captureScreenshot(this.page, 'AdguardTestPage_getIpAddress', 'timeout');
            throw error;
        }
        const ip = await this.page.locator(this.vpnIpLocator).textContent();
        return ip?.trim() || '';
    }

    /**
     * Get only the IP value without "IP:" prefix
     *
     * @returns IP address (e.g., "103.113.71.42")
     */
    async getIpValue(): Promise<string> {
        const fullText = await this.getIpAddress();
        return fullText.replace('IP:', '').trim();
    }

    /**
     * Get VPN location
     *
     * @returns Location string (e.g., "Location: Moldova")
     */
    async getVpnLocation(): Promise<string> {
        const location = await this.page.locator(this.vpnLocationLocator).textContent();
        return location?.trim() || '';
    }

    /**
     * Get DNS status text
     *
     * @returns Status text like "Public server: running" or "Not running"
     */
    async getDnsStatus(): Promise<string> {
        const status = await this.page.locator(this.dnsStatusLocator).locator('visible=true').textContent();
        return status?.trim() || '';
    }

    /**
     * Check if DNS is running
     *
     * @returns true if DNS status contains "running"
     */
    async isDnsRunning(): Promise<boolean> {
        const status = await this.getDnsStatus();
        return status.toLowerCase().includes('running');
    }

    /**
     * Get DNS configuration info
     *
     * @returns DNS config text (e.g., "You are using the Non-filtering AdGuard DNS configuration")
     */
    async getDnsConfiguration(): Promise<string> {
        // Wait until the page fills in the DNS configuration before reading it
        await waitForElementText(
            this.page,
            this.dnsConfigLocator,
            (text) => text.length > 0,
            WAIT_EXTRA_LONG_MS,
        );
        const config = await this.page.locator(this.dnsConfigLocator).textContent();
        return config?.trim() || '';
    }

    /**
     * Get AdBlocker status
     *
     * @returns Status text like "Running" or "Not running"
     */
    async getAdBlockerStatus(): Promise<string> {
        const status = await this.page.locator(this.adBlockerStatusLocator).locator('visible=true').textContent();
        return status?.trim() || '';
    }

    /**
     * Wait for blocker to reach desired running state.
     *
     * The test page derives its status from the marker element and renders it once,
     * when it mounts. It does re-read the marker on `style`/`class` attribute
     * mutations, but not on stylesheet-level changes - and the extension applies
     * its cosmetic rules through `chrome.scripting.insertCSS` in
     * `webNavigation.onCommitted`. While the extension is still busy (right after a
     * filter or allowlist change, or on a cold start) the rules land after the
     * mount, so the rendered status stays "Not running" for the whole life of that
     * load even though the rules are applied a moment later. Reloading a page like
     * that only re-runs the same race, which is what made these tests flaky.
     *
     * So the state is taken from the marker element itself - the element the page
     * derives its status from - and the rendered status is only read once the
     * marker is in place. When the rules land after the mount, a single reload
     * renders the current state instead of guessing how many reloads are needed.
     *
     * A reload can still lose that race on a slow machine: the page mounts before
     * the injected CSS lands, so the marker is already in place while the rendered
     * status stays stale, and every further reload repeats it. Since the marker is
     * the source of that status, its verdict is taken from the second attempt on,
     * even when the text is stale: the first attempt is kept as a cheap chance for
     * the marker and the text to agree before trusting the marker alone.
     *
     * "Not running" needs the opposite care. Right after the load the marker is
     * visible both on an excluded site and on a site whose rules have not landed
     * yet, so a marker that is merely visible proves nothing. It has to stay
     * visible for as long as a load is given to get the rules applied.
     *
     * A page without the marker proves neither state: the site answered with
     * something else than the test page. Such a load never counts as reached,
     * whatever the desired state, and the page is reloaded.
     *
     * @param running Desired state: true for running, false for not running
     * @param maxAttempts Maximum reload attempts (default 5)
     *
     * @returns true if desired state was reached
     */
    async waitForBlockerStatus(running: boolean, maxAttempts = 5): Promise<boolean> {
        await this.goto();
        for (let i = 0; i < maxAttempts; i += 1) {
            const markerState = await this.waitForAdBlockerMarkerState(WAIT_LONG_MS);
            const desiredMarkerState = running ? AdBlockerMarkerState.Hidden : AdBlockerMarkerState.Visible;
            const markerMatches = markerState === desiredMarkerState;
            const status = await this.readAdBlockerStatus();
            if (markerMatches && status && AdguardTestPage.blockerIsRunning(status) === running) {
                logger.info(`[ext.AdguardTestPage.waitForBlockerStatus]: Blocker reached desired state (running=${running}), attempt ${i + 1}: ${status}`);
                return true;
            }
            if (markerMatches && i > 0) {
                logger.warn(`[ext.AdguardTestPage.waitForBlockerStatus]: The page renders "${status}" while its marker shows the rules ${running ? 'applied' : 'removed'}; the marker is what the page derives the status from, so the state is taken from it`);
                return true;
            }
            if (markerMatches) {
                logger.info(`[ext.AdguardTestPage.waitForBlockerStatus]: Blocker attempt ${i + 1}/${maxAttempts}: rules are ${running ? 'applied' : 'removed'}, but the page still reports "${status}", expected=${running}, reloading...`);
            } else if (markerState === AdBlockerMarkerState.Missing) {
                logger.warn(`[ext.AdguardTestPage.waitForBlockerStatus]: Blocker attempt ${i + 1}/${maxAttempts}: the test page has no marker to read the state from, page reports "${status}", expected=${running}, reloading...`);
            } else {
                const reason = running
                    ? 'rules are not applied'
                    : 'rules are still applied (the marker is hidden)';
                logger.info(`[ext.AdguardTestPage.waitForBlockerStatus]: Blocker attempt ${i + 1}/${maxAttempts}: ${reason}, page reports "${status}", expected=${running}, reloading...`);
            }
            if (i === maxAttempts - 1) {
                break;
            }
            await sleep(WAIT_STANDARD_MS);
            await this.reloadTestPage();
            await waitForElementText(
                this.page,
                this.adBlockerStatusLocator,
                (text) => text.length > 0,
                WAIT_EXTRA_LONG_MS,
            );
        }
        return false;
    }

    /**
     * Wait until the extension's cosmetic rules on the test page are applied
     * and tell how the wait ended, read from the marker element the page derives
     * its status from.
     *
     * @param timeout How long to wait for the rules
     *
     * @returns State of the marker at the end of the wait
     */
    private async waitForAdBlockerMarkerState(timeout: number): Promise<AdBlockerMarkerState> {
        try {
            await this.page.waitForFunction(
                (selector) => {
                    const marker = document.querySelector(selector);
                    if (!marker) {
                        return false;
                    }
                    // The cosmetic rule hides the marker with `display: none`, so
                    // this is the same check the page itself runs. The marker has
                    // no size by design, so a geometry check would not work here.
                    return getComputedStyle(marker).display === 'none';
                },
                this.adBlockerMarkerLocator,
                { timeout, polling: WAIT_TOGGLE_MS },
            );
            return AdBlockerMarkerState.Hidden;
        } catch (e) {
            // Only a timeout means the wait ran to its end. Anything else, e.g.
            // a navigation that destroyed the page under the wait, cut it short.
            if (!(e instanceof errors.TimeoutError)) {
                logger.warn(`[ext.AdguardTestPage.waitForAdBlockerMarkerState]: The marker could not be read: ${(e as Error).message}`);
                return AdBlockerMarkerState.Missing;
            }
        }

        // The marker was not hidden for the whole wait: it is either visible or
        // not on the page at all.
        const isMarkerPresent = (await this.page.locator(this.adBlockerMarkerLocator).count()) > 0;
        return isMarkerPresent ? AdBlockerMarkerState.Visible : AdBlockerMarkerState.Missing;
    }

    /**
     * Read the blocker status without failing while the test page is still loading
     *
     * @returns Status text, or an empty string when the status element is not rendered yet
     */
    private async readAdBlockerStatus(): Promise<string> {
        const statusLocator = this.page.locator(this.adBlockerStatusLocator).locator('visible=true');
        if ((await statusLocator.count()) === 0) {
            return '';
        }
        return (await statusLocator.textContent())?.trim() || '';
    }

    /**
     * Reload the test page for the next status check, tolerating a navigation that
     * does not finish in time so that the next attempt can retry it
     */
    private async reloadTestPage(): Promise<void> {
        try {
            await this.page.reload({ waitUntil: 'domcontentloaded' });
        } catch (e) {
            logger.warn(`[ext.AdguardTestPage.reloadTestPage]: The test page did not finish reloading: ${(e as Error).message}`);
        }
    }

    /**
     * Check if a blocker status string indicates "running" state
     * Handles both "Running" and "Extension: running" formats
     *
     * @param status Status string to check
     *
     * @returns true if status indicates running
     */
    static blockerIsRunning(status: string): boolean {
        const lower = status.toLowerCase();
        return lower.includes('running') && !lower.includes('not running');
    }

    /**
     * Get all VPN and DNS info for debugging
     *
     * @returns Object with all status information
     */
    async getAllInfo(): Promise<{
        vpnStatus: string;
        vpnIp: string;
        vpnLocation: string;
        dnsStatus: string;
        dnsConfig: string;
        adBlockerStatus: string;
    }> {
        return {
            vpnStatus: await this.getVpnStatus(),
            vpnIp: await this.getIpAddress(),
            vpnLocation: await this.getVpnLocation(),
            dnsStatus: await this.getDnsStatus(),
            dnsConfig: await this.getDnsConfiguration(),
            adBlockerStatus: await this.getAdBlockerStatus(),
        };
    }

    /**
     * Close the page
     */
    async close(): Promise<void> {
        await this.page.close();
    }
}
