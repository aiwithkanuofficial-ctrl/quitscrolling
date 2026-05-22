import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing, radius } from '@/constants/theme';

function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <View style={[styles.track, { backgroundColor: colors.card }]}>
      <View style={[styles.fill, { width: `${(step / total) * 100}%`, backgroundColor: colors.lime }]} />
    </View>
  );
}

export default function ConnectPayment() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useAuth();
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCard = (t: string) => t.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
  const formatExpiry = (t: string) => t.replace(/\D/g, '').replace(/(\d{2})(?=\d)/, '$1/').slice(0, 5);

  const handleFinish = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    await completeOnboarding({});
    router.replace('/(tabs)/home');
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg, paddingTop: topPad, paddingBottom: bottomPad }]}>
      <View style={styles.inner}>
        <ProgressBar step={3} total={3} />
        <Text style={styles.stepText}>Step 3 of 3</Text>

        <Text style={styles.title}>Add payment method</Text>
        <Text style={styles.sub}>Required to join paid challenges</Text>

        <View style={[styles.testBadge, { backgroundColor: colors.limeTint, borderColor: colors.limeBorder }]}>
          <Ionicons name="flask-outline" size={14} color={colors.lime} />
          <Text style={[styles.testText, { color: colors.lime }]}>TEST MODE — No real charges</Text>
        </View>

        <View style={styles.form}>
          <Input label="Card Number" placeholder="4242 4242 4242 4242" value={cardNumber} onChangeText={(t) => setCardNumber(formatCard(t))} keyboardType="numeric" />
          <View style={styles.row}>
            <Input label="Expiry" placeholder="MM/YY" value={expiry} onChangeText={(t) => setExpiry(formatExpiry(t))} keyboardType="numeric" containerStyle={styles.flex} />
            <Input label="CVC" placeholder="•••" value={cvc} onChangeText={(t) => setCvc(t.replace(/\D/g, '').slice(0, 4))} keyboardType="numeric" containerStyle={styles.flex} />
          </View>
        </View>

        {[
          { icon: 'lock-closed-outline' as const, text: 'Entry fees held securely in escrow' },
          { icon: 'trophy-outline' as const, text: 'Prize payouts after challenge ends' },
          { icon: 'arrow-down-circle-outline' as const, text: 'Withdraw your balance anytime' },
        ].map((f) => (
          <View key={f.text} style={styles.featureRow}>
            <Ionicons name={f.icon} size={15} color={colors.lime} />
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}

        <Button title="Save & get started →" onPress={handleFinish} loading={loading} size="lg" style={styles.cta} />
        <Button title="Skip for now" onPress={() => { completeOnboarding({}); router.replace('/(tabs)/home'); }} variant="ghost" size="md" style={styles.skip} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 20 },
  track: { height: 2, borderRadius: 2, marginBottom: 12 },
  fill: { height: 2, borderRadius: 2 },
  stepText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 9, color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 24 },
  title: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 26, color: colors.textPrimary, marginBottom: 6 },
  sub: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textMuted, marginBottom: 20 },
  testBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.badge, borderWidth: 1, alignSelf: 'flex-start', marginBottom: 24 },
  testText: { fontFamily: 'SpaceGrotesk-SemiBold', fontSize: 11 },
  form: { gap: 16, marginBottom: 24 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  featureText: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textSecondary },
  cta: { width: '100%', marginTop: 8, marginBottom: 10 },
  skip: { width: '100%' },
});
