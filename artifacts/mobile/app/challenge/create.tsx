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
import { InviteCard } from '@/components/ui/InviteCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Body, Caption, Heading, Label } from '@/components/ui/Typography';
import { SOCIAL_APPS } from '@/constants/apps';
import { colors, spacing, radius } from '@/constants/theme';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const DURATIONS = [
  { label: '1 day', val: 1 },
  { label: '3 days', val: 3 },
  { label: '7 days', val: 7 },
  { label: '14 days', val: 14 },
  { label: '30 days', val: 30 },
];
const FEES = [
  { label: 'Free', val: 0 },
  { label: '$2', val: 200 },
  { label: '$5', val: 500 },
  { label: '$10', val: 1000 },
  { label: '$25', val: 2500 },
  { label: '$50', val: 5000 },
];

function Pill({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.pill,
        {
          backgroundColor: active ? colors.limeTint : colors.card,
          borderColor: active ? colors.limeBorder : colors.cardBorder,
        },
      ]}
    >
      <Text style={[styles.pillText, { color: active ? colors.lime : colors.textMuted }]}>{label}</Text>
    </Pressable>
  );
}

export default function CreateChallenge() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addChallenge } = useChallengeStore();
  const { deductStake } = useWalletStore();

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(7);
  const [fee, setFee] = useState(1000);
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [type, setType] = useState<'public' | 'private'>('public');
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState<string | null>(null);

  const toggleApp = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedApps((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  };

  const handleCreate = async () => {
    if (!title.trim()) { Alert.alert('Add a challenge name'); return; }
    if (selectedApps.length === 0) { Alert.alert('Select at least one app'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const now = Date.now();
    const code = Math.random().toString(36).slice(2, 8).toUpperCase();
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
      inviteCode: code,
    };
    addChallenge(newChallenge);
    if (fee > 0) deductStake(fee, title);
    setCreated(code);
    setLoading(false);
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.bg }]} contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: 60 }]} keyboardShouldPersistTaps="handled">
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
      </Pressable>
      <Heading style={styles.title}>Create challenge</Heading>
      <Body style={styles.sub}>Friends & family can join with your invite link</Body>

      {created ? (
        <View style={styles.successBlock}>
          <Heading style={{ color: colors.lime, marginBottom: spacing.md }}>Challenge created! 🎉</Heading>
          <Body style={{ marginBottom: spacing.lg }}>Share this link so friends can join:</Body>
          <InviteCard code={created} challengeTitle={title} />
          <Button title="View challenge →" onPress={() => router.back()} style={{ marginTop: spacing.xl, width: '100%' }} />
        </View>
      ) : (
        <>
          <Label style={styles.sh}>Challenge name</Label>
          <Input placeholder='e.g. "No Instagram November"' value={title} onChangeText={setTitle} />

          <Label style={styles.sh}>Duration</Label>
          <View style={styles.pills}>
            {DURATIONS.map((d) => <Pill key={d.val} label={d.label} active={duration === d.val} onPress={() => setDuration(d.val)} />)}
          </View>

          <Label style={styles.sh}>Entry fee</Label>
          <View style={styles.pills}>
            {FEES.map((f) => <Pill key={f.val} label={f.label} active={fee === f.val} onPress={() => setFee(f.val)} />)}
          </View>
          {fee === 0 && <Caption style={styles.feeNote}>Free challenges have no prize pool</Caption>}

          <Label style={styles.sh}>Apps to avoid</Label>
          <View style={styles.appsGrid}>
            {SOCIAL_APPS.slice(0, 8).map((app) => {
              const sel = selectedApps.includes(app.id);
              return (
                <Pressable key={app.id} onPress={() => toggleApp(app.id)} style={[styles.appTile, { backgroundColor: sel ? colors.limeTint : colors.card, borderColor: sel ? colors.limeBorder : colors.cardBorder }]}>
                  <View style={[styles.appIcon, { backgroundColor: `${app.color}18` }]}>
                    <Ionicons name={app.icon as any} size={22} color={app.color} />
                  </View>
                  <Caption style={{ color: sel ? colors.textPrimary : colors.textMuted }}>{app.name.split(' ')[0]}</Caption>
                  {sel && <View style={styles.check}><Ionicons name="checkmark" size={9} color="#080810" /></View>}
                </Pressable>
              );
            })}
          </View>

          <Label style={styles.sh}>Challenge type</Label>
          <View style={styles.typeGrid}>
            {(['public', 'private'] as const).map((t) => (
              <Card key={t} onPress={() => setType(t)} style={styles.typeCard} active={type === t} padding={spacing.lg}>
                <Ionicons name={t === 'public' ? 'globe-outline' : 'lock-closed-outline'} size={22} color={colors.lime} style={{ marginBottom: spacing.sm }} />
                <Heading>{t.charAt(0).toUpperCase() + t.slice(1)}</Heading>
                <Body style={{ marginTop: 4 }}>{t === 'public' ? 'Anyone can join' : 'Invite only'}</Body>
              </Card>
            ))}
          </View>

          {type === 'private' && (
            <>
              <Label style={styles.sh}>Invite friends & family</Label>
              <Body style={{ marginBottom: spacing.md }}>After creating, share your invite link with people you want to challenge</Body>
            </>
          )}

          <Button title="Create challenge →" onPress={handleCreate} loading={loading} size="lg" style={{ width: '100%', marginTop: spacing.lg }} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  back: { marginBottom: spacing.xl },
  title: { fontSize: 22, marginBottom: 6 },
  sub: { marginBottom: spacing.xl },
  successBlock: {},
  sh: { marginTop: spacing.xl, marginBottom: spacing.md },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, borderWidth: 1 },
  pillText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 12 },
  feeNote: { marginTop: spacing.sm },
  appsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  appTile: { width: '22%', borderRadius: radius.card, borderWidth: 1.5, padding: 10, alignItems: 'center', gap: 6, position: 'relative' },
  appIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  check: { position: 'absolute', top: 6, right: 6, width: 16, height: 16, borderRadius: 8, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
  typeGrid: { flexDirection: 'row', gap: spacing.md },
  typeCard: { flex: 1 },
});
