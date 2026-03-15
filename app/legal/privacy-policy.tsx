import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Colors, FontSize, Spacing } from '@/lib/constants';
import { getLegalDocument } from '@/lib/privacy';

export default function PrivacyPolicyScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  async function fetchContent() {
    const doc = await getLegalDocument('privacy_policy', i18n.language);
    setContent(doc);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader title={t('legal.privacyPolicy')} onClose={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        {content === null ? (
          <ActivityIndicator color={Colors.primary} />
        ) : content ? (
          <Text style={styles.body}>{content}</Text>
        ) : (
          <Text style={styles.body}>{t('legal.privacyPolicyPlaceholder')}</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  content: { padding: Spacing.xl },
  body: {
    fontSize: FontSize.md,
    color: Colors.text,
    lineHeight: 24,
  },
});
