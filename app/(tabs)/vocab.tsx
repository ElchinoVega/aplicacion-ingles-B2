import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../src/constants/colors';
import { VOCAB_DB } from '../../src/constants/vocab';
import { useAppStore } from '../../src/store/useAppStore';
import { VocabFlipCard } from '../../src/components/VocabFlipCard';

export default function VocabScreen() {
  const vocabIdx = useAppStore((s) => s.vocabIdx);
  const nextVocab = useAppStore((s) => s.nextVocab);
  const markVocabKnown = useAppStore((s) => s.markVocabKnown);
  const vocabKnown = useAppStore((s) => s.vocabKnown);

  const currentWord = VOCAB_DB[vocabIdx % VOCAB_DB.length];
  const isKnown = vocabKnown.includes(currentWord.word);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.counter}>
          Palabra {(vocabIdx % VOCAB_DB.length) + 1} de {VOCAB_DB.length}
        </Text>
        {isKnown && (
          <View style={styles.knownBadge}>
            <Text style={styles.knownText}>✅ Ya la sabes</Text>
          </View>
        )}
        <VocabFlipCard item={currentWord} />
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, styles.btnKnow]}
            onPress={() => markVocabKnown(currentWord.word)}
          >
            <Text style={styles.btnText}>✓ La sé  +5 XP</Text>
          </TouchableOpacity>
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary, { flex: 1, marginRight: 6 }]}
              onPress={nextVocab}
            >
              <Text style={styles.btnTextSecondary}>Siguiente →</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary, { flex: 1, marginLeft: 6 }]}
              onPress={nextVocab}
            >
              <Text style={styles.btnTextSecondary}>↩ Repasar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  container: { flex: 1, padding: 20 },
  counter: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '600',
  },
  knownBadge: {
    alignSelf: 'center',
    backgroundColor: COLORS.successBg,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  knownText: { color: COLORS.success, fontSize: 12, fontWeight: '600' },
  actions: { marginTop: 24, gap: 12 },
  row: { flexDirection: 'row' },
  btn: { borderRadius: 12, padding: 16, alignItems: 'center' },
  btnKnow: { backgroundColor: COLORS.accent },
  btnSecondary: {
    backgroundColor: COLORS.cream,
    borderWidth: 1.5,
    borderColor: COLORS.accent2,
  },
  btnText: { color: COLORS.card, fontSize: 15, fontWeight: '700' },
  btnTextSecondary: { color: COLORS.accent2, fontSize: 14, fontWeight: '600' },
});
