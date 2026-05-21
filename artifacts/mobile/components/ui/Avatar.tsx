import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { useColors } from '@/hooks/useColors';

interface AvatarProps {
  name: string;
  size?: number;
  style?: ViewStyle;
  imageUrl?: string | null;
}

const COLORS = ['#BFFF00', '#00E676', '#FF4444', '#1DA1F2', '#E1306C', '#FF4500', '#0A66C2'];

function getColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

export function Avatar({ name, size = 40, style }: AvatarProps) {
  const colors = useColors();
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const bg = getColor(name);
  const textColor = bg === '#BFFF00' ? '#0A0A0F' : '#FFFFFF';

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.36, color: textColor }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  initials: {
    fontFamily: 'Syne_700Bold',
  },
});
