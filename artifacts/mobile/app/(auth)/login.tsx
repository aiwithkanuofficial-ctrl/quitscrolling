import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing } from '@/constants/theme';

export default function Login() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Error', 'Fill in all fields'); return; }
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(tabs)/home');
    } catch {
      Alert.alert('Error', 'Invalid credentials');
    } finally { setLoading(false); }
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 16);

  return (
    <KeyboardAvoidingView style={[styles.root, { backgroundColor: colors.bg }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: topPad, paddingBottom: insets.bottom + 32 }]} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>

        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.sub}>Log in to your QuitScroll account</Text>

        <View style={styles.form}>
          <Input label="Email" placeholder="you@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Input
            label="Password" placeholder="••••••••" value={password} onChangeText={setPassword}
            secureTextEntry={!showPass} rightIcon={showPass ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setShowPass(!showPass)} containerStyle={styles.mt16}
          />
          <Button title="Log in" onPress={handleLogin} loading={loading} size="lg" style={styles.mt20} />
        </View>

        <View style={[styles.divider, { borderColor: colors.divider }]}>
          <Text style={[styles.dividerText, { backgroundColor: colors.bg }]}>or</Text>
        </View>

        <Button title="Continue with Google" onPress={() => handleLogin()} variant="ghost" size="lg" />

        <Pressable onPress={() => router.push('/(auth)/signup')} style={styles.switchRow}>
          <Text style={styles.switchText}>Don't have an account? </Text>
          <Text style={styles.switchLink}>Sign up</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 20 },
  back: { marginBottom: 32 },
  title: { fontFamily: 'SpaceGrotesk-Bold', fontSize: 26, color: '#FFFFFF', marginBottom: 8 },
  sub: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textMuted, marginBottom: 32 },
  form: {},
  mt16: { marginTop: 16 },
  mt20: { marginTop: 20 },
  divider: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginVertical: 20 },
  dividerText: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 11, color: colors.textMuted, position: 'absolute', alignSelf: 'center', paddingHorizontal: 12, left: '44%' },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  switchText: { fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textMuted },
  switchLink: { fontFamily: 'SpaceGrotesk-SemiBold', fontSize: 13, color: colors.lime },
});
