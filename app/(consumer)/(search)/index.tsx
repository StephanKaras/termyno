import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Spacing, Radius, Shadow } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { useSearchStore } from '@/stores/searchStore';
import { useBusinesses } from '@/hooks/useBusinesses';

interface Category {
  id: string;
  slug: string;
  name_i18n: Record<string, string>;
  icon: string;
}

export default function SearchScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { query, setQuery, categoryFilter, setCategoryFilter } = useSearchStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const { data: businesses, loading: businessesLoading } = useBusinesses({
    categoryId: categoryFilter,
    query: query,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    const { data } = await supabase
      .from('merchant_categories')
      .select('id, slug, name_i18n, icon')
      .eq('is_active', true)
      .order('display_order');
    if (data) setCategories(data as unknown as Category[]);
  }

  const locale = i18n.language;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Search bar — matching Fresha's style */}
        <View style={styles.searchBarContainer}>
          <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
            <Ionicons name="search" size={20} color={Colors.text} />
            <View style={styles.searchTextContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="All treatments"
                placeholderTextColor={Colors.text}
                value={query}
                onChangeText={setQuery}
                returnKeyType="search"
              />
              <Text style={styles.searchSubtext}>Map area</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listToggle}>
            <Ionicons name="list-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          <TouchableOpacity style={styles.filterIconChip}>
            <Ionicons name="options-outline" size={20} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterChipText}>Sort</Text>
            <Ionicons name="chevron-down" size={16} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterChipText}>Price</Text>
            <Ionicons name="chevron-down" size={16} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterChip}>
            <Ionicons name="checkmark-circle-outline" size={16} color={Colors.text} />
            <Text style={styles.filterChipText}>Only verified</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Category chips */}
        {categories.length > 0 && (
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipList}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const isSelected = categoryFilter === item.id;
              return (
                <TouchableOpacity
                  style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}
                  onPress={() => setCategoryFilter(isSelected ? null : item.id)}
                >
                  <Text style={[styles.categoryChipText, isSelected && styles.categoryChipTextSelected]}>
                    {(item.name_i18n as any)[locale] ?? (item.name_i18n as any).en ?? item.slug}
                  </Text>
                </TouchableOpacity>
              );
            }}
            ItemSeparatorComponent={() => <View style={{ width: Spacing.sm }} />}
          />
        )}

        {/* Venue count */}
        <Text style={styles.venueCount}>{businesses.length} venues nearby</Text>

        {businesses.length === 0 && !businessesLoading ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>{t('search.placeholder')}</Text>
          </View>
        ) : (
          <FlatList
            data={businesses}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: Spacing.xl, paddingBottom: 100 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.resultCard}
                activeOpacity={0.7}
                onPress={() => router.push(`/business/${item.id}`)}
              >
                <View style={styles.resultImageContainer}>
                  {item.cover_image_url ? (
                    <Image source={{ uri: item.cover_image_url }} style={styles.resultImage} contentFit="cover" />
                  ) : (
                    <View style={[styles.resultImage, { backgroundColor: Colors.skeleton }]} />
                  )}
                </View>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName} numberOfLines={1}>{item.name}</Text>
                  <View style={styles.resultRatingRow}>
                    <Ionicons name="star" size={13} color="#FBBF24" />
                    <Text style={styles.resultRating}>
                      {(item.rating_average ?? 0) > 0 ? Number(item.rating_average).toFixed(1) : '—'}
                    </Text>
                    {(item.rating_count ?? 0) > 0 && (
                      <Text style={styles.resultCount}>({item.rating_count})</Text>
                    )}
                  </View>
                  <Text style={styles.resultAddress} numberOfLines={1}>
                    {item.address_line1}{item.city ? `, ${item.city}` : ''}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.surface },
  container: { flex: 1 },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    height: 52,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
    ...Shadow.sm,
  },
  searchTextContainer: {
    flex: 1,
  },
  searchInput: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    padding: 0,
    height: 22,
  },
  searchSubtext: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  listToggle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterRow: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  filterIconChip: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingHorizontal: Spacing.lg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  filterChipText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  chipList: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  categoryChip: {
    height: 36,
    paddingHorizontal: Spacing.lg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryChipSelected: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  categoryChipText: {
    fontSize: FontSize.sm,
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },
  categoryChipTextSelected: {
    color: Colors.surface,
  },
  venueCount: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingVertical: Spacing.md,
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
  resultCard: {
    flexDirection: 'row',
    paddingVertical: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    gap: Spacing.lg,
  },
  resultImageContainer: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  resultImage: { width: 72, height: 72 },
  resultInfo: { flex: 1, justifyContent: 'center', gap: 2 },
  resultName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  resultRatingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  resultRating: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.text },
  resultCount: { fontSize: FontSize.sm, color: Colors.textSecondary },
  resultAddress: { fontSize: FontSize.sm, color: Colors.textSecondary },
});
