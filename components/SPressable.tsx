import React, { useMemo } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export type SPressableProps = PressableProps & {
  activeOpacity?: number;
  onSwipeUp?: () => void;
  swipeUpThreshold?: number;
};

export function SPressable({ 
  activeOpacity = 0.8, 
  onSwipeUp, 
  swipeUpThreshold = 200, 
  ...props 
}: SPressableProps) {
  const { style: passedStyle, ...restProps } = props;

  const swipeUpGesture = useMemo(() => {
    if (!onSwipeUp) return undefined;
    
    return Gesture.Pan()
      .onEnd((event) => {
        const { translationY, velocityY } = event;
        // Check if it's a swipe up gesture (negative Y translation) with sufficient distance
        if (translationY < -swipeUpThreshold && velocityY < -300) {
          onSwipeUp();
        }
      })
      .runOnJS(true);
  }, [onSwipeUp, swipeUpThreshold]);

  const pressableComponent = (
    <Pressable
      {...restProps}
      style={(state) => {
        const { pressed } = state;
        const resolvedStyle = typeof passedStyle === 'function' ? passedStyle(state) : passedStyle;
        return [resolvedStyle, { opacity: pressed ? activeOpacity : 1 }];
      }}
    />
  );

  // If no swipe gesture is needed, return the regular Pressable
  if (!swipeUpGesture) {
    return pressableComponent;
  }

  // Wrap with GestureDetector if swipe gesture is needed
  return (
    <GestureDetector gesture={swipeUpGesture}>
      {pressableComponent}
    </GestureDetector>
  );
}
