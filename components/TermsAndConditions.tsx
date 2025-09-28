import { useThemeColor } from '@/hooks';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from './ThemedText';

export const TERMS_VERSION = '1.0';

export default function TermsAndConditions() {
    const backgroundColor = useThemeColor({}, 'background');

    return (
        <View style={[styles.container, { backgroundColor }]}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={true}>
                <ThemedText type="title" style={styles.title}>
                    Terms and Conditions
                </ThemedText>
                <ThemedText style={styles.version}>Version {TERMS_VERSION}</ThemedText>

                <ThemedText style={styles.sectionTitle}>1. Acceptance of Terms</ThemedText>
                <ThemedText style={styles.paragraph}>
                    By using this application, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the app.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>2. Service Description</ThemedText>
                <ThemedText style={styles.paragraph}>
                    This app is provided as a software-as-a-service (SaaS) product to help users check the vegan or vegetarian status of products based on images and other data.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>3. No Guarantee of Results</ThemedText>
                <ThemedText style={styles.paragraph}>
                    The results provided by this app are for informational purposes only and are not guaranteed to be correct, complete, or up-to-date. You are solely responsible for any decisions made based on the app's results.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>4. Data Collection</ThemedText>
                <ThemedText style={styles.paragraph}>
                    By using this app, you acknowledge and agree that images you upload and certain metadata (such as device information and timestamps) may be sent to our servers for analysis and improvement of the service.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>5. User Conduct</ThemedText>
                <ThemedText style={styles.paragraph}>
                    You agree not to use the app for any unlawful or prohibited purpose. You are responsible for all activity conducted through your use of the app.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>6. Limitation of Liability</ThemedText>
                <ThemedText style={styles.paragraph}>
                    The app is provided "as is" without warranty of any kind. In no event shall the developers or providers be liable for any damages arising from the use or inability to use the app.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>7. Changes to Terms</ThemedText>
                <ThemedText style={styles.paragraph}>
                    We reserve the right to update or change these Terms and Conditions at any time. Continued use of the app after changes constitutes acceptance of the new terms.
                </ThemedText>

                <ThemedText style={styles.sectionTitle}>8. Contact</ThemedText>
                <ThemedText style={styles.paragraph}>
                    For questions about these Terms and Conditions, please contact us through the app support channels.
                </ThemedText>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 0,
    },
    content: {
        padding: 24,
        paddingBottom: 48,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    version: {
        fontSize: 14,
        marginBottom: 24,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 18,
        marginBottom: 4,
    },
    paragraph: {
        fontSize: 15,
        marginBottom: 8,
        lineHeight: 22,
    },
}); 