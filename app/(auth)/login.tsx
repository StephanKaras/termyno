import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input, Divider } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';

export default function LoginScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleContinue = () => {
    if (!email.trim()) return;
    router.push({ pathname: '/(auth)/password', params: { email: email.trim() } });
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
          {/* Close button */}
          <View style={styles.closeRow}>
            <View style={{ flex: 1 }} />
            <TouchableOpacity
              onPress={() => router.canGoBack() ? router.back() : router.replace('/(consumer)/(home)')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close" size={28} color={Colors.text} />
            </TouchableOpacity>
          </View>

          {/* Title */}
          <Text style={styles.title}>{t('auth.loginTitle')}</Text>
          <Text style={styles.subtitle}>{t('auth.loginSubtitle')}</Text>

          {/* Social buttons (deferred – shown disabled as per Fresha UI) */}
          <View style={styles.socialContainer}>
            <Button
              title="Continue with Apple"
              variant="outline"
              onPress={() => {}}
              disabled
              icon={<Ionicons name="logo-apple" size={20} color={Colors.text} />}
            />
            <Button
              title={t('auth.continueWithGoogle')}
              variant="outline"
              onPress={() => {}}
              disabled
              icon={<Ionicons name="logo-google" size={20} color={Colors.text} />}
            />
          </View>

          {/* OR divider */}
          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>{t('common.or')}</Text>
            <View style={styles.orLine} />
          </View>

          {/* Email input */}
          <Input
            label={t('auth.emailPlaceholder')}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
          />

          {/* Continue button */}
          <Button
            title={t('common.continue')}
            onPress={handleContinue}
            variant="dark"
            disabled={!email.trim()}
          />

          {/* Business account link */}
          <View style={styles.businessContainer}>
            <Text style={styles.businessText}>{t('auth.haveBusinessAccount')}</Text>
            <TouchableOpacity onPress={() => {}}>
              <Text style={styles.businessLink}>{t('auth.signInAsProfessional')}</Text>
            </TouchableOpacity>
          </View>

          {/* Footer links */}
          <View style={styles.footerLinks}>
            <TouchableOpacity>
              <Text style={styles.footerLink}>🌐 {t('auth.english')}</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.footerLink}>⚙ {t('auth.support')}</Text>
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
  closeRow: { flexDirection: 'row' as const, alignItems: 'center' as const, marginBottom: Spacing.xl },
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
  socialContainer: { gap: Spacing.md, marginBottom: Spacing['2xl'] },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  orLine: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: Colors.border },
  orText: {
    marginHorizontal: Spacing.lg,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  businessContainer: {
    marginTop: Spacing['3xl'],
    alignItems: 'center',
  },
  businessText: {
    fontSize: FontSize.sm,
    color: Colors.text,
    fontWeight: FontWeight.semibold,
    marginBottom: Spacing.xs,
  },
  businessLink: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: FontWeight.medium,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing['2xl'],
    marginTop: Spacing['2xl'],
  },
  footerLink: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
});
