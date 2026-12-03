import type { TaskNumber } from '../types/exam';

export type TargetGrade = '5' | '6' | '7' | '8+';
export type SkillLevel = 'zero' | 'medium' | 'confident';

export interface VariantSavedState {
  mode: 'notebook' | 'interactive';
  checked: boolean;
  interactiveAnswers: Record<string, string>;
  selfScores: Record<number, number>;
}

export interface AppProgressState {
  version: number;
  itemStatus: Record<string, 'correct' | 'wrong'>;
  knownFlashcards: Record<string, boolean>;
  totalAttempts: number;
  totalCorrect: number;
  totalWrong: number;
  currentStreak: number;
  bestStreak: number;
  planner: {
    targetGrade: TargetGrade;
    levels: Record<TaskNumber, SkillLevel>;
  };
  variants: Record<string, VariantSavedState>;
}

const STORAGE_KEY = 'ro_session_prep_v1';

export const DEFAULT_PROGRESS: AppProgressState = {
  version: 1,
  itemStatus: {},
  knownFlashcards: {},
  totalAttempts: 0,
  totalCorrect: 0,
  totalWrong: 0,
  currentStreak: 0,
  bestStreak: 0,
  planner: {
    targetGrade: '7',
    levels: {
      1: 'medium',
      2: 'zero',
      3: 'medium',
      4: 'zero',
      5: 'medium',
      6: 'zero',
      7: 'zero',
      8: 'confident',
    },
  },
  variants: {},
};

export function loadProgress(): AppProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return DEFAULT_PROGRESS;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      planner: {
        targetGrade: parsed.planner?.targetGrade ?? DEFAULT_PROGRESS.planner.targetGrade,
        levels: {
          ...DEFAULT_PROGRESS.planner.levels,
          ...(parsed.planner?.levels ?? {}),
        },
      },
      itemStatus: parsed.itemStatus ?? {},
      knownFlashcards: parsed.knownFlashcards ?? {},
      variants: parsed.variants ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: AppProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or private mode storage restrictions
  }
}

export function clearProgress(): AppProgressState {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage restrictions
  }
  return {
    ...DEFAULT_PROGRESS,
    planner: {
      targetGrade: DEFAULT_PROGRESS.planner.targetGrade,
      levels: { ...DEFAULT_PROGRESS.planner.levels },
    },
  };
}
