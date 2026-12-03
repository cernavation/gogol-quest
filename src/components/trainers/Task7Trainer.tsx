import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, RotateCcw, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import { PROVERB_EXERCISES } from '../../data/task7Proverbs';
import type { ProverbExercise, ProverbMechanic, ProverbTheme } from '../../types/exam';
import type { MatchResult } from '../../utils/smartMatcher';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptProverbExercise } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { QuestionHintToggle } from '../QuestionHintToggle';
import { RomanianText, VocabHintSummary } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task7TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
}

const MECHANICS: { id: ProverbMechanic; title: string; countLabel: string }[] = [
  { id: 'meaning', title: '1. Смысл 20 пословиц', countLabel: '20 заданий' },
  { id: 'order4', title: '2. Порядок 4 шагов', countLabel: '20 заданий' },
  { id: 'puzzle', title: '3. Пазл клише', countLabel: '20 заданий' },
];

const THEME_LABELS: Record<ProverbTheme, string> = {
  prietenie: 'Prietenie',
  dragoste: 'Dragoste',
  copii_parinti: 'Copii–Părinți',
  lectura: 'Lectură',
};

export function Task7Trainer({ itemStatus, onRecordAnswer }: Task7TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [mechanic, setMechanic] = useState<ProverbMechanic>('meaning');
  const [attempts, setAttempts] = useState<Record<string, { raw: string; res: MatchResult }>>({});
  const [orderPickMap, setOrderPickMap] = useState<Record<string, number[]>>({});
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    setAttempts({});
    setOrderPickMap({});
  }, [vocabLevel, mechanic]);

  const filteredItems = useMemo(
    () =>
      PROVERB_EXERCISES.filter((p) => p.mechanic === mechanic).map((p) =>
        adaptProverbExercise(p, vocabLevel)
      ),
    [mechanic, vocabLevel]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 7 · Формула 4 предложений (60 заданий)
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            Пословица (Proverb) в 4 предложениях
          </h2>
        </div>

        <div className="flex gap-2 bg-[#f5f5f5] dark:bg-[#2a2d34] p-1 rounded-full border border-[#e5e5e5] dark:border-[#363943]">
          <button
            type="button"
            onClick={() => setTab('guide')}
            className={`os-pill-btn px-4 py-2 text-[14px] flex items-center gap-1.5 cursor-pointer ${
              tab === 'guide'
                ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                : 'text-ink-black hover:text-[#5f79ff] dark:hover:text-[#8ea1ff]'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Гайд (4 шага)
          </button>
          <button
            type="button"
            onClick={() => setTab('train')}
            className={`os-pill-btn px-4 py-2 text-[14px] flex items-center gap-1.5 cursor-pointer ${
              tab === 'train'
                ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                : 'text-ink-black hover:text-[#5f79ff] dark:hover:text-[#8ea1ff]'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Тренировки
          </button>
        </div>
      </div>

      {tab === 'guide' ? (
        <TaskGuideView guide={TASK_GUIDES[7]} onStartTraining={() => setTab('train')} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {MECHANICS.map((m) => {
              const active = mechanic === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMechanic(m.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                      : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                  }`}
                >
                  <div className="text-[14px] text-ink-black">{m.title}</div>
                  <div className="text-[12px] text-[#707070] dark:text-[#8e94a3] mt-0.5">{m.countLabel}</div>
                </button>
              );
            })}
          </div>

          <TrainerShell
            items={filteredItems}
            itemStatus={itemStatus}
            onShuffle={() => {
              setAttempts({});
              setOrderPickMap({});
            }}
            renderItem={(q: ProverbExercise, { goNext, hasNext, shuffleTick }) => {
              const attempt = attempts[q.id];
              const pickedOrder = orderPickMap[q.id] ?? [];
              const shuffledOptions = q.options
                ? shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`)
                : [];
              const shuffledSentences = q.sentences
                ? (() => {
                    const s = shuffleWithSeed(q.sentences, q.id, true);
                    if (
                      q.orderedSentences &&
                      s.join('|') === q.orderedSentences.join('|') &&
                      s.length > 1
                    ) {
                      return [...s.slice(1), s[0]];
                    }
                    return s;
                  })()
                : [];

              return (
                <div className="os-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                      {THEME_LABELS[q.theme]} · {q.pageRef}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 space-y-2">
                    <RomanianText
                      text={`«${q.proverbRo}»`}
                      className="font-editorial text-[24px] sm:text-[26px] text-ink-black leading-[1.15]"
                      hintLimit={4}
                    />
                    <QuestionHintToggle
                      hint={q.proverbRu}
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      buttonLabel="Показать перевод пословицы"
                      hideLabel="Скрыть перевод"
                      prefixLabel="Перевод"
                    />
                  </div>

                  <div className="text-[15px] text-ink-black">{q.promptRu}</div>

                  {/* MECHANIC 1: MEANING */}
                  {q.mechanic === 'meaning' && shuffledOptions.length > 0 && (
                    <div className="space-y-2.5">
                      {shuffledOptions.map((opt) => {
                        const isPicked = attempt?.raw === opt;
                        const isRight = opt === q.correctAnswer;
                        let cls =
                          'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]';
                        if (attempt) {
                          if (isRight) cls = 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/15 dark:bg-[#1d3128]';
                          else if (isPicked && !attempt.res.isCorrect) {
                            cls = 'border-[#f43f5e] dark:border-[#8f3d50] bg-[#fff1f2] dark:bg-[#2c1d22]';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(attempt)}
                            onClick={() => {
                              const ok = opt === q.correctAnswer;
                              setAttempts((prev) => ({
                                ...prev,
                                [q.id]: {
                                  raw: opt,
                                  res: {
                                    isCorrect: ok,
                                    matchType: ok ? 'exact' : 'wrong',
                                    matchedCanonical: q.correctAnswer,
                                    feedbackRu: ok ? 'Верное толкование!' : 'Смысл иной.',
                                  },
                                },
                              }));
                              onRecordAnswer(q.id, ok);
                            }}
                            className={`w-full text-left px-4 py-3 rounded-[12px] border text-[15px] text-ink-black cursor-pointer disabled:cursor-default ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* MECHANIC 2: ORDER 4 SENTENCES */}
                  {q.mechanic === 'order4' && shuffledSentences.length > 0 && q.orderedSentences && (
                    <div className="space-y-3">
                      <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">
                        Нажимайте по порядку: 1) Смысл → 2) Связь с текстом → 3) Жизнь → 4) Вывод
                      </div>
                      <VocabHintSummary text={q.orderedSentences.join(' ')} limit={6} />
                      <div className="space-y-2">
                        {shuffledSentences.map((sent, sIdx) => {
                          const pos = pickedOrder.indexOf(sIdx);
                          const isChosen = pos !== -1;
                          return (
                            <button
                              key={sIdx}
                              type="button"
                              disabled={Boolean(attempt)}
                              onClick={() => {
                                setOrderPickMap((prev) => {
                                  const curr = prev[q.id] ?? [];
                                  if (curr.includes(sIdx)) {
                                    return { ...prev, [q.id]: curr.filter((x) => x !== sIdx) };
                                  }
                                  return { ...prev, [q.id]: [...curr, sIdx] };
                                });
                              }}
                              className={`w-full text-left p-3.5 rounded-[12px] border text-[14px] sm:text-[15px] flex items-start gap-3 cursor-pointer transition-colors ${
                                isChosen
                                  ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                                  : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] shrink-0 mt-0.5 ${
                                  isChosen
                                    ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                                    : 'bg-[#f5f5f5] dark:bg-[#202227] border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black'
                                }`}
                              >
                                {isChosen ? pos + 1 : '•'}
                              </span>
                              <span className="text-ink-black">{sent}</span>
                            </button>
                          );
                        })}
                      </div>

                      {!attempt && (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={pickedOrder.length !== 4}
                            onClick={() => {
                              const assembled = pickedOrder.map((idx) => shuffledSentences[idx]);
                              const ok = assembled.every((s, i) => s === q.orderedSentences![i]);
                              setAttempts((prev) => ({
                                ...prev,
                                [q.id]: {
                                  raw: pickedOrder.map((idx) => idx + 1).join(' → '),
                                  res: {
                                    isCorrect: ok,
                                    matchType: ok ? 'exact' : 'wrong',
                                    matchedCanonical: q.orderedSentences!.join('\n'),
                                    feedbackRu: ok
                                      ? 'Идеальная последовательность 4 предложений!'
                                      : 'Проверь логику: сначала смысл, потом текст, затем жизнь и вывод.',
                                  },
                                },
                              }));
                              onRecordAnswer(q.id, ok);
                            }}
                            className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] disabled:opacity-45 flex items-center gap-1.5 cursor-pointer"
                          >
                            <Check className="w-4 h-4" /> Проверить порядок (4/4)
                          </button>
                          <button
                            type="button"
                            disabled={pickedOrder.length === 0}
                            onClick={() => setOrderPickMap((prev) => ({ ...prev, [q.id]: [] }))}
                            className="os-pill-btn px-4 py-2.5 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] flex items-center gap-1.5 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Сбросить
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* MECHANIC 3: PUZZLE */}
                  {q.mechanic === 'puzzle' && q.puzzleTokens && (
                    <SmartAnswerInput
                      acceptedRo={[q.correctAnswer]}
                      puzzleTokens={q.puzzleTokens}
                      allowedModes={['puzzle', 'ro_strict', 'ro_en']}
                      defaultMode="puzzle"
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      disabled={Boolean(attempt)}
                      onEvaluated={(res, raw) => {
                        setAttempts((prev) => ({ ...prev, [q.id]: { raw, res } }));
                        onRecordAnswer(q.id, res.isCorrect);
                      }}
                    />
                  )}

                  {attempt && (
                    <AnswerFeedbackCard
                      isCorrect={attempt.res.isCorrect}
                      userSummary={attempt.raw}
                      canonicalRo={
                        q.orderedSentences
                          ? q.orderedSentences.map((s, i) => `${i + 1}) ${s}`).join('\n')
                          : q.correctAnswer
                      }
                      matcherNote={attempt.res.feedbackRu}
                      explanationRu={q.explanationRu}
                      onRetry={() => {
                        setAttempts((prev) => {
                          const copy = { ...prev };
                          delete copy[q.id];
                          return copy;
                        });
                        setOrderPickMap((prev) => ({ ...prev, [q.id]: [] }));
                        setRetryTick((t) => t + 1);
                      }}
                      onNext={goNext}
                      hasNext={hasNext}
                    />
                  )}
                </div>
              );
            }}
          />
        </div>
      )}
    </div>
  );
}
