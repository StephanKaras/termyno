import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Divider } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing, Radius, Shadow } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';

interface BookingDetail {
  id: string;
  business_id: string;
  business_name: string;
  start_time: string;
  end_time: string;
  total_price_cents: number;
  total_duration_minutes: number;
  status: string;
  notes: string | null;
  services: { name: string; price_cents: number; duration_minutes: number }[];
}

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchBooking();
  }, [id]);

  async function fetchBooking() {
    const { data } = await supabase
      .from('bookings')
      .select('*, businesses(name), booking_services(service_id, price_cents, duration_minutes, services(name))')
      .eq('id', id)
      .single();

    if (data) {
      const d = data as any;
      setBooking({
        id: d.id,
        business_id: d.business_id,
        business_name: d.businesses?.name ?? '',
        start_time: d.start_time,
        end_time: d.end_time,
        total_price_cents: d.total_price_cents,
        total_duration_minutes: d.total_duration_minutes,
        status: d.status,
        notes: d.notes,
        services: (d.booking_services ?? []).map((bs: any) => ({
          name: bs.services?.name ?? 'Service',
          price_cents: bs.price_cents,
          duration_minutes: bs.duration_minutes,
        })),
      });
    }
    setLoading(false);
  }

  async function handleCancel() {
    if (!booking || !session?.user?.id) return;
    Alert.alert('Cancel Booking', 'Are you sure you want to cancel this booking?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          await supabase
            .from('bookings')
            .update({
              status: 'cancelled',
              cancelled_by: 'customer',
              cancelled_at: new Date().toISOString(),
            })
            .eq('id', booking.id);
          fetchBooking();
        },
      },
    ]);
  }

  if (loading || !booking) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: Colors.textSecondary }}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const startDate = new Date(booking.start_time);
  const statusColors: Record<string, string> = {
    confirmed: Colors.success,
    pending: Colors.warning,
    completed: Colors.primary,
    cancelled: Colors.error,
    no_show: Colors.textTertiary,
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>

        <Text style={styles.title}>Booking Details</Text>

        {/* Status badge */}
        <View style={[styles.statusBadge, { backgroundColor: (statusColors[booking.status] ?? Colors.textTertiary) + '20' }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColors[booking.status] ?? Colors.textTertiary }]} />
          <Text style={[styles.statusText, { color: statusColors[booking.status] ?? Colors.textTertiary }]}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </Text>
        </View>

        {/* Business info */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.businessRow}
            onPress={() => router.push(`/business/${booking.business_id}`)}
          >
            <Ionicons name="storefront-outline" size={22} color={Colors.text} />
            <Text style={styles.businessName}>{booking.business_name}</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Date & Time */}
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.infoText}>
              {startDate.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </Text>
          </View>
          <View style={styles.cardDivider} />
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.infoText}>
              {startDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} · {booking.total_duration_minutes} min
            </Text>
          </View>
        </View>

        {/* Services */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Services</Text>
          {booking.services.map((s, i) => (
            <View key={i} style={styles.serviceRow}>
              <Text style={styles.serviceName}>{s.name}</Text>
              <Text style={styles.servicePrice}>{(s.price_cents / 100).toFixed(2)} €</Text>
            </View>
          ))}
          <View style={styles.cardDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{(booking.total_price_cents / 100).toFixed(2)} €</Text>
          </View>
        </View>

        {/* Notes */}
        {booking.notes && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Notes</Text>
            <Text style={styles.notesText}>{booking.notes}</Text>
          </View>
        )}

        {/* Actions */}
        {(booking.status === 'confirmed' || booking.status === 'pending') && (
          <View style={styles.actions}>
            <Button title="Cancel Booking" variant="outline" size="lg" onPress={handleCancel} />
          </View>
        )}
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
    marginBottom: Spacing.lg,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    gap: Spacing.sm,
    marginBottom: Spacing['2xl'],
  },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    ...Shadow.sm,
  },
  businessRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  businessName: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  infoText: { fontSize: FontSize.md, color: Colors.text },
  cardDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  sectionLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  serviceName: { fontSize: FontSize.md, color: Colors.text },
  servicePrice: { fontSize: FontSize.md, color: Colors.text, fontWeight: FontWeight.medium },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text },
  totalValue: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text },
  notesText: { fontSize: FontSize.md, color: Colors.textSecondary, lineHeight: 22 },
  actions: { marginTop: Spacing.lg },
});
