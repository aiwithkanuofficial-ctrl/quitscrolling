import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { ChallengeCard } from '@/components/challenges/ChallengeCard';
import { PrizePoolCounter } from '@/components/challenges/PrizePoolCounter';
import { StreakBar } from '@/components/checkin/StreakBar';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/hooks/useColors';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const ACTIVITY_FEED = [
  { id: '1', text: 'sarah_m completed a 7-day detox', time: '2m ago', icon: 'trophy' as const },
  { id: '2', text: 'Prize pool for 30-day challenge hit $1,750!', time: '14m ago', icon: 'cash' as const },
  { id: '3', text: 'mike_quiet joined the $25 · 14-day challenge', time: '1h ago', icon: 'person-add' as const },
  { id: '4', text: 'jess_zen completed Day 5 streak', time: '2h ago', icon: 'flame' as const },
];

function getHour() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}

function TrustScorePill({ score }: { score: number }) {
  const colors = useColors();
  const color = score >= 80 ? colors.success : score >= 50 ? colors.primary : colors.destructive;
  return (
    <View style={[styles.trustPill, { backgroundColor: `${color}22`, borderColor: color }]}>
      <Ionicons name="shield-checkmark" size={12} color={color} />
      <Text style={[styles.trustText, { color }]}>{score}</Text>
    </View>
  );
}

export default function Home() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const { challenges } = useChallengeStore();
  const { balanceCents } = useWalletStore();

  const activeChallenge = challenges.find((c) => c.isJoined && c.status === 'active');
  const recommended = challenges.filter((c) => !c.isJoined && c.status !== 'completed').slice(0, 4);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Avatar name={user?.displayName || 'You'} size={40} />
          <View style={styles.headerText}>
            <Text style={[styles.greeting, { color: colors.mutedForeground }]}>Good {getHour()}</Text>
            <Text style={[styles.name, { color: colors.foreground }]}>{user?.displayName || 'Challenger'}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          {user && <TrustScorePill score={user.trustScore} />}
          <Pressable style={[styles.bellBtn, { backgroundColor: colors.card }]}>
            <Ionicons name="notifications-outline" size={20} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      {/* Active Challenge */}
      {activeChallenge ? (
        <Card style={styles.activeCard} padding={20}>
          <View style={styles.activeMeta}>
            <Badge label="ACTIVE" variant="success" size="sm" />
            <Text style={[styles.daysLeft, { color: colors.mutedForeground }]}>{activeChallenge.daysLeft}d left</Text>
          </View>
          <Text style={[styles.challengeTitle, { color: colors.foreground }]}>{activeChallenge.title}</Text>
          <PrizePoolCounter cents={activeChallenge.prizePoolCents} size="lg" />
          <StreakBar totalDays={activeChallenge.durationDays} completedDays={activeChallenge.streakDays} todayCheckedIn={false} style={styles.streakBar} />
          <Button
            title="Check In Today"
            onPress={() => router.push(`/challenge/checkin/${activeChallenge.id}` as any)}
            size="lg"
            style={styles.checkinBtn}
          />
        </Card>
      ) : (
        <Card style={styles.noChallenge} padding={20}>
          <Ionicons name="trophy-outline" size={32} color={colors.primary} />
          <Text style={[styles.noChallengeTitle, { color: colors.foreground }]}>No active challenge</Text>
          <Text style={[styles.noChallengeText, { color: colors.mutedForeground }]}>Join a challenge and start earning</Text>
          <Button title="Browse Challenges" onPress={() => router.push('/(tabs)/challenges')} style={styles.mt12} />
        </Card>
      )}

      {/* Stats */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard} padding={14}>
          <Text style={[styles.statValue, { color: colors.primary }]}>${(balanceCents / 100).toFixed(0)}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Balance</Text>
        </Card>
        <Card style={styles.statCard} padding={14}>
          <Text style={[styles.statValue, { color: colors.foreground }]}>{user?.challengesWon ?? 0}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Won</Text>
        </Card>
        <Card style={styles.statCard} padding={14}>
          <Text style={[styles.statValue, { color: colors.foreground }]}>{user?.longestStreak ?? 0}d</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Best Streak</Text>
        </Card>
      </View>

      {/* Activity Feed */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Activity</Text>
      <Card padding={0} style={styles.feedCard}>
        {ACTIVITY_FEED.map((item, i) => (
          <View key={item.id} style={[styles.feedRow, { borderBottomColor: colors.border, borderBottomWidth: i < ACTIVITY_FEED.length - 1 ? 1 : 0 }]}>
            <View style={[styles.feedIcon, { backgroundColor: `${colors.primary}18` }]}>
              <Ionicons name={item.icon} size={16} color={colors.primary} />
            </View>
            <View style={styles.feedInfo}>
              <Text style={[styles.feedText, { color: colors.foreground }]}>{item.text}</Text>
              <Text style={[styles.feedTime, { color: colors.mutedForeground }]}>{item.time}</Text>
            </View>
          </View>
        ))}
      </Card>

      {/* Recommended */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Recommended</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizScroll}>
        {recommended.map((c) => (
          <ChallengeCard key={c.id} challenge={c} compact />
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerText: {},
  greeting: { fontFamily: 'DMSans_400Regular', fontSize: 12 },
  name: { fontFamily: 'Syne_700Bold', fontSize: 16 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  trustPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  trustText: { fontFamily: 'DMSans_700Bold', fontSize: 12 },
  bellBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  activeCard: { marginBottom: 20 },
  activeMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  daysLeft: { fontFamily: 'DMSans_400Regular', fontSize: 13 },
  challengeTitle: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 16 },
  streakBar: { marginTop: 16, marginBottom: 16 },
  checkinBtn: { width: '100%' },
  noChallenge: { alignItems: 'center', gap: 8, marginBottom: 20 },
  noChallengeTitle: { fontFamily: 'Syne_700Bold', fontSize: 18 },
  noChallengeText: { fontFamily: 'DMSans_400Regular', fontSize: 14 },
  mt12: { marginTop: 8 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1 },
  statValue: { fontFamily: 'Syne_700Bold', fontSize: 20, marginBottom: 4 },
  statLabel: { fontFamily: 'DMSans_400Regular', fontSize: 11 },
  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 12 },
  feedCard: { marginBottom: 24, overflow: 'hidden' },
  feedRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  feedIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  feedInfo: { flex: 1 },
  feedText: { fontFamily: 'DMSans_400Regular', fontSize: 13, lineHeight: 18 },
  feedTime: { fontFamily: 'DMSans_400Regular', fontSize: 11, marginTop: 2 },
  horizScroll: { paddingRight: 20 },
});
