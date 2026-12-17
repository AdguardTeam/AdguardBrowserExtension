#!/bin/bash

# This script reads the live Chrome Web Store status of an item for the
# release summary: the published state, the submitted state and the rollout.
# It is a status read, not a publish gate: a failed read prints `unavailable`
# and exits 0, so a broken store read cannot redden a successful release run.
#
# Usage: ./cws-summary-status.sh <item-id>
#   item-id: Chrome Web Store item ID (32 chars)
#
# Required environment variables (must be set by the caller):
#   CHROME_CLIENT_ID       - Chrome Web Store API client ID
#   CHROME_CLIENT_SECRET   - Chrome Web Store API client secret
#   CHROME_REFRESH_TOKEN   - Chrome Web Store API refresh token
#   CHROME_PUBLISHER_ID    - Chrome Web Store publisher ID
#   CHROME_API_VERSION     - Chrome Web Store API version (e.g. "v2")
#
# Exit codes:
#   0 - status printed on stdout, or `unavailable` on a store read failure
#   2 - usage error (missing item id)

# 'set' should be added to the beginning of each script to ensure that it runs with the correct options.
# Please do not move it to some common file, like `setup-tests.sh`, because sourcing A script from B script
# cannot change the options of B script.
#  -e: Exit immediately if any command exits with a non-zero status (i.e., if a command fails).
#  -u: Treat unset variables as an error.
#  -x: Print each command to the terminal as it is executed, which is useful for debugging.
#  -o pipefail: Fail the pipeline if any command in it fails.
set -euxo pipefail

# Shared helpers for the `go-webext status` invocation, the API-failure
# pattern, the state-marker check and the field parser (also used by
# check-extension-status.sh and check-publish-state.sh).
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# shellcheck source=tools/ci/cws-status-lib.sh
. "$SCRIPT_DIR/cws-status-lib.sh"

ITEM_ID="${1:-}"

if [ -z "${ITEM_ID}" ]; then
    echo "Usage: $0 <item-id>" >&2
    exit 2
fi

# Diagnosis goes to stderr and the single data line to stdout, so the script
# does not merge stderr into stdout (unlike check-publish-state.sh).
warn_unavailable() {
    echo "::warning::Chrome Web Store status unavailable for the release summary: ${1}" >&2
    printf '%s\n' "unavailable"
    exit 0
}

cws_fetch_status "${ITEM_ID}"

if [ "${GO_WEBEXT_EXIT}" -ne 0 ]; then
    warn_unavailable "go-webext exited with status ${GO_WEBEXT_EXIT}"
fi

# Match API-failure shapes only, anchored at the start of a line: item text
# mentioning `error`, `unauthorized` or `rate limit` must not turn a benign
# status into `unavailable`.
if echo "${STATUS_OUTPUT}" | grep -Eiq "${CWS_API_ERROR_REGEX}"; then
    warn_unavailable "go-webext reported an error"
fi

if ! cws_has_state_markers "${STATUS_OUTPUT}" '^(Published State:|Submitted State:|Rollout:)'; then
    warn_unavailable "go-webext output contains no recognized status markers"
fi

PUBLISHED_STATE="$(cws_field "${STATUS_OUTPUT}" 'Published State:')"
SUBMITTED_STATE="$(cws_field "${STATUS_OUTPUT}" 'Submitted State:')"
ROLLOUT="$(cws_field "${STATUS_OUTPUT}" 'Rollout:')"

if [ -z "${PUBLISHED_STATE}" ] && [ -z "${SUBMITTED_STATE}" ] && [ -z "${ROLLOUT}" ]; then
    warn_unavailable "go-webext reported no status fields"
fi

SUMMARY=""
if [ -n "${PUBLISHED_STATE}" ]; then
    SUMMARY="Published State: ${PUBLISHED_STATE}"
fi
if [ -n "${SUBMITTED_STATE}" ]; then
    SUMMARY="${SUMMARY:+${SUMMARY}; }Submitted State: ${SUBMITTED_STATE}"
fi
if [ -n "${ROLLOUT}" ]; then
    SUMMARY="${SUMMARY:+${SUMMARY}; }Rollout: ${ROLLOUT}"
fi

printf '%s\n' "${SUMMARY}"
exit 0
