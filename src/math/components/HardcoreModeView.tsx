import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, NotebookPen, RotateCcw, Send, XCircle } from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { checkStructuredAnswer } from '../answerChecker';
import { fireCelebrationConfetti } from '../confetti';
import { estimateProblemMinutes } from '../mentor';
import { DIFFICULTY_META } from '../topicsMeta';
import type { MathHardcoreProblem } from '../types';
import { MathKeyboard } from './MathKeyboard';
import { RichMathText } from './RichMathText';

interface HardcoreModeViewProps {
  problems: MathHardcoreProblem[];
  onMentorNotice: (msg: string) => void;
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function HardcoreModeView({ problems, onMentorNotice }: HardcoreModeViewProps) {
  const { progress, recordMathResult } = useAuth();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const problem = problems[selectedIdx] ?? problems[0];

  const [slots, setSlots] = useState<string[]>(['', '']);
  const [scratchpad, setScratchpad] = useState('');
  const [showScratchpad, setShowScratchpad] = useState(true);
  const [activeField, setActiveField] = useState<'scratch' | number>(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(true);
  const [checkedStatus, setCheckedStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const slotRefs = useRef<(HTMLInputElement | null)[]>([]);
  const scratchRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setSlots(['', '']);
    setScratchpad('');
    setElapsedSec(0);
    setRunning(true);
    setCheckedStatus('idle');
    setActiveField(0);
  }, [problem?.id]);

  useEffect(() => {
    if (!running || !problem) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, problem]);

  if (!problem) {
    return (
      <div className="notion-card p-6 text-center space-y-2">
        <p className="text-[16px] font-medium text-black dark:text-[#e2e4e9]">
          Интерактивные задачи этой темы откроются на Этапах 2–4
        </p>
        <p className="text-[14px] text-[#615d59] dark:text-[#a5a8b1]">
          Протестируйте хардкор-режим с клавиатурой и таймером в темах № 1 (Множества) и № 4 (Логарифмы).
        </p>
      </div>
    );
  }

  const diff = DIFFICULTY_META[problem.difficulty];
  const userLevel = progress.lv[String(problem.topicId)] ?? 3;
  const estMin = estimateProblemMinutes(problem, userLevel);
  const estSec = estMin * 60;
  const overPace = elapsedSec > estSec;

  const insertTokenIntoActive = (token: string, backOffset = 0) => {
    if (activeField === 'scratch') {
      const el = scratchRef.current;
      const start = el?.selectionStart ?? scratchpad.length;
      const end = el?.selectionEnd ?? scratchpad.length;
      const next = scratchpad.slice(0, start) + token + scratchpad.slice(end);
      setScratchpad(next);
      window.requestAnimationFrame(() => {
        if (el) {
          el.focus();
          const pos = start + token.length - backOffset;
          el.setSelectionRange(pos, pos);
        }
      });
      return;
    }

    const slotIdx = typeof activeField === 'number' ? activeField : 0;
    const el = slotRefs.current[slotIdx];
    const current = slots[slotIdx] ?? '';
    const start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    const nextVal = current.slice(0, start) + token + current.slice(end);
    setSlots((prev) => prev.map((v, i) => (i === slotIdx ? nextVal : v)));
    window.requestAnimationFrame(() => {
      if (el) {
        el.focus();
        const pos = start + token.length - backOffset;
        el.setSelectionRange(pos, pos);
      }
    });
  };

  const handleBackspace = () => {
    if (activeField === 'scratch') {
      const el = scratchRef.current;
      const start = el?.selectionStart ?? scratchpad.length;
      const end = el?.selectionEnd ?? scratchpad.length;
      if (start === 0 && end === 0) return;
      const next =
        start !== end
          ? scratchpad.slice(0, start) + scratchpad.slice(end)
          : scratchpad.slice(0, start - 1) + scratchpad.slice(end);
      setScratchpad(next);
      return;
    }

    const slotIdx = typeof activeField === 'number' ? activeField : 0;
    const el = slotRefs.current[slotIdx];
    const current = slots[slotIdx] ?? '';
    const start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    if (start === 0 && end === 0) return;
    const nextVal =
      start !== end
        ? current.slice(0, start) + current.slice(end)
        : current.slice(0, start - 1) + current.slice(end);
    setSlots((prev) => prev.map((v, i) => (i === slotIdx ? nextVal : v)));
  };

  const handleClearActive = () => {
    if (activeField === 'scratch') {
      setScratchpad('');
    } else {
      const slotIdx = typeof activeField === 'number' ? activeField : 0;
      setSlots((prev) => prev.map((v, i) => (i === slotIdx ? '' : v)));
    }
  };

  const handleCheck = () => {
    const ok = checkStructuredAnswer(problem.answerTemplate, slots);
    setCheckedStatus(ok ? 'correct' : 'wrong');
    setRunning(false);
    const outcome = recordMathResult({
      problemId: problem.id,
      topicId: problem.topicId,
      difficulty: problem.difficulty,
      isCorrect: ok,
      elapsedSec: Math.max(2, elapsedSec),
    });

    if (ok) {
      fireCelebrationConfetti(problem.difficulty === 'expert' || Boolean(outcome.leveledUpTo));
      onMentorNotice(
        outcome.leveledUpTo
          ? `Хардкор пройден! Уровень темы повышен до ${outcome.leveledUpTo}/10.`
          : 'Итоговый ответ точен! Отличная работа.'
      );
    }
  };

  const handleReset = () => {
    setSlots(['', '']);
    setCheckedStatus('idle');
    setElapsedSec(0);
    setRunning(true);
  };

  const tpl = problem.answerTemplate;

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
              Хардкор #{idx + 1}
            </button>
          ))}
        </div>
      )}

      <div className="notion-card p-5 sm:p-6 space-y-5">
        {/* Top bar with Difficulty + Timer */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`rounded-full px-3 py-0.5 text-[12px] font-medium ${diff.badgeClass}`}>
              {diff.label}
            </span>
            {progress.solved.includes(problem.id) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-2.5 py-0.5 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Решено
              </span>
            )}
          </div>

          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium ${
              overPace
                ? 'border-[#ffb110] dark:border-[#9e7d32] bg-[#fff8e6] dark:bg-[#382d1a] text-[#9a6700] dark:text-[#e0ba63]'
                : 'border-black/[0.1] dark:border-white/[0.1] bg-[#f6f5f4] dark:bg-[#26282e] text-black dark:text-[#e2e4e9]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#0075de] dark:text-[#7db2eb]" />
            <span>Твой темп: {formatTimer(elapsedSec)}</span>
            <span className="text-[#757575] dark:text-[#898d98]">· цель ~{estMin} мин</span>
          </div>
        </div>

        {/* Prompt */}
        <div className="space-y-2">
          <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
            {problem.title}
          </h3>
          <div className="text-[15px] sm:text-[16px] text-black/90 dark:text-[#d5d8e0] leading-[1.55]">
            <RichMathText text={problem.prompt} />
          </div>
        </div>

        {/* Scratchpad toggle & workspace */}
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowScratchpad((v) => !v)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0075de] dark:text-[#7db2eb] hover:underline cursor-pointer"
            >
              <NotebookPen className="w-3.5 h-3.5" />
              {showScratchpad ? 'Скрыть черновик' : 'Открыть черновик для телефона'}
            </button>
            <span className="text-[11px] text-[#757575] dark:text-[#898d98]">
              Черновик не проверяется — для вычислений в дороге
            </span>
          </div>

          {showScratchpad && (
            <textarea
              ref={scratchRef}
              value={scratchpad}
              onFocus={() => setActiveField('scratch')}
              onChange={(e) => setScratchpad(e.target.value)}
              rows={3}
              placeholder="Пиши промежуточные шаги здесь (нажми на поле и используй математическую клавиатуру ниже)..."
              className={`w-full rounded-[10px] border px-3.5 py-2.5 text-[14px] text-black dark:text-[#e2e4e9] placeholder:text-[#757575]/70 dark:placeholder:text-[#80848f] bg-[#faf9f8] dark:bg-[#1c1d22] focus:outline-none transition-colors ${
                activeField === 'scratch'
                  ? 'border-[#0075de] dark:border-[#5ca3eb] bg-white dark:bg-[#26282e]'
                  : 'border-black/[0.1] dark:border-white/[0.1]'
              }`}
            />
          )}
        </div>

        {/* Structured Final Answer */}
        <div className="rounded-[12px] border border-black/[0.1] dark:border-white/[0.1] bg-[#f6f5f4] dark:bg-[#191a1e] p-4 space-y-3">
          <div className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#615d59] dark:text-[#a5a8b1]">
            Итоговый ответ (проверяется математическая эквивалентность)
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[18px] sm:text-[20px] font-semibold text-black dark:text-[#e2e4e9]">
            <span>{tpl.prefix}</span>

            {tpl.kind === 'set' && (
              <div className="inline-flex items-center gap-1.5 flex-wrap">
                <span className="text-[22px] font-normal">{'{'}</span>
                {tpl.slots.map((slot, sIdx) => (
                  <div key={sIdx} className="inline-flex items-center gap-1.5">
                    {sIdx > 0 && <span className="text-[#615d59] dark:text-[#a5a8b1]">;</span>}
                    <input
                      ref={(el) => {
                        slotRefs.current[sIdx] = el;
                      }}
                      type="text"
                      value={slots[sIdx] ?? ''}
                      onFocus={() => setActiveField(sIdx)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSlots((prev) => prev.map((v, i) => (i === sIdx ? val : v)));
                      }}
                      placeholder={slot.placeholder}
                      className={`w-20 sm:w-24 rounded-[8px] border bg-white dark:bg-[#26282e] px-2.5 py-1.5 text-center text-[16px] font-medium text-black dark:text-[#e2e4e9] placeholder:text-[#757575] dark:placeholder:text-[#80848f] focus:outline-none ${
                        activeField === sIdx
                          ? 'border-[#0075de] dark:border-[#5ca3eb]'
                          : 'border-black/[0.15] dark:border-white/[0.15]'
                      }`}
                    />
                  </div>
                ))}
                <span className="text-[22px] font-normal">{'}'}</span>
              </div>
            )}

            {tpl.kind === 'interval' && (
              <div className="inline-flex items-center gap-1.5 flex-wrap">
                <span className="text-[22px] font-normal">{tpl.leftBracket}</span>
                <input
                  ref={(el) => {
                    slotRefs.current[0] = el;
                  }}
                  type="text"
                  value={slots[0] ?? ''}
                  onFocus={() => setActiveField(0)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSlots((prev) => [val, prev[1] ?? '']);
                  }}
                  placeholder={tpl.leftPlaceholder ?? 'a'}
                  className={`w-20 sm:w-28 rounded-[8px] border bg-white dark:bg-[#26282e] px-2.5 py-1.5 text-center text-[16px] font-medium text-black dark:text-[#e2e4e9] placeholder:text-[#757575] dark:placeholder:text-[#80848f] focus:outline-none ${
                    activeField === 0
                      ? 'border-[#0075de] dark:border-[#5ca3eb]'
                      : 'border-black/[0.15] dark:border-white/[0.15]'
                  }`}
                />
                <span className="text-[#615d59] dark:text-[#a5a8b1]">;</span>
                <input
                  ref={(el) => {
                    slotRefs.current[1] = el;
                  }}
                  type="text"
                  value={slots[1] ?? ''}
                  onFocus={() => setActiveField(1)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSlots((prev) => [prev[0] ?? '', val]);
                  }}
                  placeholder={tpl.rightPlaceholder ?? 'b'}
                  className={`w-20 sm:w-28 rounded-[8px] border bg-white dark:bg-[#26282e] px-2.5 py-1.5 text-center text-[16px] font-medium text-black dark:text-[#e2e4e9] placeholder:text-[#757575] dark:placeholder:text-[#80848f] focus:outline-none ${
                    activeField === 1
                      ? 'border-[#0075de] dark:border-[#5ca3eb]'
                      : 'border-black/[0.15] dark:border-white/[0.15]'
                  }`}
                />
                <span className="text-[22px] font-normal">{tpl.rightBracket}</span>
              </div>
            )}

            {tpl.kind === 'single' && (
              <input
                ref={(el) => {
                  slotRefs.current[0] = el;
                }}
                type="text"
                value={slots[0] ?? ''}
                onFocus={() => setActiveField(0)}
                onChange={(e) => setSlots([e.target.value])}
                placeholder={tpl.placeholder ?? 'ответ'}
                className={`w-36 sm:w-44 rounded-[8px] border bg-white dark:bg-[#26282e] px-3 py-1.5 text-center text-[16px] font-medium text-black dark:text-[#e2e4e9] placeholder:text-[#757575] dark:placeholder:text-[#80848f] focus:outline-none ${
                  activeField === 0
                    ? 'border-[#0075de] dark:border-[#5ca3eb]'
                    : 'border-black/[0.15] dark:border-white/[0.15]'
                }`}
              />
            )}
          </div>
        </div>

        {/* Math Keyboard */}
        <MathKeyboard
          onInsert={insertTokenIntoActive}
          onBackspace={handleBackspace}
          onClear={handleClearActive}
        />

        {/* Submit / Reset */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="notion-btn-primary px-5 py-2.5 text-[14px] inline-flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Проверить ответ
          </button>

          {checkedStatus !== 'idle' && (
            <button
              type="button"
              onClick={handleReset}
              className="notion-btn-outlined px-4 py-2.5 text-[14px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Решить ещё раз
            </button>
          )}
        </div>

        {checkedStatus !== 'idle' && (
          <div
            className={`rounded-[12px] border p-4 space-y-2 ${
              checkedStatus === 'correct'
                ? 'border-[#0075de]/30 dark:border-[#4b7fb5]/45 bg-[#e6f3fe]/55 dark:bg-[#1e2a38]/85'
                : 'border-[#f64932]/35 dark:border-[#a8463c]/55 bg-[#ffe8e4]/65 dark:bg-[#382120]/85'
            }`}
          >
            <div className="flex items-center gap-2 text-[15px] font-semibold text-black dark:text-[#e2e4e9]">
              {checkedStatus === 'correct' ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#0075de] dark:text-[#7db2eb]" />
                  <span>Точно в цель! Время: {formatTimer(elapsedSec)}.</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-[#e32d14] dark:text-[#ec8b7f]" />
                  <span>Ответ не совпал — добавили задачу в «Мои ошибки». Сверься с разбором:</span>
                </>
              )}
            </div>
            <p className="text-[14px] text-black/85 dark:text-[#d5d8e0] leading-[1.55]">
              <RichMathText text={problem.solutionSummary} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
