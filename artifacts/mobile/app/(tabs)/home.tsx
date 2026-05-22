import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useEffect } from 'react';
import { Animated, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { StreakBar } from '@/components/challenges/StreakBar';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { NumberTicker } from '@/components/ui/NumberTicker';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Body, Caption, Heading, Label, MonoSm, Title } from '@/components/ui/Typography';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing, radius } from '@/constants/theme';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const FEED = [
  { id: '1', dot: 'lime', text: 'sarah_m', event: ' won the 7-Day Instagram Detox', time: '2m ago' },
  { id: '2', dot: 'lime', text: 'Prize pool hit $875', event: ' in the 30-day challenge', time: '14m ago' },
  { id: '3', dot: 'muted', text: 'mike_quiet', event: ' joined the 14-day detox', time: '1h ago' },
  { id: '4', dot: 'lime', text: 'jess_zen', event: ' completed day 5 🔥', time: '2h ago' },
];

const MOCK_NAMES = ['Sarah M', 'Mike Q', 'Jess Z', 'Alex J', 'David C'];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning,';
  if (h < 17) return 'Good afternoon,';
  return 'Good evening,';
}

export default function Home() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const { challenges } = useChallengeStore();
  const { balanceCents } = useWalletStore();

  const active = challenges.find((c) => c.isJoined && c.status === 'active');
  const recommended = challenges.filter((c) => !c.isJoined && c.status !== 'completed').slice(0, 3);

  const pulseScale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (active) {
      const anim = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseScale, { toValue: 1.02, duration: 1500, useNativeDriver: true }),
          Animated.timing(pulseScale, { toValue: 1, duration: 1500, useNativeDriver: true }),
        ]),
      );
      anim.start();
      return () => anim.stop();
    }
  }, [active]);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.bg }]} contentContainerStyle={[styles.content, { paddingTop: topPad + 20, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Caption>{getGreeting()}</Caption>
          <Title style={{ marginTop: 2 }}>{user?.displayName || 'Challenger'}</Title>
        </View>
        <Pressable style={[styles.bell, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Ionicons name="notifications-outline" size={20} color={colors.textSecondary} />
        </Pressable>
      </View>

      {/* Active Challenge */}
      {active ? (
        <Card style={styles.section}>
          <View style={styles.challengeTop}>
            <Body numberOfLines={1} style={{ flex: 1 }}>{active.title}</Body>
            <Badge label="Active" variant="lime" />
          </View>
          <Label style={styles.poolLabel}>Prize Pool</Label>
          <NumberTicker value={active.prizePoolCents / 100} prefix="$" fontSize={36} style={{ marginBottom: spacing.xs }} />
          <Caption style={{ marginBottom: spacing.lg }}>{active.participants} participants · {active.durationDays} days</Caption>

          <View style={[styles.divider, { backgroundColor: colors.divider }]} />

          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Label>Days Left</Label>
              <MonoSm style={{ marginTop: 4 }}>{active.daysLeft}</MonoSm>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
            <View style={styles.stat}>
              <Label>Entry</Label>
              <MonoSm style={[{ marginTop: 4 }, { color: colors.lime }]}>${(active.entryFeeCents / 100).toFixed(0)}</MonoSm>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
            <View style={styles.stat}>
              <Label>Streak 🔥</Label>
              <MonoSm style={{ marginTop: 4 }}>{active.streakDays}</MonoSm>
            </View>
          </View>

          <StreakBar totalDays={active.durationDays} completedDays={active.streakDays} style={styles.streakBar} />

          <Animated.View style={{ transform: [{ scale: pulseScale }] }}>
            <Button title="Check in today →" onPress={() => router.push(`/challenge/checkin/${active.id}` as any)} size="lg" style={{ width: '100%' }} />
          </Animated.View>
        </Card>
      ) : (
        <Card style={styles.section}>
          <Ionicons name="trophy-outline" size={28} color={colors.lime} style={{ marginBottom: 12 }} />
          <Heading>No active challenge</Heading>
          <Body style={{ marginTop: 4, marginBottom: 16 }}>Join a challenge and start earning</Body>
          <Button title="Browse challenges →" onPress={() => router.push('/(tabs)/challenges')} />
        </Card>
      )}

      {/* Activity Feed */}
      <SectionHeader title="Your feed" style={styles.sectionHeader} />
      <View style={{ marginHorizontal: spacing.lg }}>
        {FEED.map((item, i) => (
          <View key={item.id} style={[styles.feedItem, { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: i === 0 ? undefined : undefined }]}>
            <View style={[styles.feedDot, { backgroundColor: item.dot === 'lime' ? colors.lime : colors.textMuted }]} />
            <Body style={{ flex: 1 }}>
              <Text style={{ color: colors.textPrimary }}>{item.text}</Text>{item.event}
            </Body>
            <Caption style={{ marginLeft: 8 }}>{item.time}</Caption>
          </View>
        ))}
      </View>

      {/* Recommended */}
      <SectionHeader title="Recommended" action="See all" onAction={() => router.push('/(tabs)/challenges')} style={styles.sectionHeader} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizScroll}>
        {recommended.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => router.push(`/challenge/${c.id}` as any)}
            style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          >
            <AppIconRow appIds={c.targetApps} size={20} style={{ marginBottom: 12 }} />
            <Text style={[styles.recPool, { color: colors.lime }]}>${(c.prizePoolCents / 100).toFixed(0)}</Text>
            <Caption style={{ marginBottom: 10 }}>prize pool</Caption>
            <View style={styles.recBadges}>
              <Badge label={`${c.durationDays}d`} variant="ghost" />
              <Badge label={`$${(c.entryFeeCents / 100).toFixed(0)}`} variant="ghost" />
            </View>
            <View style={styles.recBottom}>
              <AvatarStack names={MOCK_NAMES.slice(0, 3)} size="sm" />
              <Caption style={{ marginLeft: 6 }}>{c.participants} joined</Caption>
            </View>
            <Button title="Join →" onPress={() => router.push(`/challenge/${c.id}` as any)} variant="secondary" size="sm" style={{ width: '100%', marginTop: 12 }} />
          </Pressable>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl },
  bell: { width: 38, height: 38, borderRadius: radius.cardSm, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  section: { marginBottom: spacing.xl },
  challengeTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg },
  poolLabel: { marginBottom: 6 },
  divider: { height: 1, marginVertical: spacing.lg },
  statRow: { flexDirection: 'row', marginBottom: spacing.lg },
  stat: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1 },
  streakBar: { marginBottom: spacing.lg },
  sectionHeader: { marginTop: spacing.xs, marginBottom: spacing.md, paddingHorizontal: 0 },
  feedItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.md, paddingVertical: spacing.md,
    borderWidth: 1, borderRadius: radius.cardSm, marginBottom: 6,
  },
  feedDot: { width: 6, height: 6, borderRadius: 3, marginRight: 10 },
  horizScroll: { paddingRight: spacing.lg },
  recCard: {
    width: 200, borderRadius: radius.card, borderWidth: 1,
    padding: spacing.lg, marginRight: spacing.md,
  },
  recPool: { fontFamily: 'SpaceMono-Bold', fontSize: 24 },
  recBadges: { flexDirection: 'row', gap: 6, marginBottom: 10, flexWrap: 'wrap' },
  recBottom: { flexDirection: 'row', alignItems: 'center' },
});
