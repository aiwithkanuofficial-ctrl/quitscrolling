import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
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

export default function ProfileSetup() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { updateUser } = useAuth();
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);

  const usernameValid = username.length >= 3;
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);

  const handleNext = async () => {
    if (!username.trim() || !displayName.trim()) { Alert.alert('Fill in all fields'); return; }
    setLoading(true);
    await updateUser({ username: username.trim().toLowerCase(), displayName: displayName.trim() });
    setLoading(false);
    router.push('/(onboarding)/select-apps');
  };

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.bg }]} contentContainerStyle={[styles.content, { paddingTop: topPad, paddingBottom: 40 }]} keyboardShouldPersistTaps="handled">
      <ProgressBar step={1} total={3} />
      <Text style={styles.stepText}>Step 1 of 3</Text>

      <Text style={styles.title}>Who are you?</Text>
      <Text style={styles.sub}>Set up your public profile</Text>

      <View style={[styles.avatarWrap]}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person-outline" size={36} color={colors.textMuted} />
        </View>
        <Text style={styles.changePhoto}>Add photo</Text>
      </View>

      <Input
        label="Display Name"
        placeholder="Alex Johnson"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
      />
      <View style={styles.usernameWrap}>
        <Input
          label="Username"
          placeholder="alex_clean"
          value={username}
          onChangeText={(t) => setUsername(t.replace(/[^a-z0-9_]/g, ''))}
          autoCapitalize="none"
          containerStyle={{ flex: 1 }}
        />
        {username.length > 0 && (
          <Ionicons
            name={usernameValid ? 'checkmark-circle' : 'close-circle'}
            size={20}
            color={usernameValid ? colors.lime : colors.danger}
            style={styles.usernameIcon}
          />
        )}
      </View>

      <Button title="Continue →" onPress={handleNext} loading={loading} size="lg" style={styles.cta} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  track: { height: 2, borderRadius: 2, marginBottom: 12 },
  fill: { height: 2, borderRadius: 2 },
  stepText: { fontFamily: 'SpaceGrotesk-Medium', fontSize: 9, color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 28 },
  title: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 26, color: colors.textPrimary, marginBottom: 6 },
  sub: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textMuted, marginBottom: 32 },
  avatarWrap: { alignItems: 'center', marginBottom: 32 },
  avatarCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: colors.card, borderWidth: 2, borderColor: colors.cardBorder,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  changePhoto: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 11, color: colors.lime },
  usernameWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 16, gap: 10 },
  usernameIcon: { marginTop: 14 },
  cta: { width: '100%', marginTop: 32 },
});
