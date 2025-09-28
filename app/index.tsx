import { SPressable } from '@/components/SPressable';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Animated as RNAnimated, StyleSheet, View } from 'react-native';

// Components
import { MenuDropdown } from '@/components/MenuDropdown';

// Hooks
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const insetsActual = useSafeAreaInsets();
    const insets = { top: 0, bottom: 0, left: 0, right: 0 };

    // Track which result has been saved to prevent duplicates
    const savedResultRef = useRef<string | null>(null);
    const currentResultIdRef = useRef<string | null>(null);
    const cameraOpenedViaAnimationRef = useRef(false);

    // Get theme-aware colors
    const surfaceColor = '#fff'; 
    const primaryColor = '#1D3D47'; 
    const errorColor = '#F44336'; 
    const textSecondary = '#666'; 
    const shadowColor = '#000'; 

    // Custom hooks

    // Animation values for scanning effect
    const cameraPulseAnimation = useRef(new RNAnimated.Value(1)).current;

    // Animation values for camera button press effect
    const cameraPressScale = useRef(new RNAnimated.Value(1)).current;
    const cameraPressTranslateY = useRef(new RNAnimated.Value(0)).current;
    const backgroundOpacity = useRef(new RNAnimated.Value(0)).current;
    const cameraButtonsOpacity = useRef(new RNAnimated.Value(1)).current;
    const cameraButtonIconScale = useRef(new RNAnimated.Value(1)).current;
    const [isCameraPressAnimating, setIsCameraPressAnimating] = useState(false);

    // Camera button pulse animation when infographic is shown
    useEffect(() => {
        if (true) {
            const pulse = RNAnimated.loop(
                RNAnimated.sequence([
                    RNAnimated.timing(cameraPulseAnimation, {
                        toValue: 1.2,
                        duration: 700,
                        useNativeDriver: true,
                    }),
                    RNAnimated.timing(cameraPulseAnimation, {
                        toValue: 1,
                        duration: 700,
                        useNativeDriver: true,
                    }),
                ])
            );
            pulse.start();
            return () => pulse.stop();
        } else {
            cameraPulseAnimation.stopAnimation();
            cameraPulseAnimation.setValue(1);
        }
    }, [cameraPulseAnimation]);

    const handleCameraPress = async () => {
        if (isCameraPressAnimating) return; // Prevent multiple animations

        setIsCameraPressAnimating(true);
        cameraOpenedViaAnimationRef.current = true;

        const speed = 400;

        // Start the press animation
        RNAnimated.parallel([
            // Scale up the button
            RNAnimated.timing(cameraPressScale, {
                toValue: 20, // Scale to cover most of the screen
                duration: speed,
                useNativeDriver: true,
            }),
            // Fade in black background
            RNAnimated.timing(backgroundOpacity, {
                toValue: 1,
                duration: speed,
                useNativeDriver: true,
            }),
            RNAnimated.timing(cameraButtonsOpacity, {
                toValue: 0,
                duration: speed - 150,
                delay: 150,
                useNativeDriver: true,
            }),
            RNAnimated.timing(cameraButtonIconScale, {
                toValue: 0.2,
                duration: speed,
                useNativeDriver: true,
            }),
        ]).start(async () => {
            // After animation completes, open camera
            try {
                // Reset result tracking when starting a new scan
                savedResultRef.current = null;
                currentResultIdRef.current = null;
                
                // Animation values will be reset when camera closes
            } catch (error) {


                // Reset animation values on error
                resetCameraButtonAnimation();
                setIsCameraPressAnimating(false);
                cameraOpenedViaAnimationRef.current = false;
            }
        });
    };



    const getCameraButtonColors = () => {
                return {
                    backgroundColor: '#FFFFFF',
                    iconColor: '#1D3D47',
                    opacity: 1,
                };
    };

    const cameraButtonColors = getCameraButtonColors();

    const dynamicStyles = StyleSheet.create({
        errorContainer: {
            alignItems: 'center',
            marginTop: 20,
            paddingHorizontal: 20,
            paddingVertical: 24,
            backgroundColor: surfaceColor,
            borderRadius: 12,
            shadowColor,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
        },
        errorTitle: {
            fontSize: 24,
            marginBottom: 12,
            textAlign: 'center',
            color: errorColor,
        },
        errorText: {
            textAlign: 'center',
            fontSize: 14,
            color: textSecondary,
            lineHeight: 20,
            marginBottom: 20,
        },
        retryButton: {
            backgroundColor: primaryColor,
            borderRadius: 24,
            paddingHorizontal: 24,
            paddingVertical: 12,
        },
        cameraButton: {
            position: 'absolute',
            borderRadius: 40,
            width: 80,
            height: 80,
            alignItems: 'center',
            justifyContent: 'center',
            elevation: 6,
            shadowColor,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            zIndex: isCameraPressAnimating ? 200 : 100,
            backgroundColor: cameraButtonColors.backgroundColor,
            opacity: cameraButtonColors.opacity,
        },
    });

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
                <View style={styles.flexGrow}>
                    {/* Black background overlay for camera press animation */}
                    <RNAnimated.View
                        style={[
                            styles.blackBackgroundOverlay,
                            {
                                opacity: backgroundOpacity,
                            }
                        ]}
                    />

                    {/* Horizontal Button Container */}
                    <View style={[styles.buttonContainer, { bottom: insetsActual.bottom + 115 }]}>
                        {/* Menu Button */}
                        <RNAnimated.View
                            style={[
                                styles.sideButton,
                                {
                                    opacity: cameraButtonsOpacity,

                                },
                                { backgroundColor: '#324530', shadowColor, position: 'absolute', left: 40 }
                            ]}
                        >
                            <MenuDropdown />
                        </RNAnimated.View>

                        {/* Camera Button */}
                        <RNAnimated.View
                            style={[
                                dynamicStyles.cameraButton,
                                {
                                    transform: [
                                        { scale: isCameraPressAnimating ? cameraPressScale : cameraPulseAnimation }
                                    ],
                                    opacity: cameraButtonsOpacity,
                                },
                            ]}
                            ph-label="open-camera-button"
                        >
                            <SPressable
                                style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}
                                onPress={handleCameraPress}
                                swipeUpThreshold={200}
                                accessibilityLabel="Open camera (swipe up for debug)"
                            >
                                <RNAnimated.View
                                    style={{
                                        transform: [{ scale: cameraButtonIconScale }]
                                    }}
                                >
                                    <Ionicons
                                        name="camera"
                                        size={40}
                                        style={{ opacity: isCameraPressAnimating ? 0 : 1 }}
                                        color={cameraButtonColors.iconColor}
                                    />
                                </RNAnimated.View>
                            </SPressable>
                        </RNAnimated.View>

                    </View>
                </View>
        </View>
    );

    function resetCameraButtonAnimation() {
        cameraPressScale.setValue(1);
        cameraPressTranslateY.setValue(0);
        backgroundOpacity.setValue(0);
        cameraButtonsOpacity.setValue(1);
        cameraButtonIconScale.setValue(1);
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flexGrow: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    welcomeScreen: {
        position: 'absolute',
        top: 350,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    welcomeContainerWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 0,
    },
    contentContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        zIndex: 100,
    },
    tutorialButton: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        paddingHorizontal: 40,
        backgroundColor: 'rgba(146, 191, 142, 0.1)',
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#92bf8e',
        minWidth: 200,
    },
    tutorialButtonText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#92bf8e',
        marginTop: 8,
    },
    infoGraphic: {
        width: '100%',
        maxWidth: 400,
        height: undefined,
        aspectRatio: 1,
        alignSelf: 'center',
    },
    retryButtonText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
    },
    adBanner: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 60,
        backgroundColor: 'transparent',
    },
    resultsContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        backgroundColor: 'transparent',
        zIndex: 90, // Higher than blackBackgroundOverlay (80)
        //maxHeight: '80%', // Increased max height
        minHeight: 200,
    },
    cameraSwipeBackground: {
        position: 'absolute',
        top: '50%',
        right: 20,
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(52, 69, 48, 0.9)', // Dark green to match app theme
        borderRadius: 40,
        zIndex: -1, // Ensure it's behind the result content
        transform: [{ translateY: -50 }], // Center vertically
    },
    dismissSwipeBackground: {
        position: 'absolute',
        top: '50%',
        left: 20,
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(188, 188, 188, 0.9)',
        borderRadius: 40,
        zIndex: -1, // Ensure it's behind the result content
        transform: [{ translateY: -50 }], // Center vertically
    },
    buttonContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
    },
    sideButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#38a629',
        alignItems: 'center',
        justifyContent: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 10,
    },
    blackBackgroundOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 1)',
        zIndex: 80,
    },
});
