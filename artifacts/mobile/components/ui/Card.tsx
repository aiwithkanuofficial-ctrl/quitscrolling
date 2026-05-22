import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: number;
  active?: boolean;
}

export function Card({ children, style, onPress, padding = spacing.lg, active }: CardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();
  };

  const baseStyle: ViewStyle = {
    backgroundColor: active ? colors.limeTint : colors.card,
    borderRadius: radius.card,
    borderWidth: active ? 1.5 : 1,
    borderColor: active ? colors.cardBorderActive : colors.cardBorder,
    padding,
  };

  if (onPress) {
    return (
      <Animated.View style={[{ transform: [{ scale }] }, style]}>
        <Pressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[baseStyle]}
        >
          {children}
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <View style={[baseStyle, style]}>
      {children}
    </View>
  );
}
