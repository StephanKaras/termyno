import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Button, Divider } from '@/components/ui';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';
import { useBookingStore } from '@/stores/bookingStore';

export default function BookingServicesScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const bookingStore = useBookingStore();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        title={t('booking.services')}
        onBack={() => router.back()}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Selected services */}
        {bookingStore.selectedServices.map((service) => (
          <View key={service.serviceId} style={styles.serviceRow}>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName}>{service.name}</Text>
              <Text style={styles.serviceMeta}>
                {service.durationMinutes} min · {(service.priceCents / 100).toFixed(2)} €
              </Text>
            </View>
            <TouchableOpacity onPress={() => bookingStore.removeService(service.serviceId)}>
              <Ionicons name="close-circle" size={24} color={Colors.textTertiary} />
            </TouchableOpacity>
          </View>
        ))}

        <Divider />

        {/* Summary */}
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>{t('booking.total')}</Text>
          <Text style={styles.summaryValue}>
            {(bookingStore.getTotalPrice() / 100).toFixed(2)} €
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>{t('booking.duration')}</Text>
          <Text style={styles.summaryValue}>
            {bookingStore.getTotalDuration()} min
          </Text>
        </View>

        {/* First visit */}
        <View style={styles.firstVisitRow}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => bookingStore.setIsFirstVisit(!bookingStore.isFirstVisit)}
          >
            <View style={[styles.checkboxBox, bookingStore.isFirstVisit && styles.checkboxChecked]}>
              {bookingStore.isFirstVisit && <Ionicons name="checkmark" size={14} color={Colors.surface} />}
            </View>
            <Text style={styles.checkboxLabel}>{t('booking.firstVisit')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={t('booking.selectTime')}
          variant="dark"
          size="lg"
          onPress={() => router.push('/booking/select-time')}
          disabled={bookingStore.selectedServices.length === 0}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  scrollView: { flex: 1 },
  scrollContent: { padding: Spacing.xl },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  serviceInfo: { flex: 1, gap: 4 },
  serviceName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  serviceMeta: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  summaryLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  firstVisitRow: {
    marginTop: Spacing.xl,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  checkboxLabel: {
    fontSize: FontSize.md,
    color: Colors.text,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: 36,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
  },
});
