import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';

interface PrizePoolCounterProps {
  cents: number;
  label?: string;
  size?: 'sm' | 'lg';
}

export function PrizePoolCounter({ cents, label = 'PRIZE POOL', size = 'lg' }: PrizePoolCounterProps) {
  const colors = useColors();
  const animated = useRef(new Animated.Value(cents)).current;
  const displayRef = useRef(cents);

  useEffect(() => {
    Animated.timing(animated, {
      toValue: cents,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [cents]);

  const dollars = (cents / 100).toFixed(0);
  const isLg = size === 'lg';

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.mutedForeground, fontSize: isLg ? 11 : 10 }]}>{label}</Text>
      <Text style={[styles.amount, { color: colors.primary, fontSize: isLg ? 40 : 24 }]}>${dollars}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  label: { fontFamily: 'DMSans_500Medium', letterSpacing: 1 },
  amount: { fontFamily: 'Syne_700Bold', marginTop: 4 },
});
