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
import { Colors, FontSize, FontWeight, Spacing, LEGAL_DOCS_VERSION } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';

export default function CreateAccountScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const signUp = useAuthStore((s) => s.signUp);
  const needsEmailConfirmation = useAuthStore((s) => s.needsEmailConfirmation);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [phoneCode, setPhoneCode] = useState('+49');
  const [phone, setPhone] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);

  const isValid = firstName.trim() && lastName.trim() && password.length >= 8 && agreeTerms;

  const handleSignUp = async () => {
    if (!isValid || !email) return;
    try {
      await signUp({
        email,
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim() || undefined,
        phoneCountryCode: phoneCode,
        acceptedTermsVersion: LEGAL_DOCS_VERSION,
        marketingConsent: agreeMarketing,
      });
      // If email confirmation is needed, the store sets needsEmailConfirmation
      const state = useAuthStore.getState();
      if (state.needsEmailConfirmation) {
        Alert.alert(
          'Check your email',
          `We sent a confirmation link to ${email}. Please confirm your email and then sign in.`,
          [{ text: 'OK', onPress: () => router.replace('/(auth)/login') }],
        );
      } else {
        router.replace('/(consumer)/(home)');
      }
    } catch (err: any) {
      Alert.alert(t('common.error'), err.message);
    }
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
          <Text style={styles.title}>{t('auth.createAccount')}</Text>
          <Text style={styles.subtitle}>
            {t('auth.createAccountSubtitle', { email })}
          </Text>

          {/* Form fields */}
          <Input
            label={t('auth.firstName')}
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
            textContentType="givenName"
          />
          <Input
            label={t('auth.lastName')}
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
            textContentType="familyName"
          />
          <Input
            label={t('auth.password')}
            value={password}
            onChangeText={setPassword}
            isPassword
            textContentType="newPassword"
          />

          {/* Phone number */}
          <View style={styles.phoneRow}>
            <View style={styles.phoneCode}>
              <Input
                label=""
                value={phoneCode}
                onChangeText={setPhoneCode}
                keyboardType="phone-pad"
                style={styles.phoneCodeInput}
              />
            </View>
            <View style={styles.phoneNumber}>
              <Input
                label={t('auth.mobileNumber')}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
              />
            </View>
          </View>

          {/* Consent checkboxes */}
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgreeTerms(!agreeTerms)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, agreeTerms && styles.checkboxChecked]}>
              {agreeTerms && <Ionicons name="checkmark" size={14} color={Colors.white} />}
            </View>
            <Text style={styles.checkboxLabel}>
              {t('auth.agreeTerms', {
                privacyPolicy: t('legal.privacyPolicy'),
                termsOfUse: t('legal.termsOfUse'),
                termsOfService: t('legal.termsOfService'),
              }).replace(/<[^>]+>/g, '')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgreeMarketing(!agreeMarketing)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, agreeMarketing && styles.checkboxChecked]}>
              {agreeMarketing && <Ionicons name="checkmark" size={14} color={Colors.white} />}
            </View>
            <Text style={styles.checkboxLabel}>{t('auth.agreeMarketing')}</Text>
          </TouchableOpacity>

          {/* Continue button */}
          <View style={styles.buttonContainer}>
            <Button
              title={t('common.continue')}
              onPress={handleSignUp}
              variant="dark"
              disabled={!isValid}
              loading={isLoading}
            />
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
  phoneRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  phoneCode: { width: 80 },
  phoneCodeInput: { textAlign: 'center' },
  phoneNumber: { flex: 1 },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.text,
    lineHeight: 20,
  },
  buttonContainer: { marginTop: Spacing.lg },
});
