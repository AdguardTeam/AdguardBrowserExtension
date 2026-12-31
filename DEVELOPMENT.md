<!-- omit in toc -->
# Development

- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
  - [Available Scripts](#available-scripts)
  - [Edge MV3 resources](#edge-mv3-resources)
  - [Running Tests](#running-tests)
  - [Nightly E2E tests](#nightly-e2e-tests)
  - [Linting and Type Checking](#linting-and-type-checking)
  - [Building](#building)
  - [Watch Mode](#watch-mode)
- [Common Tasks](#common-tasks)
  - [Linking with the developer build of tsurlfilter/tswebextension](#linking-with-the-developer-build-of-tsurlfiltertswebextension)
  - [Testing tsurlfilter PR builds on CI](#testing-tsurlfilter-pr-builds-on-ci)
    - [Running CI tests locally](#running-ci-tests-locally)
  - [Building the beta and release versions](#building-the-beta-and-release-versions)
    - [Resources Process](#resources-process)
    - [How to generate credentials for `crx` builds](#how-to-generate-credentials-for-crx-builds)
  - [Special building instructions for Firefox reviewers](#special-building-instructions-for-firefox-reviewers)
  - [Analyzing bundle size](#analyzing-bundle-size)
  - [Debug MV3 declarative rules](#debug-mv3-declarative-rules)
    - [How to build the MV3 extension](#how-to-build-the-mv3-extension)
    - [How to install the unpacked extension in the browser](#how-to-install-the-unpacked-extension-in-the-browser)
    - [How to debug rules](#how-to-debug-rules)
    - [Technical information about commands](#technical-information-about-commands)
  - [Hotfix filters for MV3 with skip review](#hotfix-filters-for-mv3-with-skip-review)
    - [Prerequisites](#prerequisites-1)
    - [Steps](#steps)
  - [Update localizations](#update-localizations)
  - [Bundle Size Monitoring](#bundle-size-monitoring)
    - [Key Features](#key-features)
    - [How it works](#how-it-works)
    - [To update the bundle sizes manually](#to-update-the-bundle-sizes-manually)
      - [Steps](#steps-1)
    - [Checking bundle size locally](#checking-bundle-size-locally)
    - [Custom Threshold](#custom-threshold)
- [Project Architecture](#project-architecture)
  - [Background Layers](#background-layers)
    - [Layer responsibilities](#layer-responsibilities)
    - [Supporting modules](#supporting-modules)
    - [Folder structure](#folder-structure)
  - [TypeScript Configuration](#typescript-configuration)
    - [Configuration Files Overview](#configuration-files-overview)
  - [CSS Cascade Layers](#css-cascade-layers)
  - [Rules Editor](#rules-editor)
    - [Dependencies](#dependencies)
    - [WASM Grammar and CSP Requirement](#wasm-grammar-and-csp-requirement)
    - [Editor Component API](#editor-component-api)
- [Environment Variables](#environment-variables)
- [Troubleshooting](#troubleshooting)
  - [`pnpm install` fails with network errors](#pnpm-install-fails-with-network-errors)
  - [ESLint reports `no-restricted-imports` errors](#eslint-reports-no-restricted-imports-errors)
  - [TypeScript errors in IDE but not in CI (or vice versa)](#typescript-errors-in-ide-but-not-in-ci-or-vice-versa)
  - [`lint-staged` leaves a `lint-staged` section in `package.json`](#lint-staged-leaves-a-lint-staged-section-in-packagejson)
  - [Linked tsurlfilter changes not picked up in watch mode](#linked-tsurlfilter-changes-not-picked-up-in-watch-mode)
  - [Bundle size check fails](#bundle-size-check-fails)
- [Additional Resources](#additional-resources)

<a name="dev-requirements"></a>

## Prerequisites

Ensure that the following software is installed on your computer:

- [Node.js][nodejs]: v22 (you can install multiple versions using [nvm][nvm])
- [pnpm][pnpm]: v12.26.0
- [Git][git]
- [Docker][docker] (optional, for CI-like builds and Firefox reviewer builds)

[docker]: https://docs.docker.com/get-docker/
[git]: https://git-scm.com/
[nodejs]: https://nodejs.org/en/download
[nvm]: https://github.com/nvm-sh/nvm
[pnpm]: https://pnpm.io/installation

## Getting Started

1. Clone the repository:

    ```shell
    git clone https://github.com/AdguardTeam/AdguardBrowserExtension.git
    cd AdguardBrowserExtension
    ```

2. Install dependencies:

    ```shell
    pnpm install
    ```

3. (Optional) Copy and configure environment variables:

    ```shell
    cp .env.example .env
    ```

    See [Environment Variables](#environment-variables) for details.

4. Build the extension for a specific browser:

    ```shell
    pnpm dev chrome-mv2
    ```

5. Load the unpacked extension into your browser from `./build/dev/chrome-mv2`.
   See [How to install the unpacked extension](#how-to-install-the-unpacked-extension-in-the-browser)
   for step-by-step instructions.

<a name="dev-build"></a>

## Development Workflow

### Available Scripts

| Command | Description |
| ------- | ----------- |
| `pnpm dev [browser]` | Development build (all browsers if none specified) |
| `pnpm dev <browser> --watch` | Development build with file watching |
| `pnpm beta [browser]` | Beta build |
| `pnpm release [browser]` | Release build |
| `pnpm test` | Run all unit tests (MV2 + MV3) |
| `pnpm test:mv2` | Run MV2 unit tests only |
| `pnpm test:mv3` | Run MV3 unit tests only |
| `pnpm test:integration <target>` | Run integration tests |
| `pnpm test:e2e <env>` | Run extension browser E2E tests for a build env |
| `pnpm test:e2e:nightly <env> --target <target>` | Run the nightly E2E suite for one target |
| `pnpm lint` | Run all linters (ESLint + TypeScript) |
| `pnpm lint:code` | Run ESLint only |
| `pnpm lint:types` | Run TypeScript type checking (MV2 + MV3) |
| `pnpm lint:types:mv2` | TypeScript type checking for MV2 |
| `pnpm lint:types:mv3` | TypeScript type checking for MV3 |
| `pnpm resources` | Prepare MV2 filters and all MV3 resources from the installed rulesets package |
| `pnpm resources:mv3` | Update the DNR rulesets package and prepare resources for all MV3 targets |
| `pnpm resources:blocking-pages` | Update the blocking pages from the Artifact Keeper release |
| `pnpm locales <command>` | Manage localizations (see [Update localizations](#update-localizations)) |
| `pnpm check-bundle-size <env> [browser]` | Check bundle sizes against limits |
| `pnpm update-bundle-size <env> [browser]` | Update bundle size reference values |

Supported `<browser>` values: `chrome-mv2`, `chrome-mv3`, `edge-mv2`, `edge-mv3`, `opera-mv2`, `opera-mv3`, `firefox-amo`, `firefox-standalone`.

`pnpm resources:blocking-pages` downloads the blocking-pages release archive
from the internal Artifact Keeper (`ak.int.agrd.dev`), so the command requires
access to the work network. It extracts the archive with the system `tar`
command, which is available on macOS, Linux, and Windows 10+.

The command pins the expected blocking pages build version and the archive
SHA-256 in `tools/resources/download-blocking-pages.ts`, and it fails when the
`release` channel serves different bytes. When updating the blocking pages,
update both pins and the `CHANGELOG.md` entry.

### Edge MV3 resources

The `edge-mv2` target builds MV2; `edge-mv3` builds MV3 with its own filter resources.
Edge MV3 requires a version of `@adguard/dnr-rulesets` that exports
`BrowserFilters.EdgeMv3` and includes the `edge-mv3` resource set.
The package release is tracked in [AG-59361](https://jira.int.agrd.dev/browse/AG-59361),
following the compiler and filter publication work in
[AG-59359](https://jira.int.agrd.dev/browse/AG-59359) and
[AG-59360](https://jira.int.agrd.dev/browse/AG-59360).

Stable `7.0.<timestamp>` packages (Artifact Keeper dist-tag `stable-7.0`)
include Edge MV3 resources and are fetched from Artifact Keeper; installing them
requires access to the work network. Run `pnpm resources:mv3` to populate
`Extension/filters/edge-mv3`, then build with `pnpm dev edge-mv3 --zip`
(or `beta` / `release`). The build does not substitute Chromium resources when
the Edge resources are missing. Before releasing, record measured bundle sizes
with `pnpm update-bundle-size <env> edge-mv3` for each build environment.

Beta and release workflows publish `edge-mv3.zip` in a dedicated
`edge-standalone-<channel>` artifact through the
`adblocker-webext-edge-<channel>` Deployer module. Apply these modules to the
active Deployer before publishing from a ref with this workflow. Chrome and
Edge static deployments use separate jobs and upload artifacts from the common
extension build. Edge uploads contain only `edge-mv3.zip`, so they do not
overwrite the shared `build.txt` file.

For QA, test both a clean installation and an update from Edge MV2 using the
same extension ID and a higher extension version. Installing an unpacked copy
with a different ID does not exercise migration. Check settings, user rules,
allowlist, custom filters and enabled filter/group states after the update and
after restarting Edge. Check blocking and MV3 rule-limit behavior separately
from data preservation. The scheduled auto-build is the only job that submits
the Edge MV3 ZIP to the existing Edge Add-ons listing; manual release publishing
only uploads it as a draft (`publish: false`), and the submission is made from
Partner Center. Beta builds include the ZIP for QA without publishing it to
Edge Add-ons.

<a name="dev-tests-and-build"></a>

### Running Tests

Unit tests use [Vitest](https://vitest.dev/) with separate projects for MV2 and MV3:

```shell
pnpm test
```

Run tests matching a specific pattern:

```shell
pnpm test <pattern>
```

Integration tests require a built extension:

```shell
pnpm test:integration <TARGET>
# TARGET can be 'dev', 'beta', 'release', same as build targets.
```

Integration tests with userscripts mode selection:

```shell
pnpm test:integration <TARGET> [-u <USERSCRIPTS_MODE>]
# TARGET can be 'dev', 'beta', 'release', same as build targets.
# USERSCRIPTS_MODE can be 'enabled' or 'disabled' (default: both modes)
```

Integration tests with debug mode (page will be stopped after
tests execution) for one of them:

```shell
pnpm test:integration <TARGET> [-d|--debug-test-id <TEST_ID>] [-u <USERSCRIPTS_MODE>]
# TARGET can be 'dev', 'beta', 'release', same as build targets.
# TEST_ID can be extracted from https://testcases.agrd.dev/data.json
# USERSCRIPTS_MODE can be 'enabled' or 'disabled' (default: both modes)
```

Browser E2E tests open popup, options, and filtering log pages for Chrome MV2,
Chrome MV3, and Firefox MV2. They also include a background diagnostics check.
They fail on page load failures, error-level console messages, and unhandled
JavaScript exceptions from UI pages or the extension background context, except
for known-benign transient errors matched by the patterns in
`tools/browser-test/e2e/benign-errors.ts`. Most patterns are scoped to the
background surfaces; only the page-scoped entries can also filter page errors.
Build required zip artifacts before running them:

```shell
pnpm dev chrome-mv2 --zip
pnpm dev chrome-mv3 --zip
pnpm dev firefox-standalone --zip
pnpm test:e2e dev
```

Run one matrix entry while debugging:

```shell
pnpm test:e2e dev --matrix chrome-mv3
```

Browser E2E runs through Vitest, so native Vitest filters work. Matrix `describe`
titles are `chrome-mv2`, `chrome-mv3`, and `firefox-mv2`; each surface also has
its own nested `describe` title, such as `popup`, `options`, `filtering-log`, or
`background`:

```shell
pnpm test:e2e dev --matrix chrome-mv2 -t "chrome-mv2 filtering-log"
pnpm test:e2e dev -t "filtering-log"
```

E2E checks run headless by default. Use `E2E_HEADLESS=false` for headed
local debugging.

Chrome MV2 support is disabled in newer Chromium builds. The E2E runner adds
MV2 compatibility flags, but local runs may still need an older Chromium binary:

```shell
E2E_CHROMIUM_EXECUTABLE_PATH=/path/to/chromium pnpm test:e2e dev --matrix chrome-mv2
```

Firefox E2E runs use the pinned Firefox build: the CI Docker image preinstalls
it at `/opt/firefox` and exposes it via `E2E_FIREFOX_BIN`, which takes
precedence. Locally, selenium-manager resolves the pinned build on Linux when
`E2E_FIREFOX_BIN` is unset; macOS uses the system Firefox. Set
`E2E_FIREFOX_BIN=/path/to/firefox` to test against a specific Firefox build.

The image also preinstalls geckodriver at `/opt/geckodriver` and exposes it via
`E2E_GECKODRIVER_BIN`, so selenium-manager does not download the driver from
GitHub releases during a run; set `E2E_GECKODRIVER_BIN=/path/to/geckodriver` to
use a specific driver locally.

Browser E2E tests live in `e2e.yml`, a reusable workflow that `ci.yml` calls
from the `e2e` job. That job runs on pull requests only: a push or a manual
dispatch skips it, and `all-tests-passed` accepts that skip. On a pull request
a failing E2E run fails the gate. E2E still runs as its own job because it is
slower than unit and integration tests.

### Nightly E2E tests

The nightly suite in `tests/e2e-nightly/` runs the QA scenarios against a built
extension in a real browser: installation, thank-you page, popup, settings,
filters, core filter engine, user rules, allowlist, filtering log, statistics,
tracking protection, and UI. Each section has its own file in `specs/`. The
tests open live websites, so they need network access, and a full run takes
much longer than the browser E2E tests above. The suite is not part of the pull
request checks.

One suite covers three targets:

| Target | Build | Browser |
| --- | --- | --- |
| `chrome-mv3` | `build/<env>/chrome-mv3/` | Playwright Chromium |
| `chrome-mv2` | `build/<env>/chrome-mv2/` | Playwright Chromium |
| `firefox-mv2` | `build/<env>/firefox-amo/` | Playwright Firefox |

Build the targets you need and install the browsers:

```shell
pnpm dev chrome-mv3
pnpm dev chrome-mv2
pnpm dev firefox-amo
pnpm exec playwright install chromium firefox
```

Run the suite for one target:

```shell
pnpm test:e2e:nightly dev --target chrome-mv3
```

The suite runs through Vitest, so native Vitest filters work. Every test title
ends with its `@allure.id`:

```shell
pnpm test:e2e:nightly dev --target firefox-mv2 -t "9319"
pnpm test:e2e:nightly dev --target chrome-mv2 tests/e2e-nightly/specs/popup.vitest.ts
```

The Core Filter Engine cases of test `9318` are the exception: each case takes
its own Allure ID at run time and has only its name in the title. Select one by
name, or all of them by `9318`:

```shell
pnpm test:e2e:nightly dev --target chrome-mv3 -t "Filter: Element hiding rules"
pnpm test:e2e:nightly dev --target chrome-mv3 -t "9318"
```

Tests run headless by default. Use `E2E_HEADLESS=false` to watch a run in the
browser window.

A failed test runs once more. A test that passes on the second attempt does
not fail the run. The end of the output lists every retried test under
`retried tests`, whatever the result of its second attempt.

The Core Filter Engine cases have one more repeat inside the test: when the
QUnit results do not match the expected ones, the case runs again before the
test fails. This repeat is not listed under `retried tests`; the Allure result
of the case shows it as `Attempts: 2`.

Playwright Firefox does not open extension pages on its own. The first
`firefox-mv2` run patches the installed Playwright Firefox build in place. To
keep the shared Playwright cache untouched, install a separate copy and point
the run at it:

```shell
PLAYWRIGHT_BROWSERS_PATH=$PWD/.cache/pw-browsers pnpm exec playwright install firefox
PLAYWRIGHT_BROWSERS_PATH=$PWD/.cache/pw-browsers pnpm test:e2e:nightly dev --target firefox-mv2
```

Each run replaces the reports of its target in
`tests-reports/e2e-nightly/<target>/`:

- `junit.xml` and `allure-results/` — the test results;
- `screenshots/` — screenshots of every open page for a failed test;
- `downloads/` — files the tests export from the extension.

Set `ALLURE_OWNER` to put an owner on the tests that declare one in Allure.
Without it the owner is not set.

#### Running the nightly suite in Docker

The `e2e-nightly-tests` stage of the `Dockerfile` builds the beta extension of
one target and runs the suite against it in the image CI uses, so it needs no
build or browsers on the host:

```shell
DOCKER_BUILDKIT=1 docker build --progress plain \
  --build-arg TEST_RUN_ID="local-$(date +%s)" \
  --build-arg E2E_NIGHTLY_TARGET=chrome-mv3 \
  --target e2e-nightly-tests-output \
  --output type=local,dest=output/e2e-nightly/chrome-mv3 .
```

On an ARM host, such as a Mac with Apple silicon, add
`--platform linux/amd64`: the image installs an x86-64 Firefox build. The
Chromium targets pass under this emulation. Playwright Firefox does not load
the pages the extension opens in a new tab, so run `firefox-mv2` on an x86-64
host.

Build arguments:

| Argument | Value |
| --- | --- |
| `E2E_NIGHTLY_TARGET` | `chrome-mv3`, `chrome-mv2` or `firefox-mv2`; required |
| `E2E_NIGHTLY_FILTER` | Vitest test name filter, e.g. `9319`; empty runs all tests |
| `TEST_RUN_ID` | Any new value, so Docker does not reuse the previous run |

The Allure owner is passed as a BuildKit secret, because a build argument
stays in the image history. Add the flag to the command above and set the
variable for it; without the flag the owner is not set:

```shell
ALLURE_OWNER=<owner> DOCKER_BUILDKIT=1 docker build \
  --secret id=ALLURE_OWNER,env=ALLURE_OWNER \
  ...
```

The stage writes its results to the `--output` directory:

- `tests-reports/e2e-nightly/<target>/` — the same reports as a local run;
- `exit-code.txt` — the exit code of the build or of the test run; `124`
  means the suite did not finish within its two-hour limit.

`docker build` itself succeeds even when tests fail. Check the recorded code:

```shell
bash tools/ci/check-exit-code.sh output/e2e-nightly/chrome-mv3/exit-code.txt "Nightly E2E tests"
```

#### Nightly runs on CI

The `E2E nightly` workflow (`.github/workflows/e2e-nightly.yml`) runs the
suite every day at 00:00 UTC. For each branch listed in `NIGHTLY_BRANCHES` at
the top of the workflow file, it builds the beta extension from the HEAD of
the branch and runs the three targets through the Docker stage above. A
scheduled run takes the workflow file from `master`. A manual run takes it
from the branch it is started on, `master` unless another one is chosen. The
tests and the `Dockerfile` always come from the checked branch.

A scheduled run skips a branch when:

- the branch does not exist or has no `tests/e2e-nightly/` — the run shows a
  warning;
- the HEAD of the branch already has a green `e2e-nightly` status;
- the branch points at the same commit as a branch earlier in the list.

A branch with a red HEAD runs again the next night. A branch that has
`tsurlfilter-dev-pr.txt` is skipped on a green HEAD like any other, so a
tsurlfilter dev build published after the green run is checked only with the
next commit to the branch.

A full run — all three targets, no test filter — sets the `e2e-nightly` commit
status on the checked commit. The status is green only when all three targets
passed, and it links to the run. The run summary lists the branches with the
reason for every skipped one, the result of every target and the links to the
TestOPS launches. The results are:

- `passed`;
- `tests failed`;
- `timeout` — the suite did not finish within its two-hour limit;
- `failed before the tests` — the suite left no JUnit report: the target is
  unknown, the extension build failed or the suite could not start;
- `no result` — the job did not get as far as recording an exit code.

A passed target still has the known failures of the Core Filter Engine cases,
listed per target in `tests/e2e-nightly/data/filter-test-cases.ts`. A case
passes only when exactly its listed QUnit tests fail; an entry with
`optionalFailures` lets them pass too.

To run the suite by hand, start the workflow on the Actions tab or with `gh`:

```shell
gh workflow run e2e-nightly.yml -f ref=my-branch -f target=chrome-mv3 -f test_filter=9319
```

| Input | Value |
| --- | --- |
| `ref` | Branch to check, even when its HEAD is green; empty checks the branches of `NIGHTLY_BRANCHES`. A branch that does not exist or has no `tests/e2e-nightly/` fails the run |
| `target` | `all` (default), `chrome-mv3`, `chrome-mv2` or `firefox-mv2` |
| `test_filter` | Vitest test name filter, e.g. `9319`; empty runs all tests |
| `publish_allure` | Upload the results to TestOPS; off by default, a scheduled run always uploads |

A partial run — one target or a test filter — sets no commit status and
sends no notification.

Every target job keeps the artifact `e2e-nightly-<branch>-<target>` for 7
days; a `/` in the branch name is replaced with `-`. It holds:

- `tests-reports/e2e-nightly/<target>/` — the same reports as a local run;
- `docker-build.log` — the output of the Docker build, the only place with the
  log of the tests;
- `exit-code.txt` — the exit code of the build or of the test run.

The workflow runs in `AdGuardSoftwareLimited/browser-extension` only: in the
public mirror its jobs are skipped.

It reads the TestOPS token from the `TOKEN_TESTOPS` repository secret. While
the secret is empty, nothing is uploaded and the run shows a warning.

The workflow reads these variables:

| Variable | Purpose |
| --- | --- |
| `ALLURE_ENDPOINT` | TestOPS address |
| `ALLURE_PROJECT_ID` | TestOPS project |
| `ALLURE_OWNER` | Owner the tests put into their Allure results |

A failed upload to TestOPS shows a warning and does not make the run red.

The `notify` job reports failures and recoveries to
`#adguard-extension-vcs` through the shared `alert` composite action. A failed
full run posts one alert that lists the failed jobs; a repeated failed run
replies in the alert thread without a mention. The first green full run after
a failure posts `recovered` in that thread. A scheduled run mentions the
`@extensions-duty` Slack group; a manual run mentions the user who started the
run.

Partial runs (one target or a test filter), runs with no branch to check and
cancelled runs send no notification. A failed `plan` step still posts a
failure alert.

#### Writing nightly tests

- One test per `@allure.id`, in the file of its section under `specs/`. Test
  files end with `.vitest.ts`; unit tests of the suite's own helpers end with
  `.test.ts` and run with `pnpm test`.
- One test serves all targets. Where a target needs different steps, branch
  on `isFirefoxTarget()` or `isMv3Target()` from `targets.ts`. Do not create
  per-browser copies of tests, page objects, or helpers.
- A test that does not apply to a target is declared with
  `testForTargets([...], 'reason')` from `helpers/test-for-targets.ts`, so the
  report shows it as skipped on that target.
- A filter test case of the `Testcases work correctly` block needs its name
  and Allure id in `data/filter-test-cases.ts` and its own `test` block in
  `specs/core-filter-engine.vitest.ts`.
- Work with pages through the page objects in `pages/`. Open extension pages
  with `buildExtensionUrl()`, and click with `clickForTarget()` where Firefox
  needs the fallback click.
- Check the blocker status on the AdGuard test page with
  `waitForBlockerStatus()` of `AdguardTestPage`. A single read right after the
  page loads can run before the extension applies its rules.
- Text-based locators always pass `exact: true`.
- Use the wait constants from `utils/time-utils.ts` instead of numbers, and
  close the pages a test opens.
- The pages and the filter list written for the suite are served from
  `https://testcases.agrd.dev/E2E/`; their addresses are the `FIXTURE_*`
  constants in `data/constants.ts`. Files a test uploads live in
  `attachments/` and are resolved with `getAttachmentPath()`.
- Do not put e-mail addresses, personal or internal hosts, or credentials
  into the suite.

<a name="dev-linter"></a>

### Linting and Type Checking

The project uses ESLint with the Airbnb TypeScript configuration and strict TypeScript type checking.

Run all linters:

```shell
pnpm lint
```

Run ESLint only:

```shell
pnpm lint:code
```

Run TypeScript type checking:

```shell
pnpm lint:types        # Both MV2 and MV3
pnpm lint:types:mv2    # MV2 only
pnpm lint:types:mv3    # MV3 only
```

Pre-commit hooks (via [Husky](https://typicode.github.io/husky/) and lint-staged) automatically lint staged files.

> [!NOTE]
> Before submitting a pull request, always run `pnpm lint` and `pnpm test` to verify
> all checks pass. See the review checklist in [AGENTS.md](./AGENTS.md) for the full
> pre-submission checklist.

### Building

Build the dev version for all browsers:

```shell
pnpm dev
```

This will create a build directory with unpacked extensions for all browsers:

```shell
build/dev/chrome-mv2
build/dev/chrome-mv3
build/dev/edge-mv2
build/dev/edge-mv3
build/dev/firefox-amo
build/dev/firefox-standalone
build/dev/opera-mv2
build/dev/opera-mv3
```

Build for a specific browser:

```shell
pnpm dev <browser>
```

Where `<browser>` is one of: `chrome-mv2`, `chrome-mv3`, `edge-mv2`, `edge-mv3`, `opera-mv2`, `opera-mv3`, `firefox-amo`,
`firefox-standalone`. For example:

```shell
pnpm dev chrome-mv2
```

The canonical MV2 targets are `chrome-mv2`, `edge-mv2`, and `opera-mv2` for
`dev`, `beta`, and `release`. The old `chrome`, `edge`, and `opera` commands
remain aliases, but write only to the new manifest-specific output paths.
Bundle-size commands also use the canonical target names.

Build a Chrome MV2 CRX with `pnpm dev chrome-mv2-crx` (or `pnpm beta chrome-mv2-crx`
with the production signing certificate). The old `chrome-crx` command remains
an alias. The output is `build/<env>/chrome-mv2.crx`.

CI dev downloads use `chrome-mv2-dev.zip`, `edge-mv2-dev.zip`,
`opera-mv2-dev.zip`, and `chrome-mv2-dev.crx`. MV3 and Firefox package names are
unchanged. See [deployment artifact naming](DEPLOYMENT.md#artifact-naming-and-compatibility)
for the stable filenames used by static downloads and store publishing.

### Watch Mode

Run the dev build in watch mode to automatically rebuild on file changes:

```shell
pnpm dev --watch
```

Or for a specific browser:

```shell
pnpm dev <browser> --watch
```

## Common Tasks

<a name="dev-link"></a>

### Linking with the developer build of tsurlfilter/tswebextension

Since version v4.0, AdGuard browser extension uses an open source library
[tsurlfilter] that implements
the filtering engine.

While developing the browser extension it may be required to test the changes
to `tsurlfilter`. Here's what you need to do to link your local dev build
to the local dev build of `tsurlfilter`.

1. Clone and build [tsurlfilter] libraries.

1. You have two options to link the packages:

    - **Option 1**: Link the packages globally:

        1. Go to the `tsurlfilter/packages/tsurlfilter` or `tsurlfilter/packages/tswebextension` directory.

        1. Run the following command:

            ```shell
            pnpm link --global
            ```

           This command will create a symlink to the package in the global `node_modules` directory.

        1. Once you have the packages linked globally, you can link them to the browser extension.
           Just run the following command in the root directory of the browser extension:

            ```shell
            pnpm link @adguard/tsurlfilter
            ```

    - **Option 2**: Link the packages by path:

        1. Just run the following command in the root directory of the browser extension:

            ```shell
            pnpm link <path-to-tsurlfilter/packages/tsurlfilter>
            ```

1. If you want to unlink the packages, just run `pnpm unlink @adguard/tsurlfilter`
   or `pnpm unlink @adguard/tswebextension` in the root directory of the browser extension
   regardless of the linking option you chose.

   > [!WARNING]
   > pnpm will modify the lock file when linking packages. See <https://github.com/pnpm/pnpm/issues/4219>.

   > [!NOTE]
   > If you want to list linked packages, run `pnpm list --depth 0` in the root directory of the browser extension
   > which will show you all dependencies. Linked packages have a version like `link:../path/to/package`.

1. Build the browser extension in the watch mode:

    ```shell
    pnpm dev <browser> --watch --no-cache
    ```

   `--no-cache` flag is required to rebuild the extension on changes in the linked packages.

[tsurlfilter]: https://github.com/AdguardTeam/tsurlfilter

<a name="dev-ci-link"></a>

### Testing tsurlfilter PR builds on CI

CI builds use Docker multi-stage builds defined in `Dockerfile`; all
`@adguard/*` dependencies normally resolve from npm. To run the **whole CI
pipeline** against an unmerged tsurlfilter pull request, use the dev builds
that the DevEx bridge (`devex-bridge.yml` in the tsurlfilter repo) publishes
to the internal Artifact Keeper npm registry on every push to the PR
(`<next-patch>-dev.pr<N>.<run_number>` versions of the six bridged packages).

1. Make sure the tsurlfilter PR is open (a draft is fine) and the bridge has
   published its dev builds (the bridge posts a "Dev builds published"
   comment on the PR).

1. On your extension branch, create `tsurlfilter-dev-pr.txt` in the repo
   root containing just the PR number:

    ```shell
    echo 26 > tsurlfilter-dev-pr.txt
    git add tsurlfilter-dev-pr.txt && git commit -m "Pin tsurlfilter PR 26 dev builds" && git push
    ```

   From then on, every CI job on that branch (lint, unit tests, integration
   tests, e2e, dev builds) pins the highest published bridge run for that
   tsurlfilter PR (all six packages must be present for the selected run) via
   workspace-local `overrides` in `pnpm-workspace.yaml` before building.
   Nothing extra is committed — the overrides are applied inside the CI
   workspace only. Pin mode also writes a temporary
   `blockExoticSubdeps: false` setting with the
   `# Added by use-dev-builds.ts: dev overrides use tarball URLs.` marker
   comment so pnpm 12 allows tarball URL overrides; `--remove` deletes both,
   while a pre-existing `blockExoticSubdeps: false` is preserved.

1. QA artifacts: run **Actions → tsurlfilter dev builds → Run workflow**
   (optionally passing a different PR number or an exact run number) and
   download the `dev-builds-tsurlfilter-pr<N>` zips and
   `chrome-mv2-dev-crx-tsurlfilter-pr<N>` from the run. The workflow also
   auto-triggers on pushes that change `tsurlfilter-dev-pr.txt`.

1. **Remove `tsurlfilter-dev-pr.txt` before you merge the branch.** The pin
   belongs to a feature branch only. CI fails loudly on master when the file
   is present. On any other branch the pin lands silently, and every branch
   and pull request based on it then builds against that tsurlfilter PR. The
   pinned dev builds expire after the 7-day Artifact Keeper TTL, so every CI
   job then fails at the pin step until the file is removed:

    ```shell
    git rm tsurlfilter-dev-pr.txt && git commit -m "Unpin tsurlfilter dev builds" && git push
    ```

> [!NOTE]
> After a new push to the tsurlfilter PR, just re-run the failed/pending CI
> job — the pin selects the highest published bridge run for that PR across
> all six packages and requires the complete set (the bridge publishes every
> package with the same run number). If the highest run is incomplete (a
> publish leg failed), the pin fails loudly instead of falling back to an
> older run; AK's `devex` dist-tag and publication order are not used.
> Head-scoped legacy builds are ignored, so a PR whose builds predate the
> run-number change needs a new push. Run the **tsurlfilter dev builds** QA
> workflow and pass the exact workflow run number to its `run` input if you
> need a specific run.

> [!TIP]
> Locally, prefer `pnpm link` for fast iteration (see above). To reproduce
> CI exactly, you can instead pin the AK dev builds in your working copy
> with the same tool the CI action runs:
> `pnpm tsx tools/ci/use-dev-builds.ts --pr <N> --run <run-number> --extension . --with-dnr-converter --with-css-tokenizer --with-agtree --with-tsurlfilter --with-dnr-rulesets --with-tswebextension`
> (undo with `--remove --extension .`; it removes the dev pins, the temporary
> `blockExoticSubdeps: false` setting and its marker comment, then refreshes
> the lockfile). Do not commit the resulting `pnpm-workspace.yaml` /
> `pnpm-lock.yaml` changes.

#### Running CI tests locally

You can run the same CI tests locally using Docker:

```shell
# Run unit tests
docker build --platform linux/amd64 -f Dockerfile --target unit-tests-output --output type=local,dest=output .

# Run linter
docker build --platform linux/amd64 -f Dockerfile --target lint-output --output type=local,dest=output .

# Build dev artifacts
docker build --platform linux/amd64 -f Dockerfile --target dev-build-output --output type=local,dest=output .
```

> [!NOTE]
> The `base` image is built for `linux/amd64` only. The `--platform linux/amd64`
> flag keeps these commands working on ARM hosts such as Apple Silicon through
> emulation. Emulated builds can be slower than native builds.

> [!TIP]
> Pass `--build-arg TEST_RUN_ID=$(date +%s)` to bust the cache and force a fresh run.
<a name="dev-beta-and-release"></a>

### Building the beta and release versions

Before building the release version, you should manually download the necessary
filter resources that will be included in the build.

```shell
pnpm resources
```

> [!TIP]
> `pnpm resources` already prepares Chrome, Opera and Edge MV3 resources from
> the installed `@adguard/dnr-rulesets` package. Run `pnpm resources:mv3` when you
> need to update that package to its latest published version or prepare only MV3
> resources. It repeats MV3 preparation, so both commands are not required for
> every build. To refresh all targets with a new package, run `pnpm resources:mv3`
> first, then `pnpm resources`.

#### Resources Process

The `pnpm resources` command performs the following steps:

1. **Downloads MV2 filters**: Fetches filter metadata and filter rules for Chromium, Edge, Firefox and Opera.
2. **Copies MV3 resources**: Loads the Chrome, Opera and Edge resource sets from the installed `@adguard/dnr-rulesets` package; this command does not update the package.
3. **Updates local script rules**: Refreshes testcase rules, extracts Firefox script rules and prepares bundled local script resources for every MV3 target.
4. **Extracts unsafe MV3 rules**: Moves unsafe rules into ruleset metadata, leaving room in the session-rule quota.
5. **Finds dangerous rules** (optional): Uses TokenGuard when `TOKENGUARD_API_KEY` is provided to check script rules and `$replace` rules.

The MV3-only command (`pnpm resources:mv3`) performs these steps:

1. **Updates dnr-rulesets package**: Installs the latest stable
   `@adguard/dnr-rulesets` version of the line pinned in `package.json` (`7.0`
   for a `7.0.0` or `~7.0.<timestamp>` spec) via
   `tools/resources/update-dnr-rulesets.ts`. An exactly pinned prerelease is
   retained so preparing resources cannot downgrade it, and an exact stable pin
   is left untouched on the public registry; a range pin is refreshed from npm
   only when that line is actually published there (the 7.0 line is Artifact
   Keeper-only). `auto-build.yml` still sets `DNR_RULESETS_REGISTRY` explicitly
   (`${ARTIFACT_KEEPER_URL}/npm/npm-internal`, also passed to the Docker build
   as `--build-arg`). Both release workflows require a non-empty
   `ARTIFACT_KEEPER_URL` and fail fast otherwise; they run the freshness guard
   (`prepare-release.yml`, `publish-release.yml`) and may run the updater
   (`prepare-release.yml` `update-resources`) against Artifact Keeper. For
   local/CLI runs, `check-resources-freshness` and `update-dnr-rulesets` use
   the `${ARTIFACT_KEEPER_URL}/npm/npm-internal` fallback when
   `ARTIFACT_KEEPER_URL` is in the environment; an explicit
   `DNR_RULESETS_REGISTRY` still overrides it. Without either variable, the
   public npm registry is used (export `ARTIFACT_KEEPER_URL` locally only while
   on the VPN). Artifact Keeper avoids npm rate limiting on shared CI egress
   IPs; there the updater prefers the line's `stable-<line>` dist-tag and falls
   back to the newest `<line>.<timestamp>` version. A registry pointer that
   resolves older than the pin (for example a lagging `stable-<line>` tag)
   keeps the pin and warns instead of rolling the rulesets back. The Artifact
   Keeper `npm-internal` repository hosts the
   `@adguard/dnr-rulesets` tarball, so only that package is fetched from it —
   the rest of the dependency tree resolves from npm. The workspace declares the
   Artifact Keeper registry URL in `pnpm-workspace.yaml` so pnpm 12 can verify
   and fetch locked tarballs hosted there. Its `prefix: ak` only adds an
   explicit alias for `ak:` specifiers and does not route the `@adguard` scope,
   so ordinary range resolution of `@adguard/dnr-rulesets` and every other
   package stays on npm. When resolving from AK (for example in CI or for the
   Artifact-Keeper-only 7.0 line), the resources updater and the committed
   lockfile use AK tarball URLs; the tarball URL recorded in `pnpm-lock.yaml`
   is rewritten back to `registry.npmjs.org` once the fresh version is
   confirmed published there, so installs keep working where Artifact Keeper is
   unreachable (e.g. the public mirror). A frozen install whose lockfile still
   records an AK tarball URL needs work-network access until that rewrite
   happens.
2. **Copies MV3 resources**: Loads the prebuilt filters, metadata and declarative rulesets for Chrome, Opera and Edge from the updated package.
3. **Updates local test script rules**: Fetches script rules from test cases.
4. **Updates local resources for MV3**: Prepares bundled local script resources for all three MV3 targets.
5. **Finds dangerous rules** (optional): If `TOKENGUARD_API_KEY` is provided, uses the TokenGuard API to analyze potentially dangerous script rules and `$replace` rules in the filters
6. **Extracts unsafe rules**: Moves unsafe rules into ruleset metadata using the same session-rule budget as `pnpm resources`.

With `--local-resources=<browsers>` (e.g. `--local-resources=edge-mv3`), the
declarative rulesets are still updated for every MV3 target, but the local
resources update runs only for the listed targets: the other targets keep their
committed local script rules and filter translations, so only the declarative
rulesets are copied for them. A listed target gets a full local resources
update, which also copies the filter translations (`filters_i18n.json`) and the
local script rules (`local_script_rules.json`). The testcases refresh (step 3)
runs only on a full update: it depends on the testcases API, which a scoped
update must not. The MV3 local script rules embed the statically imported
`TESTCASES_RULES`, so a scoped update still uses the committed list.

With `--local-resources=none`, MV3 preparation copies only declarative rulesets
and skips translation, testcase and local script updates. This mode is intended
for a declarative-rulesets-only update, not normal builds.

See [dangerous rules documentation](tools/resources/dangerous-rules/README.md) for more details about the dangerous rules detection process.

```shell
pnpm beta
pnpm release
```

You will need to put certificate.pem file to the `./private/AdguardBrowserExtension` directory. This
build will create unpacked extensions and then pack them (crx for Chrome).

For testing purposes for `dev` command credentials taken from `./tests/certificate-test.pem` file.

WARNING: DO NOT USE TEST CREDENTIALS FOR PRODUCTION BUILDS, BECAUSE THEY ARE AVAILABLE IN PUBLIC.

#### How to generate credentials for `crx` builds

You can use [Crx CLI `keygen`](https://github.com/thom4parisot/crx#crx-keygen-directory)
to generate credentials for `crx` builds, see the example below:

```bash
# Command will generate `key.pem` credential in the `./private/AdguardBrowserExtension` directory
pnpm crx keygen ./private/AdguardBrowserExtension
```

<a name="dev-for-firefox-reviewers"></a>

### Special building instructions for Firefox reviewers

1. To ensure that the extension is built in the same way, use the docker image:

    ```shell
    docker run --rm -it \
        -v "$(pwd)":/workspace \
        -w /workspace \
        adguard/extension-builder:22.23--0.4.1--1 \
        /bin/bash
    ```

1. Inside the docker container, install the dependencies:

    ```shell
    pnpm install
    ```

1. To build the **BETA** version, run:

    ```shell
    pnpm beta firefox-standalone
    ```

1. Navigate to the build directory:

    ```shell
    cd ./build/beta
    ```

1. Compare the generated `firefox-standalone.zip` file with the uploaded one.

If you need to build the **RELEASE** version:

1. Run:

    ```shell
    pnpm release firefox-amo
    ```

1. Navigate to the build directory:

    ```shell
    cd ./build/release
    ```

1. Compare the generated `firefox-amo.zip` file with the uploaded one.

<a name="dev-bundle-size"></a>

### Analyzing bundle size

If you want to analyze the bundle size, run build with the `ANALYZE` environment:

```shell
pnpm cross-env ANALYZE=true pnpm <build command>
```

So, for example, if you want to analyze the beta build for Chrome, run:

```shell
pnpm cross-env ANALYZE=true pnpm beta chrome-mv2
```

Or if you want to analyze all beta builds, run:

```shell
pnpm cross-env ANALYZE=true pnpm beta
```

Analyzer will generate reports to the `./build/analyze-reports` directory in the following format:

```shell
build/analyze-reports
├── <browser-name>-<build-type>.html
```

<a name="dev-debug-mv3"></a>

### Debug MV3 declarative rules

If you want to debug MV3 declarative rules and check exactly which rules have been applied to requests, you can build and install the extension as described in the sections below. This will allow you to view the applied declarative rules in the filtering log.

Additionally, you can edit filters and rebuild DNR rulesets without rebuilding the entire extension, which may be useful for debugging purposes.

<a name="dev-debug-mv3-how-to-build"></a>

#### How to build the MV3 extension

1. Ensure that you have installed all dependencies as described in the [Prerequisites](#prerequisites) section.

    ```shell
    pnpm install
    ```

1. Run the following command in the terminal:

    ```shell
    pnpm dev chrome-mv3 # OR: opera-mv3, edge-mv3
    ```

1. The built extension will be located in the following directory:

    ```shell
    ./build/dev/chrome-mv3 # OR: opera-mv3, edge-mv3
    ```

#### How to install the unpacked extension in the browser

1. Turn on developer mode:

   ![Developer mode](https://cdn.adtidy.org/content/Kb/ad_blocker/browser_extension/developer_mode.png)

1. Click *Load unpacked*:

   ![Load unpacked](https://cdn.adtidy.org/content/Kb/ad_blocker/browser_extension/load_unpacked.png)

1. Select the extension directory and click `Select`:

   ![Select](https://cdn.adtidy.org/content/Kb/ad_blocker/browser_extension/select.png)

#### How to debug rules

You can debug and update DNR rulesets without rebuilding the entire extension. There are two main workflows:

**A. Automatic (recommended for most cases):**

1. **Build the extension** (if not done yet):

    ```shell
    pnpm install
    pnpm dev chrome-mv3 # OR: opera-mv3, edge-mv3
    ```

1. **Start watching for filter changes:**

    ```shell
    pnpm debug-filters:watch
    ```

    - This command has `-b, --browser <browser>` option to specify the browser target.
      Available browsers: `chrome-mv3`, `opera-mv3`, `edge-mv3`.
      Default: `chrome-mv3`.
    - This will extract text filters to `./build/dev/<browser>/filters` and watch for changes.
    - When you edit and save any filter file, DNR rulesets will be rebuilt automatically.

1. **Reload the extension in your browser** to apply new rulesets.

**B. Manual (for advanced/manual control):**

1. **Build the extension** (if not done yet):

    ```shell
    pnpm install
    pnpm dev chrome-mv3 # OR: opera-mv3, edge-mv3
    ```

1. **Extract text filters:**

    ```shell
    pnpm debug-filters:extract
    ```

    - This command has `-b, --browser <browser>` option to specify the browser target.
      Available browsers: `chrome-mv3`, `opera-mv3`, `edge-mv3`.
      Default: `chrome-mv3`.

1. **Edit the text filters** in `./build/dev/<browser>/filters` as needed.

1. **Convert filters to DNR rulesets:**

    ```shell
    pnpm debug-filters:convert
    ```

    - This command has `-b, --browser <browser>` option to specify the browser target.
      Available browsers: `chrome-mv3`, `opera-mv3`, `edge-mv3`.
      Default: `chrome-mv3`.

1. **Reload the extension in your browser** to apply new rulesets.

> [!TIP]
> To download the latest available text filters, run:
>
> ```shell
> pnpm debug-filters:load
> ```
>
> - This command has `-b, --browser <browser>` option to specify the browser target.
>   Available browsers: `chrome-mv3`, `opera-mv3`, `edge-mv3`.
>   Default: `chrome-mv3`.

If you see an exclamation mark in the filtering log, it means the assumed rule (calculated by the engine) and the applied rule (converted to DNR) are different. Otherwise, only the applied rule (in DNR and text ways) will be shown.

<a name="dev-technical-info-about-debug-commands"></a>

#### Technical information about commands

- **Watch for changes and auto-convert:**

    ```shell
    pnpm debug-filters:watch
    # Under the hood:
    pnpm exec dnr-rulesets watch \
        # Enable extended logging about rulesets, since it is optional - it can be removed
        --debug \
        # Path to the extension manifest
        # Where <browser> is the browser target, can be 'chrome-mv3', 'opera-mv3', 'edge-mv3'
        ./build/dev/<browser>/manifest.json \
        # Path to web-accessible-resources directory (needed for $redirect rules)
        # relative to the root directory of the extension (because they will be
        # loaded during runtime).
        /web-accessible-resources/redirects
    ```

- **Load latest text filters and metadata:**

    ```shell
    pnpm debug-filters:load
    # Under the hood:
    pnpm exec dnr-rulesets load \
        # This will load latest text filters with their metadata
        --latest-filters \
        # Browser target, can be 'chromium-mv3', 'opera-mv3', 'edge-mv3'
        # Note: `chrome-mv3` is automatically converted to `chromium-mv3`
        # when you run `pnpm debug-filters:load chrome-mv3` command.
        --browser <browser> \
        # Destination path for text filters
        # Where <browser> is the browser target, can be 'chrome-mv3', 'opera-mv3', 'edge-mv3'
        ./build/dev/<browser>/filters
    ```

- **Manual conversion:**

    ```shell
    pnpm debug-filters:convert
    # Under the hood:
    pnpm exec tsurlfilter convert \
        # Enable extended logging about rulesets
        --debug \
        # Path to the directory with text filters
        # Where <browser> is the browser target, can be 'chrome-mv3', 'opera-mv3', 'edge-mv3'
        ./build/dev/<browser>/filters \
        # Path to web-accessible-resources directory (needed for $redirect rules)
        # relative to the root directory of the extension (because they will be
        # loaded during runtime).
        /web-accessible-resources/redirects \
        # Destination path for converted DNR rulesets
        # Where <browser> is the browser target, can be 'chrome-mv3', 'opera-mv3', 'edge-mv3'
        ./build/dev/<browser>/filters/declarative
    ```

- **Extract text filters from DNR rulesets:**

    ```shell
    pnpm debug-filters:extract
    # Under the hood:
    pnpm exec tsurlfilter extract-filters \
        # Path to the directory with DNR rulesets
        # Where <browser> is the browser target, can be 'chrome-mv3', 'opera-mv3', 'edge-mv3'
        ./build/dev/<browser>/filters/declarative \
        # Path to save extracted text filters
        # Where <browser> is the browser target, can be 'chrome-mv3', 'opera-mv3', 'edge-mv3'
        ./build/dev/<browser>/filters
    ```

For all command options, use `--help`, e.g.:

```shell
pnpm exec dnr-rulesets watch --help
pnpm exec tsurlfilter convert --help
```

<a name="dev-hotfix-mv3"></a>

### Hotfix filters for MV3 with skip review

This guide explains how to update MV3 rulesets and submit them for Chrome Web Store fast-track review (skip review).

#### Prerequisites

- Ensure you're on the branch you want to hotfix (beta or release)
- Have the necessary permissions to upload to Chrome Web Store

#### Steps

1. **Navigate to the filters directory:**

    ```shell
    cd Extension/filters
    ```

2. **Extract text rules from DNR rulesets:**

    ```shell
    npx tsurlfilter extract-filters ./chromium-mv3/declarative ./extracted
    ```

    Text rules are now located in the `./extracted` folder.

3. **Edit the text rules:**

    Open the extracted text files and make your necessary changes to fix the rules.

4. **Convert text rules back to DNR rulesets:**

    ```shell
    npx tsurlfilter convert ./extracted /web-accessible-resources/redirects ./chromium-mv3/declarative --prettify-json=false
    ```

5. **Exclude unsafe rules:**

    ```shell
    npx dnr-rulesets exclude-unsafe-rules ./chromium-mv3/declarative --prettify-json=false
    ```

6. **Review changes:**

    Check `git diff` for anything unusual to ensure everything is correct. Some differences like rule reordering are expected and acceptable.

7. **Return to project root and download the latest extension:**

    ```shell
    cd ../../
    ```

    For **release** version:

    ```shell
    pnpm tsx tools/skip-review/download-latest-extension-mv3.ts release
    ```

    For **beta** version:

    ```shell
    pnpm tsx tools/skip-review/download-latest-extension-mv3.ts beta
    ```

8. **Verify changes are acceptable for skip-review:**

    Make sure you're on the correct branch that is currently deployed as release/beta.

    For **release** version:

    ```shell
    pnpm tsx tools/skip-review/check-changes-for-cws.ts ./tmp/extension-release-latest ./build/release/chrome-mv3
    ```

    For **beta** version:

    ```shell
    pnpm tsx tools/skip-review/check-changes-for-cws.ts ./tmp/extension-beta-latest ./build/beta/chrome-mv3
    ```

    The tool exits with `0` when the changes are acceptable for skip review,
    `2` when the build is not eligible for skip review, and `1` on a real
    error. Continue to step 9 only after exit `0`. On exit `2`, stop the
    skip-review flow and follow the diagnostic printed by the tool. For a
    scope error, inspect the printed file diffs. If they show `filters/`
    changes left by an unpublished full-resources auto-build, follow the
    [manual hotfix recovery
    instructions](DEPLOYMENT.md#manual-hotfix-scope-recovery). On exit `1`,
    fix the reported error and rerun the check.

9. **Deploy after a successful check:**

    - Run `prepare-release.yml` / `publish-release.yml` (GitHub Actions)
    - Upload the extension to Chrome Web Store
    - Submit for fast-track review

<a name="dev-localizations"></a>

### Update localizations

For detailed localization workflow and best practices, see [Locales Documentation](./tools/locales/README.md#dev-locales).

To download and append localizations run:

```shell
pnpm locales download
```

To upload new phrases to crowdin you need the file with phrases
`./Extension/_locales/en/messages.json`. Then run:

```shell
pnpm locales upload
```

To remove old messages from locale messages run:

```shell
pnpm locales renew
```

To validate translations run:

```shell
pnpm locales validate
```

To show locales info run:

```shell
pnpm locales info
```

<a name="dev-bundle-size-monitoring"></a>

### Bundle Size Monitoring

The browser extension project includes a comprehensive bundle size monitoring system, located in `tools/bundle-size`. This system helps ensure that our extension bundles remain within defined size limits, and that any significant increases are reviewed and justified.

#### Key Features

- Tracks and compares bundle sizes across different build types (`beta`, `release`, etc.) and browser targets (`chrome`, `chrome-mv3`, `edge`, etc.)
- Detects significant size increases using configurable thresholds (default: 10%)
- Ensures the Chrome MV3 bundle stays under the limit set by `MAX_MV3_SIZE_BYTES` in `tools/bundle-size/constants.ts` (32 MB)
- Checks for duplicate package versions using `pnpm`
- Stores historical size data in `.bundle-sizes.json`
- Designed for CI/CD integration (GitHub Actions)
- **For Firefox targets (AMO and Standalone) only**, every individual `.js` file is checked to ensure it does not exceed the 4MB limit imposed by the Firefox Add-ons Store. If any `.js` file is larger than 4MB, the check fails and the offending files are reported.

#### How it works

- On each beta or release build, the system compares the current bundle sizes to the reference values in `.bundle-sizes.json`.
- If any size exceeds the configured threshold, or the MV3 limit from `MAX_MV3_SIZE_BYTES` (or the Firefox `.js` limit from `MAX_FIREFOX_SIZE_BYTES`) is exceeded - the check fails.
- Duplicate package versions are detected and reported.

#### To update the bundle sizes manually

We have defined size limits in the project.

1. When we build the `beta` or `release` version, the build process checks if we're exceeding those limits.
2. If we exceed the limits, the developer should investigate the cause and decide whether the size increase is acceptable.
3. If the new sizes are justified, the developer updates the size values in the package and creates a commit.
4. We then review and approve any changes to the sizes as part of the PR process.

##### Steps

1. Run the build for the desired environment (e.g., `pnpm beta` or `pnpm release`).
2. If the build fails due to bundle size limits, investigate the cause (e.g., new dependencies, large assets).
3. If the increase is justified, update the reference sizes by running:

    ```shell
    pnpm update-bundle-size <buildEnv> [targetBrowser]
    # Example: pnpm update-bundle-size release chrome-mv3
    # Or: pnpm update-bundle-size beta firefox-amo
    # Or: pnpm update-bundle-size dev
    ```

4. Commit the updated `.bundle-sizes.json` file and include justification in your PR.
5. The changes will be reviewed and approved as part of the PR process.

#### Checking bundle size locally

To check bundle sizes locally, use:

```shell
pnpm check-bundle-size <buildEnv> [targetBrowser]
# Example: pnpm check-bundle-size release chrome-mv3
# Or: pnpm check-bundle-size beta firefox-amo
# Or: pnpm check-bundle-size dev
```

For CLI help on parameters, use:

```shell
pnpm check-bundle-size --help
pnpm update-bundle-size --help
```

#### Custom Threshold

You can override the default threshold for significant bundle size increases using the `--threshold` option:

```shell
pnpm check-bundle-size <buildEnv> [targetBrowser] --threshold 5
# or
pnpm check-bundle-size release chrome-mv3 --threshold=20
# or
pnpm check-bundle-size beta
```

- `--threshold <number>`: Sets the allowed percentage increase in bundle size before the check fails. Default: 10%.

This is useful for temporarily relaxing or tightening the allowed size delta for a specific check/build.

## Project Architecture

### Background Layers

The background script (`Extension/src/background/`) follows a strict layered architecture. Each layer has a clear responsibility and dependency direction — **upper layers depend on lower layers, never the reverse**.

```text
┌─────────────────────────────────────────────────────┐
│  app/              App entry point (init sequence)   │
├─────────────────────────────────────────────────────┤
│  services/         Event listeners, orchestration    │
├─────────────────────────────────────────────────────┤
│  api/              Business logic, public interface  │
├─────────────────────────────────────────────────────┤
│  engine/           tswebextension wrapper (MV2/MV3)  │
├─────────────────────────────────────────────────────┤
│  storages/         Data storage models               │
├─────────────────────────────────────────────────────┤
│  schema/           Zod validators and types          │
└─────────────────────────────────────────────────────┘
```

#### Layer responsibilities

- **`schema/`** — Zod validation schemas and TypeScript types for all persisted data (settings, filter state, metadata, etc.). This is the lowest layer — no dependencies on other background modules.
- **`storages/`** — Data storage models built on top of the `schema` layer. Provides typed access to `chrome.storage.local`, IndexedDB, and in-memory caches.
- **`engine/`** — Wrapper around `@adguard/tswebextension`. Has MV2 and MV3 implementations (`engine-mv2.ts`, `engine-mv3.ts`) resolved at build time via path aliases. Manages the filtering engine lifecycle (start, update, configuration).
- **`api/`** — Business logic layer. Contains domain-specific APIs (filters, settings, allowlist, safebrowsing, UI, network, etc.) that read/write through `storages` and control the `engine`.
- **`services/`** — Orchestration layer. Registers browser event listeners, wires together multiple APIs, and handles message-driven workflows (filter updates, settings sync, popup, filtering log, telemetry, etc.).
- **`app/`** — Application entry point. `AppCommon` (with `AppMv2`/`AppMv3` subclasses) initializes all layers in the correct order: storages → engine → APIs → services.

#### Supporting modules

- **`events/`** — Typed event handlers for context menu and settings changes.
- **`keep-alive/`** — Service worker / event page keep-alive mechanism (MV2/MV3 variants).
- **`prefs/`** — Runtime preferences (MV2/MV3 variants).
- **`tswebextension/`** — tswebextension configuration adapters (MV2/MV3 variants).
- **`errors/`**, **`utils/`** — Shared error types and utility functions.
- **`message-handler.ts`** — Routes messages from UI pages to the correct handler.
- **`connection-handler.ts`** — Manages long-lived `Runtime.Port` connections.
- **`notifier.ts`** — Internal pub/sub event bus for cross-module notifications.

#### Folder structure

```text
Extension/src/background/
├── app/                  # App entry point (AppCommon, AppMv2, AppMv3)
├── api/                  # Business logic APIs
│   ├── filters/          #   Filter management
│   ├── network/          #   Network requests
│   ├── settings/         #   Settings management
│   ├── ui/               #   UI-related APIs (icons, popups, pages)
│   └── ...               #   safebrowsing, install, update, etc.
├── services/             # Event listeners and orchestration
│   ├── filters/          #   Filter state management
│   ├── settings/         #   Settings event handling
│   ├── ui/               #   UI services (popup, promo notifications)
│   ├── telemetry/        #   Telemetry collection
│   └── ...               #   allowlist, userrules, custom-filters, etc.
├── engine/               # tswebextension wrapper (MV2/MV3)
├── storages/             # Data storage models
├── schema/               # Zod validators and types
├── events/               # Context menu and settings event handlers
├── keep-alive/           # Service worker keep-alive (MV2/MV3)
├── prefs/                # Runtime preferences (MV2/MV3)
├── tswebextension/       # tswebextension config adapters (MV2/MV3)
├── errors/               # Custom error types
├── utils/                # Shared utilities
├── connection-handler.ts # Long-lived port connections
├── content-script-injector.ts
├── message-handler.ts    # Message routing
├── notifier.ts           # Internal pub/sub event bus
└── index.ts              # Background script entry point
```

<a name="dev-typescript-configs"></a>

### TypeScript Configuration

The project uses **TypeScript Project References** to completely separate Manifest V2 and V3 codebases into independent TypeScript projects. This architectural approach eliminates the need for empty stub implementations and provides superior IDE support.

#### Configuration Files Overview

The project contains **5 TypeScript configuration files**, each serving a specific purpose:

1. **`tsconfig.base.json`** - Shared base configuration
    - Common compiler options for all projects
    - JSX support and module resolution settings

2. **`tsconfig.json`** - Root project references container
    - Contains minimal includes
    - References both MV2 and MV3 projects
    - Enables VS Code to automatically switch between projects

3. **`tsconfig.mv2.json`** - Manifest V2 project
    - Excludes all `**/*-mv3.ts` and `**/*-mv3.tsx` files
    - Contains MV2-specific path aliases
    - Composite project with declaration output

4. **`tsconfig.mv3.json`** - Manifest V3 project
    - Excludes all `**/*-mv2.ts` and `**/*-mv2.tsx` files
    - Contains MV3-specific path aliases
    - Composite project with declaration output

5. **`tsconfig.eslint.json`** - ESLint-specific configuration
    - Includes all files for linting purposes
    - Special path mapping for JSX files
    - Separate from compilation projects

<a name="dev-css"></a>

### CSS Cascade Layers

The project uses two CSS layers to manage style priority:

- **`components`** - Component-specific styles (buttons, modals, etc.)
- **`utilities`** - Utility classes with higher priority (e.g., `.hideOnMobile`)

Layer order is declared inline in HTML templates (e.g., `Extension/pages/options/index.html`):
This ensures the layer order is established before any `style-loader` injections from JavaScript bundles. The `utilities` layer has higher priority than `components`, ensuring utility classes always override component styles.

<a name="dev-rules-editor"></a>

### Rules Editor

The user rules and allowlist editors are built on [CodeMirror 6], wrapped by the
[`@adguard/rules-editor`][rules-editor] package. The editor lives in
`Extension/src/pages/common/components/Editor/` and is consumed by:

- `UserRulesEditor` (`Extension/src/pages/common/components/UserRulesEditor/`)
- `Allowlist` (`Extension/src/pages/options/components/Allowlist/`)
- `InlineRuleEditor` (`Extension/src/pages/options/components/UserRules/`) —
  frameless editor embedded into the user rules list rows; single-line for
  rules, multi-line for comment blocks (plain text, without rule highlighting,
  since `! example.com##.banner` is a comment there and not a cosmetic rule),
  and multi-line with highlighting for the "Create rule" row so a multi-rule
  paste creates one rule per line

#### Dependencies

The editor pulls in the following `package.json` dependencies:

- `@adguard/rules-editor` — initialization wrapper around CodeMirror 6
  (`initEditor`), providing the AdGuard filter syntax grammar, hotkeys, and
  highlighting configuration.
- `@codemirror/state`, `@codemirror/view`, `@codemirror/commands`,
  `@codemirror/language`, `@codemirror/search` — CodeMirror 6 core packages
  used directly by the `Editor` component and `editor-handle.ts`.
- `@lezer/highlight` — Lezer highlight support used by the AdGuard theme.
- `vscode-oniguruma` — provides the `onig.wasm` WebAssembly regex engine that
  powers the TextMate grammar used for full syntax highlighting (see
  [WASM Grammar and CSP Requirement](#wasm-grammar-and-csp-requirement)).

> All `dependencies` and `devDependencies` are pinned to exact versions (no
> `^` etc.), as required by the project conventions.

#### WASM Grammar and CSP Requirement

When the `Editor` is mounted with `highlightRules` enabled, it constructs a URL
to `vscode-oniguruma/release/onig.wasm` and passes it to `initEditor`. The
rules-editor uses this WASM module to instantiate the Oniguruma regex engine,
which drives the TextMate grammar for full (token-level) syntax highlighting of
AdGuard filter rules.

Extension pages disallow WebAssembly compilation unless the CSP allows it.
`tools/helpers.ts` (`getEnvPolicy`) therefore sets `'wasm-unsafe-eval'` for all
targets:

- MV3 (`chrome-mv3`, `opera-mv3`, `edge-mv3`):
  `script-src 'self' 'wasm-unsafe-eval'; object-src 'self'`
- MV2 beta/release (Chrome, Edge, Opera, Firefox):
  `script-src 'self' 'wasm-unsafe-eval' '<click-to-load-sha>'; object-src 'self'`
- MV2 dev: same as beta/release, plus `'unsafe-eval'` for HMR / tooling

This directive is also required by `@adguard/re2-wasm` (the RE2 regex engine).
If it is removed, code that depends on WASM — including User rules editor
highlighting — fails with `WasmLoadError` / `CompileError` even when `onig.wasm`
fetches successfully (HTTP 200).

The `onig.wasm` asset must be present in the build output; it is emitted by
Rspack from the `vscode-oniguruma` package (configured in
`tools/bundle/rspack.common.ts`).

#### Editor Component API

The `Editor` component (`Extension/src/pages/common/components/Editor/Editor.tsx`)
is a thin React wrapper around CodeMirror 6. Callers interact with it
imperatively through an `editorRef` ref; they do **not** receive a CodeMirror
`EditorView` directly.

**Props** (`EditorProps`):

| Prop | Type | Description |
| ---- | ---- | ----------- |
| `name` | `string` | Unique editor name; used as part of the persisted size storage key. |
| `editorRef` | `MutableRefObject<EditorHandle \| null>` | Ref that receives the imperative `EditorHandle` (see below). |
| `initialValue?` | `string` | Initial document content, applied to the underlying textarea before CodeMirror initializes so it becomes the editor's starting document (not an undoable change, unlike `setValue`). **Captured once at mount, not reactive.** |
| `onChange?` | `(value: string) => void` | Called with the full document content on every document change. |
| `onSave?` | `() => void` | Called on the save hotkey (Ctrl/Cmd+S). |
| `onExit?` | `() => void` | Called on Escape (unless the search panel is open). |
| `onInitError?` | `() => void` | Called when the editor fails to initialize (e.g. the WASM grammar could not be loaded), so consumers can render a fallback instead of an empty editor shell. |
| `fullscreen?` | `boolean` | Whether the editor renders in fullscreen mode. |
| `highlightRules?` | `boolean` | Whether to enable full syntax highlighting. **Captured once at mount, not reactive** — to toggle at runtime, remount the editor (e.g. via `key`). |
| `shouldResetSize?` | `boolean` | Resets the persisted editor size to the default. |
| `readOnly?` | `boolean` | Whether the editor is read-only (default `false`). |
| `wrapEnabled?` | `boolean` | Whether line wrapping is enabled (default `false`). Multi-line mode enables it regardless. |
| `inline?` | `boolean` | Renders a compact, frameless inline editor used inside list rows; size persistence and resizing are skipped. The shell styling is reactive, but the CodeMirror configuration is captured at mount — remount to fully toggle it. |
| `mode?` | `EditorMode` | Editing mode. `EditorMode.SingleLine` accepts a single line only: Enter saves instead of inserting a newline, line terminators are stripped from insertions, and multi-line-only hotkeys are disabled. `EditorMode.Multiline` is a multi-line input (comment blocks and the create-rule row): Enter saves, Shift-Enter inserts a newline, line terminators are kept, line wrapping is enabled, and multi-line-only hotkeys are disabled. Omitted for the default multi-line rules editor. **Captured once at mount, not reactive**; the `editor--inline-multiline` shell class follows it on every render. |
| `captureFindShortcut?` | `boolean` | Whether `Ctrl+F` / `Cmd+F` opens the editor search even when the focus is outside the editor. CodeMirror renders only the lines in view, so the browser's find would miss every match outside the viewport; the editor's own search covers the whole document. Meant for the single full-size editor of a page, not for inline editors. |

> `highlightRules` and `mode` are captured once at mount for the CodeMirror
> configuration; `inline` and the `editor--inline-multiline` class are read
> reactively for the shell styling, class names and resize handling. Remount the
> editor (e.g. via `key`) to change any of them at runtime.

**`editorRef` expects an `EditorHandle`.**

`editorRef` receives an `EditorHandle | null` — an imperative facade defined in
`Extension/src/pages/common/components/Editor/editor-handle.ts`. It exposes:

| Method | Description |
| ------ | ----------- |
| `getValue()` | Returns the entire document content as a string. |
| `setValue(value)` | Replaces the document content. The replacement is isolated into its own undo group but remains undoable: `Ctrl/Cmd+Z` can undo the replacement itself. Use `resetValue` for a seed that must not be undoable. |
| `resetValue(value)` | Replaces the document content without adding the replacement to the undo history; use it to seed content fetched after mount, so the first `Ctrl/Cmd+Z` cannot clear it. |
| `getCursor()` | Returns `{ line, ch }` (1-based line, 0-based char). |
| `setCursor(cursor)` | Moves the cursor and scrolls it into view. |
| `setWrap(enabled)` | Toggles line wrapping. |
| `setReadOnly(enabled)` | Toggles read-only mode. |
| `focus()` | Focuses the editor. |
| `openSearch()` | Focuses the editor and opens its search panel, which searches the whole document (not only the rendered lines) and focuses the search field. |

Because `initEditor` resolves only after the WASM grammar loads, the underlying
`EditorView` is created asynchronously. `Editor` exposes a
`DeferredEditorHandle` so that writes made before the view exists are buffered
and replayed in call order once the view attaches, while readers (`getValue`,
`getCursor`) return sensible defaults (`''` / `{ line: 1, ch: 0 }`) until then.

When consuming the editor, type the ref as:

```typescript
import { type EditorHandle } from '../../../common/components/Editor/editor-handle';

const editorRef = useRef<EditorHandle | null>(null);
```

Do not import types from `@codemirror/view` or `@codemirror/state` to type
`editorRef` — the facade is the stable public surface; the CodeMirror view is an
implementation detail owned by the `Editor` component.

## Environment Variables

Optional environment variables are configured via a `.env` file (copy from `.env.example`):

| Variable | Description |
| -------- | ----------- |
| `TOKENGUARD_API_KEY` | TokenGuard API key for detecting dangerous script rules and `$replace` rules during `pnpm resources` |
| `TOKENGUARD_BASE_URL` | Optional TokenGuard endpoint override (default `https://tokenguard.int.agrd.dev/api/v1/`) |
| `TOKENGUARD_MODEL` | Optional TokenGuard model override (default `deepseek-flash`) |
| `ANALYZE` | Set to `true` to generate bundle analysis reports during builds |

## Troubleshooting

### `pnpm install` fails with network errors

The project has retry settings in `.npmrc`. If you still have issues, check your network/VPN configuration and try again.

### ESLint reports `no-restricted-imports` errors

You cannot import directly from `-mv2` or `-mv3` suffixed files in common code. Use TypeScript path aliases defined in `tsconfig.mv2.json` / `tsconfig.mv3.json` instead. See [AGENTS.md](./AGENTS.md) for import rules.

### TypeScript errors in IDE but not in CI (or vice versa)

The project uses TypeScript Project References with separate configs for MV2 and MV3. Make sure your IDE is using the correct `tsconfig.json` (the root one references both). Run `pnpm lint:types:mv2` and `pnpm lint:types:mv3` separately to isolate the issue.

### `lint-staged` leaves a `lint-staged` section in `package.json`

If the pre-commit hook is interrupted, lint-staged may leave a temporary section in `package.json`. Remove it manually from the diff before committing.

### Linked tsurlfilter changes not picked up in watch mode

Use the `--no-cache` flag when running watch mode with linked packages:

```shell
pnpm dev <browser> --watch --no-cache
```

### Bundle size check fails

Investigate the cause of the size increase. If justified, update reference sizes with `pnpm update-bundle-size <env> [browser]` and include justification in your PR.

## Additional Resources

- [AGENTS.md](./AGENTS.md) — Code guidelines, conventions, and review checklist
- [README.md](./README.md) — Project overview and installation instructions
- [CHANGELOG.md](./CHANGELOG.md) — Version history
- [Locales Documentation](./tools/locales/README.md) — Localization workflow
- [Dangerous Rules Documentation](./tools/resources/dangerous-rules/README.md) — Dangerous rules detection
- [tsurlfilter](https://github.com/AdguardTeam/tsurlfilter) — Filtering engine library

[CodeMirror 6]: https://codemirror.net/
[rules-editor]: https://github.com/AdguardTeam/rules-editor
