import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Alert, FlatList, Platform, StyleSheet, Text, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { SOCIAL_APPS } from '@/constants/apps';
import { useAuth } from '@/context/AuthContext';
import { colors, radius, spacing } from '@/constants/theme';

function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <View style={[styles.track, { backgroundColor: colors.card }]}>
      <View style={[styles.fill, { width: `${(step / total) * 100}%`, backgroundColor: colors.lime }]} />
    </View>
  );
}

export default function SelectApps() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { updateUser } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handleNext = async () => {
    if (selected.length === 0) { Alert.alert('Select at least one app'); return; }
    setLoading(true);
    await updateUser({ selectedApps: selected });
    setLoading(false);
    router.push('/(onboarding)/connect-payment');
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { paddingTop: topPad }]}>
        <ProgressBar step={2} total={3} />
        <Text style={styles.stepText}>Step 2 of 3</Text>
        <Text style={styles.title}>What are you quitting?</Text>
        <Text style={styles.sub}>You can always change this later</Text>
      </View>

      <FlatList
        data={SOCIAL_APPS.slice(0, 8)}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item.id);
          return (
            <Pressable
              onPress={() => toggle(item.id)}
              style={[
                styles.appTile,
                {
                  backgroundColor: isSelected ? colors.limeTint : colors.card,
                  borderColor: isSelected ? colors.cardBorderActive : colors.cardBorder,
                  borderWidth: isSelected ? 1.5 : 1,
                },
              ]}
            >
              <View style={[styles.appIcon, { backgroundColor: `${item.color}18` }]}>
                <Ionicons name={item.icon as any} size={28} color={item.color} />
              </View>
              <Text style={[styles.appName, { color: isSelected ? colors.textPrimary : colors.textSecondary }]}>{item.name.split(' ')[0]}</Text>
              {isSelected && (
                <View style={[styles.check, { backgroundColor: colors.lime }]}>
                  <Ionicons name="checkmark" size={10} color="#080810" />
                </View>
              )}
            </Pressable>
          );
        }}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 20) }]}>
        <Text style={styles.selectedCount}>{selected.length} app{selected.length !== 1 ? 's' : ''} selected</Text>
        <Button title="Continue →" onPress={handleNext} loading={loading} size="lg" style={styles.cta} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  track: { height: 2, borderRadius: 2, marginBottom: 12 },
  fill: { height: 2, borderRadius: 2 },
  stepText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 9, color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 20 },
  title: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 26, color: colors.textPrimary, marginBottom: 6 },
  sub: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textMuted },
  grid: { paddingHorizontal: 20, paddingTop: 8 },
  row: { gap: 12, marginBottom: 12 },
  appTile: { flex: 1, borderRadius: radius.card, padding: 16, alignItems: 'center', gap: 10, position: 'relative' },
  appIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  appName: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 12 },
  check: { position: 'absolute', top: 10, right: 10, width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.divider, gap: 8 },
  selectedCount: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 11, color: colors.textMuted, textAlign: 'center' },
  cta: { width: '100%' },
});
