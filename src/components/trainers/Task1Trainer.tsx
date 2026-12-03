import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, HelpCircle, Layers, ListChecks, PenTool, Shuffle, Sparkles } from 'lucide-react';
import { TASK_GUIDES } from '../../data/guides';
import {
  IMPORTANCE_LABELS,
  SYNONYM_CONTEXT_QUESTIONS,
  SYNONYM_FLASHCARDS,
  SYNONYM_MATCH_ROUNDS,
  TOPIC_LABELS,
} from '../../data/task1Synonyms';
import type { ImportanceTier, SynonymContextQuestion, SynonymTopic } from '../../types/exam';
import type { MatchResult } from '../../utils/smartMatcher';
import { shuffleWithSeed } from '../../utils/shuffle';
import { useVocab } from '../../utils/vocab';
import { adaptSynonymContext, adaptSynonymFlashcard } from '../../utils/vocabAdapter';
import { AnswerFeedbackCard } from '../AnswerFeedbackCard';
import { RomanianText } from '../RomanianText';
import { SmartAnswerInput } from '../SmartAnswerInput';
import { TaskGuideView } from '../TaskGuideView';
import { TrainerShell } from '../TrainerShell';

interface Task1TrainerProps {
  itemStatus: Record<string, 'correct' | 'wrong'>;
  knownFlashcards: Record<string, boolean>;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleFlashcard: (cardId: string) => void;
}

type Mode1 = 'flashcards' | 'choice' | 'input' | 'matching';

export function Task1Trainer({
  itemStatus,
  knownFlashcards,
  onRecordAnswer,
  onToggleFlashcard,
}: Task1TrainerProps) {
  const { vocabLevel } = useVocab();
  const [tab, setTab] = useState<'guide' | 'train'>('train');
  const [mode, setMode] = useState<Mode1>('flashcards');

  // Flashcards state
  const [topicFilter, setTopicFilter] = useState<'all' | SynonymTopic>('all');
  const [importanceFilter, setImportanceFilter] = useState<'all' | ImportanceTier>('all');
  const [hideKnown, setHideKnown] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [cardShuffleOrder, setCardShuffleOrder] = useState<string[] | null>(null);

  // Per-question attempt state
  const [choiceAttempts, setChoiceAttempts] = useState<Record<string, { picked: string; isCorrect: boolean }>>({});
  const [inputAttempts, setInputAttempts] = useState<Record<string, { raw: string; res: MatchResult }>>({});
  const [retryTick, setRetryTick] = useState(0);

  // Matching rounds state
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Record<string, boolean>>({});
  const [matchErrorPair, setMatchErrorPair] = useState<string | null>(null);
  const [roundShuffleSeed, setRoundShuffleSeed] = useState(0);
  const [showMatchHints, setShowMatchHints] = useState(false);

  useEffect(() => {
    setChoiceAttempts({});
    setInputAttempts({});
    setShowMatchHints(false);
  }, [vocabLevel]);

  const adaptedFlashcards = useMemo(
    () => SYNONYM_FLASHCARDS.map((c) => adaptSynonymFlashcard(c, vocabLevel)),
    [vocabLevel]
  );

  const adaptedCtxQuestions = useMemo(
    () => SYNONYM_CONTEXT_QUESTIONS.map((q) => adaptSynonymContext(q, vocabLevel)),
    [vocabLevel]
  );

  const filteredCards = useMemo(() => {
    const base = adaptedFlashcards.filter((c) => {
      if (topicFilter !== 'all' && c.topic !== topicFilter) return false;
      if (importanceFilter !== 'all' && c.importance !== importanceFilter) return false;
      if (hideKnown && knownFlashcards[c.id]) return false;
      return true;
    });
    if (!cardShuffleOrder) return base;
    const byId = new Map(base.map((c) => [c.id, c]));
    const ordered: typeof base = [];
    for (const id of cardShuffleOrder) {
      const found = byId.get(id);
      if (found) ordered.push(found);
    }
    for (const c of base) {
      if (!cardShuffleOrder.includes(c.id)) ordered.push(c);
    }
    return ordered;
  }, [adaptedFlashcards, topicFilter, importanceFilter, hideKnown, knownFlashcards, cardShuffleOrder]);

  const safeCardIdx = filteredCards.length === 0 ? 0 : Math.min(cardIdx, filteredCards.length - 1);
  const activeCard = filteredCards[safeCardIdx];

  // Input mode items get prefixed IDs so choice (70) and input (70) progress are tracked separately
  const inputItems = useMemo(
    () => adaptedCtxQuestions.map((q) => ({ ...q, id: `t1in-${q.id}`, origId: q.id })),
    [adaptedCtxQuestions]
  );

  // Shuffled right column for active matching round
  const activeRound = SYNONYM_MATCH_ROUNDS[roundIdx];
  const shuffledRightPairs = useMemo(() => {
    const arr = [...activeRound.pairs];
    let seed = roundIdx * 97 + roundShuffleSeed * 31 + 13;
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [activeRound, roundIdx, roundShuffleSeed]);

  const handleRightClick = (rightPairId: string) => {
    if (!selectedLeft || matchedIds[rightPairId]) return;
    if (selectedLeft === rightPairId) {
      const nextMatched = { ...matchedIds, [rightPairId]: true };
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setMatchErrorPair(null);
      onRecordAnswer(`t1match-${rightPairId}`, true);
    } else {
      setMatchErrorPair(`${selectedLeft} ≠ ${rightPairId}`);
      onRecordAnswer(`t1match-${selectedLeft}`, false);
    }
  };

  const knownCount = SYNONYM_FLASHCARDS.filter((c) => knownFlashcards[c.id]).length;

  return (
    <div className="space-y-6">
      {/* Top 2 Tabs: Guide vs Training */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
            Задание № 1 · Формат стр. 57 № 11
          </div>
          <h2 className="text-[24px] sm:text-[28px] text-ink-black leading-[1.15]">
            Синонимы в контексте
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
        <TaskGuideView guide={TASK_GUIDES[1]} onStartTraining={() => setTab('train')} />
      ) : (
        <div className="space-y-5">
          {/* 4 Mechanics Selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {[
              { id: 'flashcards' as Mode1, title: '1. Флеш-карточки', sub: `${knownCount}/${SYNONYM_FLASHCARDS.length} знаю`, icon: <Layers className="w-4 h-4" /> },
              { id: 'choice' as Mode1, title: '2. Замена (выбор)', sub: `${SYNONYM_CONTEXT_QUESTIONS.length} заданий`, icon: <ListChecks className="w-4 h-4" /> },
              { id: 'input' as Mode1, title: '3. Ручной ввод', sub: 'smartMatcher RO/EN/RU', icon: <PenTool className="w-4 h-4" /> },
              { id: 'matching' as Mode1, title: '4. Матчинг-пары', sub: '6 раундов × 10', icon: <Shuffle className="w-4 h-4" /> },
            ].map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                      : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[14px] text-ink-black">
                    <span className="text-[#5f79ff] dark:text-[#8ea1ff]">{m.icon}</span>
                    {m.title}
                  </div>
                  <div className="text-[12px] text-[#707070] dark:text-[#8e94a3] mt-1">{m.sub}</div>
                </button>
              );
            })}
          </div>

          {/* MODE 1: FLASHCARDS */}
          {mode === 'flashcards' && (
            <div className="space-y-4">
              <div className="os-card p-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => { setImportanceFilter('all'); setCardIdx(0); setFlipped(false); }}
                    className={`os-pill-btn px-3 py-1 text-[12px] border cursor-pointer ${
                      importanceFilter === 'all'
                        ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                        : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
                    }`}
                  >
                    Все уровни
                  </button>
                  {(['critical', 'important', 'extra'] as ImportanceTier[]).map((imp) => (
                    <button
                      key={imp}
                      type="button"
                      onClick={() => { setImportanceFilter(imp); setCardIdx(0); setFlipped(false); }}
                      className={`os-pill-btn px-3 py-1 text-[12px] border cursor-pointer ${
                        importanceFilter === imp
                          ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                          : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
                      }`}
                    >
                      {IMPORTANCE_LABELS[imp]}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => { setTopicFilter('all'); setCardIdx(0); setFlipped(false); }}
                      className={`os-pill-btn px-3 py-1 text-[12px] border cursor-pointer ${
                        topicFilter === 'all'
                          ? 'bg-black dark:bg-[#3a3e4b] text-white dark:text-[#f2f4fa] border-black dark:border-[#555c6e]'
                          : 'bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black border-[#e5e5e5] dark:border-[#363943]'
                      }`}
                    >
                      Все темы
                    </button>
                    {(['Blaga', 'Dragoste', 'Lectura', 'Baza'] as SynonymTopic[]).map((tp) => (
                      <button
                        key={tp}
                        type="button"
                        onClick={() => { setTopicFilter(tp); setCardIdx(0); setFlipped(false); }}
                        className={`os-pill-btn px-3 py-1 text-[12px] border cursor-pointer ${
                          topicFilter === tp
                            ? 'bg-black dark:bg-[#3a3e4b] text-white dark:text-[#f2f4fa] border-black dark:border-[#555c6e]'
                            : 'bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black border-[#e5e5e5] dark:border-[#363943]'
                        }`}
                      >
                        {TOPIC_LABELS[tp]}
                      </button>
                    ))}
                  </div>

                  <label className="flex items-center gap-2 text-[13px] text-ink-black cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hideKnown}
                      onChange={(e) => { setHideKnown(e.target.checked); setCardIdx(0); setFlipped(false); }}
                      className="accent-[#5f79ff] dark:accent-[#6f83df] w-4 h-4"
                    />
                    Скрыть изученные («Знаю»)
                  </label>
                </div>
              </div>

              {!activeCard ? (
                <div className="os-card p-8 text-center space-y-3">
                  <div className="text-[18px] text-ink-black">Все карточки по этому фильтру уже выучены!</div>
                  <button
                    type="button"
                    onClick={() => { setHideKnown(false); setTopicFilter('all'); setImportanceFilter('all'); }}
                    className="os-pill-btn px-5 py-2 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] cursor-pointer"
                  >
                    Сбросить фильтры
                  </button>
                </div>
              ) : (
                <div className="os-card p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#707070] dark:text-[#8e94a3]">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black border border-transparent dark:border-[#363943]">
                        {IMPORTANCE_LABELS[activeCard.importance]}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                        {TOPIC_LABELS[activeCard.topic]}
                      </span>
                      <span>стр. {activeCard.sourcePage}</span>
                    </div>
                    <span>Карточка {safeCardIdx + 1} / {filteredCards.length}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className="w-full text-left rounded-2xl border border-[#e5e5e5] dark:border-[#363943] bg-[#f5f5f5] dark:bg-[#2a2d34] p-6 sm:p-8 hover:border-[#5f79ff] dark:hover:border-[#6e82e0] transition-colors cursor-pointer min-h-[200px] flex flex-col justify-center"
                  >
                    {!flipped ? (
                      <div className="text-center space-y-2">
                        <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
                          Нажми, чтобы перевернуть карточку
                        </div>
                        <div className="font-editorial text-[42px] sm:text-[52px] text-ink-black leading-none">
                          {activeCard.word}
                        </div>
                        <div className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5] pt-2">
                          Контекст: «{activeCard.exampleRo}»
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">Синонимы в румынском:</div>
                        <div className="text-[26px] sm:text-[32px] text-ink-black">
                          {activeCard.synonyms.join(' · ')}
                        </div>
                        <div className="text-[15px] text-[#4d4d4d] dark:text-[#b5bac5]">
                          Перевод: <span className="text-ink-black">{activeCard.ruMeaning.join(', ')}</span>
                        </div>
                        <div className="bg-white dark:bg-[#202227] rounded-[12px] p-3 border border-[#e5e5e5] dark:border-[#353843] text-[14px]">
                          <RomanianText
                            text={`«${activeCard.exampleRo}»`}
                            excludeWords={[activeCard.word]}
                            interactiveWords={false}
                            className="text-ink-black"
                            hintLimit={4}
                          />
                          <div className="text-[#707070] dark:text-[#8e94a3] text-[13px] mt-1">
                            {activeCard.exampleRu}
                          </div>
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={safeCardIdx === 0}
                        onClick={() => { setCardIdx((i) => Math.max(0, i - 1)); setFlipped(false); }}
                        className="os-pill-btn px-4 py-2 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] disabled:opacity-40 cursor-pointer"
                      >
                        ← Назад
                      </button>
                      <button
                        type="button"
                        disabled={safeCardIdx >= filteredCards.length - 1}
                        onClick={() => { setCardIdx((i) => Math.min(filteredCards.length - 1, i + 1)); setFlipped(false); }}
                        className="os-pill-btn px-4 py-2 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] disabled:opacity-40 cursor-pointer"
                      >
                        Дальше →
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const prevId = activeCard?.id;
                          const ids = SYNONYM_FLASHCARDS.map((c) => c.id);
                          for (let i = ids.length - 1; i > 0; i--) {
                            const j = Math.floor(Math.random() * (i + 1));
                            [ids[i], ids[j]] = [ids[j], ids[i]];
                          }
                          const visibleSet = new Set(filteredCards.map((c) => c.id));
                          const firstIdx = ids.findIndex((id) => visibleSet.has(id));
                          if (filteredCards.length > 1 && prevId && firstIdx !== -1 && ids[firstIdx] === prevId) {
                            const altIdx = ids.findIndex((id, idx) => idx !== firstIdx && visibleSet.has(id));
                            if (altIdx !== -1) [ids[firstIdx], ids[altIdx]] = [ids[altIdx], ids[firstIdx]];
                          }
                          setCardShuffleOrder(ids);
                          setCardIdx(0);
                          setFlipped(false);
                        }}
                        className="os-pill-btn px-3.5 py-2 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[13px] hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff] flex items-center gap-1.5 cursor-pointer"
                      >
                        <Shuffle className="w-3.5 h-3.5" /> Перемешать
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFlashcard(activeCard.id)}
                      className={`os-pill-btn px-5 py-2 text-[14px] border flex items-center gap-1.5 cursor-pointer ${
                        knownFlashcards[activeCard.id]
                          ? 'bg-[#01fe93] dark:bg-[#224938] text-ink-black dark:text-[#a7f3d0] border-[#01fe93] dark:border-[#3a8463]'
                          : 'bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      {knownFlashcards[activeCard.id] ? 'Изучено (снять)' : 'Знаю это слово'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODE 2: CONTEXT CHOICE (70 items) */}
          {mode === 'choice' && (
            <TrainerShell
              items={adaptedCtxQuestions}
              itemStatus={itemStatus}
              onShuffle={() => setChoiceAttempts({})}
              renderItem={(q: SynonymContextQuestion, { goNext, hasNext, shuffleTick }) => {
                const attempt = choiceAttempts[q.id];
                const shuffledOptions = shuffleWithSeed(q.options, `${q.id}:${shuffleTick}`);
                return (
                  <div className="os-card p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <div className="flex gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black border border-transparent dark:border-[#363943]">
                          {IMPORTANCE_LABELS[q.importance]}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                          {q.sourceRef}
                        </span>
                      </div>
                    </div>

                    <div className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5]">
                      Выберите точный синоним для выделенного слова в нужной грамматической форме:
                    </div>

                    <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 text-[17px] text-ink-black leading-[1.55]">
                      <RomanianText
                        text={q.sentenceRo}
                        excludeWords={[q.targetWord, q.correctAnswer]}
                        hintLimit={5}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {shuffledOptions.map((opt) => {
                        const isPicked = attempt?.picked === opt;
                        const isCorrectOpt = opt === q.correctAnswer;
                        let style =
                          'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]';
                        if (attempt) {
                          if (isCorrectOpt) {
                            style = 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/15 dark:bg-[#1d3128]';
                          } else if (isPicked && !attempt.isCorrect) {
                            style = 'border-[#f43f5e] dark:border-[#8f3d50] bg-[#fff1f2] dark:bg-[#2c1d22]';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(attempt)}
                            onClick={() => {
                              const ok = opt === q.correctAnswer;
                              setChoiceAttempts((prev) => ({ ...prev, [q.id]: { picked: opt, isCorrect: ok } }));
                              onRecordAnswer(q.id, ok);
                            }}
                            className={`text-left px-4 py-3 rounded-[12px] border text-[15px] text-ink-black transition-colors cursor-pointer disabled:cursor-default ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {attempt && (
                      <AnswerFeedbackCard
                        isCorrect={attempt.isCorrect}
                        userSummary={attempt.picked}
                        canonicalRo={q.sentenceRo.replace(/\[[^\]]+\]/, q.correctAnswer)}
                        explanationRu={q.explanationRu}
                        onRetry={() => {
                          setChoiceAttempts((prev) => {
                            const copy = { ...prev };
                            delete copy[q.id];
                            return copy;
                          });
                        }}
                        onNext={goNext}
                        hasNext={hasNext}
                      />
                    )}
                  </div>
                );
              }}
            />
          )}

          {/* MODE 3: MANUAL INPUT WITH SMARTMATCHER (70 items) */}
          {mode === 'input' && (
            <TrainerShell
              items={inputItems}
              itemStatus={itemStatus}
              onShuffle={() => setInputAttempts({})}
              renderItem={(q, { goNext, hasNext, shuffleTick }) => {
                const attempt = inputAttempts[q.id];
                return (
                  <div className="os-card p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <div className="flex gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black border border-transparent dark:border-[#363943]">
                          {IMPORTANCE_LABELS[q.importance]}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] border border-transparent dark:border-[#4b5c9e]">
                          {q.sourceRef}
                        </span>
                      </div>
                    </div>

                    <div className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5]">
                      Напишите синоним к слову <span className="text-ink-black">«{q.targetWord}»</span> (по-румынски с диакритикой, латиницей без неё или по-русски):
                    </div>

                    <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] p-4 text-[17px] text-ink-black leading-[1.55]">
                      <RomanianText
                        text={q.sentenceRo}
                        excludeWords={[q.targetWord, q.correctAnswer]}
                        hintLimit={5}
                      />
                    </div>

                    <SmartAnswerInput
                      acceptedRo={[q.correctAnswer, ...q.acceptedAnswers]}
                      ruMeanings={q.ruMeanings}
                      options={q.options}
                      resetKey={`${q.id}-${vocabLevel}-${shuffleTick}-${retryTick}`}
                      disabled={Boolean(attempt)}
                      onEvaluated={(res, raw) => {
                        setInputAttempts((prev) => ({ ...prev, [q.id]: { raw, res } }));
                        onRecordAnswer(q.id, res.isCorrect);
                      }}
                    />

                    {attempt && (
                      <AnswerFeedbackCard
                        isCorrect={attempt.res.isCorrect}
                        userSummary={attempt.raw}
                        canonicalRo={`${q.targetWord} = ${attempt.res.matchedCanonical}\n(${q.sentenceRo.replace(/\[[^\]]+\]/, attempt.res.matchedCanonical)})`}
                        matcherNote={attempt.res.feedbackRu}
                        explanationRu={q.explanationRu}
                        onRetry={() => {
                          setInputAttempts((prev) => {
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
          )}

          {/* MODE 4: MATCHING ROUNDS (6 rounds × 10 pairs) */}
          {mode === 'matching' && (
            <div className="space-y-4">
              <div className="os-card p-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {SYNONYM_MATCH_ROUNDS.map((r, idx) => {
                    const active = idx === roundIdx;
                    return (
                      <button
                        key={r.roundTitle}
                        type="button"
                        onClick={() => {
                          setRoundIdx(idx);
                          setSelectedLeft(null);
                          setMatchedIds({});
                          setMatchErrorPair(null);
                          setShowMatchHints(false);
                        }}
                        className={`os-pill-btn px-3.5 py-1.5 text-[13px] border cursor-pointer ${
                          active
                            ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                            : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                        }`}
                      >
                        Раунд {idx + 1} ({r.topicLabel})
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                  <span>{activeRound.roundTitle} — выберите слово слева и его синоним справа.</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowMatchHints((v) => !v)}
                      className="os-pill-btn px-3 py-1 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0] text-[12px] flex items-center gap-1.5 cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-[#5f79ff] dark:text-[#8ea1ff]" />
                      {showMatchHints ? 'Скрыть перевод' : 'Показать перевод'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMatchedIds({});
                        setSelectedLeft(null);
                        setMatchErrorPair(null);
                        setShowMatchHints(false);
                        setRoundShuffleSeed((s) => s + 1);
                      }}
                      className="os-pill-btn px-3 py-1 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[12px] cursor-pointer"
                    >
                      Сбросить раунд
                    </button>
                  </div>
                </div>
              </div>

              {matchErrorPair && (
                <div className="rounded-2xl border border-[#f43f5e] dark:border-[#8f3d50] bg-[#fff1f2] dark:bg-[#2c1d22] px-4 py-2.5 text-[14px] text-[#9f1239] dark:text-[#fda4af]">
                  Не совпало — попробуй другую пару справа!
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="os-card p-4 space-y-2">
                  <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">Слово из текста</div>
                  {activeRound.pairs.map((p) => {
                    const matched = Boolean(matchedIds[p.id]);
                    const selected = selectedLeft === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={matched}
                        onClick={() => {
                          setSelectedLeft(p.id);
                          setMatchErrorPair(null);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-[12px] border text-[15px] flex items-center justify-between cursor-pointer transition-colors ${
                          matched
                            ? 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/15 dark:bg-[#1d3128] text-[#4d4d4d] dark:text-[#a7f3d0] cursor-default'
                            : selected
                              ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/50 dark:bg-[#2b334f] text-ink-black'
                              : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                        }`}
                      >
                        <span>{p.left}</span>
                        {(matched || showMatchHints) && (
                          <span className="text-[12px] text-[#4d4d4d] dark:text-[#86efac]">({p.ruHint})</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="os-card p-4 space-y-2">
                  <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">Синоним</div>
                  {shuffledRightPairs.map((p) => {
                    const matched = Boolean(matchedIds[p.id]);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={matched}
                        onClick={() => handleRightClick(p.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-[12px] border text-[15px] text-ink-black flex items-center justify-between cursor-pointer transition-colors ${
                          matched
                            ? 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/15 dark:bg-[#1d3128] text-[#4d4d4d] dark:text-[#a7f3d0] cursor-default'
                            : selectedLeft
                              ? 'border-[#5f79ff]/60 dark:border-[#5a6ed1] bg-white dark:bg-[#262930] hover:bg-[#d9defc]/25 dark:hover:bg-[#2e323b]'
                              : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930]'
                        }`}
                      >
                        <span>{p.right}</span>
                        {matched && <Check className="w-4 h-4 text-ink-black dark:text-[#6ee7b7]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
