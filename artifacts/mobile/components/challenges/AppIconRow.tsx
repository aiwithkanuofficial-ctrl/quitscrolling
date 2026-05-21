import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { SOCIAL_APPS } from '@/constants/apps';
import { useColors } from '@/hooks/useColors';

interface AppIconRowProps {
  appIds: string[];
  size?: number;
  style?: ViewStyle;
  max?: number;
}

export function AppIconRow({ appIds, size = 20, style, max = 5 }: AppIconRowProps) {
  const colors = useColors();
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
                width: size + 6,
                height: size + 6,
                borderRadius: (size + 6) / 2,
                backgroundColor: `${app.color}22`,
                borderColor: colors.border,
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
