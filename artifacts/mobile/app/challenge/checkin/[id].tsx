import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { StreakBar } from '@/components/checkin/StreakBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useColors } from '@/hooks/useColors';
import { useChallengeStore } from '@/stores/challengeStore';

type Step = 'declaration' | 'screenshot' | 'buddy' | 'done';

export default function CheckIn() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { challenges, checkIn } = useChallengeStore();
  const [step, setStep] = useState<Step>('declaration');
  const [declared, setDeclared] = useState(false);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const challenge = challenges.find((c) => c.id === id);
  if (!challenge) return null;

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  const pickScreenshot = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (!result.canceled && result.assets[0]) {
      setScreenshot(result.assets[0].uri);
    }
  };

  const handleNext = async () => {
    if (step === 'declaration') {
      if (!declared) { Alert.alert('Confirm your status', 'Toggle to confirm you stayed clean today'); return; }
      setStep('screenshot');
    } else if (step === 'screenshot') {
      setStep('buddy');
    } else if (step === 'buddy') {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1200));
      checkIn(challenge.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setLoading(false);
      setStep('done');
    }
  };

  if (step === 'done') {
    return (
      <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 20) }]}>
        <View style={styles.doneContainer}>
          <View style={[styles.doneCircle, { borderColor: colors.primary }]}>
            <Ionicons name="checkmark" size={56} color={colors.primary} />
          </View>
          <Text style={[styles.doneTitle, { color: colors.foreground }]}>Day {challenge.streakDays + 1} Complete!</Text>
          <Text style={[styles.doneSub, { color: colors.mutedForeground }]}>Keep going — you're on a roll 🔥</Text>
          <StreakBar totalDays={challenge.durationDays} completedDays={challenge.streakDays + 1} todayCheckedIn style={styles.streakBar} />
          <Button title="Back to Home" onPress={() => router.replace('/(tabs)/home')} size="lg" style={styles.doneBtn} />
        </View>
      </View>
    );
  }

  const steps: Step[] = ['declaration', 'screenshot', 'buddy'];
  const stepIndex = steps.indexOf(step);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 100) }]} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>

        {/* Progress */}
        <View style={styles.progressRow}>
          {steps.map((s, i) => (
            <View key={s} style={[styles.progressDot, { backgroundColor: i <= stepIndex ? colors.primary : colors.border, flex: 1 }]} />
          ))}
        </View>

        <Text style={[styles.dayLabel, { color: colors.mutedForeground }]}>Day {challenge.streakDays + 1} Check-in</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>{challenge.title}</Text>
        <AppIconRow appIds={challenge.targetApps} style={styles.appRow} />

        {step === 'declaration' && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>Self Declaration</Text>
            <Text style={[styles.stepSub, { color: colors.mutedForeground }]}>Confirm you stayed off these apps today</Text>
            <Pressable
              onPress={() => { setDeclared(!declared); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}
              style={[styles.toggleRow, { backgroundColor: colors.card, borderColor: declared ? colors.primary : colors.border }]}
            >
              <View style={[styles.toggleIcon, { backgroundColor: declared ? `${colors.primary}22` : `${colors.mutedForeground}18` }]}>
                <Ionicons name={declared ? 'checkmark-circle' : 'ellipse-outline'} size={28} color={declared ? colors.primary : colors.mutedForeground} />
              </View>
              <View style={styles.toggleText}>
                <Text style={[styles.toggleTitle, { color: colors.foreground }]}>I stayed clean today</Text>
                <Text style={[styles.toggleSub, { color: colors.mutedForeground }]}>I did not open any of the target apps</Text>
              </View>
              <Ionicons name={declared ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={declared ? colors.primary : colors.mutedForeground} />
            </Pressable>
          </View>
        )}

        {step === 'screenshot' && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>Screenshot Proof</Text>
            <Card padding={16} style={styles.instructionCard}>
              <Text style={[styles.instructionTitle, { color: colors.foreground }]}>How to get your Screen Time report:</Text>
              <Text style={[styles.instruction, { color: colors.mutedForeground }]}>iOS: Settings → Screen Time → [App] → Today</Text>
              <Text style={[styles.instruction, { color: colors.mutedForeground }]}>Android: Digital Wellbeing → Dashboard</Text>
            </Card>
            <Pressable onPress={pickScreenshot} style={[styles.uploadArea, { backgroundColor: colors.card, borderColor: screenshot ? colors.primary : colors.border }]}>
              {screenshot ? (
                <Image source={{ uri: screenshot }} style={styles.uploadedImg} resizeMode="contain" />
              ) : (
                <>
                  <Ionicons name="cloud-upload-outline" size={36} color={colors.mutedForeground} />
                  <Text style={[styles.uploadText, { color: colors.mutedForeground }]}>Tap to upload screenshot</Text>
                </>
              )}
            </Pressable>
            {screenshot && (
              <Pressable onPress={() => setScreenshot(null)}>
                <Text style={[styles.removePhoto, { color: colors.destructive }]}>Remove photo</Text>
              </Pressable>
            )}
          </View>
        )}

        {step === 'buddy' && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>Buddy Confirmation</Text>
            <Card padding={20} style={styles.buddyCard}>
              <View style={[styles.buddyAvatar, { backgroundColor: `${colors.primary}22` }]}>
                <Ionicons name="person-outline" size={32} color={colors.primary} />
              </View>
              <Text style={[styles.buddyName, { color: colors.foreground }]}>No buddy assigned</Text>
              <Text style={[styles.buddySub, { color: colors.mutedForeground }]}>Your check-in will be submitted without buddy confirmation. You can assign a buddy next time.</Text>
            </Card>
          </View>
        )}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 16), backgroundColor: colors.background }]}>
        <Button title={step === 'buddy' ? 'Submit Check-In' : 'Continue'} onPress={handleNext} loading={loading} size="lg" style={styles.footerBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  back: { marginBottom: 20 },
  progressRow: { flexDirection: 'row', gap: 6, marginBottom: 24 },
  progressDot: { height: 4, borderRadius: 2 },
  dayLabel: { fontFamily: 'DMSans_500Medium', fontSize: 13, marginBottom: 4 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 22, marginBottom: 12 },
  appRow: { marginBottom: 28 },
  stepContent: { gap: 16 },
  stepTitle: { fontFamily: 'Syne_700Bold', fontSize: 20 },
  stepSub: { fontFamily: 'DMSans_400Regular', fontSize: 14 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1.5, gap: 14 },
  toggleIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  toggleText: { flex: 1 },
  toggleTitle: { fontFamily: 'DMSans_700Bold', fontSize: 15 },
  toggleSub: { fontFamily: 'DMSans_400Regular', fontSize: 12, marginTop: 2 },
  instructionCard: { marginBottom: 8 },
  instructionTitle: { fontFamily: 'DMSans_700Bold', fontSize: 14, marginBottom: 10 },
  instruction: { fontFamily: 'DMSans_400Regular', fontSize: 13, marginBottom: 6 },
  uploadArea: { borderWidth: 2, borderRadius: 16, borderStyle: 'dashed', minHeight: 160, alignItems: 'center', justifyContent: 'center', gap: 12, overflow: 'hidden' },
  uploadedImg: { width: '100%', height: 200 },
  uploadText: { fontFamily: 'DMSans_400Regular', fontSize: 14 },
  removePhoto: { fontFamily: 'DMSans_700Bold', fontSize: 13, textAlign: 'center', marginTop: 8 },
  buddyCard: { alignItems: 'center', gap: 12 },
  buddyAvatar: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  buddyName: { fontFamily: 'Syne_700Bold', fontSize: 18 },
  buddySub: { fontFamily: 'DMSans_400Regular', fontSize: 13, textAlign: 'center', lineHeight: 20 },
  footer: { paddingHorizontal: 20, paddingTop: 16, borderTopWidth: 1 },
  footerBtn: { width: '100%' },
  doneContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 16 },
  doneCircle: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  doneTitle: { fontFamily: 'Syne_700Bold', fontSize: 28, textAlign: 'center' },
  doneSub: { fontFamily: 'DMSans_400Regular', fontSize: 16, textAlign: 'center' },
  streakBar: { marginVertical: 8 },
  doneBtn: { width: '100%', marginTop: 16 },
});
