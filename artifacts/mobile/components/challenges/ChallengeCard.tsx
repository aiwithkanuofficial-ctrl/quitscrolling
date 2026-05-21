import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';
import { Challenge } from '@/stores/challengeStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AppIconRow } from './AppIconRow';

interface ChallengeCardProps {
  challenge: Challenge;
  compact?: boolean;
}

function formatCents(cents: number) {
  return `$${(cents / 100).toFixed(0)}`;
}

export function ChallengeCard({ challenge, compact }: ChallengeCardProps) {
  const colors = useColors();
  const router = useRouter();

  const statusVariant =
    challenge.status === 'active' ? 'success' :
    challenge.status === 'upcoming' ? 'primary' : 'muted';

  return (
    <Card
      onPress={() => router.push(`/challenge/${challenge.id}` as any)}
      style={compact ? styles.compact : styles.full}
      padding={16}
    >
      <View style={styles.topRow}>
        <View style={styles.poolBlock}>
          <Text style={[styles.poolLabel, { color: colors.mutedForeground }]}>PRIZE POOL</Text>
          <Text style={[styles.poolAmount, { color: colors.primary }]}>{formatCents(challenge.prizePoolCents)}</Text>
        </View>
        <View style={styles.badges}>
          <Badge label={challenge.status.toUpperCase()} variant={statusVariant} size="sm" />
          {challenge.isJoined && <Badge label="JOINED" variant="primary" size="sm" style={styles.ml4} />}
        </View>
      </View>

      <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={1}>{challenge.title}</Text>

      <AppIconRow appIds={challenge.targetApps} size={18} style={styles.appRow} />

      <View style={styles.bottomRow}>
        <View style={styles.stat}>
          <Ionicons name="calendar-outline" size={13} color={colors.mutedForeground} />
          <Text style={[styles.statText, { color: colors.mutedForeground }]}>{challenge.durationDays}d</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="cash-outline" size={13} color={colors.mutedForeground} />
          <Text style={[styles.statText, { color: colors.mutedForeground }]}>{formatCents(challenge.entryFeeCents)}</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="people-outline" size={13} color={colors.mutedForeground} />
          <Text style={[styles.statText, { color: colors.mutedForeground }]}>{challenge.participants}</Text>
        </View>
        {challenge.daysLeft > 0 && (
          <View style={styles.stat}>
            <Ionicons name="time-outline" size={13} color={colors.mutedForeground} />
            <Text style={[styles.statText, { color: colors.mutedForeground }]}>{challenge.daysLeft}d left</Text>
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  full: { marginBottom: 12 },
  compact: { width: 220, marginRight: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  badges: { flexDirection: 'row', alignItems: 'center' },
  ml4: { marginLeft: 4 },
  poolBlock: {},
  poolLabel: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 0.8 },
  poolAmount: { fontFamily: 'Syne_700Bold', fontSize: 24, marginTop: 2 },
  title: { fontFamily: 'DMSans_700Bold', fontSize: 15, marginBottom: 10 },
  appRow: { marginBottom: 12 },
  bottomRow: { flexDirection: 'row', gap: 12 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontFamily: 'DMSans_400Regular', fontSize: 12 },
});
