import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Body, Caption, Heading, Label, MonoLg, Title } from '@/components/ui/Typography';
import { colors, spacing, radius } from '@/constants/theme';
import { Challenge, useChallengeStore } from '@/stores/challengeStore';

type Filter = 'All' | 'Today' | 'This Week' | 'Friends Only' | 'My Challenges';

const MOCK_NAMES = ['Sarah M', 'Mike Q', 'Jess Z', 'Alex J', 'David C', 'Emma W'];

function ChallengeCard({ c }: { c: Challenge }) {
  const router = useRouter();
  const statusVariant = c.status === 'active' ? 'lime' : c.status === 'upcoming' ? 'warning' : 'ghost';

  return (
    <Card onPress={() => router.push(`/challenge/${c.id}` as any)} style={styles.card} active={c.isJoined}>
      <View style={styles.cardTop}>
        <AppIconRow appIds={c.targetApps} size={20} style={{ flex: 1 }} />
        <Badge label={c.isJoined ? 'Joined' : c.status} variant={c.isJoined ? 'lime' : statusVariant} />
      </View>
      <Heading style={{ marginTop: spacing.md, marginBottom: spacing.sm }} numberOfLines={1}>{c.title}</Heading>
      <View style={styles.prizeRow}>
        <MonoLg style={{ color: colors.lime }}>${(c.prizePoolCents / 100).toFixed(0)}</MonoLg>
        <Label style={{ marginLeft: 8, alignSelf: 'flex-end', marginBottom: 4 }}>prize pool</Label>
      </View>
      <View style={styles.badgeRow}>
        <Badge label={`${c.durationDays} days`} variant="ghost" />
        <Badge label={`$${(c.entryFeeCents / 100).toFixed(0)} entry`} variant="ghost" />
        {c.daysLeft > 0 && <Badge label={`${c.daysLeft}d left`} variant="ghost" />}
      </View>
      <View style={styles.cardBottom}>
        <View style={styles.avatarRow}>
          <AvatarStack names={MOCK_NAMES.slice(0, Math.min(4, c.participants))} size="sm" />
          <Caption style={{ marginLeft: 6 }}>{c.participants} joined</Caption>
        </View>
        {!c.isJoined && (
          <Button title="Join →" onPress={() => router.push(`/challenge/${c.id}` as any)} variant="secondary" size="sm" />
        )}
      </View>
    </Card>
  );
}

export default function Challenges() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { challenges } = useChallengeStore();
  const [filter, setFilter] = useState<Filter>('All');

  const FILTERS: Filter[] = ['All', 'Today', 'This Week', 'Friends Only', 'My Challenges'];

  const filtered = challenges.filter((c) => {
    if (filter === 'All') return true;
    if (filter === 'My Challenges') return c.isJoined;
    return true;
  });

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS !== 'web'}
        maxToRenderPerBatch={10}
        windowSize={5}
        initialNumToRender={8}
        ListHeaderComponent={
          <>
            <View style={{ height: topPad + 20 }} />
            <View style={styles.header}>
              <Title>Challenges</Title>
              <Pressable onPress={() => router.push('/challenge/create' as any)} style={[styles.addBtn, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
                <Ionicons name="add" size={20} color={colors.lime} />
              </Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
              {FILTERS.map((f) => (
                <Pressable
                  key={f}
                  onPress={() => setFilter(f)}
                  style={[
                    styles.filterPill,
                    { backgroundColor: filter === f ? colors.limeTint : colors.card, borderColor: filter === f ? colors.limeBorder : colors.cardBorder },
                  ]}
                >
                  <Text style={[styles.filterText, { color: filter === f ? colors.lime : colors.textMuted }]}>{f}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        }
        renderItem={({ item }) => <ChallengeCard c={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={36} color={colors.textMuted} />
            <Body style={{ marginTop: 12, textAlign: 'center' }}>No challenges found</Body>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { paddingHorizontal: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg },
  addBtn: { width: 36, height: 36, borderRadius: radius.cardSm, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  filters: { paddingRight: spacing.lg, gap: spacing.sm, marginBottom: spacing.lg },
  filterPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1 },
  filterText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 11 },
  card: { marginBottom: 10 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  prizeRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.md },
  badgeRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: spacing.md },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatarRow: { flexDirection: 'row', alignItems: 'center' },
  empty: { alignItems: 'center', paddingTop: 60 },
});
