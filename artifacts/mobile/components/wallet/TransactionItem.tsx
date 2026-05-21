import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';
import { Transaction } from '@/stores/walletStore';

interface TransactionItemProps {
  tx: Transaction;
}

const TYPE_CONFIG = {
  entry_fee: { icon: 'arrow-up-circle-outline' as const, label: 'Entry Fee' },
  winnings: { icon: 'trophy-outline' as const, label: 'Winnings' },
  withdrawal: { icon: 'download-outline' as const, label: 'Withdrawal' },
  refund: { icon: 'refresh-circle-outline' as const, label: 'Refund' },
};

export function TransactionItem({ tx }: TransactionItemProps) {
  const colors = useColors();
  const cfg = TYPE_CONFIG[tx.type];
  const isPositive = tx.amountCents > 0;
  const amountColor = isPositive ? colors.success : tx.type === 'withdrawal' ? colors.mutedForeground : colors.destructive;
  const amountStr = `${isPositive ? '+' : ''}$${(Math.abs(tx.amountCents) / 100).toFixed(2)}`;
  const date = new Date(tx.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: `${colors.mutedForeground}18` }]}>
        <Ionicons name={cfg.icon} size={20} color={isPositive ? colors.success : colors.mutedForeground} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.label, { color: colors.foreground }]}>{cfg.label}</Text>
        <Text style={[styles.subLabel, { color: colors.mutedForeground }]} numberOfLines={1}>{tx.challengeTitle}</Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.amount, { color: amountColor }]}>{amountStr}</Text>
        <Text style={[styles.date, { color: colors.mutedForeground }]}>{date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1 },
  label: { fontFamily: 'DMSans_700Bold', fontSize: 14, marginBottom: 2 },
  subLabel: { fontFamily: 'DMSans_400Regular', fontSize: 12 },
  right: { alignItems: 'flex-end' },
  amount: { fontFamily: 'Syne_700Bold', fontSize: 15 },
  date: { fontFamily: 'DMSans_400Regular', fontSize: 11, marginTop: 2 },
});
