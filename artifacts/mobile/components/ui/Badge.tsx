import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { useColors } from '@/hooks/useColors';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'danger' | 'muted' | 'outline';
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function Badge({ label, variant = 'muted', size = 'md', style }: BadgeProps) {
  const colors = useColors();

  const bgColor =
    variant === 'primary' ? `${colors.primary}22` :
    variant === 'success' ? `${colors.success}22` :
    variant === 'danger' ? `${colors.destructive}22` :
    variant === 'outline' ? 'transparent' :
    `${colors.mutedForeground}22`;

  const textColor =
    variant === 'primary' ? colors.primary :
    variant === 'success' ? colors.success :
    variant === 'danger' ? colors.destructive :
    colors.mutedForeground;

  const borderColor =
    variant === 'outline' ? colors.border : bgColor;

  return (
    <View style={[styles.badge, { backgroundColor: bgColor, borderColor, borderWidth: 1, paddingHorizontal: size === 'sm' ? 8 : 12, paddingVertical: size === 'sm' ? 3 : 5 }, style]}>
      <Text style={[styles.label, { color: textColor, fontSize: size === 'sm' ? 10 : 12 }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: 'DMSans_700Bold',
    letterSpacing: 0.3,
  },
});
