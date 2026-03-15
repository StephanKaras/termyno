import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';
import { useMerchantStore } from '@/stores/merchantStore';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/database';

type Business = Database['public']['Tables']['businesses']['Row'];

export default function MerchantDashboardScreen() {
  const { t } = useTranslation();
  const profile = useAuthStore((s) => s.profile);
  const currentBusiness = useMerchantStore((s) => s.currentBusiness);
  const setCurrentBusiness = useMerchantStore((s) => s.setCurrentBusiness);
  const [todayBookings, setTodayBookings] = useState(0);
  const [weekRevenue, setWeekRevenue] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (profile?.id) fetchMerchantData();
  }, [profile?.id]);

  async function fetchMerchantData() {
    // 1. Fetch business owned by this user
    const { data: biz } = await supabase
      .from('businesses')
      .select('*')
      .eq('owner_id', profile!.id)
      .single();

    if (biz) {
      const business = biz as unknown as Business;
      setCurrentBusiness(business as any);

      // 2. Count today's bookings
      const today = new Date().toISOString().split('T')[0];
      const { count } = await supabase
        .from('bookings')
        .select('id', { count: 'exact', head: true })
        .eq('business_id', business.id)
        .gte('start_time', `${today}T00:00:00`)
        .lt('start_time', `${today}T23:59:59`);

      setTodayBookings(count ?? 0);

      // 3. Week revenue (simple sum)
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const { data: revenueData } = await supabase
        .from('bookings')
        .select('total_price_cents')
        .eq('business_id', business.id)
        .eq('status', 'completed')
        .gte('start_time', weekAgo.toISOString());

      const total = (revenueData ?? []).reduce((sum: number, b: any) => sum + (b.total_price_cents ?? 0), 0);
      setWeekRevenue(total);
    }
  }

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMerchantData();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.greeting}>
          {t('merchant.greeting', { name: profile?.first_name ?? '' })}
        </Text>
        <Text style={styles.businessName}>{currentBusiness?.name ?? ''}</Text>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>{todayBookings}</Text>
            <Text style={styles.statLabel}>{t('merchant.todayBookings')}</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>
              {(weekRevenue / 100).toFixed(0)} €
            </Text>
            <Text style={styles.statLabel}>{t('merchant.weekRevenue')}</Text>
          </Card>
        </View>

        {/* Upcoming bookings section */}
        <Text style={styles.sectionTitle}>{t('merchant.upcomingToday')}</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>{t('merchant.noBookingsToday')}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl },
  greeting: {
    fontSize: FontSize.lg,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  businessName: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing['2xl'],
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing['2xl'],
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.xl,
  },
  statNumber: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  emptyState: {
    padding: Spacing['2xl'],
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.textTertiary,
  },
});
