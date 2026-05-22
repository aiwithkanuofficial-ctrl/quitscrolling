import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors, radius } from '@/constants/theme';
import { Avatar } from './Avatar';

interface AvatarStackProps {
  names: string[];
  max?: number;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function AvatarStack({ names, max = 4, size = 'sm', style }: AvatarStackProps) {
  const sz = size === 'sm' ? 24 : 32;
  const shown = names.slice(0, max);
  const extra = names.length - max;

  return (
    <View style={[styles.row, style]}>
      {shown.map((name, i) => (
        <View key={`${name}-${i}`} style={{ marginLeft: i === 0 ? 0 : -8, zIndex: max - i }}>
          <Avatar
            name={name}
            size={sz}
            style={{ borderWidth: 1.5, borderColor: colors.bg }}
          />
        </View>
      ))}
      {extra > 0 && (
        <View
          style={[
            styles.extra,
            {
              width: sz,
              height: sz,
              borderRadius: radius.avatar,
              marginLeft: -8,
              backgroundColor: colors.cardBorder,
            },
          ]}
        >
          <Text style={[styles.extraText, { fontSize: sz * 0.3 }]}>+{extra}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  extra: { alignItems: 'center', justifyContent: 'center' },
  extraText: { fontFamily: 'SpaceGrotesk-Medium', color: '#888888' },
});
