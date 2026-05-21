import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/hooks/useColors';

function ProgressBar({ step, total }: { step: number; total: number }) {
  const colors = useColors();
  return (
    <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
      <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${(step / total) * 100}%` }]} />
    </View>
  );
}

export default function ConnectPayment() {
  const colors = useColors();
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
    await new Promise((r) => setTimeout(r, 1200));
    await completeOnboarding({});
    setLoading(false);
    router.replace('/(tabs)/home');
  };

  const handleSkip = async () => {
    setLoading(true);
    await completeOnboarding({});
    setLoading(false);
    router.replace('/(tabs)/home');
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad, paddingBottom: bottomPad }]}>
      <View style={styles.inner}>
        <ProgressBar step={3} total={3} />
        <Text style={[styles.stepText, { color: colors.mutedForeground }]}>Step 3 of 3</Text>

        <View style={[styles.iconWrap, { backgroundColor: `${colors.primary}22` }]}>
          <Ionicons name="card-outline" size={40} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.foreground }]}>Connect payment</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>Required to join paid challenges. You're never charged without confirming.</Text>

        <Card style={styles.testBanner} padding={12}>
          <View style={styles.testRow}>
            <Ionicons name="flask-outline" size={16} color={colors.primary} />
            <Text style={[styles.testText, { color: colors.primary }]}>TEST MODE — No real charges</Text>
          </View>
        </Card>

        <View style={styles.form}>
          <Input
            label="Card Number"
            placeholder="4242 4242 4242 4242"
            value={cardNumber}
            onChangeText={(t) => setCardNumber(formatCard(t))}
            keyboardType="numeric"
          />
          <View style={styles.row}>
            <Input
              label="Expiry"
              placeholder="MM/YY"
              value={expiry}
              onChangeText={(t) => setExpiry(formatExpiry(t))}
              keyboardType="numeric"
              containerStyle={styles.flex}
            />
            <Input
              label="CVC"
              placeholder="•••"
              value={cvc}
              onChangeText={(t) => setCvc(t.replace(/\D/g, '').slice(0, 4))}
              keyboardType="numeric"
              containerStyle={styles.flex}
            />
          </View>
        </View>

        <View style={styles.features}>
          {['Entry fees held securely', 'Prize payouts via Stripe', 'Withdraw anytime'].map((f) => (
            <View key={f} style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={16} color={colors.success} />
              <Text style={[styles.featureText, { color: colors.mutedForeground }]}>{f}</Text>
            </View>
          ))}
        </View>

        <Button title="Save & Start" onPress={handleFinish} loading={loading} size="lg" style={styles.cta} />
        <Button title="Skip for now" onPress={handleSkip} variant="ghost" size="md" style={styles.skip} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 28 },
  progressTrack: { height: 3, borderRadius: 2, marginBottom: 8 },
  progressFill: { height: 3, borderRadius: 2 },
  stepText: { fontFamily: 'DMSans_400Regular', fontSize: 13, marginBottom: 24 },
  iconWrap: { width: 72, height: 72, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 26, marginBottom: 8 },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: 14, lineHeight: 22, marginBottom: 20 },
  testBanner: { marginBottom: 20 },
  testRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testText: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
  form: { gap: 16, marginBottom: 20 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  features: { gap: 10, marginBottom: 28 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureText: { fontFamily: 'DMSans_400Regular', fontSize: 13 },
  cta: { width: '100%', marginBottom: 12 },
  skip: { width: '100%' },
});
