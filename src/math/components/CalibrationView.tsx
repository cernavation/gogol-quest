import { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { PlatformShell } from '../../platform/PlatformShell';
import { useNavigate } from '../../platform/router';
import type { TargetGradeMath } from '../../platform/storageClient';
import { fireCelebrationConfetti } from '../confetti';
import { GRADE_PROFILES, tierFromLevel } from '../mentor';
import { DIFFICULTY_META, MATH_TOPICS } from '../topicsMeta';
import type { TopicId } from '../types';

const GRADES: TargetGradeMath[] = ['5', '6', '7', '8', '9+'];

export function CalibrationView() {
  const { progress, saveCalibration } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [targetGrade, setTargetGrade] = useState<TargetGradeMath>(progress.tg);
  const [levels, setLevels] = useState<Record<TopicId, number>>(() => {
    const init = {} as Record<TopicId, number>;
    for (const t of MATH_TOPICS) {
      init[t.id] = progress.selfLv[String(t.id)] ?? progress.lv[String(t.id)] ?? 3;
    }
    return init;
  });

  const handleFinish = () => {
    saveCalibration(targetGrade, levels);
    fireCelebrationConfetti(false);
    navigate('/math');
  };

  return (
    <PlatformShell>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Stepper Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-3 py-1 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
              <Compass className="w-3.5 h-3.5" />
              Калибровка Наставника · Шаг {step} из 2
            </span>
            {progress.cal && (
              <button
                type="button"
                onClick={() => navigate('/math')}
                className="text-[13px] font-medium text-[#615d59] dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] cursor-pointer"
              >
                Отмена → к темам
              </button>
            )}
          </div>

          <h1 className="text-[32px] sm:text-[42px] font-semibold leading-[1.1] tracking-[-0.03em] text-black dark:text-[#e2e4e9]">
            {step === 1
              ? 'Какую оценку планируешь получить на сессии?'
              : 'Оцени честно свой уровень по каждой из 10 тем'}
          </h1>
          <p className="font-lyon text-[17px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.5]">
            {step === 1
              ? 'Наставник определит приоритетные темы, стартовый уровень сложности и расчётное время подготовки.'
              : 'По этим оценкам система выстроит твой персональный маршрут — слабые, но важные темы встанут в начало.'}
          </p>
        </div>

        {/* STEP 1: Target Grade */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GRADES.map((g) => {
                const profile = GRADE_PROFILES[g];
                const selected = targetGrade === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setTargetGrade(g)}
                    className={`text-left rounded-[12px] border p-5 transition-all cursor-pointer space-y-2 ${
                      selected
                        ? 'border-[#0075de] dark:border-[#5ca3eb] bg-[#e6f3fe]/55 dark:bg-[#1e2a38]/80'
                        : 'border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#202126] hover:border-black/25 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[22px] font-bold tracking-[-0.02em] text-black dark:text-[#e2e4e9]">
                        Оценка {g}
                      </span>
                      {selected && <CheckCircle2 className="w-5 h-5 text-[#0075de] dark:text-[#7db2eb]" />}
                    </div>
                    <div className="text-[13px] font-semibold text-[#0075de] dark:text-[#7db2eb]">
                      {profile.title}
                    </div>
                    <p className="text-[13px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.45]">
                      {profile.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="notion-btn-primary px-6 py-3 text-[15px] inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Далее: самооценка 10 тем</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Honest Self-Assessment 1..10 */}
        {step === 2 && (
          <div className="space-y-5">
            {/* Prominent Warning Callout (soft amber in dark mode) */}
            <div className="rounded-[12px] bg-[#ffb110]/20 dark:bg-[#382d1a] border border-[#ffb110]/60 dark:border-[#9e7d32]/50 p-4 sm:p-5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#9a6700] dark:text-[#e0ba63] shrink-0 mt-0.5" />
              <div className="text-[14px] text-black dark:text-[#e7dcc0] leading-[1.5] font-medium">
                Выставляй оценку максимально честно и не завышай — от этого зависит, какие задачи и с какого уровня подберёт для тебя система.
              </div>
            </div>

            <div className="space-y-3">
              {MATH_TOPICS.map((topic) => {
                const val = levels[topic.id];
                const tier = tierFromLevel(val);
                const diffMeta = DIFFICULTY_META[tier];

                return (
                  <div key={topic.id} className="notion-card p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="text-[12px] font-medium text-[#757575] dark:text-[#898d98]">
                          Тема {topic.id} · {topic.pages}
                        </div>
                        <div className="text-[16px] font-semibold text-black dark:text-[#e2e4e9]">
                          {topic.title}
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-3 py-0.5 text-[12px] font-medium shrink-0 ${diffMeta.badgeClass}`}
                      >
                        Старт: {diffMeta.label} ({val}/10)
                      </span>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                        const active = val === num;
                        return (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setLevels((prev) => ({ ...prev, [topic.id]: num }))}
                            className={`h-10 rounded-[8px] border text-[14px] font-semibold cursor-pointer transition-colors ${
                              active
                                ? 'bg-[#0075de] dark:bg-[#3b78b8] text-white border-[#0075de] dark:border-[#5ca3eb]'
                                : 'bg-[#faf9f8] dark:bg-[#26282e] text-black dark:text-[#d5d8e0] border-black/[0.08] dark:border-white/[0.1] hover:border-[#0075de]/50 dark:hover:border-[#5ca3eb]/60'
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="notion-btn-outlined px-4 py-2.5 text-[14px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Назад к оценке
              </button>

              <button
                type="button"
                onClick={handleFinish}
                className="notion-btn-primary px-6 py-3 text-[15px] inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Построить маршрут Наставника</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </PlatformShell>
  );
}
