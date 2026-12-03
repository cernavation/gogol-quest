import { ArrowRight, BarChart3, BookOpen, Calculator, CheckCircle2, Flame, Sparkles, Target } from 'lucide-react';
import { DEMO_MATH_PROBLEMS } from '../math/demoProblems';
import { buildMentorRoute } from '../math/mentor';
import { useAuth } from './AuthContext';
import { NotionCharacterRow } from './NotionMarks';
import { PlatformShell } from './PlatformShell';
import { useNavigate } from './router';
import { readRoSummaryFromStorage } from './storageClient';

export function HubPage() {
  const { session, progress } = useAuth();
  const navigate = useNavigate();

  const mentor = buildMentorRoute(progress, DEMO_MATH_PROBLEMS);
  const roSummary = readRoSummaryFromStorage();
  const topRecommendation = mentor.recommendations[0];

  return (
    <PlatformShell>
      {/* Hero Greeting */}
      <section className="pt-2 sm:pt-4 space-y-5">
        <div className="flex flex-col items-start gap-4">
          <div className="hidden sm:block">
            <NotionCharacterRow />
          </div>

          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#202126] px-3 py-1 text-[12px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
              <span className="h-2 w-2 rounded-full bg-[#0075de] dark:bg-[#5ca3eb]" />
              <span>10 класс · Реальный профиль · Личный кабинет</span>
            </div>

            <h1 className="text-[36px] sm:text-[54px] font-semibold leading-[1.06] tracking-[-0.035em] text-black dark:text-[#e2e4e9]">
              Привет,{' '}
              <span className="inline-block rounded-full bg-[#ffb110] dark:bg-[#42341a] px-4 py-0.5 text-black dark:text-[#efd081]">
                {session?.user.firstName}
              </span>
              ! Готовимся к сессии.
            </h1>

            <p className="font-lyon text-[17px] sm:text-[18px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.56]">
              Выбирай предмет: интерактивный модуль по математике с Наставником и формулами KaTeX или готовый тренажёр по румынскому языку.
            </p>
          </div>
        </div>

        {/* Compact Status Strip */}
        <div className="notion-card p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] sm:text-[14px]">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#0075de] dark:text-[#7db2eb]" />
              <span className="text-[#615d59] dark:text-[#a5a8b1]">Цель (Мат.):</span>
              <span className="font-semibold text-black dark:text-[#e2e4e9]">Оценка {progress.tg}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0075de] dark:text-[#7db2eb]" />
              <span className="text-[#615d59] dark:text-[#a5a8b1]">Готовность:</span>
              <span className="font-semibold text-black dark:text-[#e2e4e9]">{mentor.readinessPct}%</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#f64932] dark:text-[#df7c6e]" />
              <span className="text-[#615d59] dark:text-[#a5a8b1]">Серия:</span>
              <span className="font-semibold text-black dark:text-[#e2e4e9]">{progress.tot.st}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/math/stats')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0075de] dark:text-[#7db2eb] hover:underline cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            Вся статистика и ошибки →
          </button>
        </div>
      </section>

      {/* Two Large Subject Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Mathematics */}
        <div className="notion-card p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#e6f3fe] dark:bg-[#1e2a38] text-[#0075de] dark:text-[#7db2eb]">
                <Calculator className="w-5 h-5" />
              </div>
              <span className="rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-3 py-1 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
                {progress.cal ? `Маршрут · Цель ${progress.tg}` : 'Нужна калибровка'}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-black dark:text-[#e2e4e9]">
                Математика (10 реальный)
              </h2>
              <p className="text-[15px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.5]">
                10 тем программы, формулы KaTeX, переключатель «По действиям ↔ В строчку», интерактивная клавиатура и пошаговый репетитор.
              </p>
            </div>

            <div className="rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#615d59] dark:text-[#a5a8b1]">Готовность к сессии</span>
                <span className="font-semibold text-black dark:text-[#e2e4e9]">{mentor.readinessPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0075de] dark:bg-[#4f92d6] transition-all duration-300"
                  style={{ width: `${mentor.readinessPct}%` }}
                />
              </div>
              {topRecommendation && (
                <div className="text-[12px] text-[#615d59] dark:text-[#a5a8b1] pt-0.5">
                  {progress.cal ? (
                    <>
                      Следующий шаг:{' '}
                      <span className="font-medium text-black dark:text-[#e2e4e9]">
                        {topRecommendation.topic.shortTitle}
                      </span>
                    </>
                  ) : (
                    'Пройдите 1-минутную калибровку, чтобы Наставник собрал маршрут'
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(progress.cal ? '/math' : '/math/calibration')}
              className="notion-btn-primary px-5 py-2.5 text-[14px] inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{progress.cal ? 'Открыть математику' : 'Пройти калибровку'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/math/stats')}
              className="notion-btn-ghost-blue px-4 py-2.5 text-[14px] cursor-pointer"
            >
              Статистика
            </button>
          </div>
        </div>

        {/* Card 2: Romanian */}
        <div className="notion-card p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#ffb110]/20 dark:bg-[#3d3118] text-[#9a6700] dark:text-[#e5c165]">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="rounded-full bg-[#f6f5f4] dark:bg-[#26282e] border border-black/[0.08] dark:border-white/[0.08] px-3 py-1 text-[12px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
                Limba română · стр. 6–68
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-black dark:text-[#e2e4e9]">
                Румынский язык (10 реальный)
              </h2>
              <p className="text-[15px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.5]">
                Полный тренажёр заданий № 1–8, 5 вариантов билетов, словарь A–Z с 3 уровнями лексики и шпоры PDF для печати.
              </p>
            </div>

            <div className="rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e] p-3.5 space-y-1.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#615d59] dark:text-[#a5a8b1]">Выбранная цель в тренажёре</span>
                <span className="font-semibold text-black dark:text-[#e2e4e9]">Оценка {roSummary.targetGrade}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#615d59] dark:text-[#a5a8b1]">Выполнено заданий / карточек</span>
                <span className="font-semibold text-black dark:text-[#e2e4e9]">{roSummary.solvedCount}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/ro')}
              className="notion-btn-ghost-blue px-5 py-2.5 text-[14px] inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Открыть румынский</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Dark Feature Island per Notion DESIGN.md (softened in dark mode) */}
      <section className="rounded-[12px] bg-[#02093a] dark:bg-[#1c2238] border border-transparent dark:border-white/[0.08] text-[#eef2f8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#7ebcf4]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Совет Наставника · Этап 1 готов к тесту</span>
          </div>
          <h3 className="text-[19px] sm:text-[22px] font-semibold tracking-[-0.015em]">
            Протестируйте все 3 режима в «Множествах» и «Логарифмах»
          </h3>
          <p className="text-[14px] text-white/75 leading-[1.5]">
            В этих темах уже добавлены диаграммы Эйлера–Венна, график логарифма, математическая клавиатура, переключатель «По действиям ↔ В строчку» и салют за задачу со звёздочкой *.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/math/topic/4')}
          className="shrink-0 notion-btn-primary px-5 py-2.5 text-[14px] cursor-pointer"
        >
          Открыть Логарифмы →
        </button>
      </section>
    </PlatformShell>
  );
}
