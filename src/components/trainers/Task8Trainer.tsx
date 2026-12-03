import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, RotateCcw, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import { DIALOG_EXERCISES } from '../../data/task8Dialogs';
import type { DialogExercise, DialogMechanic } from '../../types/exam';
import type { MatchResult } from '../../utils/smartMatcher';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptDialogExercise } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { RomanianText, VocabHintSummary } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task8TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
}

const MECHANICS: { id: DialogMechanic; title: string; countLabel: string }[] = [
  { id: 'cliche_match', title: '1. Клише и ввод smartMatcher', countLabel: '20 заданий' },
  { id: 'insert_reply', title: '2. Вставь реплику в диалог', countLabel: '20 заданий' },
  { id: 'build_8', title: '3. Собери диалог (8 реплик)', countLabel: '20 заданий' },
];

export function Task8Trainer({ itemStatus, onRecordAnswer }: Task8TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [mechanic, setMechanic] = useState<DialogMechanic>('cliche_match');
  const [attempts, setAttempts] = useState<Record<string, { raw: string; res: MatchResult }>>({});
  const [dialogPicks, setDialogPicks] = useState<Record<string, number[]>>({});
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    setAttempts({});
    setDialogPicks({});
  }, [vocabLevel]);

  const filteredItems = useMemo(
    () =>
      DIALOG_EXERCISES.filter((d) => d.mechanic === mechanic).map((d) =>
        adaptDialogExercise(d, vocabLevel)
      ),
    [mechanic, vocabLevel]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 8 · Acte comunicative стр. 13, 20, 30, 40, 65 (60 заданий)
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            Диалог по ситуации (6–8 реплик)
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
            <BookOpen className="w-4 h-4" /> Гайд и Acte comunicative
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
        <TaskGuideView guide={TASK_GUIDES[8]} onStartTraining={() => setTab('train')} />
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
              setDialogPicks({});
            }}
            renderItem={(q: DialogExercise, { goNext, hasNext, shuffleTick }) => {
              const attempt = attempts[q.id];
              const pickedOrder = dialogPicks[q.id] ?? [];
              const shuffledOptions = q.options
                ? shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`)
                : [];
              const shuffledReplies = q.orderedReplies
                ? (() => {
                    const s = shuffleWithSeed(q.orderedReplies, q.id, true);
                    return s.join('|') === q.orderedReplies.join('|') && s.length > 1
                      ? [...s.slice(1), s[0]]
                      : s;
                  })()
                : [];

              return (
                <div className="os-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                      {q.actType} · {q.pageRef}
                    </span>
                  </div>

                  <div className="text-[15px] text-ink-black">{q.situationRu}</div>

                  {q.dialogContext && (
                    <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 space-y-2">
                      {q.dialogContext.map((line, i) => (
                        <div
                          key={i}
                          className={`text-[15px] ${
                            line.includes('[Выберите')
                              ? 'px-3 py-2 rounded-[10px] bg-[#d9defc]/50 dark:bg-[#2b334f] text-[#5f79ff] dark:text-[#a8b8ff] border border-[#5f79ff]/40 dark:border-[#5a6ed1]/60'
                              : 'text-ink-black'
                          }`}
                        >
                          {line.includes('[Выберите') ? (
                            line
                          ) : (
                            <RomanianText text={line} hintLimit={4} />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* MECHANIC 1: CLICHE MATCH + SMARTMATCHER */}
                  {q.mechanic === 'cliche_match' && (
                    <SmartAnswerInput
                      acceptedRo={[q.correctAnswer, ...q.acceptedAnswers]}
                      ruMeanings={q.ruMeanings}
                      options={q.options}
                      allowedModes={['puzzle', 'ro_strict', 'ro_en', 'ru_translit']}
                      defaultMode="puzzle"
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      disabled={Boolean(attempt)}
                      onEvaluated={(res, raw) => {
                        setAttempts((prev) => ({ ...prev, [q.id]: { raw, res } }));
                        onRecordAnswer(q.id, res.isCorrect);
                      }}
                    />
                  )}

                  {/* MECHANIC 2: INSERT REPLY */}
                  {q.mechanic === 'insert_reply' && shuffledOptions.length > 0 && (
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
                                    feedbackRu: ok ? 'Подходящая реплика!' : 'Эта реплика нарушает логику.',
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

                  {/* MECHANIC 3: BUILD 8-LINE DIALOG */}
                  {q.mechanic === 'build_8' && q.orderedReplies && (
                    <div className="space-y-3">
                      <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">
                        Нажимайте на реплики в правильной последовательности (выбрано {pickedOrder.length} / 8):
                      </div>
                      <VocabHintSummary text={q.orderedReplies.join(' ')} limit={6} label="Словарь диалога:" />

                      {/* Preview assembled lines */}
                      {pickedOrder.length > 0 && (
                        <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-3.5 space-y-1.5">
                          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">Собранный диалог:</div>
                          {pickedOrder.map((shufIdx, pos) => (
                            <div key={`${shufIdx}-${pos}`} className="text-[14px] text-ink-black flex items-start gap-2">
                              <span className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] w-5 shrink-0">
                                {pos + 1}.
                              </span>
                              <span>{shuffledReplies[shufIdx]}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="space-y-2">
                        {shuffledReplies.map((rep, idx) => {
                          const pos = pickedOrder.indexOf(idx);
                          const chosen = pos !== -1;
                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={Boolean(attempt)}
                              onClick={() => {
                                setDialogPicks((prev) => {
                                  const curr = prev[q.id] ?? [];
                                  if (curr.includes(idx)) {
                                    return { ...prev, [q.id]: curr.filter((x) => x !== idx) };
                                  }
                                  return { ...prev, [q.id]: [...curr, idx] };
                                });
                              }}
                              className={`w-full text-left p-3 rounded-[12px] border text-[14px] flex items-start gap-2.5 cursor-pointer transition-colors ${
                                chosen
                                  ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                                  : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] shrink-0 mt-0.5 ${
                                  chosen
                                    ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                                    : 'bg-[#f5f5f5] dark:bg-[#202227] border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black'
                                }`}
                              >
                                {chosen ? pos + 1 : '+'}
                              </span>
                              <span className="text-ink-black">{rep}</span>
                            </button>
                          );
                        })}
                      </div>

                      {!attempt && (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={pickedOrder.length !== q.orderedReplies.length}
                            onClick={() => {
                              const assembled = pickedOrder.map((i) => shuffledReplies[i]);
                              const ok = assembled.every((line, i) => line === q.orderedReplies![i]);
                              setAttempts((prev) => ({
                                ...prev,
                                [q.id]: {
                                  raw: `${assembled.filter((l, i) => l === q.orderedReplies![i]).length}/8 на своих местах`,
                                  res: {
                                    isCorrect: ok,
                                    matchType: ok ? 'exact' : 'wrong',
                                    matchedCanonical: q.orderedReplies!.join('\n'),
                                    feedbackRu: ok
                                      ? 'Все 8 реплик собраны в идеальном порядке!'
                                      : 'Часть реплик перепутана — посмотри логичную последовательность ниже.',
                                  },
                                },
                              }));
                              onRecordAnswer(q.id, ok);
                            }}
                            className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] disabled:opacity-45 flex items-center gap-1.5 cursor-pointer"
                          >
                            <Check className="w-4 h-4" /> Проверить диалог (8/8)
                          </button>
                          <button
                            type="button"
                            disabled={pickedOrder.length === 0}
                            onClick={() => setDialogPicks((prev) => ({ ...prev, [q.id]: [] }))}
                            className="os-pill-btn px-4 py-2.5 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] flex items-center gap-1.5 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Очистить
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {attempt && (
                    <AnswerFeedbackCard
                      isCorrect={attempt.res.isCorrect}
                      userSummary={attempt.raw}
                      canonicalRo={q.orderedReplies ? q.orderedReplies.join('\n') : q.correctAnswer}
                      matcherNote={attempt.res.feedbackRu}
                      explanationRu={q.explanationRu}
                      onRetry={() => {
                        setAttempts((prev) => {
                          const copy = { ...prev };
                          delete copy[q.id];
                          return copy;
                        });
                        setDialogPicks((prev) => ({ ...prev, [q.id]: [] }));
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
