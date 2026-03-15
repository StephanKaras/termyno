import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@/lib/constants';

interface DividerProps {
  marginVertical?: number;
}

export function Divider({ marginVertical = Spacing.lg }: DividerProps) {
  return <View style={[styles.divider, { marginVertical }]} />;
}

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
});
