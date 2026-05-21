import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';
import { Avatar } from '@/components/ui/Avatar';

export interface LeaderboardEntry {
  rank: number;
  username: string;
  displayName: string;
  cleanDays: number;
  earnedCents: number;
  league: string;
  isMe?: boolean;
}

interface RankRowProps {
  entry: LeaderboardEntry;
}

const LEAGUE_ICONS: Record<string, string> = {
  stone: '🪨',
  bronze: '🥉',
  silver: '🥈',
  gold: '🥇',
  diamond: '💎',
};

export function RankRow({ entry }: RankRowProps) {
  const colors = useColors();
  const rankColor =
    entry.rank === 1 ? '#FFD700' :
    entry.rank === 2 ? '#C0C0C0' :
    entry.rank === 3 ? '#CD7F32' :
    colors.mutedForeground;

  return (
    <View style={[
      styles.row,
      {
        backgroundColor: entry.isMe ? `${colors.primary}14` : 'transparent',
        borderColor: entry.isMe ? `${colors.primary}44` : colors.border,
        borderWidth: entry.isMe ? 1 : 0,
      }
    ]}>
      <Text style={[styles.rank, { color: rankColor, fontSize: entry.rank <= 3 ? 16 : 14 }]}>
        {entry.rank <= 3 ? ['🥇', '🥈', '🥉'][entry.rank - 1] : `#${entry.rank}`}
      </Text>
      <Avatar name={entry.displayName} size={38} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]}>{entry.displayName}</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>@{entry.username} · {entry.cleanDays} days</Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.earned, { color: colors.primary }]}>${(entry.earnedCents / 100).toFixed(0)}</Text>
        <Text style={[styles.league, { color: colors.mutedForeground }]}>{LEAGUE_ICONS[entry.league] ?? ''}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 4,
    gap: 12,
  },
  rank: { fontFamily: 'Syne_700Bold', width: 32, textAlign: 'center' },
  info: { flex: 1 },
  name: { fontFamily: 'DMSans_700Bold', fontSize: 14 },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: 12, marginTop: 2 },
  right: { alignItems: 'flex-end' },
  earned: { fontFamily: 'Syne_700Bold', fontSize: 15 },
  league: { fontSize: 14, marginTop: 2 },
});
