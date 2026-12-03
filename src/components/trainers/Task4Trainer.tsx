import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import { ARGUMENT_EXERCISES } from '../../data/task4Arguments';
import type { ArgumentExercise, ArgumentMechanic } from '../../types/exam';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptArgumentExercise } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { RomanianText } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task4TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
}

const MECHANICS: { id: ArgumentMechanic; title: string; countLabel: string }[] = [
  { id: 'select3', title: '1. Выбери 3 сильных из 6', countLabel: '20 заданий' },
  { id: 'puzzle', title: '2. Пазл со связкой', countLabel: '20 заданий' },
  { id: 'weak_vs_strong', title: '3. Слабый vs Сильный', countLabel: '20 заданий' },
];

export function Task4Trainer({ itemStatus, onRecordAnswer }: Task4TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [mechanic, setMechanic] = useState<ArgumentMechanic>('select3');

  const [selectedSet, setSelectedSet] = useState<Record<string, string[]>>({});
  const [checkedAttempts, setCheckedAttempts] = useState<
    Record<string, { isCorrect: boolean; userSummary: string }>
  >({});
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    setCheckedAttempts({});
    setSelectedSet({});
  }, [vocabLevel]);

  const filteredItems = useMemo(
    () =>
      ARGUMENT_EXERCISES.filter((a) => a.mechanic === mechanic).map((a) =>
        adaptArgumentExercise(a, vocabLevel)
      ),
    [mechanic, vocabLevel]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 4 · Связки În primul / al doilea / al treilea rând (60 заданий)
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            3 аргумента на базе текста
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
            <BookOpen className="w-4 h-4" /> Гайд и лайфхаки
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
        <TaskGuideView guide={TASK_GUIDES[4]} onStartTraining={() => setTab('train')} />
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
              setCheckedAttempts({});
              setSelectedSet({});
            }}
            renderItem={(q: ArgumentExercise, { goNext, hasNext, shuffleTick }) => {
              const attempt = checkedAttempts[q.id];
              const pickedList = selectedSet[q.id] ?? [];
              const shuffledOptions = q.options
                ? shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`)
                : [];

              return (
                <div className="os-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                      {q.sourceTitle}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 space-y-2">
                    <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">Мини-фрагмент:</div>
                    <RomanianText text={q.miniTextRo} className="text-[15px] text-ink-black leading-[1.5]" hintLimit={5} />
                    <div className="pt-2 border-t border-[#e5e5e5] dark:border-[#363943]">
                      <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">Тезис:</div>
                      <RomanianText text={q.thesisRo} className="text-[16px] text-ink-black" hintLimit={4} />
                      <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] mt-0.5">{q.thesisRu}</div>
                    </div>
                  </div>

                  {/* MECHANIC 1: SELECT 3 OF 6 */}
                  {q.mechanic === 'select3' && q.options && q.correctOptions && (
                    <div className="space-y-3">
                      <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                        Отметьте ровно 3 сильных аргумента ({pickedList.length} / 3 выбрано):
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {shuffledOptions.map((opt) => {
                          const isSelected = pickedList.includes(opt);
                          const isValidOpt = q.correctOptions!.includes(opt);
                          let cls = isSelected
                            ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                            : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]';
                          if (attempt) {
                            if (isValidOpt) {
                              cls = 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/15 dark:bg-[#1d3128]';
                            } else if (isSelected && !isValidOpt) {
                              cls = 'border-[#f43f5e] dark:border-[#8f3d50] bg-[#fff1f2] dark:bg-[#2c1d22]';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(attempt)}
                              onClick={() => {
                                setSelectedSet((prev) => {
                                  const curr = prev[q.id] ?? [];
                                  if (curr.includes(opt)) {
                                    return { ...prev, [q.id]: curr.filter((x) => x !== opt) };
                                  }
                                  if (curr.length >= 3) return prev;
                                  return { ...prev, [q.id]: [...curr, opt] };
                                });
                              }}
                              className={`text-left px-4 py-3 rounded-[12px] border text-[14px] sm:text-[15px] text-ink-black flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${cls}`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                                  isSelected
                                    ? 'bg-[#5f79ff] dark:bg-[#4658b8] border-[#5f79ff] dark:border-[#5a6ed1] text-white'
                                    : 'border-[#a6a6a6] dark:border-[#4b505d]'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {!attempt && (
                        <button
                          type="button"
                          disabled={pickedList.length !== 3}
                          onClick={() => {
                            const ok =
                              pickedList.length === 3 &&
                              pickedList.every((item) => q.correctOptions!.includes(item));
                            setCheckedAttempts((prev) => ({
                              ...prev,
                              [q.id]: {
                                isCorrect: ok,
                                userSummary: `выбрано ${pickedList.filter((p) => q.correctOptions!.includes(p)).length} из 3 верных`,
                              },
                            }));
                            onRecordAnswer(q.id, ok);
                          }}
                          className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] disabled:opacity-45 cursor-pointer"
                        >
                          Проверить 3 аргумента
                        </button>
                      )}
                    </div>
                  )}

                  {/* MECHANIC 2: PUZZLE */}
                  {q.mechanic === 'puzzle' && q.puzzleTokens && q.correctAnswer && (
                    <SmartAnswerInput
                      acceptedRo={[q.correctAnswer]}
                      puzzleTokens={q.puzzleTokens}
                      allowedModes={['puzzle', 'ro_strict', 'ro_en']}
                      defaultMode="puzzle"
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      disabled={Boolean(attempt)}
                      onEvaluated={(res, raw) => {
                        setCheckedAttempts((prev) => ({
                          ...prev,
                          [q.id]: { isCorrect: res.isCorrect, userSummary: raw },
                        }));
                        onRecordAnswer(q.id, res.isCorrect);
                      }}
                    />
                  )}

                  {/* MECHANIC 3: WEAK VS STRONG */}
                  {q.mechanic === 'weak_vs_strong' && shuffledOptions.length > 0 && q.correctAnswer && (
                    <div className="grid grid-cols-1 gap-2.5">
                      {shuffledOptions.map((opt) => {
                        const isRight = opt === q.correctAnswer;
                        const isPicked = attempt?.userSummary === opt;
                        let cls =
                          'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]';
                        if (attempt) {
                          if (isRight) cls = 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/15 dark:bg-[#1d3128]';
                          else if (isPicked && !attempt.isCorrect) {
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
                              setCheckedAttempts((prev) => ({
                                ...prev,
                                [q.id]: { isCorrect: ok, userSummary: opt },
                              }));
                              onRecordAnswer(q.id, ok);
                            }}
                            className={`text-left px-4 py-3 rounded-[12px] border text-[14px] sm:text-[15px] text-ink-black cursor-pointer disabled:cursor-default ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {attempt && (
                    <AnswerFeedbackCard
                      isCorrect={attempt.isCorrect}
                      userSummary={attempt.userSummary}
                      canonicalRo={
                        q.correctOptions
                          ? q.correctOptions.join('\n')
                          : q.correctAnswer ?? ''
                      }
                      explanationRu={q.explanationRu}
                      onRetry={() => {
                        setCheckedAttempts((prev) => {
                          const copy = { ...prev };
                          delete copy[q.id];
                          return copy;
                        });
                        setSelectedSet((prev) => ({ ...prev, [q.id]: [] }));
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
