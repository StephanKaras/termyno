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

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value || '–'}</Text>
    </View>
  );
}

export default function MyProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const profile = useAuthStore((s) => s.profile);
  const fullName = `${profile?.first_name ?? ''} ${profile?.last_name ?? ''}`.trim();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>

        <Text style={styles.title}>My profile</Text>

        {/* Profile card */}
        <View style={styles.profileCard}>
          {/* Edit link */}
          <TouchableOpacity style={styles.editLink}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>

          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <Avatar name={fullName} size={100} />
            <View style={styles.editBadge}>
              <Ionicons name="pencil-outline" size={14} color={Colors.textSecondary} />
            </View>
          </View>

          {/* Name */}
          <Text style={styles.profileName}>{fullName}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Fields */}
          <ProfileField label="First name" value={profile?.first_name ?? ''} />
          <ProfileField label="Last name" value={profile?.last_name ?? ''} />
          <ProfileField label="Mobile Number" value={profile?.phone ?? ''} />
          <ProfileField label="Email" value={profile?.email ?? ''} />
          <ProfileField label="Date of birth" value="" />
          <ProfileField label="Gender" value="" />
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
    marginBottom: Spacing['2xl'],
  },
  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing['2xl'],
    alignItems: 'center',
    ...Shadow.sm,
  },
  editLink: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.md,
  },
  editText: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: FontWeight.medium,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.lg,
  },
  editBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  profileName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.xl,
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginBottom: Spacing.xl,
  },
  field: {
    width: '100%',
    marginBottom: Spacing.xl,
  },
  fieldLabel: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
});
