import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { COLORS } from '../constants/colors';

export type ToastRef = {
  show: (message: string) => void;
};

export const Toast = forwardRef<ToastRef>((_, ref) => {
  const translateY = useRef(new Animated.Value(100)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const messageRef = useRef('');
  const [message, setMessage] = React.useState('');

  useImperativeHandle(ref, () => ({
    show: (msg: string) => {
      messageRef.current = msg;
      setMessage(msg);
      Animated.sequence([
        Animated.parallel([
          Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]),
        Animated.delay(2400),
        Animated.parallel([
          Animated.timing(translateY, { toValue: 100, duration: 300, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
      ]).start();
    },
  }));

  return (
    <Animated.View
      style={[styles.toast, { transform: [{ translateY }], opacity, pointerEvents: 'none' }]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
});

Toast.displayName = 'Toast';

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 90,
    left: 20,
    right: 20,
    backgroundColor: COLORS.ink,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
    zIndex: 999,
    elevation: 10,
  },
  text: {
    color: COLORS.card,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
