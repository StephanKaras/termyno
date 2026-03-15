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
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '@/lib/constants';

interface SettingsItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
}

function SettingsItem({ icon, label, onPress }: SettingsItemProps) {
  return (
    <>
      <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.6}>
        <Ionicons name={icon} size={22} color={Colors.text} />
        <Text style={styles.itemLabel}>{label}</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
      </TouchableOpacity>
      <View style={styles.itemDivider} />
    </>
  );
}

export default function SettingsScreen() {
  const router = useRouter();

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

        <Text style={styles.title}>Settings</Text>

        {/* Settings list */}
        <SettingsItem icon="share-social-outline" label="Social logins" />
        <SettingsItem icon="notifications-outline" label="Notifications" />
        <SettingsItem icon="globe-outline" label="Language" />
        <SettingsItem icon="key-outline" label="Change password" />
        <SettingsItem
          icon="open-outline"
          label="Privacy policy"
          onPress={() => router.push('/legal/privacy-policy')}
        />
        <SettingsItem
          icon="open-outline"
          label="Terms of service"
          onPress={() => router.push('/legal/terms-of-service')}
        />
        <SettingsItem
          icon="open-outline"
          label="Terms of use"
          onPress={() => router.push('/legal/impressum')}
        />
        <SettingsItem
          icon="shield-checkmark-outline"
          label="Data & Privacy"
          onPress={() => router.push('/(consumer)/(profile)/data-privacy')}
        />

        {/* Delete account */}
        <View style={styles.deleteContainer}>
          <TouchableOpacity style={styles.deleteButton}>
            <Text style={styles.deleteText}>Delete account</Text>
          </TouchableOpacity>
        </View>

        {/* App version */}
        <Text style={styles.version}>App version 1.0.0 (1)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  scrollContent: { padding: Spacing.xl, paddingBottom: Spacing['4xl'] },
  backButton: { marginBottom: Spacing.xl },
  title: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing['2xl'],
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.lg,
  },
  itemLabel: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },
  itemDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  deleteContainer: {
    alignItems: 'center',
    marginTop: Spacing['3xl'],
    marginBottom: Spacing.lg,
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.full,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing['2xl'],
  },
  deleteText: {
    fontSize: FontSize.md,
    color: Colors.error,
    fontWeight: FontWeight.medium,
  },
  version: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
