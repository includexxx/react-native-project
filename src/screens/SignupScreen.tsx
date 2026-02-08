import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { PasswordInput } from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { colors } from '../theme/colors';
import { getEmailError, getPasswordError } from '../utils/validation';

type SignupScreenNavProp = NativeStackNavigationProp<RootStackParamList, 'Signup'>;

export function SignupScreen() {
  const navigation = useNavigation<SignupScreenNavProp>();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const n = !name.trim() ? 'Name is required' : null;
    const e = getEmailError(email);
    const p = getPasswordError(password);
    setNameError(n);
    setEmailError(e);
    setPasswordError(p);
    setAuthError(null);
    return !n && !e && !p;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    setLoading(true);
    setAuthError(null);
    const result = await signup(name.trim(), email.trim(), password);
    setLoading(false);
    if (result.success) return;
    setAuthError(result.error ?? 'Signup failed. Please try again.');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>

          <View style={styles.form}>
            <AppTextInput
              placeholder="Name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              error={nameError ?? undefined}
              onFocus={() => setNameError(null)}
            />
            <AppTextInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={emailError ?? undefined}
              onFocus={() => setEmailError(null)}
            />
            <PasswordInput
              placeholder="Password (min 6 characters)"
              value={password}
              onChangeText={setPassword}
              error={passwordError ?? undefined}
              onFocus={() => setPasswordError(null)}
            />

            {authError ? (
              <View style={styles.authErrorWrap}>
                <Text style={styles.authError}>{authError}</Text>
              </View>
            ) : null}

            <AppButton title="Signup" onPress={handleSignup} loading={loading} style={styles.btn} />
            <AppButton
              title="Go to Login"
              variant="outline"
              onPress={() => navigation.navigate('Login')}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  keyboard: { flex: 1 },
  scroll: { flexGrow: 1, padding: 24, paddingTop: 48, justifyContent: 'center' },
  header: { marginBottom: 32 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.textSecondary },
  form: { marginBottom: 24 },
  btn: { marginBottom: 12 },
  authErrorWrap: { marginBottom: 16, padding: 12, backgroundColor: '#fef2f2', borderRadius: 8 },
  authError: { fontSize: 14, color: colors.error },
});
