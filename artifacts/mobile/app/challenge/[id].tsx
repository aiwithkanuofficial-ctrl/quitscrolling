import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIconRow } from '@/components/challenges/AppIconRow';
import { PrizePoolCounter } from '@/components/challenges/PrizePoolCounter';
import { StreakBar } from '@/components/checkin/StreakBar';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useColors } from '@/hooks/useColors';
import { useChallengeStore } from '@/stores/challengeStore';
import { useWalletStore } from '@/stores/walletStore';

const MOCK_PARTICIPANTS = [
  { name: 'Sarah M', streak: 5, status: 'active' },
  { name: 'Mike Q', streak: 5, status: 'active' },
  { name: 'Jess Z', streak: 4, status: 'active' },
  { name: 'Alex J', streak: 3, status: 'qualified' },
];

export default function ChallengeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { challenges, joinChallenge } = useChallengeStore();
  const { balanceCents, deductStake } = useWalletStore();
  const [joining, setJoining] = useState(false);

  const challenge = challenges.find((c) => c.id === id);
  if (!challenge) return null;

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  const handleJoin = () => {
    if (challenge.entryFeeCents > 0 && balanceCents < challenge.entryFeeCents) {
      Alert.alert('Insufficient funds', 'Add funds to your wallet first');
      return;
    }
    Alert.alert(
      'Join Challenge',
      `Entry fee: $${(challenge.entryFeeCents / 100).toFixed(2)}\n\nYou'll be charged immediately. Stay clean to win!`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Join & Pay',
          onPress: () => {
            setJoining(true);
            setTimeout(() => {
              joinChallenge(challenge.id, challenge.entryFeeCents);
              if (challenge.entryFeeCents > 0) deductStake(challenge.entryFeeCents, challenge.title);
              setJoining(false);
              Alert.alert('Joined!', "You're in. Stay clean and check in daily.", [{ text: 'Got it', onPress: () => router.back() }]);
            }, 1000);
          },
        },
      ],
    );
  };

  const statusVariant = challenge.status === 'active' ? 'success' : challenge.status === 'upcoming' ? 'primary' : 'muted';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad + 80 }]} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>

        <View style={styles.titleRow}>
          <Badge label={challenge.status.toUpperCase()} variant={statusVariant} />
          {challenge.isJoined && <Badge label="JOINED" variant="primary" />}
        </View>
        <Text style={[styles.title, { color: colors.foreground }]}>{challenge.title}</Text>
        <Text style={[styles.creator, { color: colors.mutedForeground }]}>by @{challenge.creatorName}</Text>

        <PrizePoolCounter cents={challenge.prizePoolCents} size="lg" />

        <AppIconRow appIds={challenge.targetApps} size={24} style={styles.appRow} />

        <View style={styles.metaGrid}>
          <Card style={styles.metaCard} padding={14}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            <Text style={[styles.metaVal, { color: colors.foreground }]}>{challenge.durationDays}</Text>
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>Days</Text>
          </Card>
          <Card style={styles.metaCard} padding={14}>
            <Ionicons name="cash-outline" size={20} color={colors.primary} />
            <Text style={[styles.metaVal, { color: colors.foreground }]}>${(challenge.entryFeeCents / 100).toFixed(0)}</Text>
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>Entry</Text>
          </Card>
          <Card style={styles.metaCard} padding={14}>
            <Ionicons name="people-outline" size={20} color={colors.primary} />
            <Text style={[styles.metaVal, { color: colors.foreground }]}>{challenge.participants}</Text>
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>Players</Text>
          </Card>
          <Card style={styles.metaCard} padding={14}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text style={[styles.metaVal, { color: colors.foreground }]}>{challenge.daysLeft}</Text>
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>Days Left</Text>
          </Card>
        </View>

        {challenge.isJoined && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Your Progress</Text>
            <Card padding={16}>
              <StreakBar totalDays={challenge.durationDays} completedDays={challenge.streakDays} />
              <Text style={[styles.streakText, { color: colors.mutedForeground }]}>{challenge.streakDays} of {challenge.durationDays} days completed</Text>
            </Card>
          </>
        )}

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Participants</Text>
        <Card padding={0} style={{ overflow: 'hidden' }}>
          {MOCK_PARTICIPANTS.map((p, i) => (
            <View key={p.name} style={[styles.participantRow, { borderBottomColor: colors.border, borderBottomWidth: i < MOCK_PARTICIPANTS.length - 1 ? 1 : 0 }]}>
              <Avatar name={p.name} size={36} />
              <Text style={[styles.participantName, { color: colors.foreground }]}>{p.name}</Text>
              <View style={styles.participantRight}>
                <Text style={[styles.participantStreak, { color: colors.primary }]}>{p.streak}d streak</Text>
                <Badge label={p.status === 'qualified' ? 'QUALIFIED' : 'ACTIVE'} variant={p.status === 'qualified' ? 'success' : 'muted'} size="sm" />
              </View>
            </View>
          ))}
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Rules</Text>
        <Card padding={16}>
          {[
            'Check in daily with a screenshot of your Screen Time report',
            'Your buddy must confirm each check-in',
            '2 flags = disqualified from prize pool',
            'Prize pool distributed equally among qualified participants',
            '10% platform fee deducted from prize pool',
          ].map((rule, i) => (
            <View key={i} style={styles.ruleRow}>
              <View style={[styles.ruleDot, { backgroundColor: colors.primary }]} />
              <Text style={[styles.ruleText, { color: colors.mutedForeground }]}>{rule}</Text>
            </View>
          ))}
        </Card>
      </ScrollView>

      {!challenge.isJoined && (
        <View style={[styles.ctaBar, { borderTopColor: colors.border, paddingBottom: bottomPad + 8, backgroundColor: colors.background }]}>
          <View>
            <Text style={[styles.ctaFee, { color: colors.foreground }]}>${(challenge.entryFeeCents / 100).toFixed(2)} entry</Text>
            <Text style={[styles.ctaSub, { color: colors.mutedForeground }]}>Prize pool: ${(challenge.prizePoolCents / 100).toFixed(0)}</Text>
          </View>
          <Button title="Join Challenge" onPress={handleJoin} loading={joining} style={styles.ctaBtn} />
        </View>
      )}

      {challenge.isJoined && challenge.status === 'active' && (
        <View style={[styles.ctaBar, { borderTopColor: colors.border, paddingBottom: bottomPad + 8, backgroundColor: colors.background }]}>
          <Button
            title="Check In Today"
            onPress={() => router.push(`/challenge/checkin/${challenge.id}` as any)}
            size="lg"
            style={styles.fullCta}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  back: { marginBottom: 20 },
  titleRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 26, marginBottom: 4 },
  creator: { fontFamily: 'DMSans_400Regular', fontSize: 14, marginBottom: 20 },
  appRow: { marginTop: 16, marginBottom: 20 },
  metaGrid: { flexDirection: 'row', gap: 10, marginTop: 20, marginBottom: 24 },
  metaCard: { flex: 1, alignItems: 'center', gap: 4 },
  metaVal: { fontFamily: 'Syne_700Bold', fontSize: 20 },
  metaLabel: { fontFamily: 'DMSans_400Regular', fontSize: 11 },
  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: 18, marginTop: 24, marginBottom: 12 },
  streakText: { fontFamily: 'DMSans_400Regular', fontSize: 13, marginTop: 10 },
  participantRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  participantName: { fontFamily: 'DMSans_700Bold', fontSize: 14, flex: 1 },
  participantRight: { alignItems: 'flex-end', gap: 4 },
  participantStreak: { fontFamily: 'Syne_700Bold', fontSize: 13 },
  ruleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 10 },
  ruleDot: { width: 6, height: 6, borderRadius: 3, marginTop: 6 },
  ruleText: { fontFamily: 'DMSans_400Regular', fontSize: 13, lineHeight: 20, flex: 1 },
  ctaBar: { paddingHorizontal: 20, paddingTop: 16, borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ctaFee: { fontFamily: 'Syne_700Bold', fontSize: 18 },
  ctaSub: { fontFamily: 'DMSans_400Regular', fontSize: 12 },
  ctaBtn: { minWidth: 140 },
  fullCta: { width: '100%' },
});
