import * as Haptics from 'expo-haptics';
import React, { useRef } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, radius } from '@/constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({ title, onPress, variant = 'primary', size = 'md', loading, disabled, style }: ButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50, bounciness: 0 }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50, bounciness: 4 }).start();
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const bgColor =
    variant === 'primary' ? colors.lime :
    variant === 'danger' ? colors.danger :
    variant === 'secondary' ? 'transparent' :
    colors.card;

  const textColor =
    variant === 'primary' ? '#080810' :
    variant === 'danger' ? '#FFFFFF' :
    variant === 'secondary' ? colors.lime :
    colors.textSecondary;

  const borderColor =
    variant === 'secondary' ? colors.lime :
    variant === 'ghost' ? colors.cardBorder :
    'transparent';

  const height = size === 'sm' ? 40 : size === 'lg' ? 56 : 52;
  const fontSize = size === 'sm' ? 12 : 14;
  const fontFamily = variant === 'ghost' ? 'SpaceGrotesk-Medium' : 'SpaceGrotesk-Bold';

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[
          styles.base,
          {
            backgroundColor: bgColor,
            borderRadius: radius.btn,
            borderColor,
            borderWidth: variant === 'secondary' || variant === 'ghost' ? 1 : 0,
            height,
            opacity: disabled ? 0.4 : 1,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : (
          <Text style={{ fontFamily, fontSize, color: textColor, letterSpacing: 0.1 }}>{title}</Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
});
