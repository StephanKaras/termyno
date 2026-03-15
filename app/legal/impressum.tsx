import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';
import { getLegalDocument } from '@/lib/privacy';

export default function ImpressumScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    getLegalDocument('impressum', i18n.language).then(setContent);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader title={t('legal.impressum')} onClose={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        {content === null ? (
          <ActivityIndicator color={Colors.primary} />
        ) : content ? (
          <Text style={styles.body}>{content}</Text>
        ) : (
          <>
            <Text style={styles.heading}>Termyno</Text>
            <Text style={styles.body}>
              {`Angaben gemäß § 5 TMG\n\n`}
              {`[Firmenname]\n`}
              {`[Straße Hausnummer]\n`}
              {`[PLZ Stadt]\n`}
              {`Deutschland\n\n`}
              {`Vertreten durch:\n`}
              {`[Geschäftsführer Name]\n\n`}
              {`Kontakt:\n`}
              {`E-Mail: kontakt@termyno.de\n\n`}
              {`Registergericht: [Amtsgericht]\n`}
              {`Registernummer: [HRB ...]\n\n`}
              {`Umsatzsteuer-ID:\n`}
              {`USt-IdNr. gemäß § 27a UStG: [DE...]\n\n`}
              {`Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:\n`}
              {`[Name]\n`}
              {`[Adresse]`}
            </Text>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  content: { padding: Spacing.xl },
  heading: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.xl,
  },
  body: {
    fontSize: FontSize.md,
    color: Colors.text,
    lineHeight: 24,
  },
});
