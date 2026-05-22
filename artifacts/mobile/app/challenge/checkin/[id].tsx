import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import React, { useState, useRef, useEffect } from 'react';
import { Alert, Animated, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { StreakBar } from '@/components/challenges/StreakBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Body, Caption, Heading, Label, MonoSm, Title } from '@/components/ui/Typography';
import { colors, spacing, radius } from '@/constants/theme';
import { useChallengeStore } from '@/stores/challengeStore';

type Step = 'declaration' | 'screenshot' | 'buddy' | 'done';

export default function CheckIn() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { challenges, checkIn } = useChallengeStore();
  const [step, setStep] = useState<Step>('declaration');
  const [declared, setDeclared] = useState(false);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const c = challenges.find((x) => x.id === id);
  if (!c) return null;

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 16);

  const pickScreenshot = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (!result.canceled && result.assets[0]) setScreenshot(result.assets[0].uri);
  };

  const handleNext = async () => {
    if (step === 'declaration') {
      if (!declared) { Alert.alert('Confirm you stayed clean today first'); return; }
      setStep('screenshot');
    } else if (step === 'screenshot') {
      setStep('buddy');
    } else {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 900));
      checkIn(c.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setLoading(false);
      setStep('done');
    }
  };

  if (step === 'done') {
    return (
      <View style={[styles.doneRoot, { backgroundColor: colors.bg, paddingTop: topPad, paddingBottom: bottomPad }]}>
        <View style={[styles.doneCircle, { borderColor: colors.lime }]}>
          <Ionicons name="checkmark" size={52} color={colors.lime} />
        </View>
        <Title style={styles.doneTitle}>Day {c.streakDays} complete!</Title>
        <Body style={{ marginTop: 8, marginBottom: spacing.xl, textAlign: 'center' }}>Keep going — you're on a streak 🔥</Body>
        <StreakBar totalDays={c.durationDays} completedDays={c.streakDays} todayCheckedIn style={styles.streakBar} />
        <Button title="Back to home →" onPress={() => router.replace('/(tabs)/home')} size="lg" style={styles.doneBtn} />
      </View>
    );
  }

  const STEPS: Step[] = ['declaration', 'screenshot', 'buddy'];
  const stepIdx = STEPS.indexOf(step);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad + 80 }]} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.progressRow}>
          {STEPS.map((_, i) => (
            <View key={i} style={[styles.progressSeg, { backgroundColor: i <= stepIdx ? colors.lime : colors.card, flex: 1 }]} />
          ))}
        </View>

        <Caption style={{ marginBottom: 4, color: colors.lime }}>#{c.title}</Caption>
        <Title style={{ marginBottom: spacing.md }}>Day {c.streakDays + 1} of {c.durationDays}</Title>
        <AppIconRow appIds={c.targetApps} style={{ marginBottom: spacing.xl }} />

        {step === 'declaration' && (
          <View style={styles.stepContent}>
            <Heading style={{ marginBottom: 6 }}>Self declaration</Heading>
            <Body style={{ marginBottom: spacing.lg }}>Confirm you stayed off these apps today</Body>
            <Card style={{ padding: spacing.lg }} active={declared} onPress={() => { setDeclared(!declared); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}>
              <View style={styles.toggleRow}>
                <View style={styles.toggleLeft}>
                  <Heading>I stayed clean today</Heading>
                  <Body style={{ marginTop: 4 }}>I did not open any of the target apps</Body>
                </View>
                <View style={[styles.toggleThumb, { backgroundColor: declared ? colors.lime : colors.cardBorder }]}>
                  {declared && <Ionicons name="checkmark" size={14} color="#080810" />}
                </View>
              </View>
            </Card>
          </View>
        )}

        {step === 'screenshot' && (
          <View style={styles.stepContent}>
            <Heading style={{ marginBottom: 6 }}>Screenshot proof</Heading>
            <Card style={{ marginBottom: spacing.md }}>
              <Body style={{ color: colors.textPrimary, marginBottom: 6 }}>How to get your Screen Time report</Body>
              <Caption>iOS: Settings → Screen Time → [App] → Today</Caption>
              <Caption style={{ marginTop: 4 }}>Android: Digital Wellbeing → Dashboard</Caption>
            </Card>
            <Pressable onPress={pickScreenshot} style={[styles.uploadArea, { backgroundColor: colors.card, borderColor: screenshot ? colors.lime : colors.cardBorder }]}>
              {screenshot ? (
                <>
                  <Image source={{ uri: screenshot }} style={styles.uploadedImg} resizeMode="contain" />
                  <View style={styles.checkOverlay}>
                    <Ionicons name="checkmark-circle" size={32} color={colors.lime} />
                  </View>
                </>
              ) : (
                <>
                  <Ionicons name="cloud-upload-outline" size={28} color={colors.lime} />
                  <Heading style={{ marginTop: spacing.md, textAlign: 'center' }}>Upload Screen Time proof</Heading>
                  <Caption style={{ marginTop: 4, textAlign: 'center' }}>Tap to choose screenshot</Caption>
                  <Button title="Choose screenshot" onPress={pickScreenshot} variant="ghost" size="sm" style={{ marginTop: spacing.md }} />
                </>
              )}
            </Pressable>
            {screenshot && (
              <View style={styles.uploadedInfo}>
                <Body style={{ color: colors.lime }}>Screenshot added</Body>
                <Pressable onPress={() => setScreenshot(null)}>
                  <Caption style={{ color: colors.textSecondary }}>Change</Caption>
                </Pressable>
              </View>
            )}
          </View>
        )}

        {step === 'buddy' && (
          <View style={styles.stepContent}>
            <Heading style={{ marginBottom: 6 }}>Buddy confirmation</Heading>
            <Card style={styles.buddyCard}>
              <View style={[styles.buddyAvatar, { backgroundColor: colors.limeTint }]}>
                <Ionicons name="person-outline" size={28} color={colors.lime} />
              </View>
              <Body style={{ color: colors.textPrimary, marginTop: spacing.md }}>No buddy assigned</Body>
              <Body style={{ marginTop: 4, textAlign: 'center' }}>Check-in will be submitted without buddy confirmation.</Body>
            </Card>
          </View>
        )}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad, borderTopColor: colors.divider, backgroundColor: colors.bg }]}>
        <Button title={step === 'buddy' ? 'Submit check-in →' : 'Continue →'} onPress={handleNext} loading={loading} size="lg" style={{ width: '100%' }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  back: { marginBottom: spacing.xl },
  progressRow: { flexDirection: 'row', gap: 6, marginBottom: spacing.xl },
  progressSeg: { height: 3, borderRadius: 2 },
  stepContent: {},
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  toggleLeft: { flex: 1 },
  toggleThumb: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  uploadArea: { borderWidth: 1.5, borderRadius: radius.card, borderStyle: 'dashed', minHeight: 180, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, overflow: 'hidden', gap: 4 },
  uploadedImg: { width: '100%', height: 180, borderRadius: radius.card },
  checkOverlay: { position: 'absolute', top: 8, right: 8 },
  uploadedInfo: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md },
  buddyCard: { alignItems: 'center', paddingVertical: spacing.xl },
  buddyAvatar: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, borderTopWidth: 1 },
  doneRoot: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  doneCircle: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
  doneTitle: { fontSize: 26, textAlign: 'center' },
  streakBar: { marginBottom: spacing.xxl },
  doneBtn: { width: '100%' },
});
