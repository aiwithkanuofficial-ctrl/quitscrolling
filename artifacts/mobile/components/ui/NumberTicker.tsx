import React, { useEffect, useRef, useState } from 'react';
import { Text, TextStyle } from 'react-native';

import { colors } from '@/constants/theme';

interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  style?: TextStyle;
  fontSize?: number;
}

export function NumberTicker({ value, prefix = '', suffix = '', decimals = 0, style, fontSize = 28 }: NumberTickerProps) {
  const [display, setDisplay] = useState(0);
  const animRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef(0);
  const durationMs = 800;
  const framesPerSec = 30;

  useEffect(() => {
    const from = display;
    const to = value;
    const diff = to - from;
    const steps = Math.max(1, Math.round((durationMs / 1000) * framesPerSec));
    let frame = 0;

    if (animRef.current) clearInterval(animRef.current);

    animRef.current = setInterval(() => {
      frame++;
      const progress = frame / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + diff * eased);
      if (frame >= steps) {
        setDisplay(to);
        if (animRef.current) clearInterval(animRef.current);
      }
    }, 1000 / framesPerSec);

    return () => { if (animRef.current) clearInterval(animRef.current); };
  }, [value]);

  const formatted = display.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return (
    <Text style={[{ fontFamily: 'SpaceMono-Bold', fontSize, color: colors.lime }, style]}>
      {prefix}{formatted}{suffix}
    </Text>
  );
}
