import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { VOCAB_DB } from '../constants/vocab';

const TODAY_KEY = () => new Date().toDateString();

const DAILY_MODULE_IDS = ['vocab', 'grammar', 'listening', 'speaking'];

interface AppState {
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  vocabIdx: number;
  vocabKnown: string[];
  lessonsCompleted: Record<string, string[]>;
  totalMinutes: number;
  sessionsCount: number;

  addXP: (amount: number) => void;
  completeModule: (moduleId: string) => void;
  incrementStreak: () => void;
  markVocabKnown: (word: string) => void;
  nextVocab: () => void;
  checkAndResetStreak: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      vocabIdx: 0,
      vocabKnown: [],
      lessonsCompleted: {},
      totalMinutes: 0,
      sessionsCount: 0,

      addXP: (amount) => set((s) => ({ xp: s.xp + amount })),

      completeModule: (moduleId) => {
        const today = TODAY_KEY();
        const state = get();
        const todayModules = state.lessonsCompleted[today] ?? [];

        if (todayModules.includes(moduleId)) return;

        const updated = [...todayModules, moduleId];
        const newLessons = { ...state.lessonsCompleted, [today]: updated };

        set((s) => ({
          lessonsCompleted: newLessons,
          xp: s.xp + 20,
        }));

        const allDone = DAILY_MODULE_IDS.every((id) => updated.includes(id));
        if (allDone) {
          get().incrementStreak();
          set((s) => ({
            sessionsCount: s.sessionsCount + 1,
            totalMinutes: s.totalMinutes + 20,
            xp: s.xp + 50,
          }));
        }
      },

      incrementStreak: () => {
        const today = TODAY_KEY();
        set((s) => ({ streak: s.streak + 1, lastStudyDate: today }));
      },

      markVocabKnown: (word) => {
        set((s) => {
          if (s.vocabKnown.includes(word)) return s;
          return {
            vocabKnown: [...s.vocabKnown, word],
            xp: s.xp + 5,
            vocabIdx: (s.vocabIdx + 1) % VOCAB_DB.length,
          };
        });
      },

      nextVocab: () => {
        set((s) => ({ vocabIdx: (s.vocabIdx + 1) % VOCAB_DB.length }));
      },

      checkAndResetStreak: () => {
        const { lastStudyDate } = get();
        if (!lastStudyDate) return;

        const last = new Date(lastStudyDate);
        const now = new Date();
        const diffMs = now.getTime() - last.getTime();
        const diffDays = diffMs / (1000 * 60 * 60 * 24);

        if (diffDays > 1) {
          set({ streak: 0 });
        }
      },
    }),
    {
      name: 'english-coach-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
