import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Button, Rating, Divider, Chip, Badge } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { useBookingStore } from '@/stores/bookingStore';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface Business {
  id: string;
  name: string;
  description: string | null;
  cover_image_url: string | null;
  gallery_urls: string[];
  rating_average: number;
  rating_count: number;
  address_line1: string;
  city: string;
  postal_code: string;
  phone: string | null;
  latitude: number | null;
  longitude: number | null;
}

interface Service {
  id: string;
  name: string;
  description: string | null;
  duration_minutes: number;
  price_cents: number;
  currency: string;
  category_label: string | null;
}

export default function BusinessProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const bookingStore = useBookingStore();

  const [business, setBusiness] = useState<Business | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchBusiness();
      fetchServices();
    }
  }, [id]);

  async function fetchBusiness() {
    const { data } = await supabase
      .from('businesses')
      .select('*')
      .eq('id', id)
      .single();
    if (data) setBusiness(data as unknown as Business);
  }

  async function fetchServices() {
    const { data } = await supabase
      .from('services')
      .select('id, name, description, duration_minutes, price_cents, currency, category_label')
      .eq('business_id', id)
      .eq('is_active', true)
      .order('display_order');
    if (data) setServices(data as unknown as Service[]);
  }

  const categoryLabels = [...new Set(services.map((s) => s.category_label).filter(Boolean))] as string[];
  const filteredServices = selectedCategory
    ? services.filter((s) => s.category_label === selectedCategory)
    : services;

  const selectedServiceIds = bookingStore.selectedServices.map((s) => s.serviceId);
  const totalPrice = bookingStore.getTotalPrice();

  const allImages = business
    ? [business.cover_image_url, ...(business.gallery_urls ?? [])].filter(Boolean)
    : [];

  if (!business) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styles.imageCarousel}>
          {allImages.length > 0 ? (
            <FlatList
              data={allImages}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_, i) => String(i)}
              renderItem={({ item }) => (
                <Image source={{ uri: item! }} style={styles.carouselImage} contentFit="cover" />
              )}
            />
          ) : (
            <View style={[styles.carouselImage, styles.imagePlaceholder]} />
          )}

          {/* Back button overlay */}
          <SafeAreaView style={styles.overlayHeader} edges={['top']}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.overlayButton}
            >
              <Ionicons name="arrow-back" size={22} color={Colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.overlayButton}>
              <Ionicons name="share-outline" size={22} color={Colors.text} />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Business Info */}
        <View style={styles.infoSection}>
          <Text style={styles.businessName}>{business.name}</Text>
          <View style={styles.ratingRow}>
            <Rating value={business.rating_average} count={business.rating_count} size={14} />
          </View>
          <Text style={styles.address}>
            {business.address_line1}, {business.postal_code} {business.city}
          </Text>
          {business.description && (
            <Text style={styles.description}>{business.description}</Text>
          )}
        </View>

        <Divider />

        {/* Service Categories */}
        {categoryLabels.length > 0 && (
          <FlatList
            data={[null, ...categoryLabels]}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipList}
            keyExtractor={(item) => item ?? 'all'}
            renderItem={({ item }) => (
              <Chip
                label={item ?? t('common.all')}
                selected={selectedCategory === item}
                onPress={() => setSelectedCategory(item)}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ width: Spacing.sm }} />}
          />
        )}

        {/* Services list */}
        <View style={styles.servicesSection}>
          {filteredServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <TouchableOpacity
                key={service.id}
                style={styles.serviceItem}
                activeOpacity={0.7}
                onPress={() => {
                  if (isSelected) {
                    bookingStore.removeService(service.id);
                  } else {
                    bookingStore.setBusinessId(id!);
                    bookingStore.addService({
                      serviceId: service.id,
                      name: service.name,
                      durationMinutes: service.duration_minutes,
                      priceCents: service.price_cents,
                    });
                  }
                }}
              >
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  {service.description && (
                    <Text style={styles.serviceDesc} numberOfLines={2}>
                      {service.description}
                    </Text>
                  )}
                  <Text style={styles.serviceMeta}>
                    {service.duration_minutes} min · {(service.price_cents / 100).toFixed(2)} €
                  </Text>
                </View>
                <View style={[styles.serviceCheck, isSelected && styles.serviceCheckSelected]}>
                  {isSelected && <Ionicons name="checkmark" size={16} color={Colors.surface} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Spacer for bottom CTA */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom CTA */}
      {bookingStore.selectedServices.length > 0 && (
        <View style={styles.bottomCta}>
          <Button
            title={`${t('business.bookNow')} · ${(totalPrice / 100).toFixed(2)} €`}
            variant="dark"
            size="lg"
            onPress={() => router.push('/booking')}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  safeArea: { flex: 1, backgroundColor: Colors.background },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { fontSize: FontSize.md, color: Colors.textSecondary },
  scrollView: { flex: 1 },
  imageCarousel: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 0.65,
    backgroundColor: Colors.skeleton,
  },
  carouselImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 0.65,
  },
  imagePlaceholder: {
    backgroundColor: Colors.skeleton,
  },
  overlayHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
  },
  overlayButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoSection: {
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  businessName: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  address: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginTop: Spacing.sm,
  },
  chipList: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  servicesSection: {
    paddingHorizontal: Spacing.xl,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  serviceInfo: {
    flex: 1,
    gap: 4,
  },
  serviceName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  serviceDesc: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  serviceMeta: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  serviceCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceCheckSelected: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  bottomCta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: 36,
    backgroundColor: Colors.surface,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
  },
});
