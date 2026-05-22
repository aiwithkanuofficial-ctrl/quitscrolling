import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { SOCIAL_APPS } from '@/constants/apps';
import { colors, radius } from '@/constants/theme';

interface AppIconRowProps {
  appIds: string[];
  size?: number;
  style?: ViewStyle;
  max?: number;
}

export function AppIconRow({ appIds, size = 20, style, max = 5 }: AppIconRowProps) {
  const visible = appIds.slice(0, max);

  return (
    <View style={[styles.row, style]}>
      {visible.map((id) => {
        const app = SOCIAL_APPS.find((a) => a.id === id);
        if (!app) return null;
        return (
          <View
            key={id}
            style={[
              styles.iconWrap,
              {
                width: size + 8,
                height: size + 8,
                borderRadius: (size + 8) / 2.5,
                backgroundColor: `${app.color}18`,
                borderColor: `${app.color}30`,
              },
            ]}
          >
            <Ionicons name={app.icon as any} size={size - 4} color={app.color} />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
