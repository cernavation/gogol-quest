import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import { REACTION_EXERCISES } from '../../data/task5Reactions';
import type { ReactionExercise, ReactionMechanic } from '../../types/exam';
import type { MatchResult } from '../../utils/smartMatcher';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptReactionExercise } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { RomanianText } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task5TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
}

const MECHANICS: { id: ReactionMechanic; title: string; countLabel: string }[] = [
  { id: 'match_reaction', title: '1. Точная реакция', countLabel: '20 заданий' },
  { id: 'puzzle', title: '2. Пазл с deoarece', countLabel: '20 заданий' },
  { id: 'upgrade', title: '3. Прокачай слабый ответ', countLabel: '20 заданий' },
];

export function Task5Trainer({ itemStatus, onRecordAnswer }: Task5TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [mechanic, setMechanic] = useState<ReactionMechanic>('match_reaction');
  const [attempts, setAttempts] = useState<Record<string, { raw: string; res: MatchResult }>>({});
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    setAttempts({});
  }, [vocabLevel]);

  const filteredItems = useMemo(
    () =>
      REACTION_EXERCISES.filter((r) => r.mechanic === mechanic).map((r) =>
        adaptReactionExercise(r, vocabLevel)
      ),
    [mechanic, vocabLevel]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 5 · 3 клише + deoarece (60 заданий)
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            Оценка (Apreciați / Criticați / Nu acceptați)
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
        <TaskGuideView guide={TASK_GUIDES[5]} onStartTraining={() => setTab('train')} />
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
            onShuffle={() => setAttempts({})}
            renderItem={(q: ReactionExercise, { goNext, hasNext, shuffleTick }) => {
              const attempt = attempts[q.id];
              const shuffledOptions = q.options
                ? shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`)
                : [];
              return (
                <div className="os-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                      {q.sourceRef}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 space-y-1.5">
                    <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">Ситуация из текста:</div>
                    <RomanianText
                      text={q.situationRo}
                      className="text-[16px] text-ink-black leading-[1.45]"
                      hintLimit={5}
                    />
                    <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">{q.situationRu}</div>
                  </div>

                  {q.weakAnswerRo && (
                    <div className="rounded-[12px] border border-[#fda4af] dark:border-[#8f3d50] bg-[#fff1f2] dark:bg-[#2c1d22] p-3 text-[14px] text-[#9f1239] dark:text-[#fda4af]">
                      ❌ Слабый («пустой») ответ: «{q.weakAnswerRo}»
                    </div>
                  )}

                  {q.mechanic === 'puzzle' && q.puzzleTokens ? (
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
                  ) : (
                    <div className="space-y-2.5">
                      <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                        {q.mechanic === 'upgrade'
                          ? 'Выберите развёрнутый вариант на максимум баллов:'
                          : 'Выберите точную реакцию и обоснование:'}
                      </div>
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
                                    feedbackRu: ok ? 'Блестяще!' : 'Неверный вариант.',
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

                  {attempt && (
                    <AnswerFeedbackCard
                      isCorrect={attempt.res.isCorrect}
                      userSummary={attempt.raw}
                      canonicalRo={q.correctAnswer}
                      explanationRu={q.explanationRu}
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
