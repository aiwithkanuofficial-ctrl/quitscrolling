import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { useColors } from '@/hooks/useColors';

const { width, height } = Dimensions.get('window');

const FLOATING_APPS = [
  { icon: 'logo-instagram' as const, color: '#E1306C', x: 0.08, y: 0.12, size: 32 },
  { icon: 'logo-tiktok' as const, color: '#69C9D0', x: 0.82, y: 0.18, size: 28 },
  { icon: 'logo-twitter' as const, color: '#1DA1F2', x: 0.15, y: 0.55, size: 24 },
  { icon: 'logo-youtube' as const, color: '#FF0000', x: 0.75, y: 0.45, size: 30 },
  { icon: 'logo-facebook' as const, color: '#1877F2', x: 0.88, y: 0.7, size: 26 },
  { icon: 'logo-reddit' as const, color: '#FF4500', x: 0.05, y: 0.75, size: 28 },
  { icon: 'logo-linkedin' as const, color: '#0A66C2', x: 0.6, y: 0.08, size: 22 },
];

function FloatingIcon({ icon, color, x, y, size, delay }: { icon: any; color: string; x: number; y: number; size: number; delay: number }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(opacity, { toValue: 0.18, duration: 2000, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: -14, duration: 3000, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(opacity, { toValue: 0.06, duration: 2000, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: 0, duration: 3000, useNativeDriver: true }),
          ]),
        ]),
      ).start();
    };
    animate();
  }, []);

  return (
    <Animated.View style={{ position: 'absolute', left: x * width, top: y * height, opacity, transform: [{ translateY }] }}>
      <Ionicons name={icon} size={size} color={color} />
    </Animated.View>
  );
}

export default function Welcome() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(titleOpacity, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(titleY, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {FLOATING_APPS.map((app, i) => (
        <FloatingIcon key={app.icon} {...app} delay={i * 400} />
      ))}

      <View style={[styles.content, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 0), paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 20) }]}>
        <Animated.View style={[styles.hero, { opacity: titleOpacity, transform: [{ translateY: titleY }] }]}>
          <View style={[styles.logoMark, { backgroundColor: colors.primary }]}>
            <Text style={[styles.logoQ, { color: colors.primaryForeground }]}>Q</Text>
          </View>
          <Text style={[styles.wordmark, { color: colors.foreground }]}>QuitScroll</Text>
          <Text style={[styles.tagline, { color: colors.primary }]}>Quit scrolling. Get paid.</Text>
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>
            Stake real money to quit social media.{'\n'}Complete the challenge. Split the prize pool.
          </Text>
        </Animated.View>

        <View style={styles.actions}>
          <Button title="Create Account" onPress={() => router.push('/(auth)/signup')} size="lg" style={styles.btn} />
          <Button title="Log In" onPress={() => router.push('/(auth)/login')} variant="outline" size="lg" style={styles.btn} />
        </View>

        <Text style={[styles.fine, { color: colors.mutedForeground }]}>
          By continuing you agree to our Terms & Privacy Policy
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 28, justifyContent: 'space-between' },
  hero: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoMark: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoQ: { fontFamily: 'Syne_700Bold', fontSize: 44 },
  wordmark: { fontFamily: 'Syne_700Bold', fontSize: 34, marginBottom: 12 },
  tagline: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 16, textAlign: 'center' },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: 15, textAlign: 'center', lineHeight: 22 },
  actions: { gap: 12, marginBottom: 20 },
  btn: { width: '100%' },
  fine: { fontFamily: 'DMSans_400Regular', fontSize: 11, textAlign: 'center' },
});
