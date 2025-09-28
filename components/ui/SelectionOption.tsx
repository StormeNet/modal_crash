import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SPressable } from '../SPressable';
import { ThemedText } from '../ThemedText';

interface SelectionOptionProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    isSelected: boolean;
    onPress: () => void;
    selectedColor?: string;
    unselectedColor?: string;
    phLabel?: string;
}

export function SelectionOption({
    icon,
    title,
    description,
    isSelected,
    onPress,
    selectedColor = '#4CAF50',
    unselectedColor = '#666',
    phLabel
}: SelectionOptionProps) {
    return (
        <View ph-label={phLabel}>
            <SPressable
                style={[
                    styles.optionButton,
                    isSelected && styles.selectedOption
                ]}
                onPress={onPress}
            >
                <Ionicons
                    name={icon}
                    size={24}
                    color={isSelected ? selectedColor : unselectedColor}
                />
                <View style={styles.textContainer}>
                    <ThemedText style={[
                        styles.optionText,
                        isSelected && { color: selectedColor }
                    ]}>
                        {title}
                    </ThemedText>
                    <ThemedText style={styles.optionDescription}>
                        {description}
                    </ThemedText>
                </View>
            </SPressable>
        </View>
    );
}

const styles = StyleSheet.create({
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        backgroundColor: '#fff',
    },
    selectedOption: {
        borderColor: '#4CAF50',
        backgroundColor: '#F1F8E9',
    },
    textContainer: {
        flex: 1,
        marginLeft: 15,
    },
    optionText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
        marginBottom: 4,
    },
    optionDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 18,
    },
});
