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
import { debounce } from 'lodash-es';

// Because this file is already MV2 replacement module, we can import directly
// from basic MV2 tswebextension without using aliases.
import { type FilterListConversionError } from '@adguard/tsurlfilter';
import {
    type ConfigurationMV2,
    MESSAGE_HANDLER_NAME,
    createTsWebExtension,
    type Message as EngineMessage,
    FilterList,
} from '@adguard/tswebextension';

import { logger } from '../../common/logger';
import { WEB_ACCESSIBLE_RESOURCES_OUTPUT } from '../../../../constants';
import { notifier } from '../notifier';
import { FiltersStoragesAdapter } from '../storages/filters-adapter';
import {
    FiltersApi,
    AllowlistApi,
    UserRulesApi,
    SettingsApi,
    DocumentBlockApi,
    network,
    CanvasProtectionApi,
    CanvasProtectionResultSource,
} from '../api';
import { NotifierType } from '../../common/constants';

import { type TsWebExtensionEngine } from './interface';

export { type EngineMessage };

/**
 * Result of building the tswebextension configuration.
 */
type EngineConfiguration = {
    /**
     * Configuration for tswebextension.
     */
    configuration: ConfigurationMV2;

    /**
     * Ids of the enabled filters that were left out of the configuration,
     * because their rules are missing or cannot be read.
     */
    unavailableFilterIds: number[];
};

/**
 * Engine is a wrapper around the tswebextension to provide a better public
 * interface with some internal business logic: updates rules counters,
 * checks for some specific browsers actions.
 */
export class Engine implements TsWebExtensionEngine {
    readonly api = createTsWebExtension(WEB_ACCESSIBLE_RESOURCES_OUTPUT);

    private static readonly UPDATE_TIMEOUT_MS = 1000;

    static readonly messageHandlerName = MESSAGE_HANDLER_NAME;

    debounceUpdate = debounce(this.update.bind(this), Engine.UPDATE_TIMEOUT_MS);

    handleMessage = this.api.getMessageHandler();

    /**
     * Starts the tswebextension and updates the counter of active rules.
     */
    async start(): Promise<void> {
        /**
         * By the rules of Firefox AMO, we cannot use remote scripts (and our JS rules can be counted as such).
         * Because of that, we use the following approach (that was accepted by AMO reviewers):
         *
         * 1. We pre-build JS rules from AdGuard filters into the JSON file.
         * 2. At runtime we check every JS rule if it is included into JSON.
         *    If it is included we allow this rule to work since it is pre-built. Other rules are discarded.
         * 3. We also allow "User rules" and "Custom filters" to work since those rules are added manually by the user.
         *    This way filters maintainers can test new rules before including them in the filters.
         */
        if (IS_FIREFOX_AMO) {
            const localScriptRules = await network.getLocalScriptRules();

            this.api.setLocalScriptRules(localScriptRules);
        }

        const { configuration, unavailableFilterIds } = await Engine.getConfiguration();

        logger.info('[ext.Engine.start]: Start tswebextension...');
        const { conversionErrors, canvasProtection } = await this.api.start(configuration);

        Engine.logConversionErrors(conversionErrors);
        CanvasProtectionApi.logResult(CanvasProtectionResultSource.Start, canvasProtection);

        const rulesCount = this.api.getRulesCount();
        logger.info(`[ext.Engine.start]: tswebextension is started. Rules count: ${rulesCount}`);
        // TODO: remove after frontend refactoring
        notifier.notifyListeners(NotifierType.RequestFilterUpdated);

        // The engine is already running without the unavailable filters, so
        // restore them in the background instead of delaying the startup.
        if (unavailableFilterIds.length > 0) {
            this.restoreUnavailableFilters(unavailableFilterIds);
        }
    }

    /**
     * Downloads the rules of the filters that could not be read from the
     * storage and applies them to the running engine.
     *
     * Never throws: a failure is logged and the engine keeps working with the
     * filters it has.
     *
     * @param filterIds Ids of the unavailable filters.
     */
    private async restoreUnavailableFilters(filterIds: number[]): Promise<void> {
        try {
            logger.info(`[ext.Engine.restoreUnavailableFilters]: Restoring filters with unavailable rules: ${filterIds.join(', ')}`);

            const restoredFilterIds = await FiltersApi.restoreFilters(filterIds);

            if (restoredFilterIds.length === 0) {
                logger.error('[ext.Engine.restoreUnavailableFilters]: None of the filters could be restored');
                return;
            }

            await this.update();
        } catch (e) {
            logger.error('[ext.Engine.restoreUnavailableFilters]: Failed to restore filters', e);
        }
    }

    /**
     * Updates tswebextension configuration and after that updates the counter
     * of active rules.
     */
    async update(): Promise<void> {
        const { configuration } = await Engine.getConfiguration();

        logger.info('[ext.Engine.update]: Update tswebextension configuration...');
        const { conversionErrors, canvasProtection } = await this.api.configure(configuration);

        Engine.logConversionErrors(conversionErrors);
        CanvasProtectionApi.logResult(CanvasProtectionResultSource.Configure, canvasProtection);

        const rulesCount = this.api.getRulesCount();
        logger.info(`[ext.Engine.update]: tswebextension configuration is updated. Rules count: ${rulesCount}`);
        // TODO: remove after frontend refactoring
        notifier.notifyListeners(NotifierType.RequestFilterUpdated);
    }

    /**
     * Creates tswebextension configuration based on current app state.
     *
     * @returns Configuration for tswebextension and ids of the enabled filters
     * that were left out of it because their rules are unavailable.
     */
    private static async getConfiguration(): Promise<EngineConfiguration> {
        const enabledFilters = FiltersApi.getEnabledFilters();

        const filters: ConfigurationMV2['filters'] = [];
        const unavailableFilterIds: number[] = [];

        const tasks = enabledFilters.map(async (filterId) => {
            try {
                const filter = await FiltersStoragesAdapter.get(filterId);

                if (!filter) {
                    logger.error(`[ext.Engine.getConfiguration]: Failed to get filter ${filterId}`);
                    unavailableFilterIds.push(filterId);
                    return;
                }

                const trusted = FiltersApi.isFilterTrusted(filterId);

                filters.push({
                    filterId,
                    content: filter.getContent(),
                    conversionData: filter.getConversionData(),
                    trusted,
                });
            } catch (e) {
                logger.error(`[ext.Engine.getConfiguration]: Failed to get filter ${filterId}`, e);
                unavailableFilterIds.push(filterId);
            }
        });

        await Promise.all(tasks);

        const settings = SettingsApi.getTsWebExtConfiguration();

        let allowlist: string[] = [];

        if (AllowlistApi.isEnabled()) {
            if (settings.allowlistInverted) {
                allowlist = AllowlistApi.getInvertedAllowlistDomains();
            } else {
                allowlist = AllowlistApi.getAllowlistDomains();
            }
        }

        const trustedDomains = await DocumentBlockApi.getTrustedDomains();

        let userrules: FilterList;

        if (UserRulesApi.isEnabled()) {
            userrules = await UserRulesApi.getUserRules();
        } else {
            userrules = FilterList.createEmpty();
        }

        const result: ConfigurationMV2 = {
            verbose: !!(IS_RELEASE || IS_BETA),
            logLevel: logger.currentLevel,
            filters,
            userrules: {
                content: userrules.getContent(),
                conversionData: userrules.getConversionData(),
            },
            allowlist,
            settings,
            trustedDomains,
        };

        return { configuration: result, unavailableFilterIds };
    }

    /**
     * Sets the filtering state.
     *
     * @param isFilteringEnabled - The filtering state.
     */
    public async setFilteringState(isFilteringEnabled: boolean): Promise<void> {
        await this.api.setFilteringEnabled(isFilteringEnabled);
    }

    /**
     * Logs filter list conversion errors returned by tswebextension.
     *
     * @param errors Conversion errors to log.
     */
    private static logConversionErrors(errors: readonly FilterListConversionError[]): void {
        errors.forEach((error) => {
            logger.error(
                '[ext.Engine.logConversionErrors]: Filter list conversion error:',
                `\nRule: ${error.rule}`,
                `\nOffset: ${error.offset}`,
                `\nFilter id: ${error.filterId}`,
                `\nReason: ${error.message}`,
            );
        });
    }
}
