import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Rating } from '@/components/ui';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';

const CARD_WIDTH = Dimensions.get('window').width * 0.58;

interface BusinessItem {
  id: string;
  name: string;
  cover_image_url: string | null;
  rating_average: number;
  rating_count: number;
  city: string;
  category_name: string;
  address_line1?: string;
}

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const [recommended, setRecommended] = useState<BusinessItem[]>([]);
  const [newBusinesses, setNewBusinesses] = useState<BusinessItem[]>([]);

  useEffect(() => {
    fetchBusinesses();
  }, []);

  async function fetchBusinesses() {
    const { data } = await supabase
      .from('businesses')
      .select('id, name, cover_image_url, rating_average, rating_count, city, address_line1')
      .eq('is_active', true)
      .order('rating_average', { ascending: false })
      .limit(10);

    if (data) {
      const items: BusinessItem[] = data.map((b: any) => ({
        id: b.id,
        name: b.name,
        cover_image_url: b.cover_image_url,
        rating_average: b.rating_average ?? 0,
        rating_count: b.rating_count ?? 0,
        city: b.city ?? '',
        address_line1: b.address_line1 ?? '',
        category_name: '',
      }));
      setRecommended(items.slice(0, 5));
      setNewBusinesses(items.slice(5));
    }
  }

  const renderBusinessCard = ({ item }: { item: BusinessItem }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push(`/business/${item.id}`)}
    >
      <View style={styles.cardImageContainer}>
        {item.cover_image_url ? (
          <Image
            source={{ uri: item.cover_image_url }}
            style={styles.cardImage}
            contentFit="cover"
          />
        ) : (
          <View style={[styles.cardImage, styles.cardImagePlaceholder]} />
        )}
      </View>
      <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
      <View style={styles.cardRatingRow}>
        <Ionicons name="star" size={14} color="#FBBF24" />
        <Text style={styles.cardRatingValue}>
          {item.rating_average > 0 ? item.rating_average.toFixed(1) : '—'}
        </Text>
        {item.rating_count > 0 && (
          <Text style={styles.cardRatingCount}>({item.rating_count.toLocaleString()})</Text>
        )}
      </View>
      {(item.address_line1 || item.city) ? (
        <Text style={styles.cardAddress} numberOfLines={1}>
          {item.address_line1 ? `${item.address_line1}, ${item.city}` : item.city}
        </Text>
      ) : null}
      {item.category_name ? (
        <Text style={styles.cardCategory}>{item.category_name}</Text>
      ) : null}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: "For You" + Search icon */}
        <View style={styles.header}>
          <Text style={styles.title}>For You</Text>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => router.push('/(consumer)/(search)')}
            activeOpacity={0.7}
          >
            <Ionicons name="search-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
        </View>

        {/* Recommended */}
        <Text style={styles.sectionTitle}>{t('home.recommended')}</Text>
        <FlatList
          data={recommended}
          renderItem={renderBusinessCard}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ width: Spacing.md }} />}
        />

        {/* New to Termyno */}
        <Text style={styles.sectionTitle}>{t('home.newToTermyno')}</Text>
        <FlatList
          data={newBusinesses}
          renderItem={renderBusinessCard}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ width: Spacing.md }} />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  container: { flex: 1 },
  scrollContent: { paddingBottom: Spacing['4xl'] },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
    marginTop: Spacing['2xl'],
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
  },
  card: {
    width: CARD_WIDTH,
  },
  cardImageContainer: {
    width: '100%',
    height: CARD_WIDTH * 0.7,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardImagePlaceholder: {
    backgroundColor: Colors.skeleton,
  },
  cardName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: 2,
  },
  cardRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  cardRatingValue: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  cardRatingCount: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  cardAddress: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  cardCategory: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
});
