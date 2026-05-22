import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors, radius } from '@/constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'lime' | 'ghost' | 'danger' | 'warning';
  style?: ViewStyle;
}

const VARIANTS = {
  lime:    { bg: colors.limeTint, border: colors.limeBorder, text: colors.lime },
  ghost:   { bg: colors.card, border: colors.cardBorder, text: colors.textMuted },
  danger:  { bg: colors.dangerTint, border: colors.dangerBorder, text: colors.danger },
  warning: { bg: 'rgba(255,181,71,0.08)', border: 'rgba(255,181,71,0.25)', text: colors.warning },
};

export function Badge({ label, variant = 'ghost', style }: BadgeProps) {
  const v = VARIANTS[variant];
  return (
    <View style={[styles.badge, { backgroundColor: v.bg, borderColor: v.border }, style]}>
      <Text style={[styles.text, { color: v.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.badge,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 9,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
