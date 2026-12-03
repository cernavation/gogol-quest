import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import { GRAMMAR_EXERCISES } from '../../data/task6Grammar';
import type { GrammarExercise, GrammarTopic } from '../../types/exam';
import type { MatchResult } from '../../utils/smartMatcher';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptGrammarExercise } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { QuestionHintToggle } from '../QuestionHintToggle';
import { RomanianText } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task6TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
}

const TOPICS: { id: GrammarTopic; title: string; pages: string }[] = [
  { id: 'Adjectiv', title: '1. Adjectivul', pages: 'стр. 15, 20–23' },
  { id: 'Pronume', title: '2. Pronumele', pages: 'стр. 35–37, 47–48' },
  { id: 'Substantiv', title: '3. Substantivul', pages: 'стр. 7, 9, 68' },
  { id: 'Verb', title: '4. Verbul', pages: 'повторение стр. 7–9' },
];

export function Task6Trainer({ itemStatus, onRecordAnswer }: Task6TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [topic, setTopic] = useState<GrammarTopic>('Adjectiv');
  const [practiceInputMode, setPracticeInputMode] = useState<'choice' | 'smart'>('choice');
  const [attempts, setAttempts] = useState<Record<string, { raw: string; res: MatchResult }>>({});
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    setAttempts({});
  }, [vocabLevel]);

  const filteredItems = useMemo(
    () =>
      GRAMMAR_EXERCISES.filter((g) => g.topic === topic).map((g) =>
        adaptGrammarExercise(g, vocabLevel)
      ),
    [topic, vocabLevel]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 6 · Строго программа стр. 6–68 (80 заданий)
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            Грамматика (Verb / Pronume / Adjectiv / Substantiv)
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
            <BookOpen className="w-4 h-4" /> Гайд и таблицы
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
        <TaskGuideView guide={TASK_GUIDES[6]} onStartTraining={() => setTab('train')} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {TOPICS.map((tp) => {
              const active = topic === tp.id;
              return (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => setTopic(tp.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                      : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                  }`}
                >
                  <div className="text-[14px] text-ink-black">{tp.title}</div>
                  <div className="text-[12px] text-[#707070] dark:text-[#8e94a3] mt-0.5">{tp.pages} · 20 зад.</div>
                </button>
              );
            })}
          </div>

          <TrainerShell
            items={filteredItems}
            itemStatus={itemStatus}
            onShuffle={() => setAttempts({})}
            extraControls={
              <button
                type="button"
                onClick={() => setPracticeInputMode((m) => (m === 'choice' ? 'smart' : 'choice'))}
                className="os-pill-btn px-3.5 py-1.5 text-[13px] border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0] cursor-pointer"
              >
                {practiceInputMode === 'choice' ? 'Переключить на ручной ввод' : 'Переключить на выбор варианта'}
              </button>
            }
            renderItem={(q: GrammarExercise, { goNext, hasNext, shuffleTick }) => {
              const attempt = attempts[q.id];
              const shuffledOptions = shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`);
              return (
                <div className="os-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                      {q.topic} · {q.pageRef}
                    </span>
                  </div>

                  <div className="text-[15px] text-ink-black">{q.promptRu}</div>

                  <QuestionHintToggle
                    hint={q.hintRu}
                    resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                  />

                  <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 text-[17px] text-ink-black leading-[1.5]">
                    <RomanianText
                      text={q.sentenceRo}
                      excludeWords={[q.correctAnswer, ...q.acceptedAnswers]}
                      hintLimit={4}
                    />
                  </div>

                  {practiceInputMode === 'smart' ? (
                    <SmartAnswerInput
                      acceptedRo={[q.correctAnswer, ...q.acceptedAnswers]}
                      ruMeanings={q.ruMeanings}
                      options={q.options}
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      disabled={Boolean(attempt)}
                      onEvaluated={(res, raw) => {
                        setAttempts((prev) => ({ ...prev, [q.id]: { raw, res } }));
                        onRecordAnswer(q.id, res.isCorrect);
                      }}
                    />
                  ) : (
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
                                    feedbackRu: ok ? 'Верно!' : 'Ошибка.',
                                  },
                                },
                              }));
                              onRecordAnswer(q.id, ok);
                            }}
                            className={`text-left px-4 py-3 rounded-[12px] border text-[15px] text-ink-black cursor-pointer disabled:cursor-default ${cls}`}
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
                      matcherNote={attempt.res.feedbackRu}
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
