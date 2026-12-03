import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { VocabLevel, VocabLevelMeta } from '../types/vocab';

export const VOCAB_STORAGE_KEY = 'ro_session_vocab_v1';

export const VOCAB_LEVELS: VocabLevel[] = ['basic', 'medium', 'advanced'];

export const VOCAB_LEVEL_META: Record<VocabLevel, VocabLevelMeta> = {
  basic: {
    id: 'basic',
    label: 'Простой',
    shortLabel: 'Простой',
    cefrBadge: 'A2–B1 · простая лексика',
    tagline: 'Понятные формулировки (подсказки — по кнопке)',
    description:
      'Задания, диалоги и ответы адаптированы на понятный базовый румынский. Обязательные слова учебника (стр. 6–68) сохранены (1–2 на задание); перевод слов можно открыть по кнопке.',
    hintPolicyRu: 'Подсказки скрыты по умолчанию и открываются по кнопке',
    accentLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentDark: 'dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60',
  },
  medium: {
    id: 'medium',
    label: 'Средний',
    shortLabel: 'Средний',
    cefrBadge: 'B1 · школьный стандарт',
    tagline: 'Уверенная школьная лексика (подсказки — по кнопке)',
    description:
      'Сбалансированный школьный уровень: естественные фразы и ключевые речевые акты (стр. 13–65). Подсказки и перевод сложных слов открываются только по нажатию кнопки.',
    hintPolicyRu: 'Подсказки скрыты по умолчанию и открываются по кнопке',
    accentLight: 'bg-sky-50 text-sky-700 border-sky-200',
    accentDark: 'dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60',
  },
  advanced: {
    id: 'advanced',
    label: 'Крутой',
    shortLabel: 'Крутой',
    cefrBadge: 'B2 · на 9–10 баллов',
    tagline: 'Богатый литературный стиль и экзамен на максимум',
    description:
      'Максимально выразительная академическая и литературная лексика (Блага, Кэлинеску, Эминеску, Русу), развёрнутые аргументы на 9–10 баллов и подсказки только по кнопке.',
    hintPolicyRu: 'Подсказки скрыты по умолчанию и открываются по кнопке',
    accentLight: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    accentDark: 'dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/60',
  },
};

export function loadVocabLevel(): VocabLevel {
  try {
    const raw = window.localStorage.getItem(VOCAB_STORAGE_KEY);
    if (raw === 'basic' || raw === 'medium' || raw === 'advanced') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'medium';
}

export function saveVocabLevel(level: VocabLevel): void {
  try {
    window.localStorage.setItem(VOCAB_STORAGE_KEY, level);
  } catch {
    // ignore storage errors
  }
}

interface VocabContextValue {
  vocabLevel: VocabLevel;
  setVocabLevel: (level: VocabLevel) => void;
  meta: VocabLevelMeta;
}

const VocabContext = createContext<VocabContextValue>({
  vocabLevel: 'medium',
  setVocabLevel: () => {},
  meta: VOCAB_LEVEL_META.medium,
});

export function VocabProvider({ children }: { children: ReactNode }) {
  const [vocabLevel, setVocabLevelState] = useState<VocabLevel>(() => loadVocabLevel());

  useEffect(() => {
    saveVocabLevel(vocabLevel);
  }, [vocabLevel]);

  const value = useMemo<VocabContextValue>(
    () => ({
      vocabLevel,
      setVocabLevel: setVocabLevelState,
      meta: VOCAB_LEVEL_META[vocabLevel],
    }),
    [vocabLevel]
  );

  return <VocabContext.Provider value={value}>{children}</VocabContext.Provider>;
}

export function useVocab(): VocabContextValue {
  return useContext(VocabContext);
}
