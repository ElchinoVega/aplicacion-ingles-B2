import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from '../src/constants/colors';
import { useAppStore } from '../src/store/useAppStore';
import { StreakBadge } from '../src/components/StreakBadge';

function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>
        <Text style={styles.titleNormal}>English</Text>
        <Text style={styles.titleAccent}>Coach</Text>
      </Text>
      <StreakBadge />
    </View>
  );
}

export default function RootLayout() {
  const checkAndResetStreak = useAppStore((s) => s.checkAndResetStreak);

  useEffect(() => {
    checkAndResetStreak();
  }, []);

  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ header: () => <AppHeader /> }}
        />
        <Stack.Screen
          name="exercise"
          options={{ headerShown: false }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.ink,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 12,
  },
  title: {
    fontSize: 22,
  },
  titleNormal: {
    color: COLORS.card,
    fontWeight: '700',
  },
  titleAccent: {
    color: COLORS.accent,
    fontWeight: '700',
  },
});
