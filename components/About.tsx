import { SPressable } from '@/components/SPressable';
import TermsAndConditions from '@/components/TermsAndConditions';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';
import { getVersionInfo } from '@/utils/version-utils';
import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { magicModal, useMagicModal } from 'react-native-magic-modal';

const PROJECT_URL = 'https://vegalyzer.com/';

// Terms Modal Component for Magic Modal
const TermsModal = () => {
    const { hide } = useMagicModal();
    const backgroundColor = useThemeColor({}, 'background');

    return (
        <>
            <TermsAndConditions />
            <View ph-label="close-terms-modal" style={{ backgroundColor }}>
                <SPressable
                    style={{ alignSelf: 'center', margin: 24, padding: 12 }}
                    onPress={() => hide()}
                >
                    <ThemedText style={{ color: '#007AFF', fontSize: 18 }}>Close</ThemedText>
                </SPressable>
            </View>
        </>
    );
};

export default function About() {
    const insets = {top: 0, bottom: 0, left: 0, right: 0};

    // Get theme-aware colors
    const backgroundColor = useThemeColor({}, 'background');
    const textSecondary = useThemeColor({}, 'textSecondary');
    const textTertiary = useThemeColor({}, 'textTertiary');
    const linkColor = useThemeColor({}, 'link');
    const successColor = useThemeColor({}, 'success');

    const dynamicStyles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor,
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
        },
        description: {
            fontSize: 16,
            color: textSecondary,
            marginBottom: 18,
            textAlign: 'center',
        },
        link: {
            color: linkColor,
            fontSize: 16,
            marginBottom: 12,
            textAlign: 'center',
            textDecorationLine: 'underline',
        },
        version: {
            fontSize: 14,
            color: textTertiary,
            marginBottom: 18,
            textAlign: 'center',
        },
        termsButton: {
            backgroundColor: successColor,
            borderRadius: 8,
            paddingVertical: 10,
            paddingHorizontal: 20,
            marginBottom: 24,
        },
        footer: {
            fontSize: 15,
            color: textSecondary,
            marginTop: 24,
            textAlign: 'center',
        },
        closeButton: {
            color: linkColor,
            fontSize: 18,
        },
    });

    return (
        <View style={{ flex: 1 }}>
            <View style={[dynamicStyles.container, { paddingTop: insets.top }]}>
                <ThemedText type="title" style={styles.title}>Vegalyzer</ThemedText>
                <ThemedText style={dynamicStyles.description}>
                    Vegalyzer helps you check if products are vegan or vegetarian by analyzing product labels and ingredients. Fast & friendly.
                </ThemedText>
                <View ph-label="visit-website-link">
                    <SPressable onPress={() => Linking.openURL(PROJECT_URL)}>
                        <ThemedText style={dynamicStyles.link}>{PROJECT_URL}</ThemedText>
                    </SPressable>
                </View>
                <ThemedText style={dynamicStyles.version}>App Version: {getVersionInfo()}</ThemedText>
                <View ph-label="view-terms-button">
                    <SPressable style={dynamicStyles.termsButton} onPress={() => magicModal.show(() => <TermsModal />, { swipeDirection: undefined, animationInTiming: 1, animationOutTiming: 1, hideBackdrop: true })}>
                        <ThemedText style={styles.termsButtonText}>View Terms and Conditions</ThemedText>
                    </SPressable>
                </View>
                <ThemedText style={dynamicStyles.footer}>
                    Made with ❤️ by the Vegalyzer Team
                </ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    termsButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
}); 