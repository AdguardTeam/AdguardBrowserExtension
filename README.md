<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://cdn.adguard.com/public/Adguard/Common/Logos/ext_logo_dark.svg" width="300px" alt="AdGuard Browser Extension" />
        <img src="https://cdn.adguard.com/public/Adguard/Common/Logos/ext_logo.svg" width="300px" alt="AdGuard Browser Extension"/>
    </picture>
</p>
<h3 align="center">Ad blocker with advanced privacy protection features</h3>
<p align="center">
    AdGuard is a fast and lightweight ad blocking browser extension<br/>that effectively blocks all types of ads and trackers.
</p>

<p align="center">
    <a href="https://adguard.com/adguard-browser-extension/overview.html">Website</a> |
    <a href="https://reddit.com/r/Adguard">Reddit</a> |
    <a href="https://x.com/AdGuard">X</a> |
    <a href="https://t.me/adguard_en">Telegram</a>
    <br /><br />
    <a href="https://github.com/AdguardTeam/AdguardBrowserExtension/releases"><img src="https://img.shields.io/github/release/AdguardTeam/AdguardBrowserExtension/all.svg" alt="Latest release" /></a>
    <a href="https://addons.mozilla.org/en-US/firefox/addon/adguard-adblocker/"><img src="https://img.shields.io/amo/v/adguard-adblocker?labelColor=orange" alt="Mozilla Add-on Version" /></a>
</p>

<br />

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://cdn.adguard.com/public/Adguard/Common/adguard_extension_settings_dark.png" width="900px" alt="AdGuard Browser Extension" />
        <img src="https://cdn.adguard.com/public/Adguard/Common/adguard_extension_settings_white.png" width="900px" alt="AdGuard Browser Extension"/>
    </picture>
</p>

AdGuard is a fast and lightweight ad blocking browser extension that effectively blocks all types of ads and trackers on all web pages. We focus on advanced privacy protection features to not just block known trackers, but prevent web sites from building your shadow profile. Unlike its standalone counterparts (AdGuard for Windows, Mac), the browser extension is completely free and open source. You can learn more about the difference [here](https://adguard.com/compare.html).

> AdGuard does not collect any information about you, and does not participate in any acceptable ads program. The only source of income we have is selling premium versions of our software, and we intend to keep it that way.

- [Installation](#installation)
    - [Chrome and Chromium-based browsers](#installation-chrome)
    - [Firefox](#installation-firefox)
    - [Opera](#installation-opera)
    - [Microsoft Edge](#installation-edge)
- [Contribution](#contribution)
    - [Translating AdGuard](#contribution-translating)
    - [Testing AdGuard](#contribution-testing)
    - [Reporting issues](#contribution-reporting)
    - [Other options](#contribution-other)
- [Development](DEVELOPMENT.md)
- [Deployment](DEPLOYMENT.md)
- [Getting Started](#getting-started)
- [Permissions](#permissions-required)
- [Auto-publish builds](#auto-publish-builds)
- [Versioning Schema](#versioning-schema)
- [Minimum supported browser versions](#browser-compatibility)
- [Documentation](#documentation)
<!-- TOC:AMO_REVIEW -->

## <a name="installation"></a> Installation

### <a name="installation-chrome"></a> Chrome and Chromium-based browsers

Install from the [Chrome Web Store](https://agrd.io/extension_chrome).

### <a name="installation-firefox"></a> Firefox

Install from the [Mozilla Add-ons website](https://agrd.io/extension_firefox).

### <a name="installation-opera"></a> Opera

Install from the [Opera Add-ons store](https://agrd.io/extension_opera).

### <a name="installation-edge"></a> Microsoft Edge

Install from the [Microsoft Store](https://agrd.io/extension_edge).

## <a name="contribution"></a> Contribution

We are blessed to have a community that does not only love AdGuard, but also
gives back. A lot of people volunteer in various ways to make other users'
experience with AdGuard better, and you can join them!

We, on our part, can only be happy to reward the most active members of the
community. So, what can you do?

### <a name="contribution-translating"></a> Translating AdGuard

If you want to help with AdGuard translations, please learn more about
translating our products [here](https://adguard.com/kb/miscellaneous/contribute/translate/program/).

### <a name="contribution-testing"></a> Testing AdGuard

You can get a beta version of AdGuard Browser Extension for any browser.
All necessary information on this topic can be found on a
[dedicated page on our website](https://adguard.com/beta.html).

### <a name="contribution-reporting"></a> Reporting issues

GitHub can be used to report a bug or to submit a feature request. To do so, go
to [this page](https://github.com/AdguardTeam/AdguardBrowserExtension/issues)
and click the *New issue* button.

> [!NOTE]
> For the filter-related issues (missed ads, false positives etc.) use
> our [reporting tool](https://link.adtidy.org/forward.html?action=report&app=home&from=github).

### <a name="contribution-other"></a> Other options

Here is a [dedicated page](https://adguard.com/contribute.html) for those who
are willing to contribute.

## <a name="getting-started"></a> Getting Started

After installing the extension from your browser's store:

1. **Click the AdGuard icon** in the browser toolbar to open the popup. Ad blocking is enabled by default with a recommended set of filter lists.
2. **Toggle protection** on or off for the current website using the main switch in the popup.
3. **Open settings** by clicking the gear icon in the popup to access the full options page.
4. **Use the Assistant** by clicking the AdGuard icon, then selecting "Block ads manually" to visually pick and block unwanted page elements.

The extension works out of the box with sensible defaults.

## <a name="permissions-required"></a> Permissions required

### Common permissions for all browsers and manifest versions

- `tabs`                          - required to get the URL of the options page tab
- `webRequest`                    - required to apply cosmetic rules, detect and remove tracking cookies, and count blocked resources
- `cookies`                       - required to delete cookies from requests or change their lifetime
- `contextMenus`                  - required to create a context menu
- `storage`                       - required to save user settings, user rules, and custom filters
- `unlimitedStorage`              - required to save large filter lists
- `webNavigation`                 - required to catch the moment for injecting scriptlets
- `privacy`                       - allows access to browser privacy settings; required in Firefox, optional in Chrome/Edge/Opera

### Permissions for MV2 only

- `<all_urls>`                    - grants access to all websites to apply content scripts and filtering rules
- `webRequestBlocking`            - required to block or modify HTTP requests synchronously

### Permissions for MV3 only

- `host_permissions`              - grants access to all websites (MV3 uses this instead of `<all_urls>`)
- `userScripts`                   - required to let the user subscribe to custom filter lists and evaluate rules from these lists
- `scripting`                     - required to inject the assistant script into pages
- `declarativeNetRequest`         - required to block, redirect, and modify URL requests
- `declarativeNetRequestFeedback` - required to create a log of the blocked, redirected, or modified URL requests

## <a name="auto-publish-builds"></a> Auto-publish builds

Due to the transition from MV2 to MV3, we cannot update our filters remotely.
To keep the filters as fresh as possible, we have configured automated tasks in
our CI plans. These tasks build a new version of the extension after a full
resources update that refreshes the declarative rulesets from the
`@adguard/dnr-rulesets` package and the local script rules.

### Auto-update cycle

We have set up an automated update cycle that regularly syncs with fresh releases from the [`@adguard/dnr-rulesets`](https://www.npmjs.com/package/@adguard/dnr-rulesets) npm package. The update frequency is configured in our [CI build schedule](.github/workflows/auto-build.yml). This ensures our extension stays up-to-date with the latest filter rules.

### Review mode

Auto-builds are published in a single mode: every run performs the full
resources update (including local script rules), writes `expedited=false`, and
requests the standard review for Chrome MV3 beta and release. Before such a
build is published, the auto-build compares it with the extension currently in
the Chrome Web Store. In the standard-review mode, any change inside `filters/`
is allowed, including adding, removing, or changing rules in the existing
rulesets; the skip-review safe-rules check does not apply. `pages/background.js`
may change only together with `filters/local_script_rules.js`, because it
embeds the generated rules module. Adding or removing ruleset declarations in
`manifest.declarative_net_request.rule_resources` is not allowed, and any other
out-of-scope change skips the CWS publish. This guarantees that a manually
reviewed submission never ships unexpected code changes. The check ignores the
CWS `_metadata/` folder, the expected `version` bump made by the build, and the
`update_url` field CWS adds to the published `manifest.json`.

When the comparison finds changes outside the allowed scope, the auto-build
skips the CWS publish for the affected channel instead of failing the build.
The build itself is valid, and the Edge submission is independent of the CWS
scope check, so the build is still submitted to Edge (see
[Edge submission](#edge-submission)). The run is still reported as failed,
because the Chrome Web Store keeps serving the previous build until a
standard-review submission ships the changes; see the recovery notes in
[DEPLOYMENT.md](./DEPLOYMENT.md).

A failed publish is never escalated or retried automatically. Since the Chrome
Web Store sometimes answers HTTP 502 on the publish call after the upload
already succeeded, the auto-build verifies the store state after such a
failure and tells the outcomes apart: the failure was benign when the store
holds the build, real when it does not, and a check error when the store state
cannot be determined (e.g. expired credentials or an API outage).

### Manual hotfix flow

With the current auto-build always using standard review, the skip-review
restriction applies only to the [manual hotfix flow](DEVELOPMENT.md#dev-hotfix-mv3):
**we cannot update the extension with skip review if it contains changes to
filtering script rules**. This is because all script rules are collected during
build time into a file called `local_script_rules.js` (for safe use them with
the scripting API).

Therefore, updates in the manual hotfix flow that include changes to script
rules require the full review cycle in the Chrome Web Store as usual.

### Build process

These automated tasks will run all necessary checks: unit tests, translation checks, and linter. After that, they will update resources, including filters and local script rules, create a build, and run integration tests to ensure the update is safe.

Finally, the new Chrome MV3 beta and release builds are submitted to the
Chrome Web Store for standard review after a successful scope check, and the
Edge MV3 release build is submitted to Edge Add-ons.

### Edge submission

Edge Add-ons reviews every submission and has no skip-review mode, so the
auto-build submits the Edge MV3 release build on every run. Every run refreshes
the Edge local script rules (`local_script_rules.js`) and the filter
translations (`filters_i18n.json`), so the Edge package always ships the JS
rules matching the current declarative rulesets. The Edge submission is
independent of the CWS scope check: a build whose CWS publish is skipped
because of an out-of-scope change is still submitted to Edge, which reviews
every submission. The Edge API has no endpoint that reports the review state:
an upload only replaces the draft, and a publish while a submission is in
review is refused with `InProgressSubmission`. The auto-build passes
`skip-if-in-progress: true`, so such a run reports the submission as skipped
(`state=skipped`) instead of failing; every other failure still fails the job.
The scheduled auto-build is the only job that submits to Edge: manual releases
upload the package as a draft (`publish: false`), and the submission is made
from Partner Center. Edge has a single store listing; there is no Edge beta
channel.

## <a name="versioning-schema"></a> Versioning Schema

The release version (git tag) and the store-facing build number are kept
separate:

- **Git tag / release version** — semver, produced by the release tooling:
    - `v5.6.0` for a release;
    - `v5.6.0-beta.7` for a beta.
- **Manifest / store build number** — 4 integers, `major.minor.patch.build`
  (each `0`-`65535`, no letters and no `+`), required by the browser stores:
  `5.6.0.7`. It is also used in the CHANGELOG heading
  (`## [5.6.0.7-beta]`).

The `package.json` version carries the build number and the DNR rulesets patch:

```
major.minor.patch+build.buildTag.dnrRulesetsVersion
```

- **major.minor.patch**: Standard semantic versioning for the extension codebase.
- **build**: The monotonic build number, used as the fourth part of the
  manifest version (e.g., `7` in `5.6.0.7`). By default, `prepare-release`
  consumes the next value from `build[0]` in `package.json`. An optional
  override can allocate a higher build when another release branch has a
  higher counter. A beta is tagged `v5.6.0-beta.7` with manifest `5.6.0.7`,
  and a release prepared after that beta is tagged `v5.6.0` with manifest
  `5.6.0.8`.
- **buildTag**: A literal delimiter indicating that the next component is the DNR rulesets version.
- **dnrRulesetsVersion**: The patch version of the DNR rulesets, which includes the build date for those rulesets.

Example: preparing `v5.6.0-beta.7` sets `package.json` to
`5.6.0+7.build.20261020120000`, builds manifest `5.6.0.7`, and adds the
`## [5.6.0.7-beta]` CHANGELOG heading.

Auto-builds (`pnpm increment`) increment the `build` counter and update
`dnrRulesetsVersion` to the installed rulesets patch. They create no tag and
preserve `buildTag` and `major.minor.patch`. Historical 4-component tags
are left as they are and are not migrated to the semver form.

## <a name="browser-compatibility"></a> Minimum supported browser versions

The extension supports both Manifest V2 (MV2) and Manifest V3 (MV3) platforms. MV3 is the newer extension platform required by Chrome and other Chromium-based browsers going forward.

<!-- NOTE: see MIN_SUPPORTED_VERSION in ./constants.ts -->

| Browser                     | Version |
|---------------------------- |---------|
| Chromium-based browsers MV2 | ✅ 79   |
| Chromium-based browsers MV3 | ✅ 121  |
| Firefox                     | ✅ 78   |
| Firefox Mobile              | ✅ 113  |
| Opera                       | ✅ 67   |
| Opera MV3                   | ✅ 107  |
| Edge Chromium MV2           | ✅ 80   |
| Edge Chromium MV3           | ✅ 121  |
| Edge Legacy                 | ❌      |

> **Note:** Prerender request handling requires Chromium 106+. The extension
> still supports Chromium 79+ for all other functionality.

## <a name="documentation"></a> Documentation

- [Development](DEVELOPMENT.md) — development setup and build instructions
- [Changelog](CHANGELOG.md) — version history
- [LLM agent rules](AGENTS.md) — guidance for AI coding assistants
