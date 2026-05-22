import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  leftIcon?: keyof typeof Ionicons.glyphMap;
}

export function Input({ label, error, containerStyle, rightIcon, onRightIconPress, leftIcon, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={styles.label}>{label}</Text>
      )}
      <View
        style={[
          styles.inputWrapper,
          {
            borderColor: focused ? colors.lime : error ? colors.danger : colors.inputBorder,
            borderWidth: focused ? 1.5 : 1,
          },
        ]}
      >
        {leftIcon && (
          <Ionicons name={leftIcon} size={16} color={colors.textMuted} style={styles.leftIcon} />
        )}
        <TextInput
          {...props}
          style={[styles.input, props.style]}
          placeholderTextColor={colors.textMuted}
          onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        />
        {rightIcon && (
          <Pressable onPress={onRightIconPress} style={styles.rightIcon}>
            <Ionicons name={rightIcon} size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  label: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 9,
    color: colors.textMuted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    backgroundColor: colors.inputBg,
    borderRadius: radius.input,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    height: 50,
  },
  leftIcon: { marginRight: spacing.sm },
  input: {
    flex: 1,
    fontFamily: 'SpaceGrotesk-Regular',
    fontSize: 14,
    color: colors.textPrimary,
  },
  rightIcon: { paddingLeft: spacing.sm },
  error: {
    fontFamily: 'SpaceGrotesk-Regular',
    fontSize: 11,
    color: colors.danger,
  },
});
