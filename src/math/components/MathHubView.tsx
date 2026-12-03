import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Compass,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { PlatformShell } from '../../platform/PlatformShell';
import { useNavigate } from '../../platform/router';
import { DEMO_MATH_PROBLEMS, getProblemsForTopic } from '../demoProblems';
import { buildMentorRoute } from '../mentor';
import { DIFFICULTY_META, MATH_TOPICS } from '../topicsMeta';
import type { DifficultyTier } from '../types';

export function MathHubView() {
  const { progress } = useAuth();
  const navigate = useNavigate();
  const [tierFilter, setTierFilter] = useState<'all' | DifficultyTier>('all');

  const mentor = buildMentorRoute(progress, DEMO_MATH_PROBLEMS);
  const byOrder = MATH_TOPICS.map(
    (t) => mentor.recommendations.find((r) => r.topic.id === t.id)!
  );

  const filteredCatalog = byOrder.filter((rec) => {
    if (tierFilter === 'all') return true;
    const topicProblems = getProblemsForTopic(rec.topic.id);
    if (topicProblems.some((p) => p.difficulty === tierFilter)) return true;
    return rec.recommendedTier === tierFilter;
  });

  return (
    <PlatformShell>
      <div className="space-y-8">
        {/* Header & Mentor Summary */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#202126] px-3 py-1 text-[12px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
                <span className="h-2 w-2 rounded-full bg-[#0075de] dark:bg-[#5ca3eb]" />
                <span>Математика · 10 реальный профиль · 10 тем</span>
              </div>

              <h1 className="text-[32px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.03em] text-black dark:text-[#e2e4e9]">
                Маршрут на{' '}
                <span className="inline-block rounded-full bg-[#f6d5b8] dark:bg-[#3f3126] px-4 py-0.5 text-black dark:text-[#ebd2bc]">
                  оценку {progress.tg}
                </span>
              </h1>

              <p className="font-lyon text-[17px] sm:text-[18px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.5]">
                Наставник выстроил порядок тем по приоритету: закрой верхние карточки первыми, чтобы быстрее набрать баллы на сессии.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/math/calibration')}
                className="notion-btn-outlined px-3.5 py-2 text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Калибровка
              </button>
              <button
                type="button"
                onClick={() => navigate('/math/stats')}
                className="notion-btn-ghost-blue px-3.5 py-2 text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Статистика ({mentor.readinessPct}%)
              </button>
            </div>
          </div>

          {/* Mentor Strip */}
          <div className="notion-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] sm:text-[14px]">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#0075de] dark:text-[#7db2eb]" />
                <span className="text-[#615d59] dark:text-[#a5a8b1]">Готовность:</span>
                <span className="font-semibold text-black dark:text-[#e2e4e9]">{mentor.readinessPct}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#615d59] dark:text-[#a5a8b1]" />
                <span className="text-[#615d59] dark:text-[#a5a8b1]">Остаток плана:</span>
                <span className="font-semibold text-black dark:text-[#e2e4e9]">~{mentor.totalEstimatedMinutes} мин</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#e0ba63]" />
                <span className="text-[#615d59] dark:text-[#a5a8b1]">Демо-задачи открыты в темах</span>
                <span className="font-semibold text-black dark:text-[#e2e4e9]">№ 1 и № 4</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section A: Personal Mentor Route (Top Priority) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
              Персональный маршрут от Наставника
            </h2>
            <span className="text-[12px] text-[#757575] dark:text-[#898d98]">Сортировка по важности и пробелу</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {mentor.recommendations.slice(0, 3).map((rec, idx) => {
              const diff = DIFFICULTY_META[rec.recommendedTier];
              const demoCount = getProblemsForTopic(rec.topic.id).length;

              return (
                <div
                  key={rec.topic.id}
                  className="notion-card p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#02093a] dark:bg-[#283152] px-2.5 py-0.5 text-[11px] font-semibold text-white dark:text-[#d9e4ff]">
                        Шаг #{idx + 1} · {rec.priority}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${diff.badgeClass}`}
                      >
                        {diff.shortLabel}
                      </span>
                    </div>

                    <div>
                      <div className="text-[12px] text-[#757575] dark:text-[#898d98]">
                        Тема {rec.topic.id} · {rec.topic.pages}
                      </div>
                      <h3 className="text-[17px] font-semibold text-black dark:text-[#e2e4e9] leading-[1.3]">
                        {rec.topic.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
                      <span>
                        Уровень: <strong className="text-black dark:text-[#e2e4e9]">{rec.currentLevel}</strong> → цель{' '}
                        <strong className="text-black dark:text-[#e2e4e9]">{rec.targetLevel}</strong>
                      </span>
                      <span>~{rec.estimatedMinutes} мин</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(`/math/topic/${rec.topic.id}`)}
                    className="notion-btn-primary w-full py-2.5 px-4 text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      Открыть {demoCount > 0 ? `(${demoCount} демо-задачи)` : '(Гайд)'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section B: Full Database of all 10 Topics with Manual Filter */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
                Общая база всех 10 тем
              </h2>
              <p className="text-[13px] text-[#615d59] dark:text-[#a5a8b1]">
                Можно вручную выбрать любую тему и отфильтровать по уровню сложности.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Все уровни' },
                  { id: 'base', label: 'С нуля / База' },
                  { id: 'medium', label: 'Средний' },
                  { id: 'profi', label: 'Профи' },
                  { id: 'expert', label: 'Эксперт *' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTierFilter(f.id)}
                  className={`px-3 py-1.5 rounded-[8px] text-[12px] font-medium border cursor-pointer transition-colors ${
                    tierFilter === f.id
                      ? 'bg-[#0075de] dark:bg-[#3b78b8] text-white border-[#0075de] dark:border-[#5ca3eb]'
                      : 'bg-white dark:bg-[#202126] text-black dark:text-[#d5d8e0] border-black/[0.1] dark:border-white/[0.1] hover:border-black/25 dark:hover:border-white/25'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredCatalog.map((rec) => {
              const topic = rec.topic;
              const diff = DIFFICULTY_META[rec.recommendedTier];
              const demoProblems = getProblemsForTopic(topic.id);
              const solvedHere = demoProblems.filter((p) => progress.solved.includes(p.id)).length;

              return (
                <div
                  key={topic.id}
                  onClick={() => navigate(`/math/topic/${topic.id}`)}
                  className="notion-card p-5 hover:border-[#0075de]/50 dark:hover:border-[#5ca3eb]/60 transition-colors cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[12px] font-semibold text-[#757575] dark:text-[#898d98]">
                        Тема {topic.id} · {topic.pages}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {demoProblems.length > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-2.5 py-0.5 text-[11px] font-semibold text-[#0075de] dark:text-[#7db2eb]">
                            <CheckCircle2 className="w-3 h-3" />
                            {solvedHere}/{demoProblems.length} демо
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#f6f5f4] dark:bg-[#26282e] border border-black/[0.08] dark:border-white/[0.08] px-2.5 py-0.5 text-[11px] text-[#757575] dark:text-[#898d98]">
                            Гайд + база (Этапы 2–4)
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${diff.badgeClass}`}
                        >
                          {diff.shortLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
                      {topic.title}
                    </h3>

                    <p className="text-[13px] text-[#615d59] dark:text-[#a5a8b1] line-clamp-2 leading-[1.45]">
                      {topic.guide.summary.replace(/\$[^$]+\$/g, '...')}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
                      <span>Уровень {rec.currentLevel}/10</span>
                      <span>~{rec.estimatedMinutes} мин</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0075de] dark:bg-[#4f92d6]"
                        style={{ width: `${rec.currentLevel * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </PlatformShell>
  );
}
