import { useEffect, useRef, useState } from 'react';
import {
  ArrowRightLeft,
  Check,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  ListOrdered,
  X,
} from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { fireCelebrationConfetti } from '../confetti';
import { estimateProblemMinutes } from '../mentor';
import { DIFFICULTY_META } from '../topicsMeta';
import type { MathNotebookProblem } from '../types';
import { RichMathText } from './RichMathText';

interface NotebookModeViewProps {
  problems: MathNotebookProblem[];
  onMentorNotice: (msg: string) => void;
}

export function NotebookModeView({ problems, onMentorNotice }: NotebookModeViewProps) {
  const { progress, setNotationStyle, recordMathResult } = useAuth();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const problem = problems[selectedIdx] ?? problems[0];

  const [revealedSteps, setRevealedSteps] = useState<Record<number, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [openWhy, setOpenWhy] = useState<Record<number, boolean>>({});
  const [revealFinal, setRevealFinal] = useState(false);
  const [selfAssessed, setSelfAssessed] = useState<'idle' | 'done' | 'error'>('idle');
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    setRevealedSteps({});
    setRevealedHints({});
    setOpenWhy({});
    setRevealFinal(false);
    setSelfAssessed('idle');
    startTimeRef.current = Date.now();
  }, [problem?.id]);

  if (!problem) {
    return (
      <div className="notion-card p-6 text-center space-y-2">
        <p className="text-[16px] font-medium text-black dark:text-[#e2e4e9]">
          Задачи для тетрадки по этой теме появятся на Этапах 2–4
        </p>
        <p className="text-[14px] text-[#615d59] dark:text-[#a5a8b1]">
          Откройте темы № 1 (Множества) или № 4 (Логарифмы), чтобы протестировать пошагового репетитора.
        </p>
      </div>
    );
  }

  const diff = DIFFICULTY_META[problem.difficulty];
  const userLevel = progress.lv[String(problem.topicId)] ?? 3;
  const estMin = estimateProblemMinutes(problem, userLevel);
  const style = progress.style;

  const handleOpenAll = () => {
    const allSteps: Record<number, boolean> = {};
    problem.steps.forEach((_, idx) => {
      allSteps[idx] = true;
    });
    setRevealedSteps(allSteps);
    setRevealFinal(true);
  };

  const handleSelfAssess = (isCorrect: boolean) => {
    setSelfAssessed(isCorrect ? 'done' : 'error');
    const elapsedSec = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));
    const outcome = recordMathResult({
      problemId: problem.id,
      topicId: problem.topicId,
      difficulty: problem.difficulty,
      isCorrect,
      elapsedSec,
    });

    if (isCorrect) {
      fireCelebrationConfetti(problem.difficulty === 'expert' || Boolean(outcome.leveledUpTo));
      if (problem.difficulty === 'expert') {
        onMentorNotice('Задача со звёздочкой * решена! Блестящий результат уровня 9+!');
      } else if (outcome.leveledUpTo) {
        onMentorNotice(`Отлично! Уровень темы вырос до ${outcome.leveledUpTo}/10.`);
      } else {
        onMentorNotice('Записали задачу в решённые!');
      }
    } else {
      onMentorNotice('Задача отправлена в очередь «Мои ошибки» для повторения.');
    }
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
              className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium border cursor-pointer ${
                idx === selectedIdx
                  ? 'bg-[#0075de] dark:bg-[#3b78b8] text-white border-[#0075de] dark:border-[#5ca3eb]'
                  : 'bg-white dark:bg-[#202126] text-black dark:text-[#d5d8e0] border-black/[0.1] dark:border-white/[0.1]'
              }`}
            >
              Тетрадка #{idx + 1}
            </button>
          ))}
        </div>
      )}

      <div className="notion-card p-5 sm:p-6 space-y-5">
        {/* Top Meta + Notation Style Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`rounded-full px-3 py-0.5 text-[12px] font-medium ${diff.badgeClass}`}>
              {diff.label}
            </span>
            <span className="text-[12px] text-[#757575] dark:text-[#898d98]">Расчёт на бумаге: ~{estMin} мин</span>
            {progress.solved.includes(problem.id) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-2.5 py-0.5 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Решено
              </span>
            )}
          </div>

          <div className="inline-flex items-center rounded-[8px] border border-black/[0.1] dark:border-white/[0.1] bg-[#f6f5f4] dark:bg-[#191a1e] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setNotationStyle('steps')}
              className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                style === 'steps'
                  ? 'bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]'
                  : 'text-[#615d59] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9]'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              По действиям
            </button>
            <button
              type="button"
              onClick={() => setNotationStyle('inline')}
              className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                style === 'inline'
                  ? 'bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]'
                  : 'text-[#615d59] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9]'
              }`}
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              В строчку (⇔ / ⇒)
            </button>
          </div>
        </div>

        {/* Problem Statement */}
        <div className="space-y-2">
          <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
            {problem.title}
          </h3>
          <div className="rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e] p-4 text-[15px] sm:text-[16px] text-black dark:text-[#e2e4e9] leading-[1.6]">
            <RichMathText text={problem.prompt} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[13px] text-[#615d59] dark:text-[#a5a8b1]">
            Решай в обычной тетради и открывай шаги только для сверки:
          </span>
          <button
            type="button"
            onClick={handleOpenAll}
            className="notion-btn-outlined px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Открыть всё решение сразу
          </button>
        </div>

        {/* Steps List */}
        <div className="space-y-3">
          {problem.steps.map((step, idx) => {
            const stepOpen = Boolean(revealedSteps[idx]);
            const hintOpen = Boolean(revealedHints[idx]);
            const whyOpen = Boolean(openWhy[idx]);

            return (
              <div
                key={idx}
                className="rounded-[12px] border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#23242a] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[14px] font-semibold text-black dark:text-[#e2e4e9]">
                    <RichMathText text={step.title} />
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setRevealedHints((p) => ({ ...p, [idx]: !p[idx] }))}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-black/[0.1] dark:border-white/[0.1] bg-[#faf9f8] dark:bg-[#2a2c33] px-2.5 py-1 text-[12px] font-medium text-[#615d59] dark:text-[#c7cad3] hover:text-black dark:hover:text-[#e2e4e9] cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-[#e89d01] dark:text-[#e0ba63]" />
                      Подсказка
                    </button>

                    <button
                      type="button"
                      onClick={() => setRevealedSteps((p) => ({ ...p, [idx]: !p[idx] }))}
                      className="inline-flex items-center gap-1 rounded-[6px] bg-[#e6f3fe] dark:bg-[#1e2a38] px-2.5 py-1 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb] hover:bg-[#d6ecfd] dark:hover:bg-[#253445] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {stepOpen ? 'Скрыть шаг' : 'Открыть шаг'}
                    </button>

                    <button
                      type="button"
                      title="Почему именно такой шаг и откуда это взялось?"
                      onClick={() => setOpenWhy((p) => ({ ...p, [idx]: !p[idx] }))}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-bold cursor-pointer transition-colors ${
                        whyOpen
                          ? 'border-[#0075de] dark:border-[#5ca3eb] bg-[#0075de] dark:bg-[#3b78b8] text-white'
                          : 'border-black/[0.15] dark:border-white/[0.15] bg-white dark:bg-[#26282e] text-[#615d59] dark:text-[#a5a8b1] hover:border-black dark:hover:border-white/40 hover:text-black dark:hover:text-[#e2e4e9]'
                      }`}
                      aria-label="Почему такой шаг?"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {hintOpen && (
                  <div className="rounded-[8px] bg-[#ffb110]/15 dark:bg-[#382d1a] border border-[#ffb110]/40 dark:border-[#9e7d32]/50 px-3 py-2 text-[13px] text-black/85 dark:text-[#e5d9be]">
                    <span className="font-semibold">Намёк: </span>
                    <RichMathText text={step.hint} />
                  </div>
                )}

                {stepOpen && (
                  <div className="rounded-[8px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#1c1d22] px-3.5 py-2.5 text-[14px] text-black dark:text-[#e2e4e9] leading-[1.6] overflow-x-auto">
                    <RichMathText text={style === 'steps' ? step.stepsStyle : step.inlineStyle} />
                  </div>
                )}

                {whyOpen && (
                  <div className="rounded-[8px] border border-[#0075de]/25 dark:border-[#4b7fb5]/40 bg-[#e6f3fe]/50 dark:bg-[#1e2a38]/80 px-3.5 py-2.5 text-[13px] text-black/85 dark:text-[#d5d8e0] leading-[1.5]">
                    <div className="font-semibold text-[#0075de] dark:text-[#7db2eb] mb-0.5">
                      Почему именно такой шаг и откуда это взялось?
                    </div>
                    <RichMathText text={step.whyExplanation} />
                  </div>
                )}
              </div>
            );
          })}

          {/* Final Answer Box */}
          <div className="rounded-[12px] border border-black/[0.08] dark:border-white/[0.08] bg-[#f6f5f4] dark:bg-[#191a1e] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-[14px] font-semibold text-black dark:text-[#e2e4e9]">Итоговый ответ</div>
            {revealFinal ? (
              <div className="text-[15px] font-semibold text-[#0075de] dark:text-[#7db2eb]">
                <RichMathText text={problem.finalAnswer} />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealFinal(true)}
                className="notion-btn-ghost-blue px-3 py-1.5 text-[12px] cursor-pointer"
              >
                Показать итоговый ответ
              </button>
            )}
          </div>
        </div>

        {/* Self-assessment footer */}
        <div className="pt-2 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
            Как получилось в тетрадке?
          </span>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelfAssess(true)}
              className={`px-4 py-2 rounded-[8px] text-[14px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                selfAssessed === 'done'
                  ? 'bg-[#0075de] dark:bg-[#3b78b8] text-white'
                  : 'bg-[#e6f3fe] dark:bg-[#1e2a38] text-[#0075de] dark:text-[#7db2eb] hover:bg-[#d6ecfd] dark:hover:bg-[#253445]'
              }`}
            >
              <Check className="w-4 h-4" />
              Решил сам ✓
            </button>

            <button
              type="button"
              onClick={() => handleSelfAssess(false)}
              className={`px-4 py-2 rounded-[8px] text-[14px] font-medium border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                selfAssessed === 'error'
                  ? 'border-[#e32d14] dark:border-[#a8463c] bg-[#ffe8e4] dark:bg-[#382120] text-[#c62814] dark:text-[#f2b3aa]'
                  : 'border-black/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] hover:border-[#f64932] dark:hover:border-[#cf5a48] hover:text-[#c62814] dark:hover:text-[#ec8b7f]'
              }`}
            >
              <X className="w-4 h-4" />
              Была ошибка — в разбор ✗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
