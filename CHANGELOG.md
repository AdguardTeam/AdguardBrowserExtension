# AdGuard Browser Extension Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Fixed the extension getting stuck on the loading screen with no rules applied
  after a browser or system crash. Filters that could not be read are now
  downloaded again automatically.

## [5.6.4.15] - 2026-12-22

[5.6.4.15]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.3...v5.6.4

## [5.6.4.14-beta] - 2026-12-22

### Fixed

- Fixed cosmetic, script and scriptlet rules not being applied to a newly
  opened page in Firefox MV2 until the page was reloaded.

[5.6.4.14-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.4-beta.13...v5.6.4-beta.14

## [5.6.4.13-beta] - 2026-12-21

### Fixed

- Fixed high CPU load and slow page loading in Firefox MV2 on websites with
  many requests and frames.

[5.6.4.13-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.3...v5.6.4-beta.13

## [5.6.3.12] - 2026-12-14

[5.6.3.12]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.2...v5.6.3

## [5.6.3.11-beta] - 2026-12-14

### Added

- The *Add custom filter* dialog opened from a subscription link names the
  website that asked to add the filter.

### Changed

- Updated [@adguard/agtree] to v5.0.1.
- Updated [@adguard/dnr-converter] to v3.0.1.
- Updated [@adguard/dnr-rulesets] to v7.0.0.
- Updated [@adguard/logger] to v3.0.0.
- Updated [@adguard/re2-wasm] to v1.3.0.
- Updated [@adguard/scriptlets] to v3.0.1.
- Updated [@adguard/tsurlfilter] to v7.0.1.
- Updated [@adguard/tswebextension] to v8.0.1.

### Fixed

- Subscription and settings import links work only when the user clicks them:
  a website can no longer open the *Add custom filter* dialog or start a
  settings import on its own.
- The *Add custom filter* dialog shows the full filter title from a
  subscription link when the title contains `&`, `#` or `+`.
- Subscription links with `%` in the filter URL open the *Add custom filter*
  dialog with that URL.

[5.6.3.11-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.2...v5.6.3-beta.11

## [5.6.2.9] - 2026-11-27

[5.6.2.9]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.1...v5.6.2

## [5.6.2.8-beta] - 2026-11-27

[5.6.2.8-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.1...v5.6.2-beta.8

## [5.6.1.7] - 2026-11-24

[5.6.1.7]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.0...v5.6.1

## [5.6.1.6-beta] - 2026-11-24

### Fixed

- In MV3, filter hit statistics were not sent while *Help develop AdGuard
  filters* was on: the collector received an empty payload. The extension now
  sends the collected statistics from MV3 builds.

[5.6.1.6-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.0...v5.6.1-beta.6

## [5.6.0.5] - 2026-11-23

[5.6.0.5]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.5.4...v5.6.0

## [5.6.0.4-beta] - 2026-11-20

### Fixed

- In MV3, *Block fingerprinting* can be turned on without the user scripts
  permission. While the permission is missing, the option shows how to grant
  it, and the switched-on toggle uses the inactive gray style.
- Restored the *Rule syntax* link below the *User rules* toggle in both the
  list and the editor views.

[5.6.0.4-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.0-beta.3...v5.6.0-beta.4

## [5.6.0.3-beta] - 2026-11-18

[5.6.0.3-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.0-beta.2...v5.6.0-beta.3

## [5.6.0.2-beta] - 2026-11-17

[5.6.0.2-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.6.0-beta.1...v5.6.0-beta.2

## [5.6.0.1-beta] - 2026-11-16

### Added

- Inline editing for user rules: rules and comment blocks can now be edited
  directly in the User rules list, without switching to the editor view.
  "Create rule" now adds the rule inline as well, and pasting several rules
  creates one rule per line.
- Added an AdGuard products link to the settings menu.
- Disable unused language-specific filters in MV2 [#2122].
- Added the *Block fingerprinting* option to Tracking protection. It protects
  canvas readouts from being used for fingerprinting. Exception rules with the
  new `$stealth=fingerprinting` value turn it off on a site.
- Added support for uBlock Origin `:remove-attr()` and `:remove-class()`
  pseudo-classes [#3538].
- Added partial support for `$csp` exception rules in MV3 [#2965].

### Changed

- Updated [@adguard/agtree] to v4.4.0.
- Updated [@adguard/dnr-converter] to v2.1.0.
- Updated [@adguard/dnr-rulesets] to v6.1.0.
- Updated [@adguard/filters-downloader] to v3.0.1.
- Updated [@adguard/rules-editor] to v2.0.4.
- Updated [@adguard/scriptlets] to v2.6.0.
- Updated [@adguard/tsurlfilter] to v6.1.0.
- Updated [@adguard/tswebextension] to v7.0.0.
- Updated blocking pages to v2.1.0.

### Fixed

- The user rules list froze while rendering a very large comment block (e.g.
  imported or pasted); only the visible lines of a block are rendered now,
  while the block stays one list item and one editing unit.
- The User rules list is usable again while user rules are turned off: search,
  rule checkboxes, "Create rule", editing and deleting work as when they are
  on, and only the look changes (dimmed rule text and gray checkboxes).
- A user rule enable/disable toggle followed by a quick page reload or a switch
  to the editor view was lost; the pending change is now saved.
- Fixed cosmetic rules with multiple domains in the `$domain` modifier not
  applying on permitted domains [#3605].
- Fixed duplicate cosmetic rule matches for overlapping domain restrictions
  [#3605].
- Fixed named `$removeparam` rules failing to remove the first query parameter before MV3 requests [#3615].
- Fixed MobX warnings when changing filters and confirming filter consent in
  settings or clearing an update notification in the popup.
- In MV3, the first start after installation or after an update took over a
  second longer than in v5.4, because the rulesets of all bundled filters were
  prepared before filtering started. Now only the rulesets of enabled filters
  are prepared at startup, and the rest in the background. Every later start
  is also faster, because the enabled filters are no longer prepared again.
- In MV3, filters that the extension has no ruleset for no longer appear in the
  options page, where earlier they could not be enabled and reverted the toggle
  without a message.
- In MV3, a custom filter whose patch files became unavailable (e.g. after the filter URL was moved or redirected) could stay outdated after a manual update; such filters are now downloaded fully [#3560].
- Custom filters with large lists could not be added when the download took
  longer than three seconds; the extension now waits up to 15 seconds and
  reuses the list downloaded for the preview [#2937].
- Month labels on the yearly statistics chart now use names only for the first and last months, with numbers for intermediate months in all languages.
- Redo via `Ctrl+Shift+Z` (`Cmd+Shift+Z` on macOS) did not work in the rule editor.
- Extension update checks could use the browser's store instead of the store the extension was installed from.
- Rules added from the filtering log sometimes did not appear in the already open User rules editor until refresh [#1410].
- "Manage extensions" flow opened `chrome://extensions` in Edge and Opera instead of the browser-specific extensions settings page.
- Caret jumps to the end of the editor when saving [#3067].
- Allowlist editor did not show the normalized list after saving.
- Domain-scoped cosmetic and JavaScript rules were not applied on hosts with
  labels ending in an underscore (e.g. `lorenne_.wehype.app`).
- Fixed the rules editor search panel theme and made the active search match
  more distinct from the other matches.
- Rules editor search panel buttons and labels no longer select their text on
  double-click or drag, while the search and replace fields remain selectable.
- Restored rules editor shortcuts for search (`Ctrl+F` / `Cmd+F`) and replace
  (`Ctrl+H` on Windows/Linux, `Cmd+Alt+F` on macOS).
- `Ctrl+F` / `Cmd+F` in the User rules editor opened the browser's find, which
  missed rules outside the visible part of the editor; it now opens the editor
  search, which covers all rules, even when the focus is outside the editor. In
  the User rules list it moves to the list search.
- Restored go-to-line (`Ctrl+L` / `Cmd+L`), delete-line (`Ctrl+D` / `Cmd+D`),
  and find-next/previous (`Ctrl+K` / `Ctrl+Shift+K` on Windows/Linux) shortcuts.
- Restored line-copy shortcuts (`Cmd+Option+Up` / `Cmd+Option+Down`) on macOS
  and multi-cursor shortcuts (`Ctrl+Alt+Arrow`) on all platforms.
- Fixed save (`Ctrl+S` / `Cmd+S`) and comment (`Ctrl+/` / `Cmd+/`) shortcuts
  while the rules editor search panel has focus.
- The rules editor comment toggle (`Ctrl+/` / `Cmd+/`) no longer comments an
  extra line when the selection ends at the start of a line.
- The rules editor comment toggle (`Ctrl+/` / `Cmd+/`) no longer changes the
  text while the editor is read-only, for example during saving.
- Browsing session from incognito window sometimes leaks to normal window when "delete third-party cookies" option is enabled [#3553].
- In MV3, the warning about a reached limit of active built-in rules used the
  built-in filters message instead of the rules message.
- `$badfilter` rules cancelled other rules regardless of the modifiers' values
  (`$removeparam`, `$csp`, `$header`, `$method`, `$to` and others), so a rule
  with a different value silently stopped applying. Spellings that only look
  equal after parsing no longer cancel each other either, and `$domain` regexps
  keep their case, so `$domain=/A/` no longer cancels `$domain=/a/`.
- A single `$badfilter` rule with `$permissions` no longer disables every
  `$permissions` rule [#2961].
- The filtering log suggested a blocking rule instead of a `$badfilter` rule for
  document level exclusions with `$elemhide`, `$generichide`, `$specifichide`,
  `$jsinject` and `$cookie` modifiers [#2759].
- Fixed settings import on MV2 failing when an imported configuration enables
  a filter that cannot be loaded.
- The "Add custom filter" modal closed silently when adding a filter failed
  (for example, after a network error or an MV3 service worker restart); it
  now stays open and shows the error with a "Try again" option [#2937].
- Saving the rules of a new custom filter could fail after the extension had
  already marked the filter as installed, which left the filter without rules
  and blocked adding it again.
- Fixed the width of the blocking page on narrow mobile screens: the message
  and buttons no longer go outside the screen.
- In MV3, the rule limits warning did not appear when session rules exceeded
  the browser quota.

[#1410]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/1410
[#2122]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2122
[#2759]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2759
[#2937]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2937
[#2961]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2961
[#2965]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2965
[#3067]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3067
[#3538]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3538
[#3553]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3553
[#3560]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3560
[#3605]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3605
[#3615]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3615

[5.6.0.1-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.5.4...v5.6.0-beta.1

## [5.5.4.55] - 2026-11-09

## [5.5.4.47-beta] - 2026-11-06

### Fixed

- Removed the core-js `Object.create` IE fallback from all bundles that the
  Chrome Web Store review flagged as obfuscated code.

## [5.5.3.41] - 2026-10-30

## [5.5.3.40-beta] - 2026-10-30

## [5.5.3.37-beta] - 2026-10-29

### Changed

- Bundle module ids now come from module paths, so a rules or resources update
  no longer renumbers vendor chunks and the Chrome Web Store change-scope check
  stays green.

## [5.5.3.6-beta] - 2026-10-16

## [5.5.3.5] - 2026-10-13

## [5.5.3.4] - 2026-10-08

## [5.5.3.3] - 2026-09-30

### Changed

- Updated [@adguard/dnr-converter] to v2.0.0.
- Updated [@adguard/dnr-rulesets] to v6.0.0.
- Updated [@adguard/tswebextension] to v6.0.0.

[5.5.3.3]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.5.3.0...v5.5.3.3

## [5.5.3.0-beta] - 2026-09-23

[5.5.3.0-beta]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.5.2.3...v5.5.3.0-beta

## [5.5.2.3] - 2026-08-26

### Changed

- Updated [@adguard/agtree] to v4.2.1.
- Updated [@adguard/dnr-converter] to v1.1.2.
- Updated [@adguard/scriptlets] to v2.5.1.
- Updated [@adguard/tsurlfilter] to v6.0.3.
- Updated [@adguard/tswebextension] to v5.0.3.

### Fixed

- User rules saved with Windows line endings appeared empty in the editor after
  updating to 5.5 [#3598].
- `$removeparam` rules without a value (e.g. `||example.org^$removeparam`)
  blocked the whole site in MV3 instead of removing all query parameters [#3602].
- Unanchored `$urltransform` substitutions did not apply to query strings in MV3 [#3600].
- Rules with unknown or unsupported modifiers were applied as broader blocking
  or allow rules in MV3 [AdguardFilters#238305].

[#3598]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3598
[#3602]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3602
[#3600]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3600
[AdguardFilters#238305]: https://github.com/AdguardTeam/AdguardFilters/issues/238305

[5.5.2.3]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.5.1.0...v5.5.2.3

## [5.5.1.0] - 2026-08-21

### Changed

- Updated [@adguard/tswebextension] to v5.0.1.

### Fixed

- Short-lived duplicated elements on pages when CSS hits counting is enabled.

[5.5.1.0]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.5.0.5...v5.5.1.0

## [5.5] - 2026-08-17

### Added

- `$urltransform` modifier support [tsurlfilter#111].
- `$removeparam` support for SPA navigations [tsurlfilter#188].
- Filter rule conversion error logging in MV2.
- Default registered script is always added to local script rules [tsurlfilter#167].
- New Rules Editor with dedicated list and editor views.

### Changed

- Migrated declarative network rule conversion from
  `@adguard/tsurlfilter/es/declarative-converter` to the dedicated
  `@adguard/dnr-converter` package.
- Aligned internal `RuleSet`/`ruleSet` identifiers to `Ruleset`/`ruleset` to match
  the renamed linked libraries (`@adguard/dnr-converter`, `@adguard/tswebextension`).
- Filtering log now accumulates `declarativeRuleInfo.sourceRules` across multiple
  DNR matches for the same event instead of overwriting the previous value.
- Aligned `RuleActionType` enum casing to PascalCase (`BLOCK` → `Block`, etc.) to
  match the `@adguard/dnr-converter` API.
- User rules error reporting in MV3 now logs dynamic rule conversion errors.
- Updated [@adguard/agtree] to v4.2.0.
- Updated [@adguard/dnr-converter] to v1.1.0.
- Updated [@adguard/rules-editor] to v2.0.0.
- Updated [@adguard/scriptlets] to v2.5.0.
- Updated [@adguard/tsurlfilter] to v6.0.2.
- Updated [@adguard/tswebextension] to v5.0.0.
- Updated [@adguard/extended-css] to v2.2.0 (sub-dependency of [@adguard/tswebextension]).

### Fixed

- Element hiding rules not being applied on fast page reload in MV3 [#3537].
- Filtering log loses events during `window.open()` tab redirects [#2701].
- Filtering log events for tabs closed by `$popup` modifier rules are now displayed
  as linked to the background page [#1686].
- "Send ad filters usage" option with CSS rules containing `::before` or `::after`
  causes visible content on the page [#1486].
- WebRTC IP handling policy changed from `disable_non_proxied_udp` to
  `default_public_interface_only` to reduce VoIP breakage while still
  preventing IP leaks.
- Expanded wildcard TLD domains in DNR conversion for `$domain` and `$to`
  modifiers [tsurlfilter#189].
- Scriptlet exception rules with comma-containing arguments now work correctly
  ([#3533]).
- Generic scriptlet rules (scriptlets without a domain restriction) now appear in
  the filtering log [#2895].
- Improved visibility of UI controls in OS high-contrast mode
  (`forced-colors: active`): switches, action buttons, editor, dropdowns,
  and modal-like cards on Options/Popup pages ([#3530]).
- Firefox freezes when playing Douyin videos, triggered by custom filter rule all.txt [#3525].
- Sites loading-slowly in Firefox 118 when AdGuard extension is enabled [#2524].
- Scroll bar missing in the filtering log [#3558].
- Allowlist editor now accepts bare compound public suffixes (e.g. `gov.br`,
  `co.uk`, `com.au`) while still rejecting single-label TLDs [#3587].
- The request for additional permissions is not asked when importing extension
  settings [#2754].
- monkeytype.com fails to load — requests stuck "Pending" with AdGuard MV2 enabled [#3565].
- Cosmetic rules with a regex in the `$domain` modifier containing multiple escaped
  separators (e.g. `[$domain=/example\d*\.(live\|com\|icu\|org)$/]##body`) not
  being applied.
- Popup statistics "Year" tab showed only the last 3 months and erased older
  monthly history after a month rollover.

[5.5]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.4.3.1...v5.5.0.5
[#3537]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3537
[#1486]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/1486
[#1686]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/1686
[#2701]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2701
[#2754]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2754
[#2895]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2895
[#3533]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3533
[#3530]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3530
[#2524]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2524
[#3525]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3525
[#3558]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3558
[#3565]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3565
[#3587]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3587
[tsurlfilter#111]: https://github.com/AdguardTeam/tsurlfilter/issues/111
[tsurlfilter#167]: https://github.com/AdguardTeam/tsurlfilter/issues/167
[tsurlfilter#188]: https://github.com/AdguardTeam/tsurlfilter/issues/188
[tsurlfilter#189]: https://github.com/AdguardTeam/tsurlfilter/issues/189

## [5.4 patch 2] - 2026-05-14

### Fixed

- False-negative CSS selector validation for comma-containing selectors
  (e.g., `IMG[alt="Reklama"], .l-box--99.l-box > .text-center`). The browser's
  `CSS.supports('selector(A, B)')` fails for top-level commas; the validator now
  splits such selectors and validates each part individually.

[5.4 patch 2]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.4.2.0...v5.4.3.1

## [5.4 patch 1] - 2026-05-08

### Fixed

- Importing settings from shared URL doesn't work [#3517].

[5.4 patch 1]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.4.1.3...v5.4.2.0
[#3517]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3517

## [5.4] - 2026-05-07

### Added

- Added beta suffix to the version in issue reports [#3330].
- Handling speculative prerender requests.
- Confirmation modal for inverting allowlist.
- Independent update of custom filters in MV3
  without waiting for the extension update availability [#2944].
- Warning notification for Opera when "Allow access to search page results" permission is not granted [#2485].
- Import settings from `adguard:import_user_configuration` links on reports.adguard.com.
- Use HTTP `Last-Modified` header as fallback for custom filter update timestamps
  when `TimeUpdated` metadata is missing [#3407].
- `ROList` filter list in MV3 [#3473].
- Share settings button on General page.

### Changed

- Issue report URL updated to v4 scheme: comma-separated filter IDs, stealth values
  as `1`/`0`, `ext.manifest_version` parameter, normalized browser name, ISO 8601
  timestamp for `filters_last_update`, custom filters include title and URL.
- Cookie self-destruct stealth params (`stealth.third_party_cookies_min`,
  `stealth.first_party_cookies_min`) are now MV2-only in issue report URLs (not
  supported on MV3).
- Updated [@adguard/agtree] to v4.1.1.
- Updated [@adguard/dnr-rulesets] to v4.2.1.
- Updated [@adguard/filters-downloader] to v2.4.4.
- Updated [@adguard/scriptlets] to v2.4.2.
- Updated [@adguard/tsurlfilter] to v5.0.1.
- Updated [@adguard/tswebextension] to v4.1.1.

### Fixed

- Update indicator arrow flickers when opening the popup [#3351].
- $badfilter incorrectly negates rules with different $denyallow values [#3428].
- Filtering log window size/pos not restored with zoom [#3255].
- Blocking page incorrectly displayed for search results [#3414].
- Allowlist editor now normalizes entries by extracting domains from URLs, so entries with protocols, paths, or trailing slashes work correctly [#3430].
- Use of invalid CSS selectors in element hiding rules affects all injected styles [#3329].
- "Hide Referer from third parties" stealth option now sets correct referrer value with trailing slash [#3393].
- `$removeparam` rules not stripping all tracking parameters when multiple rules match the same URL in MV3 [#3444].
- "Block ads manual" doesn't work on tabs opened before the update [#3452].
- The extension doesn't always update filters after starting the browser [#3280].
- Blocked requests in cross-domain iframes were not counted in the extension badge [#3446].
- Custom filter subscription accepts URLs that return HTML pages instead of filter lists [#3501].

[5.4]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.3.1.7...v5.4.1.3
[#2485]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2485
[#2944]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2944
[#3255]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3255
[#3280]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3280
[#3329]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3329
[#3330]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3330
[#3351]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3351
[#3393]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3393
[#3407]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3407
[#3414]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3414
[#3428]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3428
[#3430]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3430
[#3444]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3444
[#3446]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3446
[#3452]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3452
[#3473]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3473
[#3501]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3501

## [5.3 patch 1] - 2026-03-30

### Added

- Opera MV3 extension support.

### Fixed

- Statistics tooltip appears in wrong position when hovering over chart columns [#3449].
- Freeze on extensions startup [#3400].

### Changed

- Updated [@adguard/agtree] to v4.0.1.
- Updated [@adguard/scriptlets] to v2.2.16.
- Updated [@adguard/tsurlfilter] to v4.0.2.
- Updated [@adguard/tswebextension] to v4.0.2.

[5.3 patch 1]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.3.0.8...v5.3.1.7
[#3449]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3449
[#3400]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3400

## [5.3.0.8] - 2026-02-10

### Added

- Beautification to exported settings JSON for improved readability [#3069].
- Ability to keep filtering log records without size limitations when "Preserve log" is enabled [#3148].
- Support of `:has()` pseudo-class as standard CSS conditionally:
    - if there are no other extended pseudo-classes in the selector, or
    - if the `#?#` separator is explicitly used in the rule [#2587].
- Full CSS selector syntax support in HTML filtering rules [tsurlfilter#96].

### Changed

- Improved filters update logs readability, added version information before and after update [#2934].
- Improved feature names and descriptions in Tracking protection (MV2).
- Updated [@adguard/tsurlfilter] to v4.0.0.
- Updated [@adguard/tswebextension] to v4.0.0.
- Updated [@adguard/agtree] to v4.0.0.
- Updated [@adguard/scriptlets] to v2.2.15.
- Updated [@adguard/dnr-rulesets] to v4.0.
- Improved filtering log performance by optimizing rule text retrieval.

### Fixed

- Dynamic rules limit duplicate notifications.
- Network rules with `$important` modifier are applied even if protection is disabled [#3227].
- Early save reactivation and missing exit prompt during active User Rules/Allowlist save [#3151].
- Some requests are blocked in 'Inverted allowlist' mode even though there're no websites added to the Allowlist [#3193].
- Do not enable any filters on settings import if `enabled-filters` is empty [#3136].
- Settings applied notification appearing before settings are actually applied [#3278].
- Preserve logs does not retain all records in the filtering log [#3148].
- Tracking protection is also disabled in MV3 when protection is paused in extension.
- Apply $document blocking rule even if specific exception rule is present [#3262].
- Blocked iframes are not collapsed on Firefox [#3116].
- The extension got an unexpected error on `[::]:8000` [#3360].
- Toggle, that doesn't work in User Rules fullscreen mode [#3365].
- Original rule text now correctly displays in filtering log when rules are converted.

[5.3.0.8]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.3.0.8
[#2934]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2934
[#3069]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3069
[#3116]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3116
[#3136]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3136
[#3148]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3148
[#3151]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3151
[#3193]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3193
[#3227]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3227
[#3262]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3262
[#3278]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3278
[#3360]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3360
[#3365]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3365
[tsurlfilter#96]: https://github.com/AdguardTeam/tsurlfilter/issues/96

## [5.2.800] - 2025-12-25

### Fixed

- Memory leak caused by storing data URL favicons in tab contexts [#2594].

[5.2.800]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.800%2B1.build.20251216080045

## [5.2.600.3] - 2025-12-16

### Fixed

- Made clipboard permissions optional for Firefox, with a prompt shown when needed in User Rules and Allowlist editors [#3364]
- The extension doesn't work in browser 360 [#3058].

[5.2.600.3]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.600%2B3.build.20251209190042
[#3364]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3364
[#3058]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3058

## [5.2.500] - 2025-12-05

### Fixed

- The update promo banner does not persist dismissal and shows again after
  the extension updates [#3385].

### Changed

- Updated [@adguard/agtree] to v3.3.1.
- Updated [@adguard/assistant] to v4.3.77.
- Updated [@adguard/scriptlets] to v2.2.13.
- Updated [@adguard/tsurlfilter] to v3.5.1.
- Updated [@adguard/tswebextension] to v3.2.16.

[5.2.500]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.500%2B0.build.20251127140045
[#3385]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3385

## [5.2.400] - 2025-11-24

### Added

- New loading icon and animation for the extension popup.
- Add ability to update custom filters in MV3 [#3016].

### Changed

- Extension will apply auto-update in MV3 if update is available and browser
  became idle for a while.

[5.2.400]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.400%2B0.build.20251119090043
[#3016]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3016

## [5.2.113.0]

### Fixed

- Removed clipboard permissions [#3362].

[5.2.113.0]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/5.2.113%2B0.build.20251022090039
[#3362]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3362

## [5.2.112.84] - 2025-10-25

### Changed

- Updated [@adguard/tswebextension] to v3.2.13.

[5.2.112.84]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.112%2B84.build.20251022090039

## [5.2.112.1] - 2025-10-14

### Fixed

- The extension is failed to update via the popup [#3317].

[5.2.112.1]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.112%2B1.build.20251009120050
[#3317]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3317

## [5.2.112.0] - 2025-10-13

### Changed

- New 4 digits build versioning scheme: `major.minor.patch+buildTag`. `buildTag`
  is incremented with every build.

### Fixed

- Minimize the extension update fetch response size in MV3.

[5.2.112.0]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.112%2B0.build.20251001190036

## [5.2.77] - 2025-09-22

### Added

- Support for Chrome's User Scripts API that allows more reliable script injection in MV3.
- Support for custom filters is back again due to User Scripts API usage.
- Send last filters update time during issue reporting [#3055].
- Ability to exit editor by pressing `Escape` keyboard button [#2333].
- Blocking page for requests blocked by `$document` rules in MV3.
- Compatibility of `$header` modifier with `$match-case`
  and `$third-party` modifiers in MV2 [#2942].
- `zip` and `crx` artifacts for the extension builds [#3163], [#2488].
- Ability to update the extension with filters manually in MV3.

### Changed

- Updated blocking pages in MV2 extension for Safebrowsing and for web pages blocked by `$document` rules.
- Improved accessibility for visually impaired users [#3035], [#2315], [#2332].
- Decrease time period for temporary exceptions caused by clicking "Proceed anyway"
  on a blocking page from 40 minutes to 10 seconds [#3263].
- Updated [@adguard/agtree] to v3.2.3.
- Updated [@adguard/assistant] to v4.3.75.
- Updated [@adguard/dnr-rulesets] to v3.2.0.
- Updated [@adguard/filters-downloader] to v2.4.2.
- Updated [@adguard/logger] to v2.0.0.
- Updated [@adguard/scriptlets] to v2.2.10.
- Updated [@adguard/tsurlfilter] to v3.4.6.
- Updated [@adguard/tswebextension] to v3.2.11.

### Removed

- AdGuard DNS filter and AdGuard Annoyances filter as deprecated.

### Fixed

- Cursor moves to the end when saving user rules [#3145].
- Cannot maximize Filtering log in Firefox for Windows [#2464].
- Unable to paste text into user rules input field on Android [#3061].
- Invalid HTML rule selectors are breaking site loading [#2646], [#2826].
- Stealth mode's `Hide Referer from third parties` option may break some websites [#2839].
- Filtering log: Resizing the right panel selects its contents [#2305].
- Types of the blocked requests are not displayed in the popup (Firefox for Android) [#3157].
- Switching to the "Statistics" tab shifts the "Actions" and "Statistics" buttons (Edge for Android) [#3158].
- Filtering log: Request details panel is automatically closed when loading
  a website in another window/tab [#2327].
- Scriptlet rules are not displayed in the filtering log [#3164].
- The filtering in Edge's split screen doesn't work [#2832].
- Total blocked popup string translated incorrectly [#3204].
- `$replace` rules may break some websites [#3122].
- Increase file size limit to 10MB for `$replace` rules in Firefox [#3192].
- Allow to specify attributes without value in selector for HTML filtering rules [tsurlfilter#147].
- Missing space in the description of AdGuard German filter in the `de` locale [#3216].
- OOM errors may occur when applying too many patches in a row in MV2 [#3230].
- Extension initialization on browser startup in Firefox [#3189].
- Wrong rule is displayed for page blocked by `$document` rule in MV3 [#3260].
- Overflowing notification text in the options page.

[5.2.77]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.2.77
[#2305]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2305
[#2315]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2315
[#2327]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2327
[#2332]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2332
[#2333]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2333
[#2464]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2464
[#2488]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2488
[#2646]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2646
[#2826]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2826
[#2832]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2832
[#2839]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2839
[#2942]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2942
[#3035]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3035
[#3055]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3055
[#3061]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3061
[#3122]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3122
[#3145]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3145
[#3157]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3157
[#3158]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3158
[#3163]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3163
[#3164]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3164
[#3189]: https://github.com/AdguardTeam/AdguardBrowserExtension/pull/3189
[#3192]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3192
[#3204]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3204
[#3216]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3216
[#3260]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3260
[#3263]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3263
[tsurlfilter#147]: https://github.com/AdguardTeam/tsurlfilter/issues/147

## [5.1.102] - 2025-06-15

### Changed

- Updated [@adguard/filters-downloader] to v2.4.1.

## Fixed

- OOM errors may occur when applying too many patches in a row in MV2 [#3230].

[5.1.102]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.1.94...v5.1.102
[#3230]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3230

## [5.1.94] - 2025-05-29

### Changed

- Updated [@adguard/agtree] to v3.2.0.
- Updated [@adguard/tsurlfilter] to v3.3.3.
- Updated [@adguard/tswebextension] to v3.1.0-alpha.3.

[5.1.94]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.1.88...v5.1.94

## [5.1.88] - 2025-05-23

### Changed

- Updated [@adguard/agtree] to v3.1.3.
- Updated [@adguard/dnr-rulesets] to v3.0.0-alpha.3.
- Updated [@adguard/tsurlfilter] to v3.3.1.
- Updated [@adguard/tswebextension] to v3.1.0-alpha.1.

[5.1.88]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.1.79...v5.1.88

## [5.1.79] - 2025-04-28

### Changed

- Updated [@adguard/tsurlfilter] to v3.2.3.
- Updated [@adguard/tswebextension] to v3.0.2.

[5.1.79]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.1.70...v5.1.79

## [5.1.70] - 2025-03-19

### Fixed

- Popup size issues in Android Edge.

[5.1.70]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.1.68...v5.1.70

## [5.1.68] - 2025-03-07

### Changed

- Updated [@adguard/scriptlets] to v2.1.6.
- Updated [@adguard/tsurlfilter] to v3.2.1.
- Updated [@adguard/tswebextension] to v3.0.1.

[5.1.68]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.1.62...v5.1.68

## [5.1.62] - 2025-02-28

### Added

- Unsafe dynamic rules limit for MV3 with value 5000.
- Display dnr-rulesets version on About tab [#3054].
- Ability to search tabs by domain in the Filtering log [#3028].
- Ability to add filters from Google Drive [#2908].

### Changed

- Minimum supported Chromium-based MV2 browsers version now 106+ for support
  prerender requests.
- Increased all dynamic rules limit to 30000 for MV3.
- Error throwing for empty modifier list in network rules.
- Store filter data in ruleset files exclusively for the MV3 extension
  to allow updates where only the rulesets are modified.
- Updated [@adguard/agtree] to v3.0.1.
- Updated [@adguard/scriptlets] to v2.1.5.
- Updated [@adguard/tsurlfilter] to v3.2.0.
- Updated [@adguard/tswebextension] to v3.0.0.

### Fixed

- Once allowlisted tab considers all following websites in the tab as allowlisted [#3020] [#3048].
- Handling missing children data in the deserializer for certain nodes.
- A rule from a disabled filter list disables another rule [#3002].
- Notify user that rule was not applied because of the chrome limitations [#3004].
- URI encoded `$removeparam` value is not removed in MV3 [#3014].
- Cosmetic rules injecting into `about:blank` iframes in MV2.
- Shortened name translation in `pt_BR` locale [#3075].
- Allowlisted stealth rules are not shown in the filtering log [#2950].
- `$removeparam` incorrectly removes parameters from encoded URLs [#3076].
- Update extension icon on engine update.
- Closing rule limits warning updates the extension icon for MV3.
- Blocked counter on the popup updates for blocked requests from other tabs [#3050].
- `$popup,third-party` modifiers cause document blocking [#3012].
- Don't show lines for absent metadata when adding a custom filter [#3057].
- Filtering log does not observe tab changes, openings, or closings.
- Scriptlets and scripts are executed too late on website reload or navigation in MV2 [#2855].
- Do not inject cosmetic rules into the Assistant frame in MV3.

### Removed

- Storage classes, because they were moved to the `@adguard/tswebextension` package.

[5.1.62]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.0.188...v5.1.62
[#2855]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2855
[#2908]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2908
[#2950]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2950
[#3002]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3002
[#3004]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3004
[#3012]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3012
[#3014]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3014
[#3020]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3020
[#3028]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3028
[#3048]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3048
[#3050]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3050
[#3054]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3054
[#3057]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3057
[#3075]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3075
[#3076]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3076

## [5.0.188] - 2025-02-05

### Changed

- Scriptlet rules are not limited to ones from the pre-built filters.
- Updated [@adguard/tswebextension] to v2.4.0-alpha.11.

### Removed

- AdGuard Quick Fixes filter.
- Custom filters are not available temporarily.

[5.0.188]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.188

## [5.0.185] - 2025-01-22

### Added

- AdGuard Quick Fixes filter is back.

### Changed

- Scriptlet rules are available only from the pre-built filters now.
- Updated [@adguard/tswebextension] to v2.4.0-alpha.10.

### Removed

- Injection of remotely hosted scripts.

[5.0.185]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.185

## [5.0.183] - 2025-01-14

### Removed

- AdGuard Quick Fixes filter.
- Filters metadata update on the extension install.

[5.0.183]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.183

## [5.0.178] - 2024-12-24

### Changed

- Remade JS rules injections in MV3:
    - use `chrome.scripting` API for injecting functions for script rules from the pre-built filters,
    - use script tag injection only for script rules manually added by users —
      rules from *User rules* and *Custom filters*.
- Updated [@adguard/tswebextension] to v2.4.0-alpha.8.

### Removed

- Ability to execute new `AG_` script rules from *User rules* and *Custom filters* in MV3.

[5.0.178]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.178

## [4.4.48] - 2024-11-25

### Added

- Send `manifest_version` during issues reporting for MV2.

### Changed

- Updated [@adguard/agtree] to v2.1.3.
- Updated [@adguard/tsurlfilter] to v3.0.7.
- Updated [@adguard/tswebextension] to v2.0.7.

### Fixed

- Optimized performance of parsing uBlock filter parameters [#2962].
- `$removeparam` fails to match encoded URL params in MV2 [#3015].
- Memory leak caused by multiple script injections on the same pages
  after an event page in Firefox restarts in MV2 [#2594].

[4.4.48]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.4.41...v4.4.48
[#2962]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2962
[#3015]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/3015

## [5.0.170] - 2024-10-30

### Changed

- Updated [@adguard/tswebextension] to v2.4.0-alpha.7.

### Fixed

- Memory leak caused by multiple script injections on the same pages
  after a service worker or event page restart in MV3 [#2594].

[5.0.170]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.170
[#2594]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2594

## [5.0.162] - 2024-10-30

### Added

- Send `manifest_version` during issues reporting for MV3.

[5.0.162]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.162

## [5.0.159] - 2024-10-23

### Changed

- Updated [@adguard/logger] to v1.1.1.
- Updated [@adguard/tsurlfilter] to v3.1.0-alpha.7.
- Updated [@adguard/tswebextension] to v2.4.0-alpha.6.

### Fixed

- Correct import of `EXTENDED_CSS_VERSION`.
- Excluding request types causes document blocking [#2992].
- Selecting a single `$permissions` filtering log event selects all `$permissions` events.

[5.0.159]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.159
[#2992]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2992

## [4.4.39] - 2024-10-21

### Changed

- Updated [@adguard/logger] to v1.1.1.
- Updated [@adguard/tswebextension] to v2.0.4.

### Fixed

- User rules scanning breaks extension popup [#2989].
- Selecting a single `$permissions` filtering log event selects all `$permissions` events.

[4.4.39]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.4.30...v4.4.39
[#2989]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2989

## [5.0.138] - 2024-10-10

### Changed

- Updated [@adguard/logger] to v1.1.0.
- Updated [@adguard/tsurlfilter] to v3.1.0-alpha.6.
- Updated [@adguard/tswebextension] to v2.4.0-alpha.3.

### Fixed

- Use MV3-specific filters in Edge browser if MV3 extension is installed [#2985].
- Unable to add AdGuard Quick Fixes filter in MS Edge [#2963].
- Cosmetic rules are not applied sometimes or are applied also to wrong domain [#2984].
- JS rules are blocked by Trusted Types on some websites [#2980].
- MV3 extension cannot apply rules to about:blank iframes [#2975].
- Scriptlets logging does not work [#2977].
- Content-type matching of `$permissions` and `$removeparam` rules [#2954].

[5.0.138]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.138
[#2985]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2985
[#2984]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2984
[#2980]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2980
[#2975]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2975
[#2977]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2977
[#2963]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2963
[#2954]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2954

## [5.0.128] - 2024-10-04

### Changed

- Updated [@adguard/scriptlets] to v1.12.1.
- Updated [@adguard/tsurlfilter] to v3.1.0-alpha.5.
- Updated [@adguard/tswebextension] to v2.3.0-alpha.1.

[5.0.128]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.128

## [4.4.30] - 2024-10-02

### Changed

- Updated [@adguard/agtree] to v2.1.2.
- Updated [@adguard/logger] to v1.0.2.
- Updated [@adguard/scriptlets] to v1.12.1.
- Updated [@adguard/tsurlfilter] to v3.0.5.
- Updated [@adguard/tswebextension] to v2.0.3.

### Fixed

- The exception `$domain=~` filter rule is not working properly [#2912].
- Scriptlets exclusion matching is not working properly for rules with arguments [#2947].

[4.4.30]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.4.22...v4.4.30
[#2912]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2912
[#2947]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2947

## [5.0.112] - 2024-09-27

### Changed

- Disabled option in tracking protection for hiding search queries [#2969].

[5.0.112]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.112
[#2969]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2969

## [5.0.97] - 2024-09-23

### Fixed

- The list of custom filters is passed to ReportsWebApp even if the Custom group is disabled [#2951].
- The extension stopped working because of intersection of dynamic rules IDs [#2953].

[5.0.97]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.97
<!-- TODO: worth changing url after v5.0 branch merging into master -->
<!-- [5.0.97]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v5.0.91...v5.0.97 -->
[#2951]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2951
[#2953]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2953

## [5.0.91] - 2024-09-19

The extension is now fully compatible with MV3.

[5.0.91]: https://github.com/AdguardTeam/AdguardBrowserExtension/releases/tag/v5.0.91

## [4.4.22] - 2024-08-30

### Changed

- Updated [@adguard/tsurlfilter] to v3.0.1.
- Updated [@adguard/tswebextension] to v2.0.1.
- Updated [@adguard/scriptlets] to v1.11.16.

### Fixed

- Negated domains in the `$to` modifier are not working as expected [#2910].
- Redirect rule blocks request in the Spotify player instead of redirecting [#2913].

[4.4.22]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.4.18...v4.4.22
[#2910]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2910
[#2913]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2913

## [4.4.18] - 2024-08-19

### Added

- `HybridStorage` for storing data via IndexedDB with fallback to `chrome.storage.local`.
- Syntax highlighting for `$permissions` modifier in the rule editor.
- [@adguard/agtree] for working with rules tree.

### Changed

- Exported settings file name to standardized way to make it consistent with other AdGuard products [#2607].
- Filter lists are now stored in a pre-processed format, which makes the engine start more efficiently,
  since the engine does not need to convert or parse the rules.
- Updated [@adguard/tswebextension] to v2.0.0.
- Updated [@adguard/tsurlfilter] to v3.0.0.
- Updated [@adguard/scriptlets] to v1.11.6.

### Fixed

- Filtering log gets refreshed when navigating yandex maps [#2519].
- Filtering log is broken by `history.replaceState` [#2598].
- Style filter is applied, but scriptlet filter is not in Firefox [#2782].
- Missing info on custom filters when reporting issues [#2793].
- Some filters are not updated when enabled [#2818].
- Can't set notifications viewed.
- Console errors on the background page when opening `chrome://new-tab-page/`.
- `$permissions` rules are not shown in the filtering log.
- Extension's action icon flickering on tab change.
- Filters auto updates not refreshing `last updated date` field [#2726].
- Extension's action icon flickering on tab change.

[4.4.18]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.64...v4.4.18
[#2519]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2519
[#2598]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2598
[#2607]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2607
[#2726]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2726
[#2782]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2782
[#2793]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2793
[#2818]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2818

## [4.3.64] - 2024-07-10

### Fixed

- Popup menu does not open in Firefox Nightly [#2817].

[4.3.64]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.53...v4.3.64
[#2817]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2817

## [4.3.53]

### Changed

- Updated [@adguard/tswebextension] to v1.0.24.

### Fixed

- Do not throw an error during cookie setting if a cookie domain mismatches a request URL [#2683].
- Script rules are not applied in Firefox due to CSP [#1733].

[4.3.53]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.46...v4.3.53
[#2683]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2683
[#1733]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/1733

## [4.3.46] - 2024-04-08

### Added

- [@adguard/logger] for logging messages.

### Changed

- Raw filters are stored as strings.
- Updated [@adguard/filters-downloader] to v2.2.0.
- Updated [@adguard/tsurlfilter] to v2.2.18.
- Updated [@adguard/tswebextension] to v1.0.22.
- Updated [@adguard/scriptlets] to v1.10.25.

### Fixed

- The install process stops if filters.js is unreachable [#2761].
- Do not fetch diff updates until the next full update, if some fatal error occurred during the last update [#2717].
- Check filter checksum after it was downloaded [#2681].
- Assistant iframe styles are affected by cosmetic rules specific for websites [#1848].
- Applying of modifiers `$popup` and `$all` [#2620], [#2728].
- Update recommended filters on enabling group of filters and on locale detection [#2714].

[4.3.46]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.35...v4.3.46
[#2761]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2761
[#2717]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2717
[#2714]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2714
[#2681]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2681
[#1848]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/1848

## [4.3.35] - 2024-03-28

### Fixed

- Update notification leading to release notes when on beta [#2682].
- The filters revert to the pre-installed ones when importing settings [#2735].

[4.3.35]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.31...v4.3.35
[#2682]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2682
[#2735]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2735

## [4.3.31] - 2024-03-11

### Changed

- Check diff updates once in a hour.
- Updated [@adguard/tswebextension] to v1.0.16.
- Updated [@adguard/tsurlfilter] to v2.2.15.
- Updated [@adguard/scriptlets] to v1.10.1.

### Fixed

- Memory leak with parsed tags from filter rules.
- Applying of `$all` modifier rules [#2620].
- Settings fail to open on the very first attempt [#2712].
- All groups and filters are disabled after installation [#2713].
- Custom filter adding modal [#2715].
- Send `stealth.block_trackers` during issues reporting [#2721].
- `$popup` modifier block other types of resources [#2723].
- `$popup` should not disable simple blocking rule [#2728].

[4.3.31]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.13...v4.3.31
[#2620]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2620
[#2712]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2712
[#2713]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2713
[#2715]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2715
[#2721]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2721
[#2723]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2723
[#2728]: https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2728

## [4.3.14] - 2024-06-02

### Fixed

- Cosmetic rules do not work in Opera [#2704](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2704) and [#2705](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2705).

## [4.3.13] - 2024-01-30

### Added

- Added Edge and Opera dev build.
- Detecting dangerous rules.

### Fixed

- Not all Custom filters shown [#2693](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2693).

## [4.3.10] - 2024-01-20

### Fixed

- Automatic filters update does not work in mobile browsers [#2423](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2423).

## Changed

- Updated [@adguard/filters-downloader] to v2.0.7.

## [4.3.4] - 2024-01-16

### Added

- Getting user consent on annoyances filter enabling.

### Fixed

- Fixed compatibility for minimum supported versions [#2661](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2661).
- Filters group not opening if some text is selected on the page [#2662](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2662).

### Changed

- Download and apply differential updates [#2586](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2586).
- Updated [@adguard/tswebextension] to v1.0.8.
- Updated [@adguard/tsurlfilter] to v2.2.9.
- Updated [@adguard/scriptlets] to v1.9.105.
- Updated [@adguard/filters-downloader] to v2.0.4.

## [4.2.240] - 2023-12-15

### Added

- Info about `@adguard/tswebextension`, `@adguard/tsurlfilter`, `@adguard/extended-css` and `@adguard/scriptlets` versions to the options page's About tab [#2237](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2237).

### Changed

- Updated [@adguard/tswebextension] to v1.0.5.
- Updated [@adguard/tsurlfilter] to v2.2.8.
- Updated [@adguard/scriptlets] to v1.9.101.

### Fixed

- `$$` rules break encoding on some websites [#2249](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2249).
- TSUrlFilter library loading by Fullscreen User Rules Editor
  [#2412](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2412).
- Displaying of Stealth Mode modified cookie rules in Filtering log as "Modified".
  [#2512](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2512).
- Highlighting of `$inline-font` and `$inline-script`
  [#2609](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2609).
- Scriptlets logging in browser console only if Filtering log is opened
  [#2584](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2584).
- Filters updating notification styles
  [#2309](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2309).

## [4.2.228] - 2023-11-27

### Fixed

- Logging of cosmetic rules applying.

## [4.2.226] - 2023-11-22

### Added

- Macedonian language support [#2574](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2574).

### Changed

- Remove "AdGuard settings..." from context menu on options.html [#2258](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2258).
- Updated [@adguard/tswebextension] to v0.4.6.
- Updated [@adguard/tsurlfilter] to v2.2.6.
- Updated [@adguard/filters-downloader] to v1.1.23.
- Updated [@adguard/scriptlets] to v1.9.96.

### Fixed

- Filtering log not opening on Firefox for Android [#2563](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2536).
- Firefox Mobile not being correctly picked on a `Report an issue` page [2250](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2250).
- Filtering log crash on blocking requests, which were already allowlisted from applying `$removeparam`, `$removeheader` or `$csp` rules [#2534](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2534).
- Do not use `zh-CN` localized metadata for `zh-TW` browser language
  [#2504](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2504).
- Collect logs only when filtering log is open [#2544](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2544).
- Cannot add a custom filter list with a .php URL [#1723](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/1723).

## [4.2.209] - 2023-11-01

### Fixed

- Resync event listeners after background page wakes up.

## [4.2.208] - 2023-10-23

### Added

- Send `system_version` during issues reporting
  [#2535](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2535).

### Changed

- Updated [@adguard/filters-downloader] to v1.1.20.
- Updated [@adguard/tswebextension] to v0.4.1.
- Updated [@adguard/tsurlfilter] to v2.2.1.
- Updated [@adguard/scriptlets] to v1.9.72.
- Removed gutter of tab buttons on extension's settings page [#2198](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2198).

### Fixed

- Rule patterns and options not being clickable in rule wizard of filtering log [#2204](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2204).

## [4.2.189] - 2023-10-09

### Added

- Fixed stealth mode toggle not triggering configuration reload.
- CSP `trusted-types` directive modifying for response headers
  [#2068](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2068).

### Changed

- Updated [@adguard/tswebextension] to v0.3.21.
- Updated [@adguard/tsurlfilter] to v2.1.12.

### Fixed

- Slow enabling of recommended filters on first group activation
  [#2431](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2431).
- User rules not filtering duplicates on importing
  [#2446](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2446).
- Rule wizard bug with advanced modifier rules
  [#2456](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2456).
- Translation language detection for Filter download page
  [#2430](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2430)
- Do not block a tab loading by `$popup` modifier rule on direct url navigation
  [#2449](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2449).
- Filtering log focus on the active tab
  [#2482](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2482).
- Displaying of applied Stealth Mode options in filtering log request details
  [#2455](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2455).
- Updating of tab title in Filtering log's Tab selector
  [#2428](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2428).
- Displaying of Stealth Mode cookie filtering log events as applied by Stealth Mode
  [#2487](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2487).
- Csp rules breaking rule wizard on unblocking
  [#2448](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2448).
- AdGuard v4.2.168 is not working in the Firefox after update
  [#2501](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2501).

## [4.2.168] - 2023-09-07

### Changed

- Updated [@adguard/tsurlfilter] to v2.1.11.
- Updated [@adguard/tswebextension] to v0.3.16.
- Updated [@adguard/scriptlets] to v1.9.72.

### Fixed

- Extension started downloading filters too often.
- Custom filters names not displaying if added while filtering log is open.
- Do not inject content scripts to the chrome web store pages on extension initialization.
- Blocked CSP reports are not filtered by "Blocked" in the filtering log.
- Redirects are not included into tab's blocked requests count
  [#2443](https://github.com/AdguardTeam/AdguardBrowserExtension/issues/2443).

## [4.2.162] - 2023-08-28

### Changed

- Updated [@adguard/tsurlfilter] to v2.1.10.
- Updated [@adguard/tswebextension] to v0.3.11.
- Updated [@adguard/scriptlets] to v1.9.70.

### Fixed

- Custom filters names not being displayed if added while filtering log is open.
- Do not inject content scripts to the chrome web store pages on extension initialization.

## [4.2.151] - 2023-08-11

### Added

- [@adguard/tswebextension](https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/tswebextension/README.md) MV2 integration.

### Changed

- Moved Adguard API to separate package — [@adguard/api](https://www.npmjs.com/package/@adguard/api).
- Updated [@adguard/tsurlfilter] to v2.1.7.
- Updated [@adguard/scriptlets] to v1.9.62.

[4.3.14]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.13...v4.3.14
[4.3.13]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.10...v4.3.13
[4.3.10]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.3.4...v4.3.10
[4.3.4]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.240...v4.3.4
[4.2.240]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.228...v4.2.240
[4.2.228]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.226...v4.2.228
[4.2.226]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.209...v4.2.226
[4.2.209]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/561737249b2c50c39b8e0ee6eefa5d19726c97b3...v4.2.209
[4.2.208]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.189...561737249b2c50c39b8e0ee6eefa5d19726c97b3
[4.2.189]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.168...v4.2.189
[4.2.168]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.162...v4.2.168
[4.2.162]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.2.151...v4.2.162
[4.2.151]: https://github.com/AdguardTeam/AdguardBrowserExtension/compare/v4.1.57...v4.2.151

[@adguard/agtree]: https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/agtree/CHANGELOG.md
[@adguard/assistant]: https://github.com/AdguardTeam/AdguardAssistant/blob/master/CHANGELOG.md
[@adguard/dnr-converter]: https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/dnr-converter/CHANGELOG.md
[@adguard/dnr-rulesets]: https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/dnr-rulesets/CHANGELOG.md
[@adguard/extended-css]: https://github.com/AdguardTeam/ExtendedCss/blob/master/CHANGELOG.md
[@adguard/filters-downloader]: https://github.com/AdguardTeam/FiltersDownloader/blob/master/CHANGELOG.md
[@adguard/logger]: https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/logger/CHANGELOG.md
[@adguard/re2-wasm]: https://github.com/AdguardTeam/re2-wasm/blob/master/CHANGELOG.md
[@adguard/rules-editor]: https://github.com/AdguardTeam/rules-editor/blob/master/CHANGELOG.md
[@adguard/scriptlets]: https://github.com/AdguardTeam/Scriptlets/blob/master/CHANGELOG.md
[@adguard/tswebextension]: https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/tswebextension/CHANGELOG.md
[@adguard/tsurlfilter]: https://github.com/AdguardTeam/tsurlfilter/blob/master/packages/tsurlfilter/CHANGELOG.md
