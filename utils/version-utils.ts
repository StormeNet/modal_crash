import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Get the current app version with build number
 * @returns Version string in format "1.0.0-123" or just "1.0.0" if no build number
 */
export const getVersionInfo = (): string => {
    const version = getVersion();
    const buildNumber = getBuildNumber();

    return buildNumber ? `${version}-${buildNumber}` : version;
};

/**
 * Get just the version number without build number
 * @returns Version string like "1.0.0"
 */
export const getVersion = (): string => {
    return Constants.expoConfig?.version || '1.0.0';
};

/**
 * Get just the build number
 * @returns Build number or undefined if not available
 */
export const getBuildNumber = (): string | number | undefined => {
    return Platform.OS === 'ios'
        ? Constants.expoConfig?.ios?.buildNumber
        : Constants.expoConfig?.android?.versionCode;
}; 