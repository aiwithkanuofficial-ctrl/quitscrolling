import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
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

export default function ProfileSetup() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { updateUser } = useAuth();
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (!username.trim() || !displayName.trim()) { Alert.alert('Error', 'Fill in all fields'); return; }
    if (username.length < 3) { Alert.alert('Error', 'Username must be at least 3 characters'); return; }
    setLoading(true);
    await updateUser({ username: username.trim().toLowerCase(), displayName: displayName.trim() });
    setLoading(false);
    router.push('/(onboarding)/select-apps');
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, { paddingTop: topPad }]} keyboardShouldPersistTaps="handled">
      <ProgressBar step={1} total={3} />

      <View style={styles.stepIndicator}>
        <Text style={[styles.stepText, { color: colors.mutedForeground }]}>Step 1 of 3</Text>
      </View>

      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: `${colors.primary}22` }]}>
          <Ionicons name="person-circle-outline" size={40} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.foreground }]}>Set up your profile</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>How should other challengers know you?</Text>
      </View>

      <View style={styles.avatarPicker}>
        <View style={[styles.avatarCircle, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="person-outline" size={40} color={colors.mutedForeground} />
        </View>
        <Pressable style={[styles.avatarBtn, { backgroundColor: `${colors.primary}22`, borderColor: colors.primary }]}>
          <Ionicons name="camera-outline" size={16} color={colors.primary} />
          <Text style={[styles.avatarBtnText, { color: colors.primary }]}>Add photo</Text>
        </Pressable>
      </View>

      <View style={styles.form}>
        <Input
          label="Display Name"
          placeholder="Alex Johnson"
          value={displayName}
          onChangeText={setDisplayName}
          autoCapitalize="words"
        />
        <Input
          label="Username"
          placeholder="alex_clean"
          value={username}
          onChangeText={(t) => setUsername(t.replace(/[^a-z0-9_]/g, ''))}
          autoCapitalize="none"
          containerStyle={styles.mt16}
        />
      </View>

      <Button title="Continue" onPress={handleNext} loading={loading} size="lg" style={styles.cta} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 28, paddingBottom: 40 },
  progressTrack: { height: 3, borderRadius: 2, marginBottom: 8 },
  progressFill: { height: 3, borderRadius: 2 },
  stepIndicator: { marginBottom: 32 },
  stepText: { fontFamily: 'DMSans_400Regular', fontSize: 13 },
  header: { alignItems: 'center', marginBottom: 32 },
  iconWrap: { width: 72, height: 72, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 26, marginBottom: 8 },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: 14, textAlign: 'center' },
  avatarPicker: { alignItems: 'center', marginBottom: 32 },
  avatarCircle: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center', borderWidth: 2, marginBottom: 12 },
  avatarBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  avatarBtnText: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
  form: {},
  mt16: { marginTop: 16 },
  cta: { marginTop: 32, width: '100%' },
});
