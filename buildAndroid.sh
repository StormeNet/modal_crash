#!/bin/bash

# Parse command line arguments
USE_PRODUCTION_ADS=false
BUILD_AAB=false
while [[ $# -gt 0 ]]; do
    case $1 in
        -p|--prod)
            USE_PRODUCTION_ADS=true
            BUILD_AAB=true
            shift
            ;;
        --production-ads)
            USE_PRODUCTION_ADS=true
            shift
            ;;
        --aab|--bundle)
            BUILD_AAB=true
            shift
            ;;
        --help|-h)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  --production-ads    Use production AdMob app IDs instead of test IDs"
            echo "  --aab, --bundle     Build AAB (Android App Bundle) instead of APK"
            echo "  --help, -h          Show this help message"
            echo "  --prod, -p          Build AAB with production AdMob app IDs"
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            echo "Use --help for usage information"
            exit 1
            ;;
    esac
done

# Set build number strategy (options: increment, timestamp, git-commits)
export BUILD_NUMBER_STRATEGY=${BUILD_NUMBER_STRATEGY:-"increment"}

if [ "$BUILD_AAB" = true ]; then
    echo "🚀 Building Android App Bundle (AAB) with automatic build number..."
else
    echo "🚀 Building Android APK with automatic build number..."
fi
if [ "$USE_PRODUCTION_ADS" = true ]; then
    echo "📱 Using production AdMob app IDs"
else
    echo "📱 Using test AdMob app IDs"
fi

# Run TypeScript type check
echo "🔍 Running TypeScript type check..."
if npx tsc --noEmit; then
    echo "✅ TypeScript type check passed"
else
    echo "❌ TypeScript type check failed!"
    echo ""
    echo "There are TypeScript errors in your code. Do you want to continue building anyway?"
    echo "This is not recommended as it may result in runtime errors."
    echo ""
    read -p "Continue building? (y/N): " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Build cancelled. Please fix the TypeScript errors and try again."
        exit 1
    fi
    echo "⚠️  Continuing build despite TypeScript errors..."
fi

echo "📋 Version Info:"
echo "   🔢 Version Name: $VERSION_NAME"
echo "   🔢 Version Code: $VERSION_CODE"

# Prebuild for Android
echo "⚙️  Running Expo prebuild..."
npx expo prebuild --platform android

# Build the APK or AAB with version info using Gradle properties
if [ "$BUILD_AAB" = true ]; then
    echo "🔨 Building AAB..."
    cd android
    ./gradlew bundleRelease -PversionCode=$VERSION_CODE -PversionName="$VERSION_NAME"
else
    echo "🔨 Building APK..."
    cd android
    ./gradlew assembleRelease -PversionCode=$VERSION_CODE -PversionName="$VERSION_NAME"
fi

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    if [ "$BUILD_AAB" = true ]; then
        echo "📦 AAB location: android/app/build/outputs/bundle/release/app-release.aab"
        
        # Optional: Copy AAB to a more accessible location with version info
        if [ -f "app/build/outputs/bundle/release/app-release.aab" ]; then
            if [ "$USE_PRODUCTION_ADS" = true ]; then
                AAB_NAME="veganchecker-v${VERSION_NAME}-${VERSION_CODE}-prdAd.aab"
            else
                AAB_NAME="veganchecker-v${VERSION_NAME}-${VERSION_CODE}.aab"
            fi
            cp app/build/outputs/bundle/release/app-release.aab "../${AAB_NAME}"
            echo "📁 AAB copied to: ${AAB_NAME}"
            
            # Also create a latest symlink
            ln -sf "${AAB_NAME}" ../veganchecker-latest.aab
            echo "🔗 Latest AAB symlink: veganchecker-latest.aab"
        fi
    else
        echo "📦 APK location: android/app/build/outputs/apk/release/app-release.apk"
        
        # Optional: Copy APK to a more accessible location with version info
        if [ -f "app/build/outputs/apk/release/app-release.apk" ]; then
            if [ "$USE_PRODUCTION_ADS" = true ]; then
                APK_NAME="veganchecker-v${VERSION_NAME}-${VERSION_CODE}-prdAd.apk"
            else
                APK_NAME="veganchecker-v${VERSION_NAME}-${VERSION_CODE}.apk"
            fi
            cp app/build/outputs/apk/release/app-release.apk "../${APK_NAME}"
            echo "📁 APK copied to: ${APK_NAME}"
            
            # Also create a latest symlink
            ln -sf "${APK_NAME}" ../veganchecker-latest.apk
            echo "🔗 Latest APK symlink: veganchecker-latest.apk"
        fi
    fi
else
    echo "❌ Build failed!"
    exit 1
fi