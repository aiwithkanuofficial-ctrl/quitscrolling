import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { NumberTicker } from '@/components/ui/NumberTicker';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Body, Caption, Label, MonoSm, Title } from '@/components/ui/Typography';
import { colors, spacing, radius } from '@/constants/theme';
import { Transaction, useWalletStore } from '@/stores/walletStore';

type TxFilter = 'All' | 'Entries' | 'Winnings' | 'Withdrawals';

const TX_ICONS = {
  winnings:   { icon: 'arrow-up-outline' as const, bg: colors.limeTint,   iconColor: colors.lime },
  entry_fee:  { icon: 'arrow-down-outline' as const, bg: colors.dangerTint, iconColor: colors.danger },
  withdrawal: { icon: 'business-outline' as const, bg: colors.card,       iconColor: colors.textMuted },
  refund:     { icon: 'refresh-outline' as const,  bg: colors.card,       iconColor: colors.textMuted },
};

function TxRow({ tx }: { tx: Transaction }) {
  const cfg = TX_ICONS[tx.type];
  const positive = tx.amountCents > 0;
  const amtColor = positive ? colors.lime : tx.type === 'withdrawal' ? colors.textMuted : colors.danger;
  const date = new Date(tx.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <View style={[styles.txRow, { borderBottomColor: colors.divider }]}>
      <View style={[styles.txIcon, { backgroundColor: cfg.bg }]}>
        <Ionicons name={cfg.icon} size={16} color={cfg.iconColor} />
      </View>
      <View style={styles.txInfo}>
        <Body style={{ color: colors.textPrimary }}>{tx.challengeTitle}</Body>
        <Caption style={{ marginTop: 2 }}>{date}</Caption>
      </View>
      <MonoSm style={{ color: amtColor, fontSize: 13 }}>
        {positive ? '+' : ''}{(tx.amountCents / 100).toFixed(2)}
      </MonoSm>
    </View>
  );
}

export default function Wallet() {
  const insets = useSafeAreaInsets();
  const { balanceCents, pendingCents, totalEarnedCents, totalStakedCents, transactions, withdraw } = useWalletStore();
  const [filter, setFilter] = useState<TxFilter>('All');

  const FILTERS: TxFilter[] = ['All', 'Entries', 'Winnings', 'Withdrawals'];

  const filtered = transactions.filter((t) => {
    if (filter === 'All') return true;
    if (filter === 'Entries') return t.type === 'entry_fee';
    if (filter === 'Winnings') return t.type === 'winnings';
    if (filter === 'Withdrawals') return t.type === 'withdrawal';
    return true;
  });

  const handleWithdraw = () => {
    if (balanceCents < 500) { Alert.alert('Minimum $5', 'Need at least $5 to withdraw'); return; }
    Alert.alert('Withdraw', `Send $${(balanceCents / 100).toFixed(2)} to your bank?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Confirm', onPress: () => { withdraw(balanceCents); Alert.alert('Submitted', '2-3 business days'); } },
    ]);
  };

  const netCents = totalEarnedCents - totalStakedCents;
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <FlatList
        data={filtered}
        keyExtractor={(t) => t.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
        removeClippedSubviews={Platform.OS !== 'web'}
        maxToRenderPerBatch={10}
        windowSize={5}
        initialNumToRender={8}
        ListHeaderComponent={
          <>
            <View style={{ height: topPad + 20 }} />
            <View style={styles.titleRow}>
              <Title>Wallet</Title>
              <Badge label="Test Mode" variant="warning" />
            </View>

            <View style={[styles.balanceCard, { backgroundColor: colors.greenCard, borderColor: colors.greenBorder }]}>
              <Label style={{ marginBottom: 10 }}>Available Balance</Label>
              <NumberTicker value={balanceCents / 100} prefix="$" decimals={2} fontSize={32} style={{ color: colors.lime }} />
              <Caption style={{ marginTop: 6, marginBottom: spacing.lg }}>
                +${(pendingCents / 100).toFixed(2)} pending from active challenge
              </Caption>
              <Button title="Withdraw to bank →" onPress={handleWithdraw} variant="secondary" size="md" style={{ alignSelf: 'flex-start' }} />
            </View>

            <View style={styles.statsGrid}>
              <Card style={styles.statCard} padding={spacing.lg}>
                <Label style={{ marginBottom: 6 }}>Total Earned</Label>
                <MonoSm style={{ color: colors.lime }}>${(totalEarnedCents / 100).toFixed(0)}</MonoSm>
              </Card>
              <Card style={styles.statCard} padding={spacing.lg}>
                <Label style={{ marginBottom: 6 }}>Total Staked</Label>
                <MonoSm>${(totalStakedCents / 100).toFixed(0)}</MonoSm>
              </Card>
            </View>

            <View style={styles.filterRow}>
              {FILTERS.map((f) => (
                <Pressable
                  key={f}
                  onPress={() => setFilter(f)}
                  style={[styles.filterPill, { backgroundColor: filter === f ? colors.limeTint : colors.card, borderColor: filter === f ? colors.limeBorder : colors.cardBorder }]}
                >
                  <Text style={[styles.filterText, { color: filter === f ? colors.lime : colors.textMuted }]}>{f}</Text>
                </Pressable>
              ))}
            </View>
          </>
        }
        renderItem={({ item }) => <TxRow tx={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={36} color={colors.textMuted} />
            <Body style={{ marginTop: 12 }}>No transactions yet</Body>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { paddingHorizontal: spacing.lg },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.lg },
  balanceCard: { borderRadius: radius.card, borderWidth: 1, padding: spacing.xl, marginBottom: spacing.md },
  statsGrid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  statCard: { flex: 1 },
  filterRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', marginBottom: spacing.lg },
  filterPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1 },
  filterText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 11 },
  txRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, borderBottomWidth: 1, gap: spacing.md },
  txIcon: { width: 36, height: 36, borderRadius: radius.cardSm, alignItems: 'center', justifyContent: 'center' },
  txInfo: { flex: 1 },
  empty: { alignItems: 'center', paddingTop: 40 },
});
