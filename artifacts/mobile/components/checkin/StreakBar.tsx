import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';

interface StreakBarProps {
  totalDays: number;
  completedDays: number;
  todayCheckedIn?: boolean;
}

export function StreakBar({ totalDays, completedDays, todayCheckedIn }: StreakBarProps) {
  const colors = useColors();

  const days = Array.from({ length: totalDays }, (_, i) => {
    if (i < completedDays) return 'done';
    if (i === completedDays) return todayCheckedIn ? 'done' : 'today';
    return 'upcoming';
  });

  return (
    <View style={styles.container}>
      {days.map((state, i) => (
        <View
          key={i}
          style={[
            styles.node,
            {
              backgroundColor:
                state === 'done' ? colors.primary :
                state === 'today' ? `${colors.primary}44` :
                colors.border,
              borderColor:
                state === 'today' ? colors.primary : 'transparent',
              borderWidth: state === 'today' ? 1.5 : 0,
            },
          ]}
        >
          {state === 'done' && (
            <Text style={[styles.tick, { color: colors.primaryForeground }]}>✓</Text>
          )}
          {state === 'today' && (
            <Text style={[styles.tick, { color: colors.primary }]}>•</Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 4, flexWrap: 'wrap' },
  node: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tick: { fontSize: 11, fontFamily: 'DMSans_700Bold' },
});
