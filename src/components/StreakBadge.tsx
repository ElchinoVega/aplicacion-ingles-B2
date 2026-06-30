import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';
import { useAppStore } from '../store/useAppStore';

export function StreakBadge() {
  const streak = useAppStore((s) => s.streak);

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>🔥 {streak} días</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: COLORS.accent,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  text: {
    color: COLORS.card,
    fontSize: 13,
    fontWeight: '600',
  },
});
