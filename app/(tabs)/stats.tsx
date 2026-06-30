import { FlatList, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../src/constants/colors';
import { ROADMAP } from '../../src/constants/grammar';
import { VOCAB_DB } from '../../src/constants/vocab';
import { useAppStore } from '../../src/store/useAppStore';
import { XPProgressBar } from '../../src/components/XPProgressBar';

const MAX_XP = 2000;

function getLevel(xp: number): string {
  if (xp >= MAX_XP) return '🎉 B1 ALCANZADO';
  if (xp >= 1600) return 'B1 Intermediate';
  if (xp >= 1000) return 'A2+ Pre-Intermediate';
  if (xp >= 400) return 'A2 Elementary';
  return 'A1 Beginner';
}

const TODAY_KEY = new Date().toDateString();

export default function StatsScreen() {
  const xp = useAppStore((s) => s.xp);
  const streak = useAppStore((s) => s.streak);
  const sessionsCount = useAppStore((s) => s.sessionsCount);
  const totalMinutes = useAppStore((s) => s.totalMinutes);
  const lessonsCompleted = useAppStore((s) => s.lessonsCompleted);
  const vocabKnown = useAppStore((s) => s.vocabKnown);

  const todayModules = (lessonsCompleted[TODAY_KEY] ?? []).length;

  const STATS = [
    { label: 'XP Total', value: xp.toString() },
    { label: 'Días seguidos', value: `🔥 ${streak}` },
    { label: 'Sesiones', value: sessionsCount.toString() },
    { label: 'Minutos totales', value: totalMinutes.toString() },
    { label: 'Módulos hoy', value: `${todayModules}/4` },
    { label: 'Palabras aprendidas', value: `${vocabKnown.length}/${VOCAB_DB.length}` },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Mis Estadísticas</Text>
        <FlatList
          data={STATS}
          numColumns={2}
          keyExtractor={(item) => item.label}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          )}
        />
        <Text style={styles.sectionTitle}>Progreso al B1</Text>
        <View style={styles.levelBox}>
          <Text style={styles.levelText}>{getLevel(xp)}</Text>
        </View>
        <XPProgressBar />
        <Text style={styles.sectionTitle}>Hoja de Ruta</Text>
        {ROADMAP.map((item, index) => (
          <View key={index} style={styles.roadCard}>
            <View style={styles.roadCircle}>
              <Text style={styles.roadNumber}>{index + 1}</Text>
            </View>
            <View style={styles.roadBody}>
              <Text style={styles.roadMonth}>{item.month}</Text>
              <Text style={styles.roadFocus}>{item.focus}</Text>
              <Text style={styles.roadGoals}>{item.goals}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  scroll: { padding: 16, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 20,
    marginBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.accent,
    paddingBottom: 4,
  },
  statCard: {
    flex: 1,
    margin: 6,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
  },
  statValue: { fontSize: 28, fontWeight: '700', color: COLORS.accent, marginBottom: 4 },
  statLabel: { fontSize: 12, color: COLORS.muted, textAlign: 'center' },
  levelBox: {
    backgroundColor: COLORS.accent2,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  levelText: { color: COLORS.card, fontSize: 18, fontWeight: '700' },
  roadCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
    alignItems: 'flex-start',
  },
  roadCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  roadNumber: { color: COLORS.card, fontWeight: '700', fontSize: 15 },
  roadBody: { flex: 1 },
  roadMonth: { fontSize: 12, color: COLORS.muted, marginBottom: 2 },
  roadFocus: { fontSize: 15, fontWeight: '700', color: COLORS.accent, marginBottom: 4 },
  roadGoals: { fontSize: 12, color: COLORS.muted, lineHeight: 17 },
});
