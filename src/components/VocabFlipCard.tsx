import React, { useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { VocabItem } from '../constants/vocab';

type Props = {
  item: VocabItem;
  onReset?: () => void;
};

export function VocabFlipCard({ item, onReset }: Props) {
  const [flipped, setFlipped] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  const frontInterpolate = anim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = anim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const flip = () => {
    const toValue = flipped ? 0 : 180;
    Animated.spring(anim, { toValue, useNativeDriver: true, friction: 8 }).start();
    setFlipped(!flipped);
  };

  React.useEffect(() => {
    anim.setValue(0);
    setFlipped(false);
  }, [item.word]);

  return (
    <TouchableWithoutFeedback onPress={flip}>
      <View style={styles.container}>
        <Animated.View
          style={[styles.card, styles.front, { transform: [{ rotateY: frontInterpolate }] }]}
        >
          <Text style={styles.wordText}>{item.word}</Text>
          <Text style={styles.hintText}>Toca para ver traducción</Text>
        </Animated.View>
        <Animated.View
          style={[styles.card, styles.back, { transform: [{ rotateY: backInterpolate }] }]}
        >
          <Text style={styles.trText}>{item.tr}</Text>
          <Text style={styles.exText}>"{item.ex}"</Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220,
    position: 'relative',
  },
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backfaceVisibility: 'hidden',
    position: 'absolute',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  front: {
    backgroundColor: COLORS.accent2,
  },
  back: {
    backgroundColor: COLORS.cream,
  },
  wordText: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.card,
    textAlign: 'center',
    marginBottom: 12,
  },
  hintText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  trText: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.accent2,
    textAlign: 'center',
    marginBottom: 12,
  },
  exText: {
    fontSize: 13,
    fontStyle: 'italic',
    color: COLORS.muted,
    textAlign: 'center',
  },
});
