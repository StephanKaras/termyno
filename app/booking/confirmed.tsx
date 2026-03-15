import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';
import { useBookingStore } from '@/stores/bookingStore';

export default function BookingConfirmedScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const reset = useBookingStore((s) => s.reset);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={48} color={Colors.surface} />
          </View>
          <Text style={styles.title}>{t('booking.confirmed')}</Text>
          <Text style={styles.subtitle}>{t('booking.confirmedMessage')}</Text>
        </View>

        <View style={styles.footer}>
          <Button
            title={t('booking.viewBookings')}
            variant="dark"
            size="lg"
            onPress={() => {
              reset();
              router.replace('/(consumer)/(bookings)');
            }}
          />
          <Button
            title={t('booking.backToHome')}
            variant="text"
            size="lg"
            onPress={() => {
              reset();
              router.replace('/(consumer)/(home)');
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  container: { flex: 1 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing['2xl'],
  },
  title: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 36,
    gap: Spacing.md,
  },
});
