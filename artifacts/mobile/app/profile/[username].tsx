import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/hooks/useColors';

const MOCK_HISTORY = [
  { id: '1', title: '7-Day Instagram Detox', outcome: 'won', earnedCents: 8700, days: 7, date: '2 days ago' },
  { id: '2', title: 'Reddit-Free Weekend', outcome: 'won', earnedCents: 5800, days: 3, date: '2 weeks ago' },
  { id: '3', title: '30-Day Total Detox', outcome: 'disqualified', earnedCents: 0, days: 30, date: '1 month ago' },
  { id: '4', title: '14-Day Social Break', outcome: 'won', earnedCents: 15200, days: 14, date: '2 months ago' },
];

const LEAGUE_LABELS = { stone: '🪨 Stone', bronze: '🥉 Bronze', silver: '🥈 Silver', gold: '🥇 Gold', diamond: '💎 Diamond' };

export default function Profile() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const colors = useColors();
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

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad }]} showsVerticalScrollIndicator={false}>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color={colors.foreground} />
      </Pressable>

      <View style={styles.profileHeader}>
        <Avatar name={profileUser.displayName} size={80} />
        <Text style={[styles.displayName, { color: colors.foreground }]}>{profileUser.displayName}</Text>
        <Text style={[styles.username, { color: colors.mutedForeground }]}>@{profileUser.username}</Text>
        <View style={styles.badges}>
          <Badge label={LEAGUE_LABELS[profileUser.league ?? 'stone']} variant="primary" />
          <Badge label={`Trust ${profileUser.trustScore}`} variant={profileUser.trustScore >= 80 ? 'success' : 'muted'} />
        </View>
        {!isMe && (
          <Button
            title={following ? 'Following' : 'Follow'}
            onPress={() => setFollowing(!following)}
            variant={following ? 'outline' : 'primary'}
            style={styles.followBtn}
          />
        )}
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard} padding={16}>
          <Text style={[styles.statValue, { color: colors.primary }]}>${((profileUser.totalEarnedCents ?? 0) / 100).toFixed(0)}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Total Earned</Text>
        </Card>
        <Card style={styles.statCard} padding={16}>
          <Text style={[styles.statValue, { color: colors.foreground }]}>{profileUser.challengesWon ?? 0}</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Won</Text>
        </Card>
        <Card style={styles.statCard} padding={16}>
          <Text style={[styles.statValue, { color: colors.foreground }]}>{profileUser.longestStreak ?? 0}d</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Best Streak</Text>
        </Card>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Challenge History</Text>
      {MOCK_HISTORY.map((h) => (
        <Card key={h.id} style={styles.historyCard} padding={16}>
          <View style={styles.historyTop}>
            <Text style={[styles.historyTitle, { color: colors.foreground }]}>{h.title}</Text>
            <Badge
              label={h.outcome === 'won' ? 'WON' : 'OUT'}
              variant={h.outcome === 'won' ? 'success' : 'danger'}
              size="sm"
            />
          </View>
          <View style={styles.historyMeta}>
            <Text style={[styles.historyDetail, { color: colors.mutedForeground }]}>{h.days} days · {h.date}</Text>
            {h.earnedCents > 0 && (
              <Text style={[styles.historyEarned, { color: colors.success }]}>+${(h.earnedCents / 100).toFixed(2)}</Text>
            )}
          </View>
        </Card>
      ))}

      <Text style={[styles.memberSince, { color: colors.mutedForeground }]}>
        Member since {new Date(profileUser.memberSince ?? Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </Text>

      {isMe && (
        <Button title="Sign Out" onPress={handleSignOut} variant="danger" style={styles.signOutBtn} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  back: { marginBottom: 20 },
  profileHeader: { alignItems: 'center', marginBottom: 28, gap: 8 },
  displayName: { fontFamily: 'Syne_700Bold', fontSize: 24 },
  username: { fontFamily: 'DMSans_400Regular', fontSize: 15 },
  badges: { flexDirection: 'row', gap: 8 },
  followBtn: { marginTop: 8 },
  statsGrid: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, alignItems: 'center' },
  statValue: { fontFamily: 'Syne_700Bold', fontSize: 22, marginBottom: 4 },
  statLabel: { fontFamily: 'DMSans_400Regular', fontSize: 11 },
  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 12 },
  historyCard: { marginBottom: 10 },
  historyTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  historyTitle: { fontFamily: 'DMSans_700Bold', fontSize: 14, flex: 1, marginRight: 8 },
  historyMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyDetail: { fontFamily: 'DMSans_400Regular', fontSize: 12 },
  historyEarned: { fontFamily: 'Syne_700Bold', fontSize: 14 },
  memberSince: { fontFamily: 'DMSans_400Regular', fontSize: 13, textAlign: 'center', marginTop: 20, marginBottom: 16 },
  signOutBtn: { marginBottom: 20 },
});
