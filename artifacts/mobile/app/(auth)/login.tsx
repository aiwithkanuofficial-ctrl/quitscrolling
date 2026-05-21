import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/hooks/useColors';

export default function Login() {
  const colors = useColors();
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
          <Text style={[styles.title, { color: colors.foreground }]}>Welcome back</Text>
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>Log in to your QuitScroll account</Text>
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
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            rightIcon={showPass ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setShowPass(!showPass)}
            containerStyle={styles.mt16}
          />
          <Button title="Log In" onPress={handleLogin} loading={loading} size="lg" style={styles.mt24} />

          <View style={[styles.divider, { borderColor: colors.border }]}>
            <Text style={[styles.dividerText, { color: colors.mutedForeground }]}>or</Text>
          </View>

          <Button
            title="Continue with Google"
            onPress={() => handleLogin()}
            variant="outline"
            size="lg"
          />
        </View>

        <Pressable onPress={() => router.push('/(auth)/signup')} style={styles.switchRow}>
          <Text style={[styles.switchText, { color: colors.mutedForeground }]}>Don't have an account? </Text>
          <Text style={[styles.switchLink, { color: colors.primary }]}>Sign Up</Text>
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
  divider: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginVertical: 20, position: 'relative' },
  dividerText: { fontFamily: 'DMSans_400Regular', fontSize: 13, position: 'absolute', alignSelf: 'center', backgroundColor: '#0A0A0F', paddingHorizontal: 12, left: '44%' },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
  switchText: { fontFamily: 'DMSans_400Regular', fontSize: 14 },
  switchLink: { fontFamily: 'DMSans_700Bold', fontSize: 14 },
});
