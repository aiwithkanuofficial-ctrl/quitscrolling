import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TransactionItem } from '@/components/wallet/TransactionItem';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useColors } from '@/hooks/useColors';
import { Transaction, useWalletStore } from '@/stores/walletStore';

type TxFilter = 'all' | 'entry_fee' | 'winnings' | 'withdrawal';

export default function Wallet() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { balanceCents, pendingCents, totalEarnedCents, totalStakedCents, transactions, withdraw } = useWalletStore();
  const [filter, setFilter] = useState<TxFilter>('all');

  const filtered = transactions.filter((t) => filter === 'all' ? true : t.type === filter);

  const FILTERS: { key: TxFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'entry_fee', label: 'Entries' },
    { key: 'winnings', label: 'Winnings' },
    { key: 'withdrawal', label: 'Withdrawals' },
  ];

  const handleWithdraw = () => {
    if (balanceCents < 500) {
      Alert.alert('Minimum $5', 'You need at least $5 to withdraw');
      return;
    }
    Alert.alert(
      'Withdraw Funds',
      `Withdraw $${(balanceCents / 100).toFixed(2)} to your bank?\n\nProcessing time: 2-3 business days`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Withdraw', onPress: () => { withdraw(balanceCents); Alert.alert('Submitted', 'Your withdrawal is being processed'); } },
      ],
    );
  };

  const netCents = totalEarnedCents - totalStakedCents;
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <FlatList
        data={filtered}
        keyExtractor={(t) => t.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
        ListHeaderComponent={
          <>
            <View style={{ height: topPad + 16 }} />
            <View style={styles.titleRow}>
              <Text style={[styles.title, { color: colors.foreground }]}>Wallet</Text>
              <Badge label="TEST MODE" variant="danger" size="sm" />
            </View>

            {/* Balance Card */}
            <Card style={styles.balanceCard} padding={24}>
              <Text style={[styles.balanceLabel, { color: colors.mutedForeground }]}>AVAILABLE BALANCE</Text>
              <Text style={[styles.balanceAmount, { color: colors.primary }]}>${(balanceCents / 100).toFixed(2)}</Text>
              <View style={styles.pendingRow}>
                <Ionicons name="time-outline" size={14} color={colors.mutedForeground} />
                <Text style={[styles.pendingText, { color: colors.mutedForeground }]}>
                  ${(pendingCents / 100).toFixed(2)} pending
                </Text>
                <Pressable>
                  <Ionicons name="information-circle-outline" size={16} color={colors.mutedForeground} />
                </Pressable>
              </View>
              <Button title="Withdraw" onPress={handleWithdraw} size="lg" style={styles.withdrawBtn} />
            </Card>

            {/* Stats */}
            <View style={styles.statsRow}>
              <Card style={styles.statCard} padding={14}>
                <Text style={[styles.statValue, { color: colors.success }]}>${(totalEarnedCents / 100).toFixed(0)}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Total Earned</Text>
              </Card>
              <Card style={styles.statCard} padding={14}>
                <Text style={[styles.statValue, { color: colors.foreground }]}>${(totalStakedCents / 100).toFixed(0)}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Total Staked</Text>
              </Card>
              <Card style={styles.statCard} padding={14}>
                <Text style={[styles.statValue, { color: netCents >= 0 ? colors.success : colors.destructive }]}>
                  {netCents >= 0 ? '+' : ''}${(netCents / 100).toFixed(0)}
                </Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Net P&L</Text>
              </Card>
            </View>

            {/* Transaction History Header */}
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Transactions</Text>
            <View style={styles.filterRow}>
              {FILTERS.map((f) => (
                <Pressable
                  key={f.key}
                  onPress={() => setFilter(f.key)}
                  style={[styles.filterPill, { backgroundColor: filter === f.key ? colors.primary : colors.card, borderColor: filter === f.key ? colors.primary : colors.border }]}
                >
                  <Text style={[styles.filterText, { color: filter === f.key ? colors.primaryForeground : colors.mutedForeground }]}>{f.label}</Text>
                </Pressable>
              ))}
            </View>
          </>
        }
        renderItem={({ item }) => <TransactionItem tx={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No transactions yet</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { paddingHorizontal: 20 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 28 },
  balanceCard: { marginBottom: 12 },
  balanceLabel: { fontFamily: 'DMSans_500Medium', fontSize: 11, letterSpacing: 1, marginBottom: 8 },
  balanceAmount: { fontFamily: 'Syne_700Bold', fontSize: 44, marginBottom: 8 },
  pendingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 20 },
  pendingText: { fontFamily: 'DMSans_400Regular', fontSize: 13, flex: 1 },
  withdrawBtn: { width: '100%' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1 },
  statValue: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 4 },
  statLabel: { fontFamily: 'DMSans_400Regular', fontSize: 11 },
  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: 18, marginBottom: 12 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  filterPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  filterText: { fontFamily: 'DMSans_700Bold', fontSize: 12 },
  empty: { alignItems: 'center', paddingTop: 40, gap: 12 },
  emptyText: { fontFamily: 'DMSans_400Regular', fontSize: 15 },
});
