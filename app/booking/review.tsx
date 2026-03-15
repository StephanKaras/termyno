import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Divider } from '@/components/ui';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '@/lib/constants';
import { useBookingStore } from '@/stores/bookingStore';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';

export default function ReviewBookingScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const bookingStore = useBookingStore();
  const session = useAuthStore((s) => s.session);
  const [notes, setNotes] = useState(bookingStore.notes ?? '');
  const [loading, setLoading] = useState(false);
  const locale = i18n.language === 'de' ? 'de-DE' : i18n.language === 'tr' ? 'tr-TR' : i18n.language === 'ar' ? 'ar-SA' : 'en-US';

  const dateDisplay = bookingStore.date
    ? new Date(bookingStore.date).toLocaleDateString(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : '';

  async function handleConfirm() {
    if (!session?.user?.id || !bookingStore.businessId || !bookingStore.date || !bookingStore.time) return;
    setLoading(true);

    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        business_id: bookingStore.businessId,
        customer_id: session.user.id,
        staff_id: bookingStore.staffId,
        start_time: `${bookingStore.date}T${bookingStore.time}:00`,
        end_time: (() => {
          const start = new Date(`${bookingStore.date}T${bookingStore.time}:00`);
          start.setMinutes(start.getMinutes() + bookingStore.getTotalDuration());
          return start.toISOString();
        })(),
        total_price_cents: bookingStore.getTotalPrice(),
        total_duration_minutes: bookingStore.getTotalDuration(),
        notes: notes || null,
        is_first_visit: bookingStore.isFirstVisit ?? false,
        status: 'confirmed',
      })
      .select()
      .single();

    if (booking && !error) {
      const bookingRow = booking as { id: string };
      await supabase.from('booking_services').insert(
        bookingStore.selectedServices.map((s) => ({
          booking_id: bookingRow.id,
          service_id: s.serviceId,
          price_cents: s.priceCents,
          duration_minutes: s.durationMinutes,
        }))
      );

      router.replace('/booking/confirmed');
    }

    setLoading(false);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        title={t('booking.reviewBooking')}
        onBack={() => router.back()}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Date + Time */}
        <View style={styles.section}>
          <Text style={styles.label}>{t('booking.dateTime')}</Text>
          <Text style={styles.value}>
            {dateDisplay} · {bookingStore.time}
          </Text>
        </View>

        <Divider />

        {/* Services */}
        <View style={styles.section}>
          <Text style={styles.label}>{t('booking.services')}</Text>
          {bookingStore.selectedServices.map((s) => (
            <View key={s.serviceId} style={styles.serviceRow}>
              <Text style={styles.serviceName}>{s.name}</Text>
              <Text style={styles.servicePrice}>
                {(s.priceCents / 100).toFixed(2)} €
              </Text>
            </View>
          ))}
        </View>

        <Divider />

        {/* Total */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>{t('booking.total')}</Text>
          <Text style={styles.totalValue}>
            {(bookingStore.getTotalPrice() / 100).toFixed(2)} €
          </Text>
        </View>

        <Divider />

        {/* Notes */}
        <View style={styles.section}>
          <Text style={styles.label}>{t('booking.notes')}</Text>
          <TextInput
            style={styles.notesInput}
            placeholder={t('booking.notesPlaceholder')}
            placeholderTextColor={Colors.textTertiary}
            value={notes}
            onChangeText={setNotes}
            multiline
            maxLength={500}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={t('booking.confirm')}
          variant="dark"
          size="lg"
          onPress={handleConfirm}
          loading={loading}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  scrollView: { flex: 1 },
  scrollContent: { padding: Spacing.xl },
  section: { paddingVertical: Spacing.lg, gap: Spacing.sm },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },
  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  serviceName: {
    fontSize: FontSize.md,
    color: Colors.text,
  },
  servicePrice: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.lg,
  },
  totalLabel: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  totalValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    fontSize: FontSize.md,
    color: Colors.text,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: 36,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
  },
});
