import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Body, Caption, Heading, Label, MonoLg, Title } from '@/components/ui/Typography';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing, radius } from '@/constants/theme';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const HISTORY = [
  { id: '1', title: '7-Day Instagram Detox', outcome: 'won', earned: 8700, date: '2 days ago' },
  { id: '2', title: 'Reddit-Free Weekend',   outcome: 'won', earned: 5800, date: '2 weeks ago' },
  { id: '3', title: '30-Day Total Detox',    outcome: 'missed', earned: 0, date: '1 month ago' },
  { id: '4', title: '14-Day Social Break',   outcome: 'won', earned: 15200, date: '2 months ago' },
];

const SETTINGS = [
  { icon: 'notifications-outline' as const, label: 'Notifications' },
  { icon: 'card-outline' as const, label: 'Payment methods' },
  { icon: 'shield-outline' as const, label: 'Privacy & data' },
  { icon: 'help-circle-outline' as const, label: 'Help & support' },
];

function TrustBadge({ score }: { score: number }) {
  const variant = score >= 95 ? 'lime' : score >= 80 ? 'warning' : 'danger';
  return <Badge label={`Trust: ${score}`} variant={variant} />;
}

export default function Profile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { challenges } = useChallengeStore();
  const { totalEarnedCents } = useWalletStore();

  const myActive = challenges.filter((c) => c.isJoined && c.status === 'active').slice(0, 3);
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  const handleSignOut = () => {
    Alert.alert('Sign out?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => { signOut(); router.replace('/(auth)/welcome'); } },
    ]);
  };

  const handleShareInvite = async () => {
    await Share.share({ message: `Join QuitScroll — quit social media and earn real money! qs.app/invite/${user?.username ?? 'join'}` });
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.bg }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 24, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 80) }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Avatar name={user?.displayName || 'You'} size="xl" ring />
        <Caption style={[styles.changePhoto, { color: colors.lime }]}>Change photo</Caption>
        <Title style={{ marginTop: 12 }}>{user?.displayName || 'Your Name'}</Title>
        <Caption style={{ marginTop: 4 }}>@{user?.username || 'username'}</Caption>
        <Caption style={{ marginTop: 2 }}>Member since {new Date(user?.memberSince ?? Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</Caption>
        <View style={styles.trustRow}>
          <TrustBadge score={user?.trustScore ?? 100} />
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCell} padding={spacing.lg}>
          <MonoLg style={{ color: colors.lime }}>${(totalEarnedCents / 100).toFixed(0)}</MonoLg>
          <Label style={{ marginTop: 6 }}>Total Earned</Label>
        </Card>
        <Card style={styles.statCell} padding={spacing.lg}>
          <MonoLg>{user?.challengesWon ?? 0}</MonoLg>
          <Label style={{ marginTop: 6 }}>Challenges Won</Label>
        </Card>
        <Card style={styles.statCell} padding={spacing.lg}>
          <MonoLg>{user?.longestStreak ?? 0}d</MonoLg>
          <Label style={{ marginTop: 6 }}>Streak</Label>
        </Card>
        <Card style={styles.statCell} padding={spacing.lg}>
          <MonoLg style={{ fontSize: 18 }}>{(user?.league ?? 'stone').charAt(0).toUpperCase() + (user?.league ?? 'stone').slice(1)}</MonoLg>
          <Label style={{ marginTop: 6 }}>League</Label>
        </Card>
      </View>

      {/* League Card */}
      <Card style={styles.card}>
        <View style={styles.leagueRow}>
          <View style={styles.leagueLeft}>
            <Heading>🥈 Silver League</Heading>
            <Body style={{ marginTop: 4 }}>12 clean days to Gold</Body>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: colors.cardBorder }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.lime, width: '62%' }]} />
          </View>
        </View>
      </Card>

      {/* Create Challenge CTA */}
      <Card style={[styles.card, { borderColor: colors.cardBorderActive, borderWidth: 1.5 }]} onPress={() => router.push('/challenge/create' as any)} padding={spacing.lg}>
        <View style={styles.createRow}>
          <View style={styles.createLeft}>
            <Heading>Create a challenge</Heading>
            <Body style={{ marginTop: 4 }}>Set the rules. Invite friends. Get paid.</Body>
          </View>
          <Ionicons name="add-circle-outline" size={24} color={colors.lime} />
        </View>
      </Card>

      {/* Active Challenges */}
      {myActive.length > 0 && (
        <>
          <SectionHeader title="Your Challenges" action="See all" onAction={() => router.push('/(tabs)/challenges')} style={styles.sectionHeader} />
          {myActive.map((c) => (
            <Card key={c.id} style={styles.smallCard} padding={spacing.md} onPress={() => router.push(`/challenge/${c.id}` as any)}>
              <View style={styles.challengeRow}>
                <View style={styles.challengeLeft}>
                  <Body style={{ color: colors.textPrimary }} numberOfLines={1}>{c.title}</Body>
                  <Caption style={{ marginTop: 2 }}>{c.durationDays} days · {c.daysLeft}d left</Caption>
                </View>
                <View style={styles.challengeRight}>
                  <Badge label="Active" variant="lime" />
                  <Caption style={{ color: colors.lime, marginTop: 4 }}>${(c.prizePoolCents / 100).toFixed(0)}</Caption>
                </View>
              </View>
            </Card>
          ))}
        </>
      )}

      {/* Invite Friends */}
      <SectionHeader title="Invite Friends" style={styles.sectionHeader} />
      <Card style={styles.card}>
        <View style={styles.inviteRow}>
          <View style={[styles.inviteIcon, { backgroundColor: colors.limeTint }]}>
            <Ionicons name="person-add-outline" size={20} color={colors.lime} />
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Heading>Invite friends to QuitScroll</Heading>
            <Body style={{ marginTop: 4 }}>They join your challenge and you both get a $2 bonus</Body>
          </View>
        </View>
        <Button title="Share invite link" onPress={handleShareInvite} variant="secondary" size="sm" style={styles.inviteBtn} />
      </Card>

      {/* History */}
      <SectionHeader title="History" style={styles.sectionHeader} />
      {HISTORY.map((h) => (
        <Card key={h.id} style={styles.smallCard} padding={spacing.md}>
          <View style={styles.historyRow}>
            <View style={styles.historyLeft}>
              <Body style={{ color: colors.textPrimary }} numberOfLines={1}>{h.title}</Body>
              <Caption style={{ marginTop: 2 }}>{h.date}</Caption>
            </View>
            <Badge
              label={h.outcome === 'won' ? `Won +$${(h.earned / 100).toFixed(0)}` : h.outcome === 'missed' ? 'Missed' : 'Completed'}
              variant={h.outcome === 'won' ? 'lime' : h.outcome === 'missed' ? 'danger' : 'ghost'}
            />
          </View>
        </Card>
      ))}

      {/* Settings */}
      <SectionHeader title="Settings" style={styles.sectionHeader} />
      {SETTINGS.map((s) => (
        <Card key={s.label} style={styles.settingRow} padding={spacing.md}>
          <Ionicons name={s.icon} size={18} color={colors.textSecondary} />
          <Body style={[{ flex: 1, marginLeft: spacing.md }, { color: colors.textPrimary }]}>{s.label}</Body>
          <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
        </Card>
      ))}
      <Card style={[styles.settingRow, styles.dangerRow]} padding={spacing.md} onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={18} color={colors.danger} />
        <Text style={[styles.dangerText, { flex: 1, marginLeft: spacing.md }]}>Sign out</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  profileHeader: { alignItems: 'center', marginBottom: spacing.xl },
  changePhoto: { marginTop: 8 },
  trustRow: { marginTop: spacing.sm, flexDirection: 'row' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.md },
  statCell: { width: '47%' },
  card: { marginBottom: spacing.md },
  leagueRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  leagueLeft: { flex: 1 },
  progressTrack: { height: 4, borderRadius: 2, width: 100 },
  progressFill: { height: 4, borderRadius: 2 },
  createRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  createLeft: { flex: 1, marginRight: spacing.md },
  sectionHeader: { paddingHorizontal: 0, marginTop: spacing.md, marginBottom: spacing.sm },
  smallCard: { marginBottom: 4 },
  challengeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  challengeLeft: { flex: 1, marginRight: spacing.md },
  challengeRight: { alignItems: 'flex-end' },
  inviteRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md },
  inviteIcon: { width: 40, height: 40, borderRadius: radius.cardSm, alignItems: 'center', justifyContent: 'center' },
  inviteBtn: { alignSelf: 'flex-start' },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyLeft: { flex: 1, marginRight: spacing.md },
  settingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  dangerRow: {},
  dangerText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 13, color: colors.danger },
});
