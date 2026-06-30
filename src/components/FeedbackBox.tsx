import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';

type Props = {
  visible: boolean;
  isCorrect: boolean;
  explanation?: string;
};

export function FeedbackBox({ visible, isCorrect, explanation }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    } else {
      opacity.setValue(0);
      translateY.setValue(20);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.box,
        isCorrect ? styles.correct : styles.wrong,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <Text style={[styles.title, { color: isCorrect ? COLORS.success : COLORS.error }]}>
        {isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}
      </Text>
      {explanation ? <Text style={styles.explanation}>{explanation}</Text> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
  },
  correct: {
    backgroundColor: COLORS.successBg,
    borderColor: COLORS.success,
  },
  wrong: {
    backgroundColor: COLORS.errorBg,
    borderColor: COLORS.error,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  explanation: {
    fontSize: 13,
    color: COLORS.ink,
    lineHeight: 18,
  },
});
