import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Body, Caption, Heading, Label, MonoLg, Title } from '@/components/ui/Typography';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing, radius } from '@/constants/theme';

const MOCK_HISTORY = [
  { id: '1', title: '7-Day Instagram Detox', outcome: 'won', earnedCents: 8700, days: 7, date: '2 days ago' },
  { id: '2', title: 'Reddit-Free Weekend', outcome: 'won', earnedCents: 5800, days: 3, date: '2 weeks ago' },
  { id: '3', title: '30-Day Total Detox', outcome: 'disqualified', earnedCents: 0, days: 30, date: '1 month ago' },
  { id: '4', title: '14-Day Social Break', outcome: 'won', earnedCents: 15200, days: 14, date: '2 months ago' },
];

const LEAGUE_LABELS = { stone: '🪨 Stone', bronze: '🥉 Bronze', silver: '🥈 Silver', gold: '🥇 Gold', diamond: '💎 Diamond' };

export default function ProfileView() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();
  const [following, setFollowing] = useState(false);

  const isMe = !username || username === user?.username;
  const profileUser = isMe ? user : {
    username: username ?? 'user',
    displayName: username ? username.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'User',
    trustScore: 82,
    league: 'silver' as const,
    totalEarnedCents: 18700,
    challengesWon: 5,
    longestStreak: 14,
    memberSince: '2024-01-01',
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  if (!profileUser) return null;

  const handleSignOut = () => {
    signOut();
    router.replace('/(auth)/welcome');
  };

  const trustVariant = (profileUser.trustScore ?? 100) >= 90 ? 'lime' : (profileUser.trustScore ?? 100) >= 70 ? 'warning' : 'danger';

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.bg }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad }]}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
      </Pressable>

      <View style={styles.profileHeader}>
        <Avatar name={profileUser.displayName} size={80} ring={isMe} />
        <Title style={{ marginTop: 12 }}>{profileUser.displayName}</Title>
        <Caption style={{ marginTop: 4 }}>@{profileUser.username}</Caption>
        <View style={styles.badges}>
          <Badge label={LEAGUE_LABELS[profileUser.league ?? 'stone']} variant="ghost" />
          <Badge label={`Trust ${profileUser.trustScore}`} variant={trustVariant} />
        </View>
        {!isMe && (
          <Button
            title={following ? '✓ Following' : 'Follow'}
            onPress={() => setFollowing(!following)}
            variant={following ? 'ghost' : 'secondary'}
            size="sm"
            style={styles.followBtn}
          />
        )}
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard} padding={spacing.lg}>
          <MonoLg style={{ color: colors.lime }}>${((profileUser.totalEarnedCents ?? 0) / 100).toFixed(0)}</MonoLg>
          <Label style={{ marginTop: 6 }}>Total Earned</Label>
        </Card>
        <Card style={styles.statCard} padding={spacing.lg}>
          <MonoLg>{profileUser.challengesWon ?? 0}</MonoLg>
          <Label style={{ marginTop: 6 }}>Won</Label>
        </Card>
        <Card style={styles.statCard} padding={spacing.lg}>
          <MonoLg>{profileUser.longestStreak ?? 0}d</MonoLg>
          <Label style={{ marginTop: 6 }}>Best Streak</Label>
        </Card>
      </View>

      <Label style={styles.sectionLabel}>Challenge History</Label>
      {MOCK_HISTORY.map((h) => (
        <Card key={h.id} style={styles.historyCard} padding={spacing.md}>
          <View style={styles.historyTop}>
            <Body style={{ color: colors.textPrimary, flex: 1, marginRight: spacing.md }}>{h.title}</Body>
            <Badge
              label={h.outcome === 'won' ? 'WON' : 'OUT'}
              variant={h.outcome === 'won' ? 'lime' : 'danger'}
            />
          </View>
          <View style={styles.historyMeta}>
            <Caption>{h.days} days · {h.date}</Caption>
            {h.earnedCents > 0 && (
              <Caption style={{ color: colors.lime }}>+${(h.earnedCents / 100).toFixed(2)}</Caption>
            )}
          </View>
        </Card>
      ))}

      <Caption style={styles.memberSince}>
        Member since {new Date(profileUser.memberSince ?? Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </Caption>

      {isMe && (
        <Button title="Sign out" onPress={handleSignOut} variant="danger" size="md" style={styles.signOutBtn} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  back: { marginBottom: spacing.xl },
  profileHeader: { alignItems: 'center', marginBottom: spacing.xl, gap: spacing.xs },
  badges: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  followBtn: { marginTop: spacing.sm },
  statsGrid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
  statCard: { flex: 1, alignItems: 'center' },
  sectionLabel: { marginBottom: spacing.md },
  historyCard: { marginBottom: 4 },
  historyTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  historyMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  memberSince: { textAlign: 'center', marginTop: spacing.xl, marginBottom: spacing.lg },
  signOutBtn: { marginBottom: spacing.xl, width: '100%' },
});
