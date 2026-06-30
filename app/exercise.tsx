import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../src/constants/colors';
import { EXERCISES_BY_MODULE } from '../src/constants/exercises';
import { useAppStore } from '../src/store/useAppStore';
import { ExerciseEngine } from '../src/components/ExerciseEngine';
import { TimerCircle } from '../src/components/TimerCircle';
import { Toast, ToastRef } from '../src/components/Toast';

const MODULE_LABELS: Record<string, string> = {
  vocab: '📖 Vocabulario',
  grammar: '📝 Gramática',
  listening: '👂 Comprensión',
  speaking: '🎤 Expresión Oral',
};

export default function ExerciseScreen() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const router = useRouter();
  const addXP = useAppStore((s) => s.addXP);
  const completeModule = useAppStore((s) => s.completeModule);
  const toastRef = useRef<ToastRef>(null);

  const exercises = EXERCISES_BY_MODULE[moduleId ?? ''] ?? [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [finished, setFinished] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  const handleCorrect = () => {
    addXP(10);
    setXpEarned((p) => p + 10);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= exercises.length) {
      finishModule();
    } else {
      setCurrentIdx((p) => p + 1);
    }
  };

  const finishModule = () => {
    completeModule(moduleId ?? '');
    addXP(20);
    setXpEarned((p) => p + 20);
    setFinished(true);
    toastRef.current?.show('🎉 ¡Módulo completado!');
  };

  const handleTimerComplete = () => {
    if (!finished) finishModule();
  };

  if (finished) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.celebration}>
          <Text style={styles.celebrationEmoji}>🎊</Text>
          <Text style={styles.celebrationTitle}>¡Módulo completado!</Text>
          <Text style={styles.celebrationXP}>+{xpEarned} XP ganados</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>← Volver a Hoy</Text>
          </TouchableOpacity>
        </View>
        <Toast ref={toastRef} />
      </SafeAreaView>
    );
  }

  if (exercises.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.celebration}>
          <Text style={styles.celebrationTitle}>Sin ejercicios disponibles</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>← Volver</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.exitBtn}>
          <Text style={styles.exitText}>← Salir</Text>
        </TouchableOpacity>
        <Text style={styles.moduleLabel}>{MODULE_LABELS[moduleId ?? ''] ?? moduleId}</Text>
        <TimerCircle totalSeconds={1200} onComplete={handleTimerComplete} />
      </View>

      <View style={styles.dotsRow}>
        {exercises.map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.dot,
              idx === currentIdx
                ? styles.dotCurrent
                : idx < currentIdx
                ? styles.dotDone
                : styles.dotPending,
            ]}
          />
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <ExerciseEngine
          exercise={exercises[currentIdx]}
          onCorrect={handleCorrect}
          onNext={handleNext}
        />
      </ScrollView>
      <Toast ref={toastRef} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.paper,
  },
  header: {
    backgroundColor: COLORS.ink,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 14,
  },
  exitBtn: { padding: 4 },
  exitText: { color: COLORS.muted, fontSize: 14 },
  moduleLabel: {
    color: COLORS.card,
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotCurrent: { backgroundColor: COLORS.accent },
  dotDone: { backgroundColor: COLORS.ink },
  dotPending: { backgroundColor: COLORS.cream },
  body: {
    padding: 20,
    paddingBottom: 40,
  },
  celebration: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: COLORS.paper,
  },
  celebrationEmoji: { fontSize: 64, marginBottom: 16 },
  celebrationTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.ink,
    textAlign: 'center',
    marginBottom: 8,
  },
  celebrationXP: {
    fontSize: 18,
    color: COLORS.accent,
    fontWeight: '600',
    marginBottom: 32,
  },
  backBtn: {
    backgroundColor: COLORS.accent2,
    borderRadius: 12,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  backBtnText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '700',
  },
});
