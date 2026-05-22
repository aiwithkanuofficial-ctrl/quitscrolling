import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { PrizePoolHero } from '@/components/challenges/PrizePoolHero';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { InviteCard } from '@/components/ui/InviteCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Body, Caption, Heading, Label, MonoSm, Title } from '@/components/ui/Typography';
import { colors, spacing, radius } from '@/constants/theme';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const PARTICIPANTS = ['Sarah M', 'Mike Q', 'Jess Z', 'Alex J', 'David C', 'Emma W'];
const PARTICIPANT_STREAKS = [7, 7, 6, 5, 4, 3];

export default function ChallengeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { challenges, joinChallenge } = useChallengeStore();
  const { balanceCents, deductStake } = useWalletStore();
  const [joining, setJoining] = useState(false);

  const c = challenges.find((x) => x.id === id);
  if (!c) return null;

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);
  const inviteCode = `${c.id}X${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  const handleJoin = () => {
    if (c.entryFeeCents > 0 && balanceCents < c.entryFeeCents) {
      Alert.alert('Insufficient funds', 'Add funds to your wallet first'); return;
    }
    Alert.alert('Join Challenge', `Entry: $${(c.entryFeeCents / 100).toFixed(2)}\n\nStay clean to win!`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Join & Pay', onPress: () => {
        setJoining(true);
        setTimeout(() => {
          joinChallenge(c.id, c.entryFeeCents);
          if (c.entryFeeCents > 0) deductStake(c.entryFeeCents, c.title);
          setJoining(false);
          Alert.alert('Joined! 🎉', "Check in daily to stay qualified.", [{ text: 'Got it', onPress: () => router.back() }]);
        }, 900);
      }},
    ]);
  };

  const statusVariant = c.status === 'active' ? 'lime' : c.status === 'upcoming' ? 'warning' : 'ghost';

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad + 80 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.backRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
          <Title style={{ flex: 1 }} numberOfLines={1}>{c.title}</Title>
          <Pressable onPress={() => Share.share({ message: `Join my QuitScroll challenge: qs.app/c/${inviteCode}` })} style={styles.shareBtn}>
            <Ionicons name="share-outline" size={20} color={colors.textSecondary} />
          </Pressable>
        </View>

        <View style={styles.badgeRow}>
          <Badge label={c.status} variant={statusVariant} />
          <Badge label={`${c.durationDays} days`} variant="ghost" />
          <Badge label={`$${(c.entryFeeCents / 100).toFixed(0)} entry`} variant="ghost" />
        </View>

        <PrizePoolHero cents={c.prizePoolCents} participantNames={PARTICIPANTS.slice(0, c.participants > 6 ? 6 : c.participants)} style={styles.hero} />

        <View style={styles.metaTrio}>
          {[
            { label: 'Time Left', value: `${c.daysLeft}d`, color: colors.textPrimary },
            { label: 'Est. Payout', value: `$${((c.prizePoolCents * 0.9) / Math.max(1, Math.round(c.participants * 0.7)) / 100).toFixed(0)}`, color: colors.lime },
            { label: 'Still Clean', value: `${Math.round(70 + Math.random() * 20)}%`, color: colors.textPrimary },
          ].map((m) => (
            <Card key={m.label} style={styles.metaCard} padding={spacing.md}>
              <Label>{m.label}</Label>
              <MonoSm style={[{ marginTop: 6 }, { color: m.color }]}>{m.value}</MonoSm>
            </Card>
          ))}
        </View>

        <SectionHeader title="Avoiding" style={styles.sh} />
        <View style={styles.appBadges}>
          {c.targetApps.map((appId) => (
            <Badge key={appId} label={appId} variant="lime" />
          ))}
        </View>

        <SectionHeader title="Invite friends" style={styles.sh} />
        <InviteCard code={inviteCode} challengeTitle={c.title} />

        <SectionHeader title="Participants" style={styles.sh} />
        <Card padding={0} style={{ overflow: 'hidden' }}>
          {PARTICIPANTS.slice(0, 5).map((name, i) => (
            <View key={name} style={[styles.participantRow, { borderBottomWidth: i < 4 ? 1 : 0, borderBottomColor: colors.divider }]}>
              <Avatar name={name} size="sm" />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Body style={{ color: colors.textPrimary }}>{name}</Body>
                <View style={styles.streakDots}>
                  {Array.from({ length: 3 }).map((_, j) => (
                    <View key={j} style={[styles.streakDot, { backgroundColor: j < Math.min(PARTICIPANT_STREAKS[i], 3) ? colors.lime : colors.cardBorder }]} />
                  ))}
                </View>
              </View>
              <Badge label={PARTICIPANT_STREAKS[i] >= 5 ? 'Active' : 'Active'} variant="lime" />
            </View>
          ))}
        </Card>

        <SectionHeader title="Rules" style={styles.sh} />
        <Card padding={spacing.lg}>
          {[
            'Check in daily with a Screen Time screenshot',
            'Buddy must confirm each check-in within 24 hours',
            '2 missed or flagged check-ins = disqualification',
            'Prize pool split equally among qualified participants',
            '10% platform fee deducted from total prize pool',
          ].map((rule, i) => (
            <View key={i} style={styles.ruleRow}>
              <View style={[styles.ruleDot, { backgroundColor: colors.lime }]} />
              <Body style={{ flex: 1 }}>{rule}</Body>
            </View>
          ))}
        </Card>
      </ScrollView>

      {!c.isJoined && (
        <View style={[styles.ctaBar, { borderTopColor: colors.divider, paddingBottom: bottomPad + 8, backgroundColor: colors.bg }]}>
          <View>
            <Heading>${(c.entryFeeCents / 100).toFixed(2)}</Heading>
            <Caption>entry fee</Caption>
          </View>
          <Button title={`Join for $${(c.entryFeeCents / 100).toFixed(0)} →`} onPress={handleJoin} loading={joining} style={{ minWidth: 160 }} />
        </View>
      )}
      {c.isJoined && c.status === 'active' && (
        <View style={[styles.ctaBar, { borderTopColor: colors.divider, paddingBottom: bottomPad + 8, backgroundColor: colors.bg }]}>
          <Button title="Check in today →" onPress={() => router.push(`/challenge/checkin/${c.id}` as any)} size="lg" style={{ flex: 1 }} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg, gap: spacing.md },
  backBtn: { padding: 4 },
  shareBtn: { padding: 4 },
  badgeRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: spacing.xl },
  hero: { marginBottom: spacing.md },
  metaTrio: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  metaCard: { flex: 1, alignItems: 'center' },
  sh: { paddingHorizontal: 0, marginTop: spacing.xl, marginBottom: spacing.md },
  appBadges: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  participantRow: { flexDirection: 'row', alignItems: 'center', padding: spacing.md },
  streakDots: { flexDirection: 'row', gap: 4, marginTop: 4 },
  streakDot: { width: 8, height: 8, borderRadius: 4 },
  ruleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, marginBottom: 10 },
  ruleDot: { width: 5, height: 5, borderRadius: 3, marginTop: 7 },
  ctaBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingTop: spacing.lg, borderTopWidth: 1, gap: spacing.md },
});
