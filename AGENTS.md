<!-- omit in toc -->
# AI Agent Guidelines for AdGuard Browser Extension

This document provides guidance for AI coding assistants and human contributors
working on the AdGuard Browser Extension codebase.

- [Project Overview](#project-overview)
- [Technical Context](#technical-context)
- [Project Structure](#project-structure)
    - [Manifest Versions](#manifest-versions)
- [Build And Test Commands](#build-and-test-commands)
    - [Setup](#setup)
    - [Build](#build)
    - [Test](#test)
    - [Lint](#lint)
    - [Other](#other)
- [Contribution Instructions](#contribution-instructions)
    - [Before Submitting Changes](#before-submitting-changes)
    - [Copyright Header](#copyright-header)
    - [Commit Conventions](#commit-conventions)
- [Code Guidelines](#code-guidelines)
    - [Architecture](#architecture)
        - [Version-Specific Code Pattern](#version-specific-code-pattern)
        - [TypeScript Configuration](#typescript-configuration)
        - [Error Handling](#error-handling)
        - [Optimistic UI Updates (MV2 only)](#optimistic-ui-updates-mv2-only)
        - [Memory Management](#memory-management)
    - [Code Quality](#code-quality)
        - [Import Rules](#import-rules)
        - [Dates And Time](#dates-and-time)
        - [Manifest-Version Branching](#manifest-version-branching)
        - [JSDoc Style](#jsdoc-style)
        - [Logging](#logging)
        - [MobX Decorators](#mobx-decorators)
        - [Style](#style)
    - [Testing](#testing)
        - [Organization](#organization)
        - [Configuration](#configuration)
    - [Other](#other-1)
        - [CI/CD (GitHub Actions)](#cicd-github-actions)
        - [Bundle Size Monitoring](#bundle-size-monitoring)
- [Resources](#resources)

## Project Overview

AdGuard Browser Extension is a fast, lightweight, open-source ad-blocking
browser extension with advanced privacy protection features. It blocks all types
of ads, trackers, and prevents websites from building shadow profiles. The
extension ships in two manifest versions (MV2 and MV3) across Chrome, Firefox,
Edge, and Opera. Licensed under GPL-3.0.

## Technical Context

- **Language/Version**: TypeScript 5.6, Node.js v22, pnpm v12.26.0
- **Primary Dependencies**: React 17, MobX 6, XState 5, `@adguard/tsurlfilter`,
  `@adguard/tswebextension`, `@adguard/scriptlets`, Zod 3
- **Bundler**: Rspack (via `@rspack/core`)
- **Storage**: `chrome.storage.local`, IndexedDB (`idb`)
- **Testing**: Vitest 4 (unit), Playwright 1.55 (integration)
- **Target Platform**: Browser extension (Chromium MV2/MV3, Firefox, Edge, Opera)
- **Project Type**: Single-package repository (not a monorepo)
- **Release versioning**: git tags are semver (`vX.Y.Z` for a release,
  `vX.Y.Z-beta.N` for a beta); the manifest/store version keeps the 4-part
  build number (`X.Y.Z.BUILD`). By default, it is allocated from the `build[0]`
  counter in `package.json` (`X.Y.Z+BUILD.build.<dnrPatch>`), with an optional
  higher override for release branches with higher counters. The CHANGELOG
  heading uses the 4-part form. See README.md, "Versioning Schema".
- **Constraints**: MV3 bundle must stay under 32 MB; Firefox `.js` files under
  4 MB

> All `dependencies` and `devDependencies` must be pinned to exact versions (no caret `^`, etc.).

## Project Structure

```text
├── Extension/                  # Extension source and static assets
│   ├── _locales/               # i18n translation files (50+ languages)
│   ├── assets/                 # CSS, fonts, icons
│   ├── filters/                # Pre-built filter rulesets per browser
│   ├── pages/                  # HTML entry points for extension pages
│   └── src/
│       ├── background/         # Background service/page (API, services, storages, schema)
│       ├── common/             # Shared utilities, constants, logger, messages
│       ├── content-script/     # Content scripts injected into web pages
│       └── pages/              # UI pages (options, popup, filtering-log, etc.)
├── tests/
│   ├── e2e-nightly/            # Nightly E2E suite run in real browsers (Playwright)
│   ├── helpers/                # Test fixtures and mocks
│   └── src/                    # Unit tests mirroring Extension/src structure
├── tools/
│   ├── bundle/                 # Rspack configs per browser target
│   ├── bundle-size/            # Bundle size monitoring system
│   ├── browser-test/           # Integration test runner (Playwright)
│   ├── locales/                # Locale management scripts
│   ├── resources/              # Filter download and processing scripts
│   ├── ci/                     # Shared CI shell scripts (Dockerfile + workflows)
│   │   └── e2e-nightly/        # Node.js scripts of the nightly E2E workflow
│   ├── release/                # Release version/changelog tooling
│   └── skip-review/            # CWS skip-review tooling
├── specs/                      # Feature specifications
├── package.json                # Dependencies and scripts
├── tsconfig.base.json          # Shared TS compiler options
├── tsconfig.mv2.json           # MV2 project (excludes *-mv3.ts)
├── tsconfig.mv3.json           # MV3 project (excludes *-mv2.ts)
├── vitest.config.ts            # Vitest config (MV2 + MV3 projects)
├── .eslintrc.cjs               # Root ESLint config
├── Dockerfile                  # Multi-stage CI builds
├── AGENTS.md
├── CHANGELOG.md
├── DEVELOPMENT.md
└── README.md
```

### Manifest Versions

- **MV2**: Manifest V2 — Chrome, Firefox, Edge, Opera
- **MV3**: Manifest V3 — Chrome MV3, Opera MV3, Edge MV3

Files are suffixed with `-mv2` or `-mv3` to indicate version-specific
implementations. Common code must **not** import directly from these files
(enforced by ESLint `no-restricted-imports`). Instead, use TypeScript path
aliases defined in `tsconfig.mv2.json` / `tsconfig.mv3.json`.

## Build And Test Commands

### Setup

```bash
pnpm install                   # Install dependencies
pnpm resources                 # Download filters / public suffix list
pnpm resources:mv3             # Download MV3-specific resources + DNR rulesets
```

### Build

```bash
pnpm dev                       # Dev build for all browsers
pnpm dev <browser>             # Dev build for one browser
pnpm dev <browser> --watch     # Dev build with file watching
pnpm beta                      # Beta build (all browsers)
pnpm beta <browser>            # Beta build for one browser
pnpm release                   # Release build (all browsers)
pnpm release <browser>         # Release build for one browser
```

Supported `<browser>` values: `chrome-mv2`, `chrome-mv3`, `edge-mv2`, `edge-mv3`,
`opera-mv2`, `opera-mv3`, `firefox-amo`, `firefox-standalone`.

Use `chrome-mv2-crx` for Chrome MV2 CRX builds (dev/beta). Legacy commands
`chrome`, `edge`, `opera`, and `chrome-crx` remain aliases, but output files and
directories use canonical names. Preserve static filenames and store workflow
input names when staging deployment artifacts; see
[artifact naming and compatibility](DEPLOYMENT.md#artifact-naming-and-compatibility).

### Test

```bash
pnpm test                      # Run all unit tests (MV2 + MV3)
pnpm test:mv2                  # Run MV2 unit tests only
pnpm test:mv3                  # Run MV3 unit tests only
pnpm test <pattern>            # Run tests matching pattern
pnpm test:integration <target> # Integration tests (dev/beta/release)
pnpm test:e2e:nightly <env> --target <target>  # Nightly E2E suite for one target
```

### Lint

```bash
pnpm lint                      # ESLint + TypeScript type checking
pnpm lint:code                 # ESLint only
pnpm lint:types                # TypeScript type checking (MV2 + MV3)
pnpm lint:types:mv2            # TypeScript for MV2
pnpm lint:types:mv3            # TypeScript for MV3
```

### Other

```bash
pnpm check-bundle-size <env> [browser]   # Check bundle sizes
pnpm update-bundle-size <env> [browser]  # Update reference sizes
pnpm locales download                    # Download translations
pnpm locales validate                    # Validate translations
pnpm increment                           # Increment build version
```

## Contribution Instructions

### Before Submitting Changes

1. Run `pnpm lint` — all checks must pass
2. Run `pnpm test` — all tests must pass
3. Verify no direct imports from `-mv2`/`-mv3` files in common code
4. Ensure proper error handling with UI revert on failure
5. Confirm JSDoc comments follow project style (see Code Guidelines)
6. Use `logger` instead of `console.*`
7. Verify MobX decorators are correct (`@action` vs `@override`)
8. Check memory cleanup (dispose timers, listeners, observers)
9. Confirm TypeScript types are correct (no `any` without justification)
10. If adding or updating asset images, run `svgo` on them to optimize file size

- Write each `CHANGELOG.md` entry for a user: one or two sentences about what
  changes for them, about as long as the neighboring entries, one bullet per
  user-visible effect. Do not narrate the old behavior or what did not change,
  and leave out internal mechanics and follow-up tickets. When an example needs
  a domain, use `example.com` or `example.org`.

- Before every `pnpm locales upload`, you MUST save local base-locale
  changes and download the current base locale with
  `pnpm locales download -l en`.
- You MUST compare the downloaded `Extension/_locales/en/messages.json`
  with the saved local version and reconcile them before uploading. Preserve
  new local keys and current service messages, descriptions, and placeholders;
  apply only the intended edits and verify that no unrelated data is lost.
- You MUST review the complete upload diff and validate the base locale with
  `pnpm locales validate -l en` before uploading. After uploading, download
  the base locale again and verify that the intended changes were saved and
  all unrelated data was preserved.

### Copyright Header

Every source file must have the GPL-3.0 copyright header. The ESLint
`notice/notice` rule enforces this automatically and will auto-fix missing or
incorrect headers.

### Commit Conventions

- Keep commits focused and atomic
- Reference issue IDs (e.g., `AG-12345`) when applicable

## Code Guidelines

### Architecture

#### Version-Specific Code Pattern

Files are split by manifest version using the `-mv2`/`-mv3` suffix convention.
Common code imports via TypeScript path aliases that resolve to the correct
version at build time:

**MV2 file** (`Options-mv2.tsx`):
```typescript
const createMessageHandlerWithPause = (...) => { /* MV2-specific logic */ };

export {
    createMessageHandlerWithPause as createMessageHandler,
};
```

**MV3 file** (`Options-mv3.tsx`):
```typescript
export const createMessageHandler = (...) => { /* MV3-specific logic */ };
```

**Common file** (`Options.tsx`):
```typescript
import { createMessageHandler } from 'options'; // Resolves to correct version
```

#### TypeScript Configuration

- `tsconfig.mv2.json` — MV2 type checking (excludes `**/*-mv3.ts`)
- `tsconfig.mv3.json` — MV3 type checking (excludes `**/*-mv2.ts`)
- Both extend `tsconfig.base.json` and use `composite` project references
- `tsconfig.eslint.json` — includes all files for linting

#### Error Handling

- Always handle errors in async operations
- Revert optimistic UI updates on failure
- Log errors with context using `logger.error()`

#### Optimistic UI Updates (MV2 only)

Pattern used in MobX stores:
```typescript
async updateSetting(id: number, enabled: boolean): Promise<void> {
    // 1. Register pending change (if using EventPauseController)
    eventPauseController.registerPendingChange(type, id, enabled);

    // 2. Update UI optimistically
    this.setStateUI(id, enabled);

    try {
        // 3. Call backend
        await this.updateCore(id, enabled);

        // 4. Confirm success
        eventPauseController.confirmChange(type, id, enabled);
    } catch (error) {
        // 5. Revert UI on error
        this.setStateUI(id, !enabled);
        eventPauseController.cancelChange(type, id);
        throw error;
    }
}
```

#### Memory Management

- Always dispose of timers, listeners, and observers in cleanup methods
- Use `dispose()` or cleanup functions in React `useEffect` hooks

### Code Quality

#### Import Rules

- **DO NOT** import directly from `-mv2` or `-mv3` files in common code
- Use TypeScript path aliases defined in `tsconfig.mv2.json` / `tsconfig.mv3.json`
- Exception: Test files (`*.test.ts`) and MV2/MV3-specific files can import
  directly

#### Dates And Time

- Prefer the existing `date-fns` dependency for date formatting and calendar
  operations instead of manual string slicing or custom date arithmetic.
- Make the time zone explicit. For UTC operations, use `UTCDate` from the
  existing `@date-fns/utc` dependency with `date-fns`; formatting a plain `Date`
  uses the system time zone.
- Reuse and extend `Extension/src/background/utils/date-utils.ts` for shared
  background date helpers instead of defining them inside storages or services.
  Keep feature-specific state transitions in their owning module.
- Simple timestamp reads such as `Date.now()` do not need a library wrapper.

#### Manifest-Version Branching

- **DO NOT** use the `__IS_MV3__` global constant in shared/common source files
  to branch behaviour at runtime. This couples both builds to dead code and
  defeats tree-shaking.
- Instead, split the differing logic into `-mv2` / `-mv3` file pairs and expose
  it through an `abstract` method (or a TypeScript path-alias export) that each
  version overrides. The common base class/module calls the abstraction; each
  manifest-specific subclass/module provides the concrete implementation.
- `__IS_MV3__` is **only** acceptable in test files (e.g.
  `describe.skipIf(__IS_MV3__)`) where no alternative mechanism exists.

#### JSDoc Style

Use standard JSDoc format **without** `" - "` separator in `@param` and
`@returns` tags. Tag groups must be separated by blank lines; consecutive tags
of the same kind (e.g. several `@param` entries) stay together:

```typescript
/**
 * Description of the function.
 *
 * @param paramName Description of parameter
 *
 * @returns Description of return value
 */
```

The `background/` directory has **stricter** JSDoc rules (enforced via
`Extension/src/background/.eslintrc.cjs`): all classes, class properties,
functions, and methods require JSDoc with descriptions, `@param`, and `@returns`.
Descriptions must be complete sentences.

#### Logging

- Use `logger` from `Extension/src/common/logger` instead of `console.*`
- The ESLint rule `no-console: error` enforces this
- Format: `[ext.ClassName.methodName]: message`
- Example: `logger.warn('[ext.EventPauseController.forceResume]: Force resuming with pending changes:', data);`
- Keep `logger.*` calls on one line. Logger calls are exempt from the line
  length limit, so do not split them only to satisfy `max-len`.
- The custom ESLint plugin `@adguard/logger-context` enforces context tags in
  logger calls

#### MobX Decorators

- Use `@action` for methods that modify observable state
- Use `@override` (not `@action`) when overriding parent class methods already
  decorated with `@action`
- Never use both `@action` and `@override` on the same method

#### Style

- 4-space indentation
- 120-character line length limit
- `1tbs` brace style (no single-line blocks)
- Airbnb ESLint config as base (`eslint-config-airbnb-typescript`)
- Wildcard re-exports (`export *`) are forbidden
- Consistent type imports: `import { type Foo } from '...'` (inline style)
- Prefer `kebab-case` for file and directory names (e.g., `filter-metadata.ts`,
  `custom-filters/`). Exception: React component files use `PascalCase`
  (e.g., `Options.tsx`), and manifest-version suffixes follow the
  `-mv2`/`-mv3` convention (e.g., `engine-mv2.ts`)
- Avoid magic strings and numbers for repeated or domain-specific values. Use
  named constants, enums, or existing shared types instead; model modes and
  states as enums (e.g., `EditorMode`) rather than string-literal unions. Local
  one-off UI text, log messages, and test fixture values may stay inline when
  clearer.
- Use `classnames` (`cn`) for dynamic class names instead of template literals


### Testing

#### Organization

- Test files mirror the `Extension/src/` structure under `tests/src/`
- Version-specific tests use suffix `-mv2.test.ts` or `-mv3.test.ts`
- Use `describe.skipIf(__IS_MV3__)` or `describe.skipIf(__IS_MV2__)` to skip
  tests for a specific manifest version
- Mock external dependencies (messenger, logger, etc.)
- Do not write tests that read a workflow, the `Dockerfile`, a config or a
  document as text and assert its contents (a value equals a value, a key
  exists, a string is absent). Such a test duplicates the file and catches
  nothing: whoever changes the value changes the test too. Test the behaviour
  of code (functions, scripts); workflow settings are verified by running the
  workflow
- The nightly E2E suite lives in `tests/e2e-nightly/`: browser tests are
  `*.vitest.ts`, one suite serves the `chrome-mv3`, `chrome-mv2` and
  `firefox-mv2` targets. Follow the rules in DEVELOPMENT.md, "Writing nightly
  tests"

#### Configuration

- `vitest.config.ts` defines two projects: `mv2` and `mv3`
- Global variable `__IS_MV3__` is available in tests for conditional logic
- Test environment: jsdom with `fake-indexeddb`

### Other

#### CI/CD (GitHub Actions)

- Workflows: `.github/workflows/` (`ci.yml`, `cleanup-merged-branch.yml`,
  `e2e.yml`, `e2e-nightly.yml`, `prepare-release.yml`, `publish-release.yml`,
  `publish-release-cancelled.yml`, `auto-build.yml`,
  `tsurlfilter-dev-builds.yml`)
- `e2e-nightly.yml` runs the nightly E2E suite on a schedule and sets the
  `e2e-nightly` commit status (see DEVELOPMENT.md, "Nightly runs on CI"). Its
  logic lives in `tools/ci/e2e-nightly/*.mjs`: these scripts run on the
  runner's own Node.js outside Docker, so they MUST stay plain modules without
  dependencies and write through `process.stdout` / `process.stderr`
- `tsurlfilter-dev-builds.yml` and the composite action
  `.github/actions/pin-tsurlfilter-dev` run CI against tsurlfilter PR dev
  builds from Artifact Keeper (see DEVELOPMENT.md, "Testing tsurlfilter PR
  builds on CI")
- All build/test jobs run inside Docker via `docker build --target <stage>`
  on the `team-extensions` self-hosted runner
- `Dockerfile` defines multi-stage builds (lint, test, build, etc.)
- Output stages use `FROM scratch` + `COPY --from=<stage>` pattern
- Build artifacts are extracted via `--output type=local,dest=<dir>`
- Static/store/GitHub deployments reuse org workflows from
  `AdGuardSoftwareLimited/actions` (deploy-to-static, deploy-to-chrome-web-store,
  deploy-to-firefox-addons, deploy-to-edge-addons, create-gh-release)
- Secrets come from Vault via OIDC (`hashicorp/vault-action@v4`). The
  exception is the TestOPS token of `e2e-nightly.yml`: it is the
  `TOKEN_TESTOPS` repository secret

**Script Conventions** (apply to `tools/ci/*.sh`, called by the workflows and
the Dockerfile):

- Every script starts with `set -ex` (or `set -euxo pipefail` when the script
  uses pipelines or checks unset variables) and includes the standard comment
  block explaining the options
- Use `exec 2>&1` after `set` to fix mixed stdout/stderr logs in CI
- Exception: a machine-readable script MUST NOT use `exec 2>&1` when its
  stdout is the single data line read by the caller (for example
  `cws-summary-status.sh`, which the Dockerfile redirects to a file). Such a
  script writes diagnostics to stderr and keeps stdout clean
- Scripts should not be sourced for `set` options (they don't propagate)

#### Bundle Size Monitoring

- Tracked in `.bundle-sizes.json` with configurable thresholds (default: 10%)
- MV3 must stay under 32 MB; Firefox `.js` files under 4 MB
- Duplicate package versions detected via `pnpm`
- Run `pnpm check-bundle-size <env> [browser]` to verify

## Resources

- [DEVELOPMENT.md](./DEVELOPMENT.md) — Development setup, build instructions,
  and detailed workflows
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Firefox beta deployment pipelines
  (standalone and AMO) and release steps
- [README.md](./README.md) — Project overview, installation, and contribution
  info
- [CHANGELOG.md](./CHANGELOG.md) — Version history
