import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Alert, FlatList, Platform, StyleSheet, Text, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { SOCIAL_APPS } from '@/constants/apps';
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

export default function SelectApps() {
  const colors = useColors();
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
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad }]}>
        <ProgressBar step={2} total={3} />
        <Text style={[styles.stepText, { color: colors.mutedForeground }]}>Step 2 of 3</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>What are you quitting?</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>Select the apps you want to stay off during challenges</Text>
      </View>

      <FlatList
        data={SOCIAL_APPS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        scrollEnabled={SOCIAL_APPS.length > 6}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item.id);
          return (
            <Pressable
              onPress={() => toggle(item.id)}
              style={[
                styles.appTile,
                {
                  backgroundColor: isSelected ? `${colors.primary}18` : colors.card,
                  borderColor: isSelected ? colors.primary : colors.border,
                },
              ]}
            >
              <View style={[styles.appIcon, { backgroundColor: `${item.color}22` }]}>
                <Ionicons name={item.icon as any} size={26} color={item.color} />
              </View>
              <Text style={[styles.appName, { color: colors.foreground }]}>{item.name}</Text>
              {isSelected && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={12} color={colors.primaryForeground} />
                </View>
              )}
            </Pressable>
          );
        }}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad, borderTopColor: colors.border }]}>
        <Text style={[styles.selectedCount, { color: colors.mutedForeground }]}>
          {selected.length === 0 ? 'No apps selected' : `${selected.length} app${selected.length > 1 ? 's' : ''} selected`}
        </Text>
        <Button title="Continue" onPress={handleNext} loading={loading} size="lg" style={styles.cta} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 28, paddingBottom: 16 },
  progressTrack: { height: 3, borderRadius: 2, marginBottom: 8 },
  progressFill: { height: 3, borderRadius: 2 },
  stepText: { fontFamily: 'DMSans_400Regular', fontSize: 13, marginBottom: 20 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 26, marginBottom: 8 },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: 14 },
  grid: { paddingHorizontal: 20, paddingTop: 12 },
  row: { gap: 12, marginBottom: 12 },
  appTile: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 16,
    alignItems: 'center',
    gap: 10,
    position: 'relative',
  },
  appIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  appName: { fontFamily: 'DMSans_700Bold', fontSize: 13, textAlign: 'center' },
  checkmark: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { paddingHorizontal: 28, paddingTop: 16, borderTopWidth: 1, gap: 12 },
  selectedCount: { fontFamily: 'DMSans_400Regular', fontSize: 13, textAlign: 'center' },
  cta: { width: '100%' },
});
