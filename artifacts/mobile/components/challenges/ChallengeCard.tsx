import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Caption, Heading, Label, MonoLg } from '@/components/ui/Typography';
import { colors, spacing } from '@/constants/theme';
import { Challenge } from '@/stores/challengeStore';

const MOCK_NAMES = ['Sarah M', 'Mike Q', 'Jess Z', 'Alex J', 'David C'];

interface ChallengeCardProps {
  challenge: Challenge;
  compact?: boolean;
}

export function ChallengeCard({ challenge: c, compact }: ChallengeCardProps) {
  const router = useRouter();
  const statusVariant = c.status === 'active' ? 'lime' : c.status === 'upcoming' ? 'warning' : 'ghost';

  return (
    <Card
      onPress={() => router.push(`/challenge/${c.id}` as any)}
      style={compact ? styles.compact : styles.full}
      active={c.isJoined}
    >
      <View style={styles.top}>
        <AppIconRow appIds={c.targetApps} size={20} style={{ flex: 1 }} />
        <Badge label={c.isJoined ? 'Joined' : c.status} variant={c.isJoined ? 'lime' : statusVariant} />
      </View>

      <Heading style={styles.title} numberOfLines={1}>{c.title}</Heading>

      <View style={styles.prizeRow}>
        <MonoLg style={{ color: colors.lime }}>${(c.prizePoolCents / 100).toFixed(0)}</MonoLg>
        <Label style={styles.prizeLabel}>prize pool</Label>
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
          <Caption>{c.durationDays}d</Caption>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="cash-outline" size={12} color={colors.textMuted} />
          <Caption>${(c.entryFeeCents / 100).toFixed(0)}</Caption>
        </View>
        {c.daysLeft > 0 && (
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={colors.textMuted} />
            <Caption>{c.daysLeft}d left</Caption>
          </View>
        )}
      </View>

      <View style={styles.bottom}>
        <View style={styles.avatarRow}>
          <AvatarStack names={MOCK_NAMES.slice(0, Math.min(4, c.participants))} size="sm" />
          <Caption style={{ marginLeft: 6 }}>{c.participants} joined</Caption>
        </View>
        {!c.isJoined && (
          <Button
            title="Join →"
            onPress={() => router.push(`/challenge/${c.id}` as any)}
            variant="secondary"
            size="sm"
          />
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  full: { marginBottom: 10 },
  compact: { width: 220, marginRight: 12 },
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  title: { marginBottom: spacing.sm },
  prizeRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.sm },
  prizeLabel: { marginLeft: 8, alignSelf: 'flex-end', marginBottom: 3 },
  metaRow: { flexDirection: 'row', gap: 12, marginBottom: spacing.md },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatarRow: { flexDirection: 'row', alignItems: 'center' },
});
