import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Spacing, Radius, Shadow } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import { requestDataExport, requestAccountDeletion } from '@/lib/privacy';
import { supabase } from '@/lib/supabase';

export default function DataPrivacyScreen() {
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const profile = useAuthStore((s) => s.profile);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [consents, setConsents] = useState<any[]>([]);

  useEffect(() => {
    if (session?.user?.id) {
      supabase
        .from('consent_logs')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => setConsents(data ?? []));
    }
  }, [session?.user?.id]);

  async function handleExportData() {
    if (!session?.user?.id) return;
    Alert.alert(
      'Export Your Data',
      'We will prepare a download of all your personal data. This may take up to 30 days as required by GDPR Art. 20.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Request Export',
          onPress: async () => {
            await requestDataExport(session.user.id);
            Alert.alert('Request Submitted', 'You will receive your data export via email.');
          },
        },
      ]
    );
  }

  async function handleDeleteAccount() {
    if (!session?.user?.id) return;
    Alert.alert(
      'Delete Account',
      'This will permanently delete your account and all associated data after a 14-day cooling-off period. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete My Account',
          style: 'destructive',
          onPress: async () => {
            await requestAccountDeletion(session.user.id);
            Alert.alert(
              'Deletion Requested',
              'Your account will be deleted after a 14-day cooling-off period. You can cancel this by contacting support.'
            );
          },
        },
      ]
    );
  }

  async function toggleMarketing() {
    if (!profile) return;
    const newVal = !profile.marketing_consent;
    await updateProfile({ marketing_consent: newVal });
    if (session?.user?.id) {
      await supabase.from('consent_logs').insert({
        user_id: session.user.id,
        consent_type: 'marketing',
        granted: newVal,
        version: '2026-03-15',
      });
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>

        <Text style={styles.title}>Data & Privacy</Text>
        <Text style={styles.subtitle}>
          Manage your personal data and privacy preferences in accordance with GDPR.
        </Text>

        {/* Data Actions */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.actionItem} onPress={handleExportData}>
            <Ionicons name="download-outline" size={22} color={Colors.primary} />
            <View style={styles.actionInfo}>
              <Text style={styles.actionTitle}>Export my data</Text>
              <Text style={styles.actionDesc}>Download all your personal data (Art. 20 GDPR)</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.actionItem} onPress={handleDeleteAccount}>
            <Ionicons name="trash-outline" size={22} color={Colors.error} />
            <View style={styles.actionInfo}>
              <Text style={[styles.actionTitle, { color: Colors.error }]}>Delete my account</Text>
              <Text style={styles.actionDesc}>Permanently remove all your data (Art. 17 GDPR)</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Consent Preferences */}
        <Text style={styles.sectionTitle}>Consent Preferences</Text>
        <View style={styles.card}>
          <View style={styles.consentRow}>
            <View style={styles.consentInfo}>
              <Text style={styles.consentTitle}>Marketing notifications</Text>
              <Text style={styles.consentDesc}>Receive offers and news via push notifications</Text>
            </View>
            <TouchableOpacity
              style={[styles.toggle, profile?.marketing_consent && styles.toggleActive]}
              onPress={toggleMarketing}
            >
              <View style={[styles.toggleKnob, profile?.marketing_consent && styles.toggleKnobActive]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Consent History */}
        <Text style={styles.sectionTitle}>Consent History</Text>
        <View style={styles.card}>
          {consents.length === 0 ? (
            <Text style={styles.emptyText}>No consent records yet</Text>
          ) : (
            consents.slice(0, 10).map((c, i) => (
              <View key={c.id}>
                {i > 0 && <View style={styles.divider} />}
                <View style={styles.consentLogItem}>
                  <View style={styles.consentLogIcon}>
                    <Ionicons
                      name={c.granted ? 'checkmark-circle' : 'close-circle'}
                      size={18}
                      color={c.granted ? Colors.success : Colors.error}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.consentLogType}>{c.consent_type}</Text>
                    <Text style={styles.consentLogDate}>
                      {new Date(c.created_at).toLocaleDateString()} · v{c.version}
                    </Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Legal Links */}
        <Text style={styles.sectionTitle}>Legal Documents</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/legal/privacy-policy')}
          >
            <Ionicons name="document-text-outline" size={22} color={Colors.text} />
            <Text style={styles.legalLink}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/legal/terms-of-service')}
          >
            <Ionicons name="document-text-outline" size={22} color={Colors.text} />
            <Text style={styles.legalLink}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/legal/impressum')}
          >
            <Ionicons name="document-text-outline" size={22} color={Colors.text} />
            <Text style={styles.legalLink}>Impressum</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { padding: Spacing.xl, paddingBottom: Spacing['4xl'] },
  backButton: { marginBottom: Spacing.xl },
  title: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing['2xl'],
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginTop: Spacing['2xl'],
    marginBottom: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.xl,
    ...Shadow.sm,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.lg,
  },
  actionInfo: { flex: 1 },
  actionTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  actionDesc: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  consentInfo: { flex: 1 },
  consentTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  consentDesc: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.border,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: Colors.success,
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
  },
  consentLogItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  consentLogIcon: {},
  consentLogType: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.text,
    textTransform: 'capitalize',
  },
  consentLogDate: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  emptyText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    paddingVertical: Spacing.lg,
    textAlign: 'center',
  },
  legalLink: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
});
