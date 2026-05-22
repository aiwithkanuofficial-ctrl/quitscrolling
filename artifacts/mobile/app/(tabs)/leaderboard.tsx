import React, { useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Body, Caption, Heading, Label, MonoSm, Title } from '@/components/ui/Typography';
import { colors, spacing, radius } from '@/constants/theme';

type Tab = 'Global' | 'Friends' | 'This Week';

const MOCK = [
  { rank: 1, username: 'zen_master',  displayName: 'Zen Master',  days: 94, earned: 34000, league: 'diamond', isMe: false },
  { rank: 2, username: 'sarah_m',     displayName: 'Sarah M',     days: 87, earned: 22000, league: 'gold',    isMe: false },
  { rank: 3, username: 'mike_quiet',  displayName: 'Mike Q',      days: 76, earned: 18700, league: 'gold',    isMe: false },
  { rank: 4, username: 'you',         displayName: 'You',         days: 65, earned: 12400, league: 'silver',  isMe: true  },
  { rank: 5, username: 'david_c',     displayName: 'David C',     days: 58, earned: 9800,  league: 'silver',  isMe: false },
  { rank: 6, username: 'anon_77',     displayName: 'Anon 77',     days: 42, earned: 6500,  league: 'bronze',  isMe: false },
  { rank: 7, username: 'clean_life',  displayName: 'Clean Life',  days: 38, earned: 5100,  league: 'bronze',  isMe: false },
  { rank: 8, username: 'scrollfree',  displayName: 'ScrollFree',  days: 31, earned: 3200,  league: 'stone',   isMe: false },
];

const LEAGUES = ['🪨', '🥉', '🥈', '🥇', '💎'];
const LEAGUE_NAMES = ['Stone', 'Bronze', 'Silver', 'Gold', 'Diamond'];

function RankMedal({ rank }: { rank: number }) {
  if (rank === 1) return <Text style={styles.medal}>🥇</Text>;
  if (rank === 2) return <Text style={styles.medal}>🥈</Text>;
  if (rank === 3) return <Text style={styles.medal}>🥉</Text>;
  return <MonoSm style={{ color: colors.textMuted, width: 32, textAlign: 'center' }}>#{rank}</MonoSm>;
}

export default function Leaderboard() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('Global');
  const TABS: Tab[] = ['Global', 'Friends', 'This Week'];
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <FlatList
        data={MOCK}
        keyExtractor={(item) => item.rank.toString()}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={{ height: topPad + 20 }} />
            <Title style={styles.title}>Leagues</Title>

            <Card style={styles.leagueCard}>
              <View style={styles.leagueTop}>
                <View>
                  <Heading>🥈 Silver League</Heading>
                  <Body style={{ marginTop: 4 }}>12 clean days to Gold</Body>
                </View>
                <View style={styles.leagueIcons}>
                  {LEAGUES.map((l, i) => <Text key={i} style={[styles.leagueIcon, { opacity: i === 2 ? 1 : 0.3 }]}>{l}</Text>)}
                </View>
              </View>
              <View style={[styles.progressTrack, { backgroundColor: colors.cardBorder }]}>
                <View style={[styles.progressFill, { backgroundColor: colors.lime, width: '62%' }]} />
              </View>
            </Card>

            <View style={styles.tabRow}>
              {TABS.map((t) => (
                <Pressable key={t} onPress={() => setTab(t)} style={styles.tabItem}>
                  <Text style={[styles.tabText, { color: tab === t ? colors.lime : colors.textMuted }]}>{t}</Text>
                  {tab === t && <View style={[styles.tabUnderline, { backgroundColor: colors.lime }]} />}
                </Pressable>
              ))}
            </View>
          </>
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 60).springify()}>
            <Card style={[styles.rankRow]} active={item.isMe} padding={12}>
              <RankMedal rank={item.rank} />
              <Avatar name={item.displayName} size="md" ring={item.isMe} />
              <View style={styles.rankInfo}>
                <Heading>{item.displayName}</Heading>
                <Caption style={{ marginTop: 2 }}>@{item.username}</Caption>
              </View>
              <View style={styles.rankRight}>
                <MonoSm style={{ color: colors.lime }}>{item.days} days</MonoSm>
                <Caption style={{ marginTop: 2 }}>${(item.earned / 100).toFixed(0)}</Caption>
              </View>
            </Card>
          </Animated.View>
        )}
        ListFooterComponent={
          <View style={{ marginTop: spacing.md }}>
            <SectionHeader title="Records" style={{ paddingHorizontal: 0 }} />
            {[
              { icon: '🏆', label: 'Most earned', value: 'zen_master — $340' },
              { icon: '🔥', label: 'Longest streak', value: 'sarah_m — 28 days' },
              { icon: '🎯', label: 'Most wins', value: 'zen_master — 12' },
            ].map((r) => (
              <Card key={r.label} style={styles.recordCard} padding={12}>
                <Text style={styles.recordIcon}>{r.icon}</Text>
                <Body style={{ flex: 1 }}>{r.label}</Body>
                <MonoSm style={{ color: colors.lime, fontSize: 12 }}>{r.value}</MonoSm>
              </Card>
            ))}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { paddingHorizontal: spacing.lg },
  title: { marginBottom: spacing.lg },
  leagueCard: { marginBottom: spacing.lg },
  leagueTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  leagueIcons: { flexDirection: 'row', gap: 4 },
  leagueIcon: { fontSize: 20 },
  progressTrack: { height: 4, borderRadius: 2 },
  progressFill: { height: 4, borderRadius: 2 },
  tabRow: { flexDirection: 'row', marginBottom: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.divider },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: spacing.md, position: 'relative' },
  tabText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 13 },
  tabUnderline: { position: 'absolute', bottom: 0, left: '20%', right: '20%', height: 2, borderRadius: 1 },
  rankRow: { marginBottom: 4, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  medal: { fontSize: 20, width: 32, textAlign: 'center' },
  rankInfo: { flex: 1 },
  rankRight: { alignItems: 'flex-end' },
  recordCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: 4 },
  recordIcon: { fontSize: 18 },
});
