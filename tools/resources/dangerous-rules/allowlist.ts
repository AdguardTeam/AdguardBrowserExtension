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
 * You should have received a copy of the GNU General Public License along
 * with AdGuard Browser Extension. If not, see <http://www.gnu.org/licenses/>.
 */

/**
 * Rules reviewed and approved by the filter developers.
 *
 * Rules are matched by exact text, so a changed rule must be reviewed again.
 * These rules are skipped before the scanner sends them to TokenGuard.
 */
export const ALLOWED_RULES = new Set<string>([
    // Removes the `protect_block` anti-adblock setting from the player config on thothd.* sites.
    '||thothd.*^$replace=/(protect_block:[\\s\\S]*?\')[\\s\\S]*?\'/\\$1\'/,document',
    // Removes the `prgcum` anti-adblock script from the page on kinox.* sites.
    '||kinox.$document,replace=/<script type="text\\/javascript">'
        + '\\(function\\(\\) \\{function prgcum[^\\n]+<\\/script>//',
    // Spoofs the advertiser field in the ProSieben player config to disable ads on p7s1 sites.
    'config.player.p7s1.io/prosieben-de.js$replace=/"adScheduler":\\{"cobra":\\{"advertiser":"'
        + '[\\s\\S]*?_[\\s\\S]*?"/"adScheduler":\\{"cobra":\\{"advertiser":"x"/,important',
    // Same player config rewrite for the Sat.1 site.
    'config.player.p7s1.io/sat1-de.js$replace=/"adScheduler":\\{"cobra":\\{"advertiser":"'
        + '[\\s\\S]*?_[\\s\\S]*?"/"adScheduler":\\{"cobra":\\{"advertiser":"x"/,important',
]);
