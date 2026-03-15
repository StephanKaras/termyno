import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '@/lib/constants';
import { useBookingStore } from '@/stores/bookingStore';

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30',
];

function getNext14Days(): Date[] {
  const days: Date[] = [];
  const now = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function SelectTimeScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const bookingStore = useBookingStore();
  const days = useMemo(() => getNext14Days(), []);
  const [selectedDay, setSelectedDay] = useState<Date>(days[0]);
  const locale = i18n.language === 'de' ? 'de-DE' : i18n.language === 'tr' ? 'tr-TR' : i18n.language === 'ar' ? 'ar-SA' : 'en-US';

  const dayStr = selectedDay.toLocaleDateString(locale, { weekday: 'short' });
  const dateStr = selectedDay.toLocaleDateString(locale, { day: 'numeric', month: 'short' });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        title={t('booking.selectTime')}
        onBack={() => router.back()}
      />

      {/* Date strip */}
      <FlatList
        data={days}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dateStrip}
        keyExtractor={(item) => item.toISOString()}
        renderItem={({ item }) => {
          const isSelected = item.toDateString() === selectedDay.toDateString();
          const isToday = item.toDateString() === new Date().toDateString();
          return (
            <TouchableOpacity
              style={[styles.dateItem, isSelected && styles.dateItemSelected]}
              onPress={() => setSelectedDay(item)}
            >
              <Text style={[styles.dateDayName, isSelected && styles.dateTextSelected]}>
                {isToday ? t('common.today') : item.toLocaleDateString(locale, { weekday: 'short' })}
              </Text>
              <Text style={[styles.dateNumber, isSelected && styles.dateTextSelected]}>
                {item.getDate()}
              </Text>
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
      />

      {/* Time slots */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.timeGrid}>
        {TIME_SLOTS.map((slot) => {
          const isSelected = bookingStore.time === slot &&
            bookingStore.date === selectedDay.toISOString().split('T')[0];
          return (
            <TouchableOpacity
              key={slot}
              style={[styles.timeSlot, isSelected && styles.timeSlotSelected]}
              onPress={() => {
                bookingStore.setDate(selectedDay.toISOString().split('T')[0]);
                bookingStore.setTime(slot);
              }}
            >
              <Text style={[styles.timeText, isSelected && styles.timeTextSelected]}>
                {slot}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={t('booking.reviewBooking')}
          variant="dark"
          size="lg"
          onPress={() => router.push('/booking/review')}
          disabled={!bookingStore.date || !bookingStore.time}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  dateStrip: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  dateItem: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    minWidth: 52,
  },
  dateItemSelected: {
    backgroundColor: Colors.text,
  },
  dateDayName: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
    marginBottom: 4,
  },
  dateNumber: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  dateTextSelected: {
    color: Colors.surface,
  },
  scrollView: { flex: 1 },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  timeSlot: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    minWidth: 80,
    alignItems: 'center',
  },
  timeSlotSelected: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  timeText: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },
  timeTextSelected: {
    color: Colors.surface,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: 36,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
  },
});
