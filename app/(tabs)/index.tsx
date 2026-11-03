import { useRouter } from 'expo-router';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../src/constants/colors';
import { useAppStore } from '../../src/store/useAppStore';
import { ModuleCard } from '../../src/components/ModuleCard';
import { XPProgressBar } from '../../src/components/XPProgressBar';

const DAILY_MODULES = [
  { id: 'vocab', icon: '📖', name: 'Vocabulario', meta: '5 min · 3 palabras nuevas' },
  { id: 'grammar', icon: '📝', name: 'Gramática', meta: '7 min · 1 tema nuevo' },
  { id: 'listening', icon: '👂', name: 'Comprensión', meta: '5 min · lectura y comprensión' },
  { id: 'speaking', icon: '🎤', name: 'Expresión Oral', meta: '3 min · práctica guiada' },
];

const TODAY_KEY = new Date().toDateString();

export default function HomeScreen() {
  const router = useRouter();
  const lessonsCompleted = useAppStore((s) => s.lessonsCompleted);
  const todayModules = lessonsCompleted[TODAY_KEY] ?? [];

  const dateStr = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.dateRow}>
        <Text style={styles.greeting}>¡Hola! Vamos por el B2 💪</Text>
        <Text style={styles.dateText}>{dateStr.charAt(0).toUpperCase() + dateStr.slice(1)}</Text>
      </View>
      <XPProgressBar />
      <FlatList
        data={DAILY_MODULES}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <ModuleCard
            module={item}
            isCompleted={todayModules.includes(item.id)}
            onPress={() =>
              router.push({ pathname: '/exercise', params: { moduleId: item.id } })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  dateRow: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
  greeting: { fontSize: 20, fontWeight: '700', color: COLORS.ink, marginBottom: 2 },
  dateText: { fontSize: 14, color: COLORS.muted, fontWeight: '600' },
  grid: { padding: 10, paddingBottom: 20 },
});
