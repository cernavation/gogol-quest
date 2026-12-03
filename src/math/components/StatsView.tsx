import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { PlatformShell } from '../../platform/PlatformShell';
import { useNavigate } from '../../platform/router';
import { fireCelebrationConfetti } from '../confetti';
import { DEMO_MATH_PROBLEMS, getProblemById } from '../demoProblems';
import { buildMentorRoute } from '../mentor';
import { DIFFICULTY_META, getTopicById, MATH_TOPICS } from '../topicsMeta';

const MILESTONES = [
  { pct: 5, label: '1/20 пути позади!' },
  { pct: 10, label: '10% взято' },
  { pct: 25, label: 'Четверть пути' },
  { pct: 50, label: 'Экватор (50%)' },
  { pct: 75, label: 'Финишная прямая' },
  { pct: 100, label: 'Гарантированная 9+ на сессии!' },
];

function TopicRadarSvg({
  levels,
  targets,
}: {
  levels: number[];
  targets: number[];
}) {
  const size = 300;
  const cx = 150;
  const cy = 150;
  const maxR = 104;
  const count = 10;

  const pointAt = (idx: number, val: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
    const r = (Math.max(0.5, val) / 10) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
  };

  const polygonPoints = (vals: number[]) =>
    vals.map((v, i) => pointAt(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-full max-w-[300px] h-auto mx-auto select-none text-[#615d59] dark:text-[#a5a8b1]"
      role="img"
      aria-label="Радар прогресса по 10 темам математики"
    >
      {/* Concentric rings at 2, 4, 6, 8, 10 */}
      {[2, 4, 6, 8, 10].map((lvl) => (
        <polygon
          key={lvl}
          points={polygonPoints(new Array(count).fill(lvl))}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      ))}

      {/* Axis spokes & labels */}
      {MATH_TOPICS.map((t, idx) => {
        const [ex, ey] = pointAt(idx, 10);
        const [lx, ly] = pointAt(idx, 11.7);
        return (
          <g key={t.id}>
            <line
              x1={cx}
              y1={cy}
              x2={ex}
              y2={ey}
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <text
              x={lx}
              y={ly + 3}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="currentColor"
            >
              Т{t.id}
            </text>
          </g>
        );
      })}

      {/* Target polygon */}
      <polygon
        points={polygonPoints(targets)}
        fill="rgba(224, 186, 99, 0.14)"
        stroke="#d69d2c"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />

      {/* Current mastery polygon */}
      <polygon
        points={polygonPoints(levels)}
        fill="rgba(79, 146, 214, 0.24)"
        stroke="#4f92d6"
        strokeWidth="2.2"
      />

      {levels.map((v, i) => {
        const [px, py] = pointAt(i, v);
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r="3.5"
            fill="#4f92d6"
            className="stroke-white dark:stroke-[#202126]"
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
}

export function StatsView() {
  const { progress, resetMathProgress } = useAuth();
  const navigate = useNavigate();
  const [confirmReset, setConfirmReset] = useState(false);

  const mentor = buildMentorRoute(progress, DEMO_MATH_PROBLEMS);
  const accuracyPct =
    progress.tot.a > 0 ? Math.round((progress.tot.c / progress.tot.a) * 100) : 0;
  const avgSecAll =
    progress.tot.a > 0 ? Math.round(progress.tot.s / progress.tot.a) : 0;

  const byTopicOrdered = MATH_TOPICS.map(
    (t) => mentor.recommendations.find((r) => r.topic.id === t.id)!
  );

  const errorProblems = progress.wrong
    .map((id) => getProblemById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <PlatformShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-3 py-1 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
              <Award className="w-3.5 h-3.5" />
              Статистика и геймификация
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-black dark:text-[#e2e4e9]">
              Твой прогресс на{' '}
              <span className="inline-block rounded-full bg-[#ffb110] dark:bg-[#42341a] px-3.5 py-0.5 text-black dark:text-[#efd081]">
                {mentor.readinessPct}%
              </span>
            </h1>
            <p className="font-lyon text-[17px] text-[#615d59] dark:text-[#a5a8b1]">
              {mentor.currentMilestone
                ? `Достигнутая веха: ${mentor.currentMilestone.label}`
                : `Первая веха совсем близко: наберите ${mentor.nextMilestone.pct}% готовности (${mentor.nextMilestone.label})`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fireCelebrationConfetti(true)}
              className="notion-btn-ghost-blue px-4 py-2 text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Тест салюта
            </button>
            <button
              type="button"
              onClick={() => navigate('/math')}
              className="notion-btn-primary px-4 py-2 text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              К темам →
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="notion-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#757575] dark:text-[#898d98]">
              <Target className="w-3.5 h-3.5 text-[#0075de] dark:text-[#7db2eb]" /> Цель сессии
            </div>
            <div className="text-[26px] font-semibold text-black dark:text-[#e2e4e9]">Оценка {progress.tg}</div>
            <div className="text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
              Осталось ~{mentor.totalEstimatedMinutes} мин плана
            </div>
          </div>

          <div className="notion-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#757575] dark:text-[#898d98]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0075de] dark:text-[#7db2eb]" /> Точность
            </div>
            <div className="text-[26px] font-semibold text-black dark:text-[#e2e4e9]">{accuracyPct}%</div>
            <div className="text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
              {progress.tot.c} верно из {progress.tot.a} попыток
            </div>
          </div>

          <div className="notion-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#757575] dark:text-[#898d98]">
              <Flame className="w-3.5 h-3.5 text-[#f64932] dark:text-[#df7c6e]" /> Серия побед
            </div>
            <div className="text-[26px] font-semibold text-black dark:text-[#e2e4e9]">{progress.tot.st}</div>
            <div className="text-[12px] text-[#615d59] dark:text-[#a5a8b1]">Лучшая серия: {progress.tot.bst}</div>
          </div>

          <div className="notion-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#757575] dark:text-[#898d98]">
              <Clock className="w-3.5 h-3.5 text-[#757575] dark:text-[#898d98]" /> Среднее время
            </div>
            <div className="text-[26px] font-semibold text-black dark:text-[#e2e4e9]">
              {avgSecAll > 0 ? `${avgSecAll} с` : '—'}
            </div>
            <div className="text-[12px] text-[#615d59] dark:text-[#a5a8b1]">Решено задач: {progress.solved.length}</div>
          </div>
        </div>

        {/* Milestones Strip */}
        <div className="notion-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="text-[18px] font-semibold text-black dark:text-[#e2e4e9]">Вехи подготовки к сессии</h2>
            <span className="text-[13px] font-medium text-[#0075de] dark:text-[#7db2eb]">
              Следующая цель: {mentor.nextMilestone.pct}%
            </span>
          </div>

          <div className="h-2.5 w-full rounded-full bg-[#f6f5f4] dark:bg-[#191a1e] overflow-hidden border border-black/[0.06] dark:border-white/[0.08]">
            <div
              className="h-full rounded-full bg-[#0075de] dark:bg-[#4f92d6] transition-all duration-300"
              style={{ width: `${mentor.readinessPct}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {MILESTONES.map((m) => {
              const reached = mentor.readinessPct >= m.pct;
              return (
                <div
                  key={m.pct}
                  className={`rounded-[10px] border p-3 space-y-1 transition-colors ${
                    reached
                      ? 'border-[#0075de]/40 dark:border-[#4b7fb5]/50 bg-[#e6f3fe]/65 dark:bg-[#1e2a38]/85'
                      : 'border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-bold text-black dark:text-[#e2e4e9]">{m.pct}%</span>
                    {reached && <CheckCircle2 className="w-4 h-4 text-[#0075de] dark:text-[#7db2eb]" />}
                  </div>
                  <div className="text-[11px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.35]">{m.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Radar + 10 Topics Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 notion-card p-5 sm:p-6 space-y-4 flex flex-col justify-between">
            <div>
              <h2 className="text-[18px] font-semibold text-black dark:text-[#e2e4e9]">Радар по 10 темам</h2>
              <p className="text-[13px] text-[#615d59] dark:text-[#a5a8b1] mt-1">
                Синий контур — твой текущий уровень, пунктир — цель под оценку {progress.tg}.
              </p>
            </div>

            <TopicRadarSvg
              levels={byTopicOrdered.map((r) => r.currentLevel)}
              targets={byTopicOrdered.map((r) => r.targetLevel)}
            />

            <div className="flex items-center justify-center gap-5 text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#4f92d6]" /> Текущий уровень
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full border-2 border-dashed border-[#d69d2c]" /> Цель ({progress.tg})
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 notion-card p-5 sm:p-6 space-y-3">
            <h2 className="text-[18px] font-semibold text-black dark:text-[#e2e4e9]">Уровень 1–10 по каждой теме</h2>

            <div className="space-y-2.5">
              {byTopicOrdered.map((rec) => {
                const pct = Math.round((rec.currentLevel / 10) * 100);
                return (
                  <button
                    key={rec.topic.id}
                    type="button"
                    onClick={() => navigate(`/math/topic/${rec.topic.id}`)}
                    className="w-full text-left rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e] hover:border-[#0075de]/50 dark:hover:border-[#5ca3eb]/60 p-3 transition-colors cursor-pointer space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <span className="font-semibold text-black dark:text-[#e2e4e9]">
                        {rec.topic.id}. {rec.topic.shortTitle}
                      </span>
                      <div className="flex items-center gap-3 text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
                        <span>Ур. {rec.currentLevel}/10</span>
                        {rec.accuracyPct !== null && <span>Точность {rec.accuracyPct}%</span>}
                        {rec.avgSec !== null && <span>~{rec.avgSec}с</span>}
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-black/[0.08] dark:bg-white/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0075de] dark:bg-[#4f92d6]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Error Queue: «Мои ошибки» */}
        <div className="notion-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#f64932] dark:text-[#df7c6e]" />
              <h2 className="text-[18px] font-semibold text-black dark:text-[#e2e4e9]">
                Очередь «Мои ошибки» ({errorProblems.length})
              </h2>
            </div>
            <span className="text-[12px] text-[#615d59] dark:text-[#a5a8b1]">
              Задачи исчезают из списка автоматически после верного решения
            </span>
          </div>

          {errorProblems.length === 0 ? (
            <div className="rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e] p-4 text-[14px] text-[#615d59] dark:text-[#a5a8b1]">
              Пока нет ошибок в очереди! Если ошибётесь в карточке, хардкоре или отметите «Была ошибка» в тетрадке — задача появится здесь для повторения.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {errorProblems.map((prob) => {
                const topic = getTopicById(prob.topicId);
                const diff = DIFFICULTY_META[prob.difficulty];
                const modeLabel =
                  prob.mode === 'card'
                    ? 'Карточки'
                    : prob.mode === 'hardcore'
                    ? 'Хардкор'
                    : 'В тетрадке';

                return (
                  <div
                    key={prob.id}
                    className="rounded-[10px] border border-[#f64932]/30 dark:border-[#a8463c]/50 bg-[#ffe8e4]/40 dark:bg-[#382120]/65 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap text-[11px] font-medium">
                        <span className="rounded-full bg-white dark:bg-[#202126] px-2.5 py-0.5 text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]">
                          Тема {topic.id}: {topic.shortTitle}
                        </span>
                        <span className="rounded-full bg-white dark:bg-[#202126] px-2.5 py-0.5 text-[#0075de] dark:text-[#7db2eb] border border-black/[0.08] dark:border-white/[0.1]">
                          {modeLabel}
                        </span>
                        <span className={`rounded-full px-2.5 py-0.5 ${diff.badgeClass}`}>
                          {diff.shortLabel}
                        </span>
                      </div>
                      <div className="text-[15px] font-semibold text-black dark:text-[#e2e4e9]">{prob.title}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const tab =
                          prob.mode === 'card'
                            ? 'cards'
                            : prob.mode === 'hardcore'
                            ? 'hardcore'
                            : 'notebook';
                        navigate(`/math/topic/${prob.topicId}?tab=${tab}`);
                      }}
                      className="notion-btn-primary px-3.5 py-2 text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer self-start"
                    >
                      <span>Перерешать</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Reset zone */}
        <div className="flex justify-end">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="notion-btn-outlined px-4 py-2 text-[13px] text-[#615d59] dark:text-[#a5a8b1] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Сбросить прогресс по математике
            </button>
          ) : (
            <div className="notion-card p-4 flex flex-wrap items-center gap-3">
              <span className="text-[13px] text-black dark:text-[#e2e4e9] font-medium">
                Точно сбросить все уровни, решённые задачи и статистику по математике?
              </span>
              <button
                type="button"
                onClick={() => {
                  resetMathProgress();
                  setConfirmReset(false);
                }}
                className="rounded-[8px] bg-[#e32d14] dark:bg-[#a6392c] text-white px-3.5 py-1.5 text-[13px] font-medium cursor-pointer"
              >
                Да, сбросить
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="notion-btn-outlined px-3.5 py-1.5 text-[13px] cursor-pointer"
              >
                Отмена
              </button>
            </div>
          )}
        </div>
      </div>
    </PlatformShell>
  );
}
