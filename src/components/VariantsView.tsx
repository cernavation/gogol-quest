import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { EXAM_VARIANTS } from '../data/variants';
import type { VariantSavedState } from '../utils/storage';
import { shuffleWithSeed } from '../utils/shuffle';
import { matchAnswer } from '../utils/smartMatcher';
import { useVocab, VOCAB_LEVEL_META } from '../utils/vocab';
import { adaptExamVariant } from '../utils/vocabAdapter';
import { QuestionHintToggle } from './QuestionHintToggle';
import { RomanianText } from './RomanianText';
import { SmartAnswerInput } from './SmartAnswerInput';

interface VariantsViewProps {
  variantStates: Record<string, VariantSavedState>;
  onUpdateVariantState: (variantId: string, next: VariantSavedState) => void;
}

function estimateMoldovaGrade(score: number, maxScore: number): { grade: number; comment: string } {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  if (ratio >= 0.94) return { grade: 10, comment: 'Блестяще! Уверенная «десятка».' };
  if (ratio >= 0.85) return { grade: 9, comment: 'Отличный результат, высокий балл.' };
  if (ratio >= 0.74) return { grade: 8, comment: 'Сильная «восьмёрка», цель 8+ взята!' };
  if (ratio >= 0.62) return { grade: 7, comment: 'Крепкая «семёрка»!' };
  if (ratio >= 0.5) return { grade: 6, comment: 'Уверенная «шестёрка».' };
  if (ratio >= 0.38) return { grade: 5, comment: 'Проходная «пятёрка» обеспечена.' };
  if (ratio >= 0.25) return { grade: 4, comment: 'Пока 4 — добери баллы в № 1, № 2, № 5 и № 8!' };
  return { grade: Math.max(1, Math.round(ratio * 10)), comment: 'Пройди гайды № 2, № 5 и № 8, чтобы быстро выйти на 6+.' };
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VariantsView({ variantStates, onUpdateVariantState }: VariantsViewProps) {
  const { vocabLevel } = useVocab();
  const [selectedId, setSelectedId] = useState<string>(EXAM_VARIANTS[0].id);
  const [showGlossary, setShowGlossary] = useState(false);
  const [answerDetailMode, setAnswerDetailMode] = useState<'only_answers' | 'detailed'>('detailed');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [textInputTasks, setTextInputTasks] = useState<Record<number, boolean>>({});

  // 120-minute countdown timer
  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const variant = useMemo(() => {
    const raw = EXAM_VARIANTS.find((v) => v.id === selectedId) ?? EXAM_VARIANTS[0];
    return adaptExamVariant(raw, vocabLevel);
  }, [selectedId, vocabLevel]);

  const currentState: VariantSavedState = variantStates[variant.id] ?? {
    mode: 'notebook',
    checked: false,
    interactiveAnswers: {},
    selfScores: {},
  };

  const maxTotalPoints = useMemo(
    () => variant.tasks.reduce((sum, t) => sum + t.maxPoints, 0),
    [variant]
  );

  const totalEarnedPoints = useMemo(() => {
    return variant.tasks.reduce((sum, t) => {
      const val = currentState.selfScores[t.taskNumber];
      return sum + (typeof val === 'number' ? val : 0);
    }, 0);
  }, [variant, currentState.selfScores]);

  const gradeInfo = estimateMoldovaGrade(totalEarnedPoints, maxTotalPoints);

  const setMode = (mode: 'notebook' | 'interactive') => {
    onUpdateVariantState(variant.id, { ...currentState, mode });
  };

  const handleConfirmCheck = () => {
    // Auto-calculate scores for interactive choice/multi_input items where possible
    const nextScores = { ...currentState.selfScores };
    if (currentState.mode === 'interactive') {
      variant.tasks.forEach((task) => {
        if (typeof nextScores[task.taskNumber] === 'number') return;
        if (task.interactiveType === 'choice') {
          const picked = currentState.interactiveAnswers[`t_${task.taskNumber}`] ?? '';
          nextScores[task.taskNumber] = picked === task.modelAnswerRo ? task.maxPoints : 0;
        } else if (task.interactiveType === 'multi_input' && task.subPrompts) {
          const perSub = task.maxPoints / task.subPrompts.length;
          let pts = 0;
          task.subPrompts.forEach((sp, idx) => {
            const ans = currentState.interactiveAnswers[`t_${task.taskNumber}_s_${idx}`] ?? '';
            const res = matchAnswer(
              ans,
              { acceptedRo: sp.accepted, ruMeanings: sp.ruMeanings },
              'ro_en'
            );
            const resRu = matchAnswer(
              ans,
              { acceptedRo: sp.accepted, ruMeanings: sp.ruMeanings },
              'ru_translit'
            );
            if (res.isCorrect || resRu.isCorrect) pts += perSub;
          });
          nextScores[task.taskNumber] = Math.round(pts);
        } else if (task.interactiveType === 'puzzle') {
          const ans = currentState.interactiveAnswers[`t_${task.taskNumber}`] ?? '';
          if (ans.trim()) {
            const res = matchAnswer(ans, { acceptedRo: [task.modelAnswerRo.replace(/\n/g, ' ')] }, 'ro_en');
            nextScores[task.taskNumber] = res.isCorrect ? task.maxPoints : Math.round(task.maxPoints / 2);
          }
        }
      });
    }
    onUpdateVariantState(variant.id, {
      ...currentState,
      checked: true,
      selfScores: nextScores,
    });
    setConfirmOpen(false);
    setTimerRunning(false);
  };

  const handleResetVariant = () => {
    onUpdateVariantState(variant.id, {
      mode: currentState.mode,
      checked: false,
      interactiveAnswers: {},
      selfScores: {},
    });
  };

  return (
    <div className="space-y-6">
      {/* Variant Selector + Mode + Timer */}
      <div className="os-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">
              Раздел 9 · Полные пробные экзамены (стр. 6–68) · Словарь: {VOCAB_LEVEL_META[vocabLevel].label}
            </div>
            <h2 className="text-[24px] text-ink-black leading-[1.2]">5 самых вероятных вариантов сессии</h2>
          </div>

          {/* 120-min timer widget */}
          <div className="flex flex-wrap items-center gap-2 bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] rounded-full px-3.5 py-1.5 self-start">
            <Clock className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff]" />
            <span className="text-[15px] text-ink-black font-mono tabular-nums">
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="w-7 h-7 rounded-full bg-white dark:bg-[#22242a] border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black flex items-center justify-center hover:border-[#5f79ff] dark:hover:border-[#6e82e0] cursor-pointer"
              title={timerRunning ? 'Пауза' : 'Старт таймера'}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(120 * 60);
              }}
              className="w-7 h-7 rounded-full bg-white dark:bg-[#22242a] border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black flex items-center justify-center hover:border-black dark:hover:border-[#6e82e0] cursor-pointer"
              title="Сбросить на 120 мин"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 5 Variant pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {EXAM_VARIANTS.map((v) => {
            const active = v.id === variant.id;
            const st = variantStates[v.id];
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSelectedId(v.id);
                  setConfirmOpen(false);
                }}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f]'
                    : 'border-[#e5e5e5] dark:border-[#363943] bg-white dark:bg-[#262930] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                }`}
              >
                <div className="flex items-center justify-between text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
                  <span>Вариант {v.number}</span>
                  {st?.checked && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-ink-black dark:text-[#6ee7b7] fill-[#01fe93] dark:fill-[#1d3128]" />
                  )}
                </div>
                <div className="text-[14px] text-ink-black mt-0.5 line-clamp-1">{v.author}</div>
                <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">{v.sourcePages}</div>
              </button>
            );
          })}
        </div>

        {/* Two Modes Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#f5f5f5] dark:border-[#33363f]">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMode('notebook')}
              className={`os-pill-btn px-4 py-2 text-[14px] border flex items-center gap-1.5 cursor-pointer ${
                currentState.mode === 'notebook'
                  ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                  : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
              }`}
            >
              <FileText className="w-4 h-4" /> Режим тетради (Чистый бланк)
            </button>
            <button
              type="button"
              onClick={() => setMode('interactive')}
              className={`os-pill-btn px-4 py-2 text-[14px] border flex items-center gap-1.5 cursor-pointer ${
                currentState.mode === 'interactive'
                  ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                  : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
              }`}
            >
              <Sparkles className="w-4 h-4" /> Интерактивный режим
            </button>
          </div>

          {currentState.checked && (
            <button
              type="button"
              onClick={handleResetVariant}
              className="os-pill-btn px-3.5 py-1.5 text-[13px] border border-[#a6a6a6] dark:border-[#3e424d] text-[#4d4d4d] dark:text-[#b5bac5] hover:text-black dark:hover:text-[#eceef2] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Начать вариант заново
            </button>
          )}
        </div>
      </div>

      {/* Reading Text Card */}
      <div className="os-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
              {variant.author} · {variant.sourcePages}
            </div>
            <h3 className="font-editorial text-[28px] sm:text-[34px] text-ink-black leading-[1.05] mt-1">
              {variant.textTitleRo}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowGlossary((s) => !s)}
            className="os-pill-btn px-3.5 py-1.5 text-[13px] border border-[#a6a6a6] dark:border-[#3e424d] bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0] flex items-center gap-1.5 cursor-pointer"
          >
            {showGlossary ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showGlossary ? 'Скрыть подсказки слов' : 'Словарь к тексту'}
          </button>
        </div>

        <div className="space-y-3 text-[15px] text-ink-black leading-[1.6] bg-[#f5f5f5] dark:bg-[#2a2d34] rounded-2xl p-4 sm:p-5 border border-[#e5e5e5] dark:border-[#363943]">
          {variant.textContentRo.map((para, idx) => (
            <RomanianText key={`${variant.id}-${vocabLevel}-p-${idx}`} text={para} hintLimit={6} />
          ))}
        </div>

        {showGlossary && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
            {variant.glossary.map((g) => (
              <div
                key={g.ro}
                className="rounded-[12px] border border-[#e5e5e5] dark:border-[#353843] bg-transparent dark:bg-[#25282f] px-3 py-2 text-[13px]"
              >
                <span className="text-ink-black">{g.ro}</span>
                <span className="text-[#707070] dark:text-[#8e94a3]"> — {g.ru}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Answer verification header when checked */}
      {currentState.checked && (
        <div className="os-card p-5 sm:p-6 border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/10 dark:bg-[#1d3128] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[12px] text-ink-black flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff]" /> Сверка и самооценка
              </div>
              <h3 className="text-[22px] text-ink-black mt-1">
                Итого: {totalEarnedPoints} из {maxTotalPoints} б. → Примерная оценка: {gradeInfo.grade}
              </h3>
              <p className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5] mt-0.5">{gradeInfo.comment}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 self-start">
              <button
                type="button"
                onClick={() => setAnswerDetailMode('only_answers')}
                className={`os-pill-btn px-3.5 py-2 text-[13px] border cursor-pointer ${
                  answerDetailMode === 'only_answers'
                    ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                    : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
                }`}
              >
                Только ответы
              </button>
              <button
                type="button"
                onClick={() => setAnswerDetailMode('detailed')}
                className={`os-pill-btn px-3.5 py-2 text-[13px] border cursor-pointer ${
                  answerDetailMode === 'detailed'
                    ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                    : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
                }`}
              >
                Ответы + подробное объяснение
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8 Exam Tasks */}
      <div className="space-y-4">
        {variant.tasks.map((task) => {
          const isTextFree = Boolean(textInputTasks[task.taskNumber]);
          const currentScore = currentState.selfScores[task.taskNumber] ?? 0;

          return (
            <div key={task.taskNumber} className="os-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
                    Задание № {task.taskNumber} · {task.titleRo}
                  </span>
                  <h4 className="text-[17px] text-ink-black mt-1 leading-[1.35]">
                    <RomanianText text={task.instructionRu} hintLimit={5} />
                  </h4>
                  {task.hintRu && (
                    <div className="mt-2">
                      <QuestionHintToggle
                        hint={task.hintRu}
                        resetKey={`${variant.id}-${task.taskNumber}-${vocabLevel}`}
                      />
                    </div>
                  )}
                </div>
                <span className="px-3 py-1 rounded-full bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] text-[12px] text-[#4d4d4d] dark:text-[#b5bac5] shrink-0">
                  макс. {task.maxPoints} б.
                </span>
              </div>

              {/* Interactive mode controls */}
              {currentState.mode === 'interactive' && (
                <div className="space-y-3 pt-1">
                  {task.interactiveType === 'multi_input' && task.subPrompts && (
                    <div className="space-y-3">
                      <p className="text-[13px] text-[#707070] dark:text-[#8e94a3]">{task.promptRo}</p>
                      {task.subPrompts.map((sp, sIdx) => {
                        const key = `t_${task.taskNumber}_s_${sIdx}`;
                        const savedAns = currentState.interactiveAnswers[key] ?? '';
                        return (
                          <div
                            key={key}
                            className="rounded-[12px] bg-[#f5f5f5] dark:bg-[#2a2d34] border border-transparent dark:border-[#363943] p-3.5 space-y-2"
                          >
                            <div className="text-[14px] text-ink-black">{sp.label}</div>
                            <SmartAnswerInput
                              acceptedRo={sp.accepted}
                              ruMeanings={sp.ruMeanings}
                              allowedModes={['ro_strict', 'ro_en', 'ru_translit']}
                              resetKey={`${variant.id}-${task.taskNumber}-${sIdx}`}
                              onEvaluated={(_res, raw) => {
                                onUpdateVariantState(variant.id, {
                                  ...currentState,
                                  interactiveAnswers: {
                                    ...currentState.interactiveAnswers,
                                    [key]: raw,
                                  },
                                });
                              }}
                            />
                            {savedAns && (
                              <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
                                Записано в черновик: «{savedAns}»
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {task.interactiveType === 'choice' && task.options && (
                    <div className="space-y-2">
                      <p className="text-[13px] text-[#707070] dark:text-[#8e94a3]">{task.promptRo}</p>
                      {shuffleWithSeed(task.options, `${variant.id}:${task.taskNumber}`, true).map((opt) => {
                        const key = `t_${task.taskNumber}`;
                        const chosen = currentState.interactiveAnswers[key] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              onUpdateVariantState(variant.id, {
                                ...currentState,
                                interactiveAnswers: {
                                  ...currentState.interactiveAnswers,
                                  [key]: opt,
                                },
                              })
                            }
                            className={`w-full text-left px-4 py-3 rounded-[12px] border text-[15px] cursor-pointer transition-colors ${
                              chosen
                                ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/35 dark:bg-[#2b334f] text-ink-black'
                                : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {task.interactiveType === 'puzzle' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[13px] text-[#707070] dark:text-[#8e94a3]">{task.promptRo}</p>
                        <button
                          type="button"
                          onClick={() =>
                            setTextInputTasks((prev) => ({
                              ...prev,
                              [task.taskNumber]: !prev[task.taskNumber],
                            }))
                          }
                          className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] underline cursor-pointer"
                        >
                          {isTextFree ? 'Переключить на сборку блоков' : 'Написать свой ответ текстом'}
                        </button>
                      </div>

                      {!isTextFree && task.puzzleTokens ? (
                        <SmartAnswerInput
                          acceptedRo={[task.modelAnswerRo.replace(/\n/g, ' ')]}
                          puzzleTokens={task.puzzleTokens}
                          allowedModes={['puzzle']}
                          defaultMode="puzzle"
                          resetKey={`${variant.id}-${vocabLevel}-${task.taskNumber}-${isTextFree}`}
                          onEvaluated={(_res, raw) => {
                            onUpdateVariantState(variant.id, {
                              ...currentState,
                              interactiveAnswers: {
                                ...currentState.interactiveAnswers,
                                [`t_${task.taskNumber}`]: raw,
                              },
                            });
                          }}
                        />
                      ) : (
                        <textarea
                          rows={4}
                          lang="ro"
                          value={currentState.interactiveAnswers[`t_${task.taskNumber}`] ?? ''}
                          onChange={(e) =>
                            onUpdateVariantState(variant.id, {
                              ...currentState,
                              interactiveAnswers: {
                                ...currentState.interactiveAnswers,
                                [`t_${task.taskNumber}`]: e.target.value,
                              },
                            })
                          }
                          placeholder="Напишите свой ответ на румынском (можно с диакритикой или без)..."
                          className="w-full p-3.5 rounded-[12px] border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#1d1f24] text-ink-black placeholder:text-[#8c8c8c] dark:placeholder:text-[#7c8393] text-[15px] focus:outline-none focus:border-[#5f79ff] dark:focus:border-[#6e82e0]"
                        />
                      )}
                      {currentState.interactiveAnswers[`t_${task.taskNumber}`] && (
                        <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
                          Ваш ответ сохранён для сверки.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Verification Reveal Panel */}
              {currentState.checked && (
                <div className="rounded-2xl border border-[#e5e5e5] dark:border-[#363943] bg-[#f5f5f5] dark:bg-[#2a2d34] p-4 space-y-3">
                  <div>
                    <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">Эталонный ответ:</div>
                    <div className="text-[15px] text-ink-black bg-white dark:bg-[#1e2025] rounded-[12px] p-3 border border-[#e5e5e5] dark:border-[#353843] whitespace-pre-line">
                      {answerDetailMode === 'only_answers' ? (
                        task.shortAnswerRu
                      ) : (
                        <RomanianText text={task.modelAnswerRo} className="whitespace-pre-line" hintLimit={5} />
                      )}
                    </div>
                  </div>

                  {answerDetailMode === 'detailed' && (
                    <div className="space-y-1.5 text-[14px] text-[#4d4d4d] dark:text-[#b5bac5]">
                      <div>
                        <span className="text-ink-black">Почему так и как ставят баллы: </span>
                        {task.detailedExplanationRu}
                      </div>
                      <div className="text-[13px] text-[#707070] dark:text-[#8e94a3]">
                        Критерии: {task.scoringCriteriaRu}
                      </div>
                    </div>
                  )}

                  {/* Self-assessment point selector */}
                  <div className="pt-2 border-t border-[#e5e5e5] dark:border-[#363943] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13px] text-ink-black">
                      Самооценка (поставь себе баллы за № {task.taskNumber}):
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {Array.from({ length: task.maxPoints + 1 }, (_, p) => p).map((pts) => (
                        <button
                          key={pts}
                          type="button"
                          onClick={() =>
                            onUpdateVariantState(variant.id, {
                              ...currentState,
                              selfScores: {
                                ...currentState.selfScores,
                                [task.taskNumber]: pts,
                              },
                            })
                          }
                          className={`w-8 h-8 rounded-full text-[13px] border cursor-pointer ${
                            currentScore === pts
                              ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                              : 'bg-white dark:bg-[#22242a] text-ink-black border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                          }`}
                        >
                          {pts}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Check Answers CTA */}
      {!currentState.checked && (
        <div className="os-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[16px] text-ink-black">Готовы сверить вариант с эталонами?</div>
            <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
              {currentState.mode === 'notebook'
                ? 'Убедитесь, что все 8 заданий уже написаны в вашей тетради.'
                : 'Откроются эталоны и подробный разбор для всех 8 заданий.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="os-pill-btn px-6 py-3 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[15px] shrink-0 cursor-pointer"
          >
            Проверить ответы
          </button>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 dark:bg-black/65 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#22242a] border border-[#a6a6a6] dark:border-[#363943] rounded-2xl p-6 space-y-4">
            <h3 className="text-[20px] text-ink-black">Открыть ответы и разбор?</h3>
            <p className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5]">
              {currentState.mode === 'notebook'
                ? 'После подтверждения закроется режим чистого бланка без подсказок и откроется сверка по всем 8 заданиям.'
                : 'Мы проверим интерактивные задания и откроем эталонные ответы для самооценки.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleConfirmCheck}
                className="flex-1 os-pill-btn py-2.5 px-4 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] cursor-pointer"
              >
                Да, проверить
              </button>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="flex-1 os-pill-btn py-2.5 px-4 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] cursor-pointer"
              >
                Вернуться к решению
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
