import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../../src/constants/colors';
import { BOT_SCENARIOS, COMMON_ERRORS } from '../../src/constants/grammar';
import { useAppStore } from '../../src/store/useAppStore';

type Message = {
  id: string;
  text: string;
  sender: 'bot' | 'user' | 'correction';
  timestamp: Date;
};

let scenarioIdx = 0;

function getBotResponse(userText: string): string {
  const wordCount = userText.trim().split(/\s+/).length;
  if (wordCount < 5) {
    return 'Good start! Try to write a complete sentence with at least 8 words.';
  }
  const responses = [
    'Great answer! 👍 ' + BOT_SCENARIOS[scenarioIdx % BOT_SCENARIOS.length],
    'Interesting! Can you tell me more about that?',
    'Well done! Let\'s keep practicing. ' + BOT_SCENARIOS[(scenarioIdx + 1) % BOT_SCENARIOS.length],
    'Good job using English! 🌟 ' + BOT_SCENARIOS[(scenarioIdx + 2) % BOT_SCENARIOS.length],
  ];
  scenarioIdx++;
  return responses[scenarioIdx % responses.length];
}

function detectErrors(text: string): string | null {
  const lower = text.toLowerCase();
  for (const [error, correction] of Object.entries(COMMON_ERRORS)) {
    if (lower.includes(error)) {
      return `✏️ Small correction: "${error}" → "${correction}"`;
    }
  }
  return null;
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === 'user';
  const isCorrection = message.sender === 'correction';
  return (
    <View style={[styles.bubbleRow, isUser ? styles.bubbleRowRight : styles.bubbleRowLeft]}>
      <View
        style={[
          styles.bubble,
          isUser ? styles.bubbleUser : isCorrection ? styles.bubbleCorrection : styles.bubbleBot,
        ]}
      >
        <Text style={[styles.bubbleText, isCorrection && styles.bubbleCorrectionText]}>
          {message.text}
        </Text>
      </View>
    </View>
  );
}

export default function SpeakingScreen() {
  const addXP = useAppStore((s) => s.addXP);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      text: `Hello! 👋 I'm your English coach. ${BOT_SCENARIOS[0]}`,
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');

  const addMessage = (msg: Message) => setMessages((prev) => [msg, ...prev]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    addMessage({ id: Date.now().toString(), text, sender: 'user', timestamp: new Date() });
    setInput('');
    addXP(5);
    const correction = detectErrors(text);
    if (correction) {
      setTimeout(() => {
        addMessage({ id: Date.now().toString() + '_c', text: correction, sender: 'correction', timestamp: new Date() });
      }, 300);
    }
    setTimeout(() => {
      addMessage({ id: Date.now().toString() + '_b', text: getBotResponse(text), sender: 'bot', timestamp: new Date() });
    }, 700);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          inverted
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => <MessageBubble message={item} />}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Write in English..."
            placeholderTextColor={COLORS.muted}
            multiline
            onSubmitEditing={send}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={send}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  flex: { flex: 1 },
  listContent: { padding: 12, paddingBottom: 4 },
  bubbleRow: { marginBottom: 8, flexDirection: 'row' },
  bubbleRowLeft: { justifyContent: 'flex-start' },
  bubbleRowRight: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '80%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleBot: { backgroundColor: COLORS.accent2 },
  bubbleUser: { backgroundColor: COLORS.accent },
  bubbleCorrection: { backgroundColor: '#fff3e0', borderWidth: 1, borderColor: '#f0c060' },
  bubbleText: { color: COLORS.card, fontSize: 14, lineHeight: 20 },
  bubbleCorrectionText: { color: '#7a4800', fontStyle: 'italic', fontSize: 13 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.cream,
    backgroundColor: COLORS.card,
  },
  input: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.cream,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.ink,
    maxHeight: 100,
    marginRight: 10,
  },
  sendBtn: { backgroundColor: COLORS.accent, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10 },
  sendText: { color: COLORS.card, fontWeight: '700', fontSize: 14 },
});
