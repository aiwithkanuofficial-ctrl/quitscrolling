import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { SOCIAL_APPS } from '@/constants/apps';
import { useColors } from '@/hooks/useColors';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const DURATIONS = [1, 3, 7, 14, 30];
const FEES = [0, 200, 500, 1000, 2500, 5000];
const TYPES = ['public', 'private', 'solo'] as const;

export default function CreateChallenge() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addChallenge } = useChallengeStore();
  const { deductStake } = useWalletStore();

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(7);
  const [fee, setFee] = useState(1000);
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [type, setType] = useState<'public' | 'private' | 'solo'>('public');
  const [loading, setLoading] = useState(false);

  const toggleApp = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedApps((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handleCreate = async () => {
    if (!title.trim()) { Alert.alert('Error', 'Add a title'); return; }
    if (selectedApps.length === 0) { Alert.alert('Error', 'Select at least one app'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const now = Date.now();
    const newChallenge = {
      id: now.toString(),
      title: title.trim(),
      creatorName: 'you',
      durationDays: duration,
      entryFeeCents: fee,
      targetApps: selectedApps,
      status: 'upcoming' as const,
      type,
      prizePoolCents: fee,
      participants: 1,
      daysLeft: duration,
      streakDays: 0,
      isJoined: true,
      startDate: new Date(now + 86400000).toISOString(),
      endDate: new Date(now + (duration + 1) * 86400000).toISOString(),
      inviteCode: type === 'private' ? Math.random().toString(36).slice(2, 8).toUpperCase() : undefined,
    };
    addChallenge(newChallenge);
    if (fee > 0) deductStake(fee, title);
    setLoading(false);
    Alert.alert('Challenge Created!', type === 'private' ? `Invite code: ${newChallenge.inviteCode}` : 'Your challenge is live.', [
      { text: 'View It', onPress: () => { router.back(); router.push(`/challenge/${newChallenge.id}` as any); } },
    ]);
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad + 20 }]} keyboardShouldPersistTaps="handled">
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color={colors.foreground} />
      </Pressable>
      <Text style={[styles.title, { color: colors.foreground }]}>Create Challenge</Text>

      <Input label="Challenge Title" placeholder="7-Day Instagram Detox" value={title} onChangeText={setTitle} containerStyle={styles.section} />

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Duration</Text>
      <View style={styles.pillRow}>
        {DURATIONS.map((d) => (
          <Pressable key={d} onPress={() => setDuration(d)} style={[styles.pill, { backgroundColor: duration === d ? colors.primary : colors.card, borderColor: duration === d ? colors.primary : colors.border }]}>
            <Text style={[styles.pillText, { color: duration === d ? colors.primaryForeground : colors.mutedForeground }]}>{d}d</Text>
          </Pressable>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Entry Fee</Text>
      <View style={styles.pillRow}>
        {FEES.map((f) => (
          <Pressable key={f} onPress={() => setFee(f)} style={[styles.pill, { backgroundColor: fee === f ? colors.primary : colors.card, borderColor: fee === f ? colors.primary : colors.border }]}>
            <Text style={[styles.pillText, { color: fee === f ? colors.primaryForeground : colors.mutedForeground }]}>{f === 0 ? 'Free' : `$${f / 100}`}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Apps to Avoid</Text>
      <View style={styles.appsGrid}>
        {SOCIAL_APPS.map((app) => {
          const selected = selectedApps.includes(app.id);
          return (
            <Pressable key={app.id} onPress={() => toggleApp(app.id)} style={[styles.appTile, { backgroundColor: selected ? `${colors.primary}18` : colors.card, borderColor: selected ? colors.primary : colors.border }]}>
              <View style={[styles.appIcon, { backgroundColor: `${app.color}22` }]}>
                <Ionicons name={app.icon as any} size={20} color={app.color} />
              </View>
              <Text style={[styles.appName, { color: colors.foreground }]}>{app.name.split(' ')[0]}</Text>
              {selected && (
                <View style={[styles.check, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={10} color={colors.primaryForeground} />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Type</Text>
      <View style={styles.pillRow}>
        {TYPES.map((t) => (
          <Pressable key={t} onPress={() => setType(t)} style={[styles.pill, { backgroundColor: type === t ? colors.primary : colors.card, borderColor: type === t ? colors.primary : colors.border, flex: 1 }]}>
            <Text style={[styles.pillText, { color: type === t ? colors.primaryForeground : colors.mutedForeground }]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
          </Pressable>
        ))}
      </View>

      {selectedApps.length > 0 && (
        <Card style={styles.preview} padding={16}>
          <Text style={[styles.previewTitle, { color: colors.foreground }]}>Preview</Text>
          <Text style={[styles.previewName, { color: colors.foreground }]}>{title || 'Untitled Challenge'}</Text>
          <AppIconRow appIds={selectedApps} style={styles.mt8} />
          <View style={styles.previewMeta}>
            <Text style={[styles.previewMetaText, { color: colors.mutedForeground }]}>{duration} days · {fee === 0 ? 'Free' : `$${(fee / 100).toFixed(0)} entry`} · {type}</Text>
          </View>
        </Card>
      )}

      <Button title="Create & Publish" onPress={handleCreate} loading={loading} size="lg" style={styles.cta} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  back: { marginBottom: 20 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 28, marginBottom: 24 },
  section: { marginBottom: 24 },
  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: 16, marginBottom: 12 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  pill: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1 },
  pillText: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
  appsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  appTile: { width: '18%', borderRadius: 14, borderWidth: 1.5, padding: 10, alignItems: 'center', gap: 6, position: 'relative' },
  appIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  appName: { fontFamily: 'DMSans_400Regular', fontSize: 10, textAlign: 'center' },
  check: { position: 'absolute', top: 4, right: 4, width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  preview: { marginBottom: 20 },
  previewTitle: { fontFamily: 'DMSans_500Medium', fontSize: 12, marginBottom: 8 },
  previewName: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 8 },
  mt8: { marginBottom: 8 },
  previewMeta: {},
  previewMetaText: { fontFamily: 'DMSans_400Regular', fontSize: 13 },
  cta: { width: '100%' },
});
