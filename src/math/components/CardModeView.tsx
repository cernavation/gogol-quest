import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { fireCelebrationConfetti } from '../confetti';
import { estimateProblemMinutes } from '../mentor';
import { DIFFICULTY_META } from '../topicsMeta';
import type { MathCardProblem } from '../types';
import { MathSvgGraphic } from './MathSvgGraphic';
import { RichMathText } from './RichMathText';

interface CardModeViewProps {
  problems: MathCardProblem[];
  onMentorNotice: (msg: string) => void;
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function CardModeView({ problems, onMentorNotice }: CardModeViewProps) {
  const { progress, recordMathResult } = useAuth();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [attemptSeed, setAttemptSeed] = useState(() => Math.floor(Math.random() * 100000));
  const [chosenOptionId, setChosenOptionId] = useState<string | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const problem = problems[selectedIdx] ?? problems[0];

  useEffect(() => {
    startTimeRef.current = Date.now();
    setChosenOptionId(null);
    setAttemptSeed((s) => s + 17);
  }, [problem?.id]);

  // Guaranteed random permutation on every mount/retry (never keeps correct answer first!)
  const shuffledOptions = useMemo(() => {
    if (!problem) return [];
    const mixed = shuffleWithSeed(problem.options, attemptSeed);
    if (mixed.length > 1 && mixed[0].id === problem.correctOptionId && attemptSeed % 2 === 0) {
      return [...mixed.slice(1), mixed[0]];
    }
    return mixed;
  }, [problem, attemptSeed]);

  if (!problem) {
    return (
      <div className="notion-card p-6 text-center space-y-2">
        <p className="text-[16px] font-medium text-black dark:text-[#e2e4e9]">
          Карточки для этой темы появятся на Этапах 2–4
        </p>
        <p className="text-[14px] text-[#615d59] dark:text-[#a5a8b1]">
          На Этапе 1 полные демо-режимы уже доступны в темах № 1 (Множества) и № 4 (Логарифмы).
        </p>
      </div>
    );
  }

  const diff = DIFFICULTY_META[problem.difficulty];
  const userLevel = progress.lv[String(problem.topicId)] ?? 3;
  const estMin = estimateProblemMinutes(problem, userLevel);
  const isAnswered = chosenOptionId !== null;
  const isCorrect = chosenOptionId === problem.correctOptionId;

  const handleSelect = (optId: string) => {
    if (isAnswered) return;
    setChosenOptionId(optId);
    const correct = optId === problem.correctOptionId;
    const elapsedSec = Math.max(2, Math.round((Date.now() - startTimeRef.current) / 1000));
    const outcome = recordMathResult({
      problemId: problem.id,
      topicId: problem.topicId,
      difficulty: problem.difficulty,
      isCorrect: correct,
      elapsedSec,
    });

    if (correct) {
      if (problem.difficulty === 'expert' || outcome.leveledUpTo) {
        fireCelebrationConfetti(true);
      } else {
        fireCelebrationConfetti(false);
      }
      if (outcome.leveledUpTo) {
        onMentorNotice(`Отлично! Уровень темы вырос до ${outcome.leveledUpTo}/10.`);
      } else {
        onMentorNotice('Блиц-задача решена верно!');
      }
    }
  };

  const handleRetry = () => {
    setChosenOptionId(null);
    setAttemptSeed(Math.floor(Math.random() * 100000));
    startTimeRef.current = Date.now();
  };

  return (
    <div className="space-y-4">
      {problems.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {problems.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium border cursor-pointer transition-colors ${
                idx === selectedIdx
                  ? 'bg-[#0075de] dark:bg-[#3b78b8] text-white border-[#0075de] dark:border-[#5ca3eb]'
                  : 'bg-white dark:bg-[#202126] text-black dark:text-[#d5d8e0] border-black/[0.1] dark:border-white/[0.1]'
              }`}
            >
              Карточка #{idx + 1}
            </button>
          ))}
        </div>
      )}

      <div className="notion-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`rounded-full px-3 py-0.5 text-[12px] font-medium ${diff.badgeClass}`}>
              {diff.label}
            </span>
            <span className="text-[12px] text-[#757575] dark:text-[#898d98]">Расчёт: ~{estMin} мин</span>
            {progress.solved.includes(problem.id) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-2.5 py-0.5 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Решено
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#615d59] dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] cursor-pointer px-2.5 py-1 rounded-[6px] hover:bg-black/5 dark:hover:bg-white/[0.06]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Перемешать
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
            {problem.title}
          </h3>
          <div className="text-[15px] sm:text-[16px] text-black/90 dark:text-[#d5d8e0] leading-[1.55]">
            <RichMathText text={problem.prompt} />
          </div>
          {problem.svgKind && <MathSvgGraphic kind={problem.svgKind} />}
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {shuffledOptions.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D', 'E'][idx] ?? String(idx + 1);
            const isChosen = chosenOptionId === opt.id;
            const isRightOpt = opt.id === problem.correctOptionId;

            let borderCls =
              'border-black/[0.1] dark:border-white/[0.1] bg-white dark:bg-[#26282e] hover:border-[#0075de] dark:hover:border-[#5ca3eb] hover:bg-[#e6f3fe]/30 dark:hover:bg-[#1e2a38]/60';
            if (isAnswered) {
              if (isRightOpt) {
                borderCls = 'border-[#0075de] dark:border-[#5ca3eb] bg-[#e6f3fe]/60 dark:bg-[#1e2a38]/85';
              } else if (isChosen && !isRightOpt) {
                borderCls = 'border-[#f64932] dark:border-[#a8463c] bg-[#ffe8e4] dark:bg-[#382120]';
              } else {
                borderCls = 'border-black/[0.07] dark:border-white/[0.06] bg-[#faf9f8] dark:bg-[#1c1d22] opacity-65';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left rounded-[12px] border p-3.5 sm:p-4 transition-all flex items-center justify-between gap-3 min-h-[52px] ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${borderCls}`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-black/[0.12] dark:border-white/[0.14] bg-white dark:bg-[#202126] text-[12px] font-semibold text-black dark:text-[#e2e4e9]">
                    {letter}
                  </span>
                  <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center gap-2.5">
                    {opt.svgKind && <MathSvgGraphic kind={opt.svgKind} compact />}
                    <span className="text-[14px] sm:text-[15px] text-black dark:text-[#e2e4e9]">
                      <RichMathText text={opt.label} />
                    </span>
                  </div>
                </div>

                {isAnswered && isRightOpt && (
                  <CheckCircle2 className="w-5 h-5 text-[#0075de] dark:text-[#7db2eb] shrink-0" />
                )}
                {isAnswered && isChosen && !isRightOpt && (
                  <XCircle className="w-5 h-5 text-[#e32d14] dark:text-[#ec8b7f] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-[12px] border p-4 space-y-2 ${
              isCorrect
                ? 'border-[#0075de]/30 dark:border-[#4b7fb5]/45 bg-[#e6f3fe]/50 dark:bg-[#1e2a38]/80'
                : 'border-[#f64932]/35 dark:border-[#a8463c]/55 bg-[#ffe8e4]/60 dark:bg-[#382120]/85'
            }`}
          >
            <div className="flex items-center gap-2 text-[14px] font-semibold text-black dark:text-[#e2e4e9]">
              <Sparkles className="w-4 h-4 text-[#0075de] dark:text-[#7db2eb]" />
              <span>{isCorrect ? 'Верно! Отличная реакция.' : 'Есть ошибка — сохранили задачу в «Мои ошибки».'}</span>
            </div>
            <p className="text-[14px] text-black/85 dark:text-[#d5d8e0] leading-[1.5]">
              <RichMathText text={problem.explanation} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
