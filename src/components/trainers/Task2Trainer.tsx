import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import { VERB_EXERCISES } from '../../data/task2Verbs';
import type { VerbExercise, VerbMechanic } from '../../types/exam';
import type { MatchResult } from '../../utils/smartMatcher';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptVerbExercise } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { QuestionHintToggle } from '../QuestionHintToggle';
import { RomanianText } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task2TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
}

const MECHANICS: { id: VerbMechanic; title: string; countLabel: string }[] = [
  { id: 'fill', title: '1. Вставка по смыслу', countLabel: '30 заданий' },
  { id: 'puzzle', title: '2. Пазл предложения', countLabel: '30 заданий' },
  { id: 'form', title: '3. Формы и окончания', countLabel: '30 заданий' },
  { id: 'error_hardcore', title: '4. Ошибки + Хардкор', countLabel: '30 заданий' },
];

export function Task2Trainer({ itemStatus, onRecordAnswer }: Task2TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [mechanic, setMechanic] = useState<VerbMechanic>('fill');
  const [attempts, setAttempts] = useState<Record<string, { raw: string; res: MatchResult }>>({});
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    setAttempts({});
  }, [vocabLevel]);

  const filteredByMech = useMemo(
    () =>
      VERB_EXERCISES.filter((v) => v.mechanic === mechanic).map((v) =>
        adaptVerbExercise(v, vocabLevel)
      ),
    [mechanic, vocabLevel]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 2 · Формат стр. 57 № 8 (120 заданий)
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            Глаголы a / a se / a-și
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
            <BookOpen className="w-4 h-4" /> Гайд и чит-код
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
        <TaskGuideView guide={TASK_GUIDES[2]} onStartTraining={() => setTab('train')} />
      ) : (
        <div className="space-y-5">
          {/* 4 mechanics switcher */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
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
            items={filteredByMech}
            itemStatus={itemStatus}
            onShuffle={() => setAttempts({})}
            renderItem={(q: VerbExercise, { goNext, hasNext, shuffleTick }) => {
              const attempt = attempts[q.id];
              const isPuzzle = q.mechanic === 'puzzle';
              const isHardcore = q.mechanic === 'error_hardcore';
              const shuffledOptions = q.options
                ? shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`)
                : [];

              return (
                <div className="os-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                      {q.verbGroup}
                    </span>
                  </div>

                  <div className="text-[15px] text-[#4d4d4d] dark:text-[#b5bac5]">{q.promptRu}</div>

                  <QuestionHintToggle
                    hint={q.hintRu}
                    resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                  />

                  {q.sentenceRo !== '___' && (
                    <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 text-[17px] text-ink-black leading-[1.5]">
                      <RomanianText
                        text={q.sentenceRo}
                        excludeWords={[q.correctAnswer, ...q.acceptedAnswers]}
                        hintLimit={4}
                      />
                    </div>
                  )}

                  {isPuzzle && q.puzzleTokens ? (
                    <SmartAnswerInput
                      acceptedRo={q.acceptedAnswers}
                      ruMeanings={q.ruMeanings}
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
                  ) : isHardcore ? (
                    <SmartAnswerInput
                      acceptedRo={q.acceptedAnswers}
                      ruMeanings={q.ruMeanings}
                      strictHyphen={false}
                      allowedModes={['ro_strict', 'ro_en', 'ru_translit']}
                      defaultMode="ro_strict"
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      disabled={Boolean(attempt)}
                      onEvaluated={(res, raw) => {
                        setAttempts((prev) => ({ ...prev, [q.id]: { raw, res } }));
                        onRecordAnswer(q.id, res.isCorrect);
                      }}
                    />
                  ) : (
                    <div className="space-y-4">
                      {shuffledOptions.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                                        feedbackRu: ok
                                          ? `Отлично! Правильная форма: «${q.correctAnswer}».`
                                          : `Ошибочный выбор. Правильно: «${q.correctAnswer}».`,
                                      },
                                    },
                                  }));
                                  onRecordAnswer(q.id, ok);
                                }}
                                className={`text-left px-4 py-3 rounded-[12px] border text-[15px] text-ink-black transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {attempt && (
                    <AnswerFeedbackCard
                      isCorrect={attempt.res.isCorrect}
                      userSummary={attempt.raw}
                      canonicalRo={q.correctAnswer}
                      matcherNote={attempt.res.feedbackRu}
                      explanationRu={q.explanationRu}
                      examTip={q.examTip}
                      onRetry={() => {
                        setAttempts((prev) => {
                          const copy = { ...prev };
                          delete copy[q.id];
                          return copy;
                        });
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
