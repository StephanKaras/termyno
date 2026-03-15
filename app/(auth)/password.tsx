import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';

export default function PasswordScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const signIn = useAuthStore((s) => s.signIn);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) return;
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(consumer)/(home)');
    } catch (err: any) {
      // If invalid credentials, let user know
      Alert.alert(
        t('common.error'),
        err.message === 'Invalid login credentials'
          ? 'Incorrect email or password. Please try again.'
          : err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) return;
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) {
      Alert.alert(t('common.error'), error.message);
    } else {
      Alert.alert('Check your email', `We sent a password reset link to ${email}`);
    }
  };

  const handleCreateAccount = () => {
    router.push({ pathname: '/(auth)/create-account', params: { email: email ?? '' } });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back button */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>
            Sign in to <Text style={styles.emailText}>{email}</Text>
          </Text>

          {/* Password input */}
          <Input
            label={t('auth.password')}
            value={password}
            onChangeText={setPassword}
            isPassword
            textContentType="password"
            autoFocus
          />

          {/* Forgot password */}
          <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotButton}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Sign In button */}
          <Button
            title="Sign in"
            onPress={handleSignIn}
            variant="dark"
            size="lg"
            disabled={password.length < 6}
            loading={loading}
          />

          {/* Create account link */}
          <View style={styles.createContainer}>
            <Text style={styles.createText}>Don't have an account?</Text>
            <TouchableOpacity onPress={handleCreateAccount}>
              <Text style={styles.createLink}>Create one</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  flex: { flex: 1 },
  scrollContent: { padding: Spacing['2xl'], paddingTop: Spacing.lg },
  backButton: { marginBottom: Spacing['2xl'] },
  title: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginBottom: Spacing['3xl'],
    lineHeight: 22,
  },
  emailText: {
    color: Colors.text,
    fontWeight: FontWeight.semibold,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: Spacing['2xl'],
    marginTop: -Spacing.sm,
  },
  forgotText: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: FontWeight.medium,
  },
  createContainer: {
    marginTop: Spacing['3xl'],
    alignItems: 'center',
    gap: Spacing.xs,
  },
  createText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  createLink: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: FontWeight.semibold,
  },
});
