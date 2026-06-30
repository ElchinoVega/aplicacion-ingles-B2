import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';
import { useAppStore } from '../store/useAppStore';

const MAX_XP = 2000;

function getLevel(xp: number): string {
  if (xp >= MAX_XP) return '🎉 B1 ALCANZADO';
  if (xp >= 1600) return 'B1 Intermediate';
  if (xp >= 1000) return 'A2+ Pre-Intermediate';
  if (xp >= 400) return 'A2 Elementary';
  return 'A1 Beginner';
}

export function XPProgressBar() {
  const xp = useAppStore((s) => s.xp);
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ratio = Math.min(xp / MAX_XP, 1);
    Animated.spring(widthAnim, {
      toValue: ratio,
      useNativeDriver: false,
      friction: 6,
    }).start();
  }, [xp]);

  return (
    <View style={styles.container}>
      <View style={styles.labels}>
        <Text style={styles.labelText}>A1</Text>
        <Text style={styles.labelText}>A2</Text>
        <Text style={styles.labelText}>B1 ★</Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: widthAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        >
          <LinearGradient
            colors={[COLORS.accent2, COLORS.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.level}>{getLevel(xp)}</Text>
        <Text style={styles.xpText}>{xp} / {MAX_XP} XP</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  labelText: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '600',
  },
  track: {
    height: 10,
    backgroundColor: COLORS.cream,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
    overflow: 'hidden',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  level: {
    fontSize: 13,
    color: COLORS.accent2,
    fontWeight: '700',
  },
  xpText: {
    fontSize: 12,
    color: COLORS.muted,
  },
});
