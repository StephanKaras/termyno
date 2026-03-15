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
import { Avatar } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing, Radius, Shadow } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';

function MenuItem({ icon, label, onPress }: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.6}>
      <Ionicons name={icon} size={22} color={Colors.text} />
      <Text style={styles.menuLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const profile = useAuthStore((s) => s.profile);
  const signOut = useAuthStore((s) => s.signOut);
  const fullName = `${profile?.first_name ?? ''} ${profile?.last_name ?? ''}`.trim();

  if (!session) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.guestContainer}>
          <Ionicons name="person-circle-outline" size={80} color={Colors.textTertiary} />
          <Text style={styles.guestTitle}>{t('profile.title')}</Text>
          <Text style={styles.guestSubtitle}>Sign in to manage your bookings and preferences</Text>
          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.signInButtonText}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header: Name + Avatar */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.name}>{fullName || 'Your Profile'}</Text>
            <Text style={styles.subtitle}>Personal profile</Text>
          </View>
          <Avatar name={fullName} size={56} />
        </View>

        {/* Menu Section 1: Profile, Favourites, Forms, Settings */}
        <View style={styles.menuCard}>
          <MenuItem
            icon="person-outline"
            label={t('profile.editProfile')}
            onPress={() => router.push('/(consumer)/(profile)/my-profile')}
          />
          <View style={styles.menuDivider} />
          <MenuItem
            icon="heart-outline"
            label={t('profile.favourites')}
            onPress={() => router.push('/(consumer)/(profile)/favourites')}
          />
          <View style={styles.menuDivider} />
          <MenuItem
            icon="shield-checkmark-outline"
            label="Data & Privacy"
            onPress={() => router.push('/(consumer)/(profile)/data-privacy')}
          />
          <View style={styles.menuDivider} />
          <MenuItem
            icon="settings-outline"
            label={t('profile.settings')}
            onPress={() => router.push('/(consumer)/(profile)/settings')}
          />
        </View>

        {/* Menu Section 2: Support, Language */}
        <View style={styles.menuCard}>
          <MenuItem icon="headset-outline" label="Support" />
          <View style={styles.menuDivider} />
          <MenuItem icon="globe-outline" label="English" />
        </View>

        {/* Menu Section 3: Log out */}
        <View style={styles.menuCard}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              signOut();
              router.replace('/(consumer)/(home)');
            }}
            activeOpacity={0.6}
          >
            <Ionicons name="log-out-outline" size={22} color={Colors.text} />
            <Text style={styles.menuLabel}>Log out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { padding: Spacing.xl, paddingBottom: Spacing['4xl'] },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
    paddingTop: Spacing.md,
  },
  headerLeft: { flex: 1, marginRight: Spacing.lg },
  name: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
    ...Shadow.sm,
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
  menuDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  guestContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing['2xl'],
    gap: Spacing.md,
  },
  guestTitle: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  guestSubtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  signInButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
  },
});
