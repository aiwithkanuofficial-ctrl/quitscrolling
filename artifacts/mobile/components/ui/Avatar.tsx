import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors, radius } from '@/constants/theme';

const PALETTE = [
  { bg: '#1E2EAA', text: '#7B8FFF' },
  { bg: '#AA1E6A', text: '#FF7BBF' },
  { bg: '#AA5A1E', text: '#FFB47B' },
  { bg: '#1A7A4A', text: '#4DFFA0' },
  { bg: '#6A1EAA', text: '#D47BFF' },
];

const SIZES = { sm: 28, md: 36, lg: 56, xl: 72 };

interface AvatarProps {
  name: string;
  size?: keyof typeof SIZES | number;
  ring?: boolean;
  style?: ViewStyle;
}

export function Avatar({ name, size = 'md', ring, style }: AvatarProps) {
  const sz = typeof size === 'number' ? size : SIZES[size];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const palette = PALETTE[Math.abs(hash) % PALETTE.length];
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <View
      style={[
        {
          width: sz,
          height: sz,
          borderRadius: radius.avatar,
          backgroundColor: palette.bg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: ring ? 2 : 0,
          borderColor: ring ? colors.lime : 'transparent',
        },
        style,
      ]}
    >
      <Text style={{ fontFamily: 'SpaceGrotesk-Bold', fontSize: sz / 3, color: palette.text }}>{initials}</Text>
    </View>
  );
}
