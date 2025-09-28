/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    surface: '#fff',
    surfaceVariant: 'rgba(255,255,255,0.85)',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    border: '#eee',
    borderSecondary: '#f0f0f0',
    textSecondary: '#666',
    textTertiary: '#999',
    shadow: '#000',
    primary: '#1D3D47',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#007AFF',
    link: '#0a7ea4',
    placeholder: '#999',
    inputBackground: '#fff',
    inputBorder: '#ddd',
    textDisabled: '#999',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    surface: '#1f2937',
    surfaceVariant: 'rgba(31,41,55,0.85)',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    border: '#374151',
    borderSecondary: '#4B5563',
    textSecondary: '#9CA3AF',
    textTertiary: '#6B7280',
    shadow: '#000',
    primary: '#60A5FA',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    link: '#60A5FA',
    placeholder: '#6B7280',
    inputBackground: '#374151',
    inputBorder: '#4B5563',
    textDisabled: '#6B7280',
  },
};
