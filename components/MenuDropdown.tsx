import { SPressable } from '@/components/SPressable';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { magicModal, useMagicModal } from 'react-native-magic-modal';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';

// Dropdown Menu Component for Magic Modal
const DropdownMenu = () => {
    const { hide } = useMagicModal();
    
    // Get theme-aware colors
    const surfaceColor = useThemeColor({}, 'surface');
    const textColor = useThemeColor({}, 'text');
    const borderColor = useThemeColor({}, 'border');
    const shadowColor = useThemeColor({}, 'shadow');

    const handleSettingsPress = () => {
        hide();
        router.push('/about');
    };

    const handleFeedbackPress = () => {
        hide();
        router.push('/about');
    };

    const handleAboutPress = () => {
        hide();
        router.push('/about');
    };

    const dropdownStyles = {
        backgroundColor: surfaceColor,
        borderRadius: 8,
        shadowColor,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
        overflow: 'hidden' as const,
        minWidth: 150,
        position: 'absolute' as const,
        bottom: 140,
        left: 40,
    };

    const menuItemStyle = {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: borderColor,
    };

    const menuItemTextStyle = {
        marginLeft: 12,
        fontSize: 16,
        color: textColor,
        fontWeight: '500' as const,
    };

    return (
        <TouchableWithoutFeedback onPress={() => hide()}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.3)' }}>
                <TouchableWithoutFeedback onPress={() => {}}>
                    <View style={dropdownStyles}>
                        <View ph-label="feedback-menu-item">
                            <SPressable
                                style={menuItemStyle}
                                onPress={handleFeedbackPress}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="chatbubble-outline" size={20} color={textColor} />
                                <ThemedText style={menuItemTextStyle}>Feedback</ThemedText>
                            </SPressable>
                        </View>
                        <View ph-label="settings-menu-item">
                            <SPressable
                                style={menuItemStyle}
                                onPress={handleSettingsPress}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="settings-outline" size={20} color={textColor} />
                                <ThemedText style={menuItemTextStyle}>Settings</ThemedText>
                            </SPressable>
                        </View>
                        <View ph-label="about-menu-item">
                            <SPressable
                                style={menuItemStyle}
                                onPress={handleAboutPress}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="information-circle-outline" size={20} color={textColor} />
                                <ThemedText style={menuItemTextStyle}>About</ThemedText>
                            </SPressable>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </View>
        </TouchableWithoutFeedback>
    );
};

interface MenuDropdownProps {
    style?: any;
}

export function MenuDropdown({ style }: MenuDropdownProps) {
    // Get theme-aware colors
    const shadowColor = useThemeColor({}, 'shadow');

    const toggleMenu = () => {
        magicModal.disableFullWindowOverlay();
        magicModal.show(() => <DropdownMenu />, { swipeDirection: undefined, animationInTiming: 250, animationOutTiming: 250, hideBackdrop: true });
    };

    const dynamicStyles = StyleSheet.create({
        menuButton: {
            width: 60,
            height: 60,
            borderRadius: 30,
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: '#25701b',
            backgroundColor: '#324530', // Original green color
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        },
    });

    return (
        <View style={[styles.container, style]}>
            <View ph-label="main-menu-button">
                <SPressable
                    style={dynamicStyles.menuButton}
                    onPress={toggleMenu}
                >
                    <Ionicons
                        name="menu"
                        size={30}
                        color="#92bf8e"
                    />
                </SPressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        zIndex: 1100,
    },
}); 