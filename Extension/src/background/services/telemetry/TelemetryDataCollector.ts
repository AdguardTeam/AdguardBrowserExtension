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
import browser from 'webextension-polyfill';

import { UserAgent } from '../../../common/user-agent';
import { DEFAULT_FILTERS_UPDATE_PERIOD } from '../../../common/settings';
import { Prefs } from '../../prefs';
import { SettingsApi } from '../../api';
import { SettingOption } from '../../schema';
import { AppearanceTheme, INSTALL_TIME_KEY } from '../../../common/constants';
import { TelemetryFilterUpdateIntervalMode, TelemetryTheme } from '../../../common/telemetry';
import { browserStorage } from '../../storages';

import {
    type TelemetryBaseData,
    type TelemetryProps,
    type TelemetryUserAgent,
} from './types';
import { SyntheticIdGenerator } from './SyntheticIdGenerator';
import { getRetentionCohort } from './retention-cohort';
import { getShortVersion } from './short-version';

/**
 * Collects and manages telemetry data including synthetic ID, user agent, and application props.
 *
 * This class is responsible for gathering all necessary data for telemetry events.
 */
export class TelemetryDataCollector {
    /**
     * Application type sent in telemetry events.
     */
    private static readonly APP_TYPE = 'EXTENSION';

    /**
     * Unique synthetic identifier for this extension installation.
     */
    private static syntheticId: string | undefined;

    /**
     * User agent data including OS, device, and browser information.
     */
    private static userAgent: TelemetryUserAgent | undefined;

    /**
     * Extension install time in milliseconds, read once during initialization.
     */
    private static installTime: number | undefined;

    /**
     * AppearanceTheme to TelemetryTheme mapper.
     */
    private static readonly THEME_MAPPER: Record<AppearanceTheme, TelemetryTheme> = {
        [AppearanceTheme.Light]: TelemetryTheme.Light,
        [AppearanceTheme.Dark]: TelemetryTheme.Dark,
        [AppearanceTheme.System]: TelemetryTheme.System,
    };

    /**
     * Initializes the telemetry data collector.
     *
     * Generates synthetic ID, collects user agent information, and reads the install time.
     */
    public static async init(): Promise<void> {
        TelemetryDataCollector.syntheticId = await SyntheticIdGenerator.gainSyntheticId();
        TelemetryDataCollector.userAgent = await this.getUserAgent();
        TelemetryDataCollector.installTime = await browserStorage.get(INSTALL_TIME_KEY) as number | undefined;
    }

    /**
     * Collects OS and browser information from browser runtime.
     *
     * @returns User agent data with OS name, platform architecture, version, and browser info.
     */
    private static async getUserAgent(): Promise<TelemetryUserAgent> {
        // OS info
        const [platformInfo, osVersion] = await Promise.all([
            browser.runtime.getPlatformInfo(),
            UserAgent.getSystemInfo(),
        ]);

        const os = {
            name: UserAgent.getSystemName() || platformInfo.os,
            platform: platformInfo.arch,
            version: osVersion || 'unknown',
        };

        // Device info
        const { vendor, model } = UserAgent.parser.getDevice();
        const device = vendor ? {
            brand: vendor,
            model,
        } : undefined;

        // Browser info
        const browserInfo = UserAgent.parser.getBrowser();
        const browserData = {
            name: UserAgent.getBrowserName() || browserInfo.name || 'unknown',
            version: browserInfo.version || 'unknown',
        };

        return {
            os,
            device,
            browser: browserData,
        };
    }

    /**
     * Collects application properties for telemetry.
     *
     * Called for every event, so the props follow settings changes and the
     * time passed since the install.
     *
     * @returns Props including locales, theme, retention cohort and update interval.
     */
    private static getProps(): TelemetryProps {
        const appLocale = browser.i18n.getUILanguage();
        const systemLocale = navigator.language;

        const appTheme = SettingsApi.getSetting(SettingOption.AppearanceTheme);
        const theme = TelemetryDataCollector.THEME_MAPPER[appTheme];

        const updateInterval = this.getFilterUpdateInterval();

        return {
            app_locale: appLocale,
            system_locale: systemLocale,
            theme,
            retention_cohort: getRetentionCohort(TelemetryDataCollector.installTime, Date.now()),
            update_interval: updateInterval,
        };
    }

    /**
     * Gets base telemetry data (synthetic ID, app type, short version, user agent, props).
     *
     * The version is sent without the build number: telemetry groups one value
     * per release, so `5.6.2.9` is reported as `5.6.2`.
     *
     * @returns Base telemetry data.
     *
     * @throws Error if telemetry is not initialized.
     */
    public static async getBaseData(): Promise<TelemetryBaseData> {
        if (
            !TelemetryDataCollector.syntheticId
            || !TelemetryDataCollector.userAgent
        ) {
            throw new Error('Telemetry is not initialized');
        }

        return {
            synthetic_id: TelemetryDataCollector.syntheticId,
            app_type: TelemetryDataCollector.APP_TYPE,
            version: getShortVersion(Prefs.version),
            user_agent: TelemetryDataCollector.userAgent,
            props: TelemetryDataCollector.getProps(),
        };
    }

    /**
     * Gets filter update interval source.
     *
     * @returns A {@link TelemetryFilterUpdateIntervalMode.SystemDefault} if using
     * default interval, {@link TelemetryFilterUpdateIntervalMode.Custom} otherwise.
     */
    protected static getFilterUpdateInterval(): TelemetryFilterUpdateIntervalMode | null {
        const updatePeriod = SettingsApi.getSetting(SettingOption.FiltersUpdatePeriod);
        const isDefault = updatePeriod === DEFAULT_FILTERS_UPDATE_PERIOD;

        return isDefault
            ? TelemetryFilterUpdateIntervalMode.SystemDefault
            : TelemetryFilterUpdateIntervalMode.Custom;
    }
}
