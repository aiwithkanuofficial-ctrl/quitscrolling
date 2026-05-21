import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RankRow, LeaderboardEntry } from '@/components/leaderboard/RankRow';
import { Card } from '@/components/ui/Card';
import { useColors } from '@/hooks/useColors';

type Tab = 'global' | 'friends' | 'history';

const MOCK_GLOBAL: LeaderboardEntry[] = [
  { rank: 1, username: 'zen_master', displayName: 'Zen Master', cleanDays: 94, earnedCents: 34000, league: 'diamond' },
  { rank: 2, username: 'sarah_m', displayName: 'Sarah M', cleanDays: 87, earnedCents: 22000, league: 'gold' },
  { rank: 3, username: 'mike_quiet', displayName: 'Mike Q', cleanDays: 76, earnedCents: 18700, league: 'gold' },
  { rank: 4, username: 'jess_zen', displayName: 'Jess Zen', cleanDays: 65, earnedCents: 12400, league: 'silver', isMe: true },
  { rank: 5, username: 'david_c', displayName: 'David C', cleanDays: 58, earnedCents: 9800, league: 'silver' },
  { rank: 6, username: 'anon_77', displayName: 'Anon 77', cleanDays: 42, earnedCents: 6500, league: 'bronze' },
  { rank: 7, username: 'clean_life', displayName: 'Clean Life', cleanDays: 38, earnedCents: 5100, league: 'bronze' },
  { rank: 8, username: 'scroll_free', displayName: 'Scroll Free', cleanDays: 31, earnedCents: 3200, league: 'stone' },
];

const LEAGUES = [
  { name: 'Stone', key: 'stone', icon: '🪨', color: '#888888' },
  { name: 'Bronze', key: 'bronze', icon: '🥉', color: '#CD7F32' },
  { name: 'Silver', key: 'silver', icon: '🥈', color: '#C0C0C0' },
  { name: 'Gold', key: 'gold', icon: '🥇', color: '#FFD700' },
  { name: 'Diamond', key: 'diamond', icon: '💎', color: '#00BFFF' },
];

const CURRENT_LEAGUE = { name: 'Silver', icon: '🥈', color: '#C0C0C0', progress: 0.62, cleanDaysNeeded: 8 };

export default function Leaderboard() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('global');

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const TABS: { key: Tab; label: string }[] = [
    { key: 'global', label: 'Global' },
    { key: 'friends', label: 'Friends' },
    { key: 'history', label: 'My History' },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <FlatList
        data={tab === 'global' ? MOCK_GLOBAL : tab === 'friends' ? MOCK_GLOBAL.slice(0, 4) : []}
        keyExtractor={(item) => item.rank.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
        ListHeaderComponent={
          <>
            <View style={{ height: topPad + 16 }} />
            <Text style={[styles.title, { color: colors.foreground }]}>Leaderboard</Text>

            {/* League Card */}
            <Card style={styles.leagueCard} padding={20}>
              <View style={styles.leagueTop}>
                <View>
                  <Text style={[styles.leagueIcon, { color: CURRENT_LEAGUE.color }]}>{CURRENT_LEAGUE.icon} {CURRENT_LEAGUE.name} League</Text>
                  <Text style={[styles.leagueSub, { color: colors.mutedForeground }]}>{CURRENT_LEAGUE.cleanDaysNeeded} clean days to Gold</Text>
                </View>
                <View style={styles.leagues}>
                  {LEAGUES.map((l) => (
                    <Text key={l.key} style={[styles.leagueBadge, { opacity: l.key === 'silver' ? 1 : 0.35 }]}>{l.icon}</Text>
                  ))}
                </View>
              </View>
              <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
                <View style={[styles.progressFill, { backgroundColor: CURRENT_LEAGUE.color, width: `${CURRENT_LEAGUE.progress * 100}%` }]} />
              </View>
            </Card>

            {/* Tab switcher */}
            <View style={[styles.tabRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {TABS.map((t) => (
                <Pressable
                  key={t.key}
                  onPress={() => setTab(t.key)}
                  style={[styles.tabItem, tab === t.key && { backgroundColor: colors.primary }]}
                >
                  <Text style={[styles.tabText, { color: tab === t.key ? colors.primaryForeground : colors.mutedForeground }]}>{t.label}</Text>
                </Pressable>
              ))}
            </View>
          </>
        }
        renderItem={({ item }) => <RankRow entry={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="people-outline" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>{tab === 'friends' ? 'No friends yet' : 'No history'}</Text>
          </View>
        }
        ListFooterComponent={
          tab === 'global' ? (
            <Card style={styles.recordsCard} padding={16}>
              <Text style={[styles.recordsTitle, { color: colors.foreground }]}>All-Time Records</Text>
              <View style={styles.recordRow}>
                <Text style={styles.recordIcon}>🏆</Text>
                <Text style={[styles.recordLabel, { color: colors.mutedForeground }]}>Most earned:</Text>
                <Text style={[styles.recordVal, { color: colors.foreground }]}>zen_master — $340</Text>
              </View>
              <View style={styles.recordRow}>
                <Text style={styles.recordIcon}>🔥</Text>
                <Text style={[styles.recordLabel, { color: colors.mutedForeground }]}>Longest streak:</Text>
                <Text style={[styles.recordVal, { color: colors.foreground }]}>sarah_m — 28 days</Text>
              </View>
              <View style={styles.recordRow}>
                <Text style={styles.recordIcon}>👥</Text>
                <Text style={[styles.recordLabel, { color: colors.mutedForeground }]}>Most won:</Text>
                <Text style={[styles.recordVal, { color: colors.foreground }]}>zen_master — 12</Text>
              </View>
            </Card>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { paddingHorizontal: 20 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 28, marginBottom: 20 },
  leagueCard: { marginBottom: 16 },
  leagueTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  leagueIcon: { fontFamily: 'Syne_700Bold', fontSize: 16 },
  leagueSub: { fontFamily: 'DMSans_400Regular', fontSize: 12, marginTop: 4 },
  leagues: { flexDirection: 'row', gap: 4 },
  leagueBadge: { fontSize: 20 },
  progressTrack: { height: 6, borderRadius: 3 },
  progressFill: { height: 6, borderRadius: 3 },
  tabRow: { flexDirection: 'row', borderRadius: 14, borderWidth: 1, padding: 4, marginBottom: 16 },
  tabItem: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  tabText: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
  empty: { alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyText: { fontFamily: 'DMSans_400Regular', fontSize: 15 },
  recordsCard: { marginTop: 12 },
  recordsTitle: { fontFamily: 'Syne_700Bold', fontSize: 16, marginBottom: 14 },
  recordRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  recordIcon: { fontSize: 16 },
  recordLabel: { fontFamily: 'DMSans_400Regular', fontSize: 13 },
  recordVal: { fontFamily: 'DMSans_700Bold', fontSize: 13, flex: 1 },
});
