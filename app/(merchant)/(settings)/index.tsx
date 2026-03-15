import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Divider } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';

interface SettingsItem {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
}

export default function MerchantSettingsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const signOut = useAuthStore((s) => s.signOut);

  const items: SettingsItem[] = [
    { key: 'businessProfile', label: t('merchant.businessProfile'), icon: 'storefront-outline' },
    { key: 'services', label: t('merchant.services'), icon: 'list-outline' },
    { key: 'staff', label: t('merchant.staff'), icon: 'people-outline' },
    { key: 'openingHours', label: t('merchant.openingHours'), icon: 'time-outline' },
    { key: 'subscription', label: t('merchant.subscription'), icon: 'card-outline', disabled: true },
    { key: 'notifications', label: t('merchant.notifications'), icon: 'notifications-outline' },
    { key: 'dataPrivacy', label: t('merchant.dataPrivacy'), icon: 'shield-checkmark-outline' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t('merchant.settings')}</Text>

        {items.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={styles.menuItem}
            disabled={item.disabled}
            activeOpacity={0.7}
          >
            <Ionicons
              name={item.icon}
              size={22}
              color={item.disabled ? Colors.textTertiary : Colors.text}
            />
            <Text style={[styles.menuLabel, item.disabled && styles.menuLabelDisabled]}>
              {item.label}
            </Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        ))}

        <Divider />

        <TouchableOpacity
          style={styles.signOutButton}
          onPress={() => {
            signOut();
            router.replace('/(auth)/login');
          }}
        >
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  content: { padding: Spacing.xl },
  title: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing['2xl'],
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.lg,
  },
  menuLabel: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },
  menuLabelDisabled: { color: Colors.textTertiary },
  signOutButton: {
    paddingVertical: Spacing.lg,
    alignItems: 'center',
  },
  signOutText: {
    fontSize: FontSize.md,
    color: Colors.error,
    fontWeight: FontWeight.semibold,
  },
});
