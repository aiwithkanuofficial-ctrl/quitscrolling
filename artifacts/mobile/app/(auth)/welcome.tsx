import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { colors } from '@/constants/theme';

const { width, height } = Dimensions.get('window');

const FLOATING_APPS = [
  { icon: 'logo-instagram' as const, color: '#E1306C', x: 0.08, y: 0.10, dur: 7000 },
  { icon: 'logo-tiktok' as const,    color: '#69C9D0', x: 0.80, y: 0.16, dur: 9000 },
  { icon: 'logo-twitter' as const,   color: '#1DA1F2', x: 0.12, y: 0.52, dur: 6500 },
  { icon: 'logo-youtube' as const,   color: '#FF0000', x: 0.74, y: 0.42, dur: 11000 },
  { icon: 'logo-facebook' as const,  color: '#1877F2', x: 0.85, y: 0.66, dur: 8000 },
  { icon: 'logo-reddit' as const,    color: '#FF4500', x: 0.04, y: 0.72, dur: 10000 },
  { icon: 'musical-notes' as const,  color: '#69C9D0', x: 0.58, y: 0.07, dur: 12000 },
  { icon: 'logo-linkedin' as const,  color: '#0A66C2', x: 0.40, y: 0.82, dur: 7500 },
];

function FloatingIcon({ icon, color, x, y, dur }: typeof FLOATING_APPS[0]) {
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0.06)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, { toValue: -10, duration: dur / 2, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: dur / 2, useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <Animated.View style={{ position: 'absolute', left: x * width, top: y * height, opacity: 0.06, transform: [{ translateY }] }}>
      <Ionicons name={icon} size={36} color={color} />
    </Animated.View>
  );
}

export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      {FLOATING_APPS.map((app, i) => <FloatingIcon key={i} {...app} />)}

      <Animated.View style={[styles.content, { paddingTop: topPad + 24, paddingBottom: bottomPad + 32, opacity: fadeIn }]}>
        <View style={styles.wordmark}>
          <Text style={styles.quit}>Quit</Text>
          <Text style={styles.scroll}>Scroll.</Text>
          <Text style={styles.tagline}>Quit scrolling. Get paid.</Text>
        </View>

        <View style={styles.actions}>
          <Button title="Get started" onPress={() => router.push('/(auth)/signup')} size="lg" style={styles.btn} />
          <Button title="I have an account" onPress={() => router.push('/(auth)/login')} variant="ghost" size="lg" style={styles.btn} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20, justifyContent: 'space-between' },
  wordmark: { flex: 1, justifyContent: 'center' },
  quit: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 52, color: '#FFFFFF', lineHeight: 52 * 1.05 },
  scroll: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 52, color: colors.lime, lineHeight: 52 * 1.05 },
  tagline: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textMuted, marginTop: 16 },
  actions: { gap: 10 },
  btn: { width: '100%' },
});
