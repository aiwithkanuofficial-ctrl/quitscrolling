import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Caption, Label } from '@/components/ui/Typography';
import { NumberTicker } from '@/components/ui/NumberTicker';

interface PrizePoolHeroProps {
  cents: number;
  participantNames: string[];
  style?: ViewStyle;
}

export function PrizePoolHero({ cents, participantNames, style }: PrizePoolHeroProps) {
  const dollars = cents / 100;

  return (
    <View style={[styles.card, style]}>
      <Label style={styles.label}>Prize Pool</Label>
      <NumberTicker value={dollars} prefix="$" decimals={0} fontSize={40} style={styles.amount} />
      <Caption style={styles.sub}>Split among qualifiers</Caption>
      <View style={styles.participants}>
        <AvatarStack names={participantNames} max={4} size="sm" />
        <Caption style={{ marginLeft: spacing.sm }}>{participantNames.length} participants</Caption>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.greenCard,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    padding: spacing.xl,
  },
  label: { marginBottom: spacing.sm },
  amount: { marginBottom: spacing.xs },
  sub: { marginBottom: spacing.md },
  participants: { flexDirection: 'row', alignItems: 'center' },
});
