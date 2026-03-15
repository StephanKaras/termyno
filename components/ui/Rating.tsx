import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Spacing } from '@/lib/constants';

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  showCount?: boolean;
}

export function Rating({ value, count, size = 14, showCount = true }: RatingProps) {
  return (
    <View style={styles.container}>
      <Ionicons name="star" size={size} color="#FBBF24" />
      <Text style={[styles.value, { fontSize: size }]}>{value.toFixed(1)}</Text>
      {showCount && count != null && (
        <Text style={[styles.count, { fontSize: size - 2 }]}>({count.toLocaleString()})</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  value: { fontWeight: FontWeight.semibold, color: Colors.text },
  count: { color: Colors.textSecondary },
});
