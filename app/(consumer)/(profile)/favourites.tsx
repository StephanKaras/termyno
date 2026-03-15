import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface FavBusiness {
  id: string;
  business_id: string;
  name: string;
  cover_image_url: string | null;
  rating_average: number;
  rating_count: number;
  city: string;
  address_line1: string;
}

export default function FavouritesScreen() {
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const [favourites, setFavourites] = useState<FavBusiness[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.id) fetchFavourites();
    else setLoading(false);
  }, [session?.user?.id]);

  async function fetchFavourites() {
    const { data } = await supabase
      .from('favourites')
      .select('id, business_id, businesses(name, cover_image_url, rating_average, rating_count, city, address_line1)')
      .eq('user_id', session!.user.id)
      .order('created_at', { ascending: false });

    const mapped = (data ?? []).map((f: any) => ({
      id: f.id,
      business_id: f.business_id,
      name: f.businesses?.name ?? '',
      cover_image_url: f.businesses?.cover_image_url,
      rating_average: f.businesses?.rating_average ?? 0,
      rating_count: f.businesses?.rating_count ?? 0,
      city: f.businesses?.city ?? '',
      address_line1: f.businesses?.address_line1 ?? '',
    }));
    setFavourites(mapped);
    setLoading(false);
  }

  async function removeFavourite(businessId: string) {
    if (!session?.user?.id) return;
    await supabase
      .from('favourites')
      .delete()
      .eq('user_id', session.user.id)
      .eq('business_id', businessId);
    setFavourites((prev) => prev.filter((f) => f.business_id !== businessId));
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Favourites</Text>

      {favourites.length === 0 && !loading ? (
        <View style={styles.emptyState}>
          <Ionicons name="heart-outline" size={48} color={Colors.textTertiary} />
          <Text style={styles.emptyText}>No favourites yet</Text>
        </View>
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => router.push(`/business/${item.business_id}`)}
            >
              <View style={styles.imageContainer}>
                {item.cover_image_url ? (
                  <Image source={{ uri: item.cover_image_url }} style={styles.image} contentFit="cover" />
                ) : (
                  <View style={[styles.image, styles.imagePlaceholder]} />
                )}
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color="#FBBF24" />
                  <Text style={styles.ratingText}>{item.rating_average.toFixed(1)}</Text>
                  <Text style={styles.ratingCount}>({item.rating_count})</Text>
                </View>
                <Text style={styles.cardAddress} numberOfLines={1}>
                  {item.address_line1}, {item.city}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.heartButton}
                onPress={() => removeFavourite(item.business_id)}
              >
                <Ionicons name="heart" size={22} color={Colors.error} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  headerRow: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.md },
  title: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  list: { paddingHorizontal: Spacing.xl },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    gap: Spacing.lg,
  },
  imageContainer: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  imagePlaceholder: { backgroundColor: Colors.skeleton },
  cardInfo: { flex: 1, gap: 2 },
  cardName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.text },
  ratingCount: { fontSize: FontSize.sm, color: Colors.textSecondary },
  cardAddress: { fontSize: FontSize.sm, color: Colors.textSecondary },
  heartButton: { padding: Spacing.sm },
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
});
