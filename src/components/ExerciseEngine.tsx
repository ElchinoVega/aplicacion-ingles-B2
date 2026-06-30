import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { Exercise } from '../constants/exercises';
import { FeedbackBox } from './FeedbackBox';

type Props = {
  exercise: Exercise;
  onCorrect: () => void;
  onNext: () => void;
};

type AnswerState = 'idle' | 'correct' | 'wrong';

export function ExerciseEngine({ exercise, onCorrect, onNext }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [fillAnswer, setFillAnswer] = useState('');
  const [promptAnswer, setPromptAnswer] = useState('');
  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [verified, setVerified] = useState(false);

  const reset = () => {
    setSelected(null);
    setFillAnswer('');
    setPromptAnswer('');
    setAnswerState('idle');
    setVerified(false);
  };

  React.useEffect(() => {
    reset();
  }, [exercise]);

  const verify = () => {
    if (exercise.type === 'multiple') {
      const isCorrect = selected === exercise.correct;
      setAnswerState(isCorrect ? 'correct' : 'wrong');
      setVerified(true);
      if (isCorrect) onCorrect();
    } else if (exercise.type === 'fill') {
      const expected = (exercise.blanks?.[0] ?? '').toLowerCase().trim();
      const given = fillAnswer.toLowerCase().trim();
      const isCorrect = given === expected;
      setAnswerState(isCorrect ? 'correct' : 'wrong');
      setVerified(true);
      if (isCorrect) onCorrect();
    } else if (exercise.type === 'prompt') {
      const wordCount = promptAnswer.trim().split(/\s+/).length;
      const isCorrect = wordCount >= 3;
      setAnswerState(isCorrect ? 'correct' : 'wrong');
      setVerified(true);
      if (isCorrect) onCorrect();
    }
  };

  const canVerify =
    (exercise.type === 'multiple' && selected !== null) ||
    (exercise.type === 'fill' && fillAnswer.trim().length > 0) ||
    (exercise.type === 'prompt' && promptAnswer.trim().length > 0);

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{exercise.question}</Text>

      {exercise.context ? (
        <View style={styles.contextBox}>
          <Text style={styles.contextText}>{exercise.context}</Text>
        </View>
      ) : null}

      {exercise.type === 'multiple' && (
        <View style={styles.optionsContainer}>
          {exercise.options?.map((opt, idx) => {
            let optStyle = styles.option;
            let textStyle = styles.optionText;
            if (verified) {
              if (idx === exercise.correct) {
                optStyle = { ...styles.option, ...styles.optionCorrect };
              } else if (idx === selected && selected !== exercise.correct) {
                optStyle = { ...styles.option, ...styles.optionWrong };
              }
            } else if (selected === idx) {
              optStyle = { ...styles.option, ...styles.optionSelected };
            }
            return (
              <TouchableOpacity
                key={idx}
                style={optStyle}
                onPress={() => !verified && setSelected(idx)}
                disabled={verified}
              >
                <Text style={textStyle}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {exercise.type === 'fill' && (
        <TextInput
          style={styles.input}
          placeholder="Type your answer..."
          placeholderTextColor={COLORS.muted}
          value={fillAnswer}
          onChangeText={setFillAnswer}
          editable={!verified}
          autoCapitalize="none"
        />
      )}

      {exercise.type === 'prompt' && (
        <View>
          {exercise.prompt_hint ? (
            <View style={styles.hintBox}>
              <Text style={styles.hintText}>{exercise.prompt_hint}</Text>
            </View>
          ) : null}
          <TextInput
            style={[styles.input, styles.inputMultiline]}
            placeholder="Write your answer here..."
            placeholderTextColor={COLORS.muted}
            value={promptAnswer}
            onChangeText={setPromptAnswer}
            multiline
            numberOfLines={4}
            editable={!verified}
          />
        </View>
      )}

      <FeedbackBox
        visible={verified}
        isCorrect={answerState === 'correct'}
        explanation={exercise.explanation}
      />

      <View style={styles.actions}>
        {!verified ? (
          <TouchableOpacity
            style={[styles.btn, !canVerify && styles.btnDisabled]}
            onPress={verify}
            disabled={!canVerify}
          >
            <Text style={styles.btnText}>Verificar</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.btn, styles.btnNext]} onPress={onNext}>
            <Text style={styles.btnText}>Siguiente →</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  question: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
    lineHeight: 26,
    marginBottom: 16,
  },
  contextBox: {
    backgroundColor: COLORS.cream,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  contextText: {
    fontSize: 13,
    fontStyle: 'italic',
    color: COLORS.muted,
  },
  optionsContainer: { gap: 10, marginBottom: 8 },
  option: {
    borderWidth: 1.5,
    borderColor: COLORS.cream,
    borderRadius: 10,
    padding: 14,
    backgroundColor: COLORS.card,
  },
  optionSelected: {
    borderColor: COLORS.accent2,
    backgroundColor: '#eaf2f8',
  },
  optionCorrect: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.successBg,
  },
  optionWrong: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.errorBg,
  },
  optionText: {
    fontSize: 14,
    color: COLORS.ink,
  },
  input: {
    borderWidth: 1.5,
    borderColor: COLORS.cream,
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: COLORS.ink,
    backgroundColor: COLORS.card,
    marginBottom: 8,
  },
  inputMultiline: {
    height: 100,
    textAlignVertical: 'top',
  },
  hintBox: {
    backgroundColor: COLORS.cream,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  hintText: {
    fontSize: 13,
    color: COLORS.muted,
    fontStyle: 'italic',
  },
  actions: { marginTop: 16 },
  btn: {
    backgroundColor: COLORS.accent2,
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  btnDisabled: {
    backgroundColor: COLORS.muted,
    opacity: 0.5,
  },
  btnNext: {
    backgroundColor: COLORS.accent,
  },
  btnText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '700',
  },
});
