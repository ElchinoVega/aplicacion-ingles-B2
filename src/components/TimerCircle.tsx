import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { useTimer } from '../hooks/useTimer';

type Props = {
  totalSeconds: number;
  onComplete: () => void;
};

export function TimerCircle({ totalSeconds, onComplete }: Props) {
  const { display } = useTimer(totalSeconds, onComplete);

  return (
    <View style={styles.circle}>
      <Text style={styles.time}>{display}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2.5,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
  },
  time: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.accent,
  },
});
