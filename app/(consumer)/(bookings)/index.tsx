import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Spacing, Radius, Shadow } from '@/lib/constants';
import { useBookings } from '@/hooks/useBookings';

type Tab = 'upcoming' | 'past';

export default function BookingsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('upcoming');
  const { data: bookings, loading } = useBookings(activeTab);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>{t('bookings.title')}</Text>

        {/* Tab bar */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
              {t('bookings.upcoming')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'past' && styles.activeTab]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
              {t('bookings.past')}
            </Text>
          </TouchableOpacity>
        </View>

        {bookings.length === 0 && !loading ? (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>
              {activeTab === 'upcoming' ? t('bookings.noUpcoming') : t('bookings.noPast')}
            </Text>
          </View>
        ) : (
          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
            renderItem={({ item }) => {
              const date = new Date(item.start_time);
              const statusColor =
                item.status === 'confirmed' ? Colors.success :
                item.status === 'cancelled' ? Colors.error :
                item.status === 'completed' ? Colors.primary : Colors.warning;
              return (
                <TouchableOpacity
                  style={styles.bookingCard}
                  activeOpacity={0.7}
                  onPress={() => router.push(`/(consumer)/(bookings)/${item.id}`)}
                >
                  <View style={styles.bookingHeader}>
                    <Text style={styles.bookingBusiness}>{(item as any).business_name}</Text>
                    <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                  </View>
                  <Text style={styles.bookingDate}>
                    {date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}
                    {' · '}
                    {date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                  <Text style={styles.bookingMeta}>
                    {item.total_duration_minutes} min · {((item.total_price_cents ?? 0) / 100).toFixed(2)} €
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, paddingHorizontal: Spacing.xl },
  title: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: Spacing.xl,
  },
  tab: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.text,
  },
  tabText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },
  activeTabText: {
    color: Colors.text,
    fontWeight: FontWeight.semibold,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    marginTop: Spacing.lg,
    fontSize: FontSize.md,
    color: Colors.textTertiary,
  },
  bookingCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.md,
    ...Shadow.sm,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  bookingBusiness: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  bookingDate: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  bookingMeta: {
    fontSize: FontSize.sm,
    color: Colors.textTertiary,
  },
});
