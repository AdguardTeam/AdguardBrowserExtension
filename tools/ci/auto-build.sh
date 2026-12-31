#!/bin/bash

# Runs the auto-build stage: updates filter rulesets with the full MV3
# resources update, increments the version, builds Chrome MV3 beta and
# release plus Edge MV3 release, checks the CWS scope for every available
# channel with standard review, and collects build artifacts and modified
# source files.
#
# Every run uses the full resources update and requests the standard CWS
# review (`expedited=false`). An ineligible scope skips only the CWS publish
# jobs and keeps the Edge artifact; a real CWS scope check error fails the
# build.
#
# Inputs (environment):
#   OUTPUT_DIR                 output root, defaults to /out
#   TOKENGUARD_API_KEY_FILE    secret file, defaults to
#                              /run/secrets/TOKENGUARD_API_KEY
#   TOKENGUARD_BASE_URL        TokenGuard endpoint, required
#   TOKENGUARD_MODEL           TokenGuard model, required
#   BETA_CHANNEL_AVAILABLE     `true` or `false`, required
#   RELEASE_CHANNEL_AVAILABLE  `true` or `false`, required
#   CWS_BETA_ITEM_ID           required when beta is available
#   CWS_RELEASE_ITEM_ID        required when release is available
#
# Exit codes:
#   0 - the build completed and recorded the scope outcomes
#   1 - a required input was missing or invalid, or the scope check failed
#   * - the status of a failed build step is preserved

# 'set' should be added to the beginning of each script to ensure that it runs with the correct options.
# Please do not move it to some common file, like `setup-tests.sh`, because sourcing A script from B script
# cannot change the options of B script.
#  -e: Exit immediately if any command exits with a non-zero status (i.e., if a command fails).
#  -u: Treat unset variables as an error.
#  -x: Print each command to the terminal as it is executed, which is useful for debugging.
#  -o pipefail: Fail the pipeline if any command in it fails.
set -euxo pipefail

# Fix mixed logs
exec 2>&1

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

OUTPUT_DIR="${OUTPUT_DIR:-/out}"
TOKENGUARD_API_KEY_FILE="${TOKENGUARD_API_KEY_FILE:-/run/secrets/TOKENGUARD_API_KEY}"
ARTIFACTS_DIR="${OUTPUT_DIR}/artifacts"
MODIFIED_DIR="${OUTPUT_DIR}/modified"

require_value() {
    if [ -z "${!1:-}" ]; then
        echo "❌ $1 build arg not provided"
        exit 1
    fi
}

require_bool() {
    case "${!1:-}" in
        true|false) ;;
        *)
            echo "❌ $1 must be 'true' or 'false'"
            exit 1
            ;;
    esac
}

require_value TOKENGUARD_BASE_URL
require_value TOKENGUARD_MODEL
require_bool BETA_CHANNEL_AVAILABLE
require_bool RELEASE_CHANNEL_AVAILABLE

if [ "${BETA_CHANNEL_AVAILABLE}" = "true" ]; then
    require_value CWS_BETA_ITEM_ID
fi

if [ "${RELEASE_CHANNEL_AVAILABLE}" = "true" ]; then
    require_value CWS_RELEASE_ITEM_ID
fi

# Read the secret with tracing disabled so its value never reaches the log.
set +x

if [ ! -f "${TOKENGUARD_API_KEY_FILE}" ] || [ ! -r "${TOKENGUARD_API_KEY_FILE}" ]; then
    echo "❌ TokenGuard secret file ${TOKENGUARD_API_KEY_FILE} is missing or unreadable"
    exit 1
fi

TOKENGUARD_API_KEY="$(cat "${TOKENGUARD_API_KEY_FILE}")"
if [ -z "${TOKENGUARD_API_KEY}" ]; then
    unset TOKENGUARD_API_KEY
    echo "❌ TokenGuard secret is empty"
    exit 1
fi

# Mark the time before modifications to detect changed files later. A marker
# file avoids copying the whole .git directory into the Docker image.
UPDATE_MARKER="$(mktemp)"

pnpm config set store-dir /pnpm-store

# Keep tracing off for the whole update call so the secret is never printed.
RESOURCES_STATUS=0
TOKENGUARD_API_KEY="${TOKENGUARD_API_KEY}" pnpm resources:mv3 || RESOURCES_STATUS=$?
unset TOKENGUARD_API_KEY
if [ "${RESOURCES_STATUS}" -ne 0 ]; then
    exit "${RESOURCES_STATUS}"
fi
set -x

# Increment patch version.
pnpm increment

# Build both channels; Edge MV3 is submitted as the release build only.
pnpm beta chrome-mv3 --zip
pnpm release chrome-mv3 --zip
pnpm release edge-mv3 --zip

mkdir -p "${ARTIFACTS_DIR}"
echo "expedited=false" > "${ARTIFACTS_DIR}/cws-publish.properties"

# Compare each available build with the extension currently published in CWS
# before publishing it. The helper records the outcome per channel in the
# properties file for the publish jobs; only an ineligible outcome keeps the
# build alive for Edge, while any other failure aborts the build.
if [ "${BETA_CHANNEL_AVAILABLE}" = "true" ]; then
    CWS_BETA_ITEM_ID="${CWS_BETA_ITEM_ID}" \
        pnpm tsx tools/skip-review/download-latest-extension-mv3 beta
    bash "${SCRIPT_DIR}/check-cws-scope.sh" \
        "${ARTIFACTS_DIR}/cws-publish.properties" \
        beta \
        ./tmp/extension-beta-latest \
        ./build/beta/chrome-mv3
fi

if [ "${RELEASE_CHANNEL_AVAILABLE}" = "true" ]; then
    CWS_RELEASE_ITEM_ID="${CWS_RELEASE_ITEM_ID}" \
        pnpm tsx tools/skip-review/download-latest-extension-mv3 release
    bash "${SCRIPT_DIR}/check-cws-scope.sh" \
        "${ARTIFACTS_DIR}/cws-publish.properties" \
        release \
        ./tmp/extension-release-latest \
        ./build/release/chrome-mv3
fi

cat "${ARTIFACTS_DIR}/cws-publish.properties"

# Collect build artifacts.
mv build/beta/chrome-mv3.zip "${ARTIFACTS_DIR}/chrome-mv3-beta.zip"
mv build/release/chrome-mv3.zip "${ARTIFACTS_DIR}/chrome-mv3-release.zip"
mv build/release/edge-mv3.zip "${ARTIFACTS_DIR}/edge-mv3-release.zip"
cp build/release/build.txt "${ARTIFACTS_DIR}/"

# Collect modified source files for git commit. Uses the marker file to find
# files changed by pnpm resources:mv3 and pnpm increment. Build exclusion args
# from gitignore-excludes.txt (generated on host by generate-find-excludes.sh)
# skip build artifacts, node_modules, etc.
mkdir -p "${MODIFIED_DIR}"
. "${SCRIPT_DIR}/parse-gitignore.sh" gitignore-excludes.txt
find . -newer "${UPDATE_MARKER}" -type f "${GITIGNORE_EXCLUDE_ARGS[@]}" \
    | sed 's|^\./||' | while IFS= read -r f; do
        mkdir -p "${MODIFIED_DIR}/$(dirname "$f")"
        cp "$f" "${MODIFIED_DIR}/$f"
    done
