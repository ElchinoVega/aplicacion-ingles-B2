import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../src/constants/colors';
import { GRAMMAR_TOPICS, ROADMAP } from '../../src/constants/grammar';

function TopicItem({ item }: { item: typeof GRAMMAR_TOPICS[0] }) {
  return (
    <View style={styles.topicCard}>
      <View style={styles.topicHeader}>
        <Text style={styles.topicName}>{item.name}</Text>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>{item.level}</Text>
        </View>
      </View>
      <Text style={styles.topicDesc}>{item.desc}</Text>
      <Text style={styles.weeksText}>Semanas {item.weeks}</Text>
    </View>
  );
}

function RoadItem({ item, index }: { item: typeof ROADMAP[0]; index: number }) {
  return (
    <View style={styles.roadCard}>
      <View style={styles.roadCircle}>
        <Text style={styles.roadNumber}>{index + 1}</Text>
      </View>
      <View style={styles.roadBody}>
        <Text style={styles.roadMonth}>{item.month}</Text>
        <Text style={styles.roadFocus}>{item.focus}</Text>
        <Text style={styles.roadGoals}>{item.goals}</Text>
      </View>
    </View>
  );
}

export default function GrammarScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.sectionHeader}>Temas de Gramática</Text>
        {GRAMMAR_TOPICS.map((item, idx) => (
          <TopicItem key={idx} item={item} />
        ))}
        <Text style={styles.sectionHeader}>Hoja de Ruta al B1</Text>
        {ROADMAP.map((item, idx) => (
          <RoadItem key={idx} item={item} index={idx} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  list: { padding: 16, paddingBottom: 32 },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 20,
    marginBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.accent,
    paddingBottom: 4,
  },
  topicCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  topicName: { fontSize: 14, fontWeight: '700', color: COLORS.ink, flex: 1, marginRight: 8 },
  levelBadge: {
    backgroundColor: COLORS.accent2,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  levelText: { color: COLORS.card, fontSize: 11, fontWeight: '600' },
  topicDesc: { fontSize: 13, color: COLORS.muted, marginBottom: 4 },
  weeksText: { fontSize: 11, color: '#aaa' },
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
