/**
 * Copyright (c) 2015-2026 Adguard Software Ltd.
 *
 * @file GitHub REST API calls of the nightly E2E workflow.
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

import { CommitState } from './decisions.mjs';

const API_URL = 'https://api.github.com';

const NOT_FOUND_STATUS = 404;

/**
 * How much of an error response goes into the error message.
 */
const ERROR_BODY_MAX_LENGTH = 300;

/**
 * The most statuses GitHub returns in one page. They come newest first, so
 * the page always holds the latest status of every context.
 */
const STATUSES_PAGE_SIZE = 100;

/**
 * States of a GitHub commit status that mean the checked commit is not green.
 */
const RED_STATUS_STATES = ['failure', 'error'];

/**
 * Commit status to set.
 *
 * @typedef {object} CommitStatus
 * @property {'success' | 'failure'} state State of the status.
 * @property {string} context Context of the status.
 * @property {string} description Short description shown next to the status.
 * @property {string} targetUrl Address the status links to.
 */

/**
 * GitHub API calls the nightly E2E scripts make.
 *
 * @typedef {object} GitHubApi
 * @property {(branch: string) => Promise<string | null>} getBranchSha Returns
 * the HEAD commit of a branch, `null` when the branch does not exist.
 * @property {(sha: string, path: string) => Promise<boolean>} hasPath Tells
 * whether a commit has a file or a directory.
 * @property {(sha: string, context: string) => Promise<'success' | 'failure' | null>} getStatusState
 * Returns the state of the latest status of a context on a commit, `null`
 * when the commit has none or it is still pending.
 * @property {(
 *     sha: string,
 *     perPage: number,
 *     page: number,
 * ) => Promise<Array<{ sha: string, parents: string[] }>>} listCommits
 * Returns one page of the commits reachable from a commit, the newest first;
 * pages are numbered from 1.
 * @property {(sha: string, status: CommitStatus) => Promise<void>} setStatus
 * Sets a commit status.
 */

/**
 * The part of `fetch` the client uses.
 *
 * @typedef {(
 *     url: string,
 *     init: { method: string, headers: Record<string, string>, body?: string },
 * ) => Promise<{
 *     status: number,
 *     ok: boolean,
 *     json: () => Promise<any>,
 *     text: () => Promise<string>,
 * }>} Fetch
 */

/**
 * Encodes every segment of a path and keeps the slashes between them, so a
 * branch such as `release-wip/v5.7` stays one path.
 *
 * @param {string} value Branch name or file path.
 *
 * @returns {string} Path that is safe to put into an address.
 */
const encodePath = (value) => value.split('/').map(encodeURIComponent).join('/');

/**
 * Creates the GitHub API client of a repository.
 *
 * @param {object} options Client options.
 * @param {string} options.token Token the requests are made with.
 * @param {string} options.repository Repository in the `owner/name` form.
 * @param {Fetch} [options.fetchImpl] `fetch` to use; the global one by default.
 *
 * @returns {GitHubApi} The client.
 *
 * @throws Error if `fetch` is not available.
 */
export const createGitHubApi = ({ token, repository, fetchImpl = global.fetch }) => {
    if (typeof fetchImpl !== 'function') {
        throw new Error('Node.js 18 or newer is required: the global fetch is missing');
    }

    const repositoryPath = `/repos/${repository}`;

    /**
     * Sends a request and parses the response.
     *
     * @param {string} method HTTP method.
     * @param {string} path Path of the endpoint inside the repository.
     * @param {object} [options] Request options.
     * @param {object} [options.body] Body to send as JSON.
     * @param {boolean} [options.allowNotFound] Whether a missing resource is an answer, not an error.
     *
     * @returns {Promise<any>} Parsed response body, `null` for an allowed missing resource.
     *
     * @throws Error if the response status is not a success.
     */
    const send = async (method, path, { body, allowNotFound = false } = {}) => {
        const response = await fetchImpl(`${API_URL}${repositoryPath}${path}`, {
            method,
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'User-Agent': 'e2e-nightly-workflow',
                'X-GitHub-Api-Version': '2022-11-28',
            },
            body: body === undefined ? undefined : JSON.stringify(body),
        });

        if (allowNotFound && response.status === NOT_FOUND_STATUS) {
            return null;
        }

        if (!response.ok) {
            // The body tells, for example, a missing permission from a rate limit.
            const body = (await response.text()).slice(0, ERROR_BODY_MAX_LENGTH);

            throw new Error(
                `GitHub API ${method} ${repositoryPath}${path} failed with status ${response.status}: ${body}`,
            );
        }

        return response.json();
    };

    return {
        getBranchSha: async (branch) => {
            const data = await send('GET', `/branches/${encodePath(branch)}`, { allowNotFound: true });

            return data === null ? null : data.commit.sha;
        },

        hasPath: async (sha, path) => {
            const data = await send('GET', `/contents/${encodePath(path)}?ref=${sha}`, { allowNotFound: true });

            return data !== null;
        },

        getStatusState: async (sha, context) => {
            const statuses = await send('GET', `/commits/${sha}/statuses?per_page=${STATUSES_PAGE_SIZE}`);
            const latest = statuses.find((status) => status.context === context);

            if (latest === undefined) {
                return null;
            }

            if (latest.state === CommitState.Success) {
                return CommitState.Success;
            }

            return RED_STATUS_STATES.includes(latest.state) ? CommitState.Failure : null;
        },

        listCommits: async (sha, perPage, page) => {
            const commits = await send('GET', `/commits?sha=${sha}&per_page=${perPage}&page=${page}`);

            return commits.map((commit) => ({
                sha: commit.sha,
                parents: commit.parents.map((parent) => parent.sha),
            }));
        },

        setStatus: async (sha, {
            state,
            context,
            description,
            targetUrl,
        }) => {
            await send('POST', `/statuses/${sha}`, {
                body: {
                    state,
                    context,
                    description,
                    target_url: targetUrl,
                },
            });
        },
    };
};
