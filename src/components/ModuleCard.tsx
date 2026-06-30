import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { COLORS } from '../constants/colors';

type Module = {
  id: string;
  icon: string;
  name: string;
  meta: string;
};

type Props = {
  module: Module;
  isCompleted: boolean;
  onPress: () => void;
};

export function ModuleCard({ module, isCompleted, onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, friction: 6 }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 6 }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={isCompleted ? undefined : onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
    >
      <Animated.View
        style={[
          styles.card,
          isCompleted ? styles.cardCompleted : styles.cardPending,
          { transform: [{ scale }] },
        ]}
      >
        <Text style={styles.icon}>{module.icon}</Text>
        <Text style={styles.name}>{module.name}</Text>
        <Text style={styles.meta}>{module.meta}</Text>
        {isCompleted && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedText}>✅ Completado</Text>
          </View>
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    padding: 16,
    borderRadius: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: 130,
    justifyContent: 'center',
  },
  cardPending: {
    backgroundColor: '#fff5f0',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.accent,
  },
  cardCompleted: {
    backgroundColor: COLORS.successBg,
    borderWidth: 1.5,
    borderColor: COLORS.success,
  },
  icon: {
    fontSize: 30,
    marginBottom: 6,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
    color: COLORS.muted,
  },
  completedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.successBg,
    borderRadius: 8,
    padding: 2,
  },
  completedText: {
    fontSize: 11,
    color: COLORS.success,
    fontWeight: '600',
  },
});
