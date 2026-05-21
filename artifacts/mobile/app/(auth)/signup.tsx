import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/hooks/useColors';

export default function Signup() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) { Alert.alert('Error', 'Fill in all fields'); return; }
    if (password.length < 8) { Alert.alert('Error', 'Password must be at least 8 characters'); return; }
    setLoading(true);
    try {
      await signUp(email, password);
      router.replace('/(onboarding)/profile-setup');
    } catch {
      Alert.alert('Error', 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 20);

  return (
    <KeyboardAvoidingView style={[styles.root, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: topPad, paddingBottom: bottomPad }]} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>

        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>Create account</Text>
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>Start your first challenge and get paid</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="you@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label="Password"
            placeholder="Min. 8 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            rightIcon={showPass ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setShowPass(!showPass)}
            containerStyle={styles.mt16}
          />
          <Button title="Create Account" onPress={handleSignup} loading={loading} size="lg" style={styles.mt24} />

          <View style={[styles.divider, { borderColor: colors.border }]}>
            <Text style={[styles.dividerText, { color: colors.mutedForeground, backgroundColor: colors.background }]}>or</Text>
          </View>

          <Button title="Continue with Google" onPress={() => handleSignup()} variant="outline" size="lg" />
        </View>

        <Pressable onPress={() => router.push('/(auth)/login')} style={styles.switchRow}>
          <Text style={[styles.switchText, { color: colors.mutedForeground }]}>Already have an account? </Text>
          <Text style={[styles.switchLink, { color: colors.primary }]}>Log In</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 28 },
  back: { marginBottom: 32 },
  header: { marginBottom: 36 },
  title: { fontFamily: 'Syne_700Bold', fontSize: 30, marginBottom: 8 },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: 15 },
  form: { gap: 0 },
  mt16: { marginTop: 16 },
  mt24: { marginTop: 24 },
  divider: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginVertical: 20 },
  dividerText: { fontFamily: 'DMSans_400Regular', fontSize: 13, position: 'absolute', alignSelf: 'center', paddingHorizontal: 12, left: '44%' },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
  switchText: { fontFamily: 'DMSans_400Regular', fontSize: 14 },
  switchLink: { fontFamily: 'DMSans_700Bold', fontSize: 14 },
});
