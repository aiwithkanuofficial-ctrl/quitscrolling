import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors, radius } from '@/constants/theme';

interface StreakBarProps {
  totalDays: number;
  completedDays: number;
  todayCheckedIn?: boolean;
  style?: ViewStyle;
}

function PulsingDot() {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.12, duration: 1000, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, []);
  return (
    <Animated.View
      style={[
        styles.node,
        {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: colors.lime,
          transform: [{ scale }],
        },
      ]}
    >
      <Text style={[styles.nodeText, { color: colors.lime }]}>•</Text>
    </Animated.View>
  );
}

export function StreakBar({ totalDays, completedDays, todayCheckedIn, style }: StreakBarProps) {
  const days = Array.from({ length: totalDays }, (_, i) => {
    if (i < completedDays) return 'done';
    if (i === completedDays) return todayCheckedIn ? 'done' : 'today';
    return 'upcoming';
  });

  return (
    <View style={[styles.row, style]}>
      {days.map((state, i) => {
        if (state === 'today') return <PulsingDot key={i} />;
        return (
          <View
            key={i}
            style={[
              styles.node,
              {
                backgroundColor: state === 'done' ? colors.lime : colors.card,
                borderWidth: 1,
                borderColor: state === 'done' ? colors.lime : colors.cardBorder,
              },
            ]}
          >
            {state === 'done' && (
              <Text style={[styles.nodeText, { color: '#080810' }]}>✓</Text>
            )}
            {state === 'upcoming' && (
              <Text style={[styles.nodeText, { color: colors.textDim }]}>{i + 1}</Text>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  node: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeText: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 10 },
});
