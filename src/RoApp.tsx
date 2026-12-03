import { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookCheck,
  ChevronUp,
  Compass,
  FileSpreadsheet,
  Flame,
  Grid,
  Moon,
  Printer,
  Sun,
  X,
} from 'lucide-react';
import { applyTheme, getInitialTheme, type ThemeMode } from './utils/theme';
import {
  DecorativeSparkles,
  LogoLockup,
  SectionDividerStripe,
  StatsModal,
} from './components/OpenServChrome';
import { CheatSheetsView } from './components/CheatSheetsView';
import { PlannerView } from './components/PlannerView';
import { VariantsView } from './components/VariantsView';
import { Task1Trainer } from './components/trainers/Task1Trainer';
import { Task2Trainer } from './components/trainers/Task2Trainer';
import { Task3Trainer } from './components/trainers/Task3Trainer';
import { Task4Trainer } from './components/trainers/Task4Trainer';
import { Task5Trainer } from './components/trainers/Task5Trainer';
import { Task6Trainer } from './components/trainers/Task6Trainer';
import { Task7Trainer } from './components/trainers/Task7Trainer';
import { Task8Trainer } from './components/trainers/Task8Trainer';
import { VocabHeaderSwitcher } from './components/VocabLevelSwitcher';
import { VocabProvider } from './utils/vocab';
import {
  SYNONYM_CONTEXT_QUESTIONS,
  SYNONYM_FLASHCARDS,
  SYNONYM_MATCH_ROUNDS,
} from './data/task1Synonyms';
import { VERB_EXERCISES } from './data/task2Verbs';
import { CHARACTER_EXERCISES } from './data/task3Characters';
import { ARGUMENT_EXERCISES } from './data/task4Arguments';
import { REACTION_EXERCISES } from './data/task5Reactions';
import { GRAMMAR_EXERCISES } from './data/task6Grammar';
import { PROVERB_EXERCISES } from './data/task7Proverbs';
import { DIALOG_EXERCISES } from './data/task8Dialogs';
import type { SectionId, TaskNumber } from './types/exam';
import {
  clearProgress,
  loadProgress,
  saveProgress,
  type AppProgressState,
  type SkillLevel,
  type TargetGrade,
  type VariantSavedState,
} from './utils/storage';

interface NavSectionItem {
  id: SectionId;
  shortTitle: string;
  fullTitle: string;
  taskNum?: TaskNumber;
}

const NAV_SECTIONS: NavSectionItem[] = [
  { id: 'planner', shortTitle: '0. План', fullTitle: '0. План на сессию' },
  { id: 'task1', shortTitle: '№ 1 Синонимы', fullTitle: '№ 1. Синонимы в контексте', taskNum: 1 },
  { id: 'task2', shortTitle: '№ 2 Глаголы', fullTitle: '№ 2. Глаголы a / a se / a-și', taskNum: 2 },
  { id: 'task3', shortTitle: '№ 3 Герои', fullTitle: '№ 3. Характеристика героя', taskNum: 3 },
  { id: 'task4', shortTitle: '№ 4 Аргументы', fullTitle: '№ 4. 3 аргумента по тексту', taskNum: 4 },
  { id: 'task5', shortTitle: '№ 5 Оценка', fullTitle: '№ 5. Оценка (Apreciați)', taskNum: 5 },
  { id: 'task6', shortTitle: '№ 6 Грамматика', fullTitle: '№ 6. Грамматика (стр. 6–68)', taskNum: 6 },
  { id: 'task7', shortTitle: '№ 7 Пословица', fullTitle: '№ 7. Пословица в 4 предложениях', taskNum: 7 },
  { id: 'task8', shortTitle: '№ 8 Диалог', fullTitle: '№ 8. Диалог по ситуации', taskNum: 8 },
  { id: 'variants', shortTitle: '5 вариантов', fullTitle: '9. 5 вариантов сессии' },
  { id: 'cheatsheets', shortTitle: 'Шпоры PDF', fullTitle: 'Шпоры PDF для печати' },
];

function AppContent() {
  const [activeSection, setActiveSection] = useState<SectionId>('planner');
  const [progress, setProgress] = useState<AppProgressState>(() => loadProgress());
  const [statsOpen, setStatsOpen] = useState(false);
  const [mobileTasksOpen, setMobileTasksOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    setMobileTasksOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordAnswer = (itemId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
      return {
        ...prev,
        itemStatus: {
          ...prev.itemStatus,
          [itemId]: isCorrect ? 'correct' : 'wrong',
        },
        totalAttempts: prev.totalAttempts + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
        totalWrong: prev.totalWrong + (isCorrect ? 0 : 1),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
    });
  };

  const handleToggleFlashcard = (cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      knownFlashcards: {
        ...prev.knownFlashcards,
        [cardId]: !prev.knownFlashcards[cardId],
      },
    }));
  };

  const handleChangeTarget = (targetGrade: TargetGrade) => {
    setProgress((prev) => ({
      ...prev,
      planner: { ...prev.planner, targetGrade },
    }));
  };

  const handleChangeLevel = (task: TaskNumber, level: SkillLevel) => {
    setProgress((prev) => ({
      ...prev,
      planner: {
        ...prev.planner,
        levels: { ...prev.planner.levels, [task]: level },
      },
    }));
  };

  const handleUpdateVariantState = (variantId: string, next: VariantSavedState) => {
    setProgress((prev) => ({
      ...prev,
      variants: { ...prev.variants, [variantId]: next },
    }));
  };

  const handleResetProgress = () => {
    const fresh = clearProgress();
    setProgress(fresh);
  };

  // Compute exact catalog metrics across all 8 sections
  const statsMetrics = useMemo(() => {
    const t1Ids = [
      ...SYNONYM_CONTEXT_QUESTIONS.map((q) => q.id),
      ...SYNONYM_CONTEXT_QUESTIONS.map((q) => `t1in-${q.id}`),
      ...SYNONYM_MATCH_ROUNDS.flatMap((r) => r.pairs.map((p) => `t1match-${p.id}`)),
    ];
    const t1FlashKnown = SYNONYM_FLASHCARDS.filter((c) => progress.knownFlashcards[c.id]).length;
    const t1Solved =
      t1Ids.filter((id) => progress.itemStatus[id] === 'correct').length + t1FlashKnown;
    const t1Total = t1Ids.length + SYNONYM_FLASHCARDS.length;

    const countSolved = (ids: string[]) =>
      ids.filter((id) => progress.itemStatus[id] === 'correct').length;

    const t2Ids = VERB_EXERCISES.map((x) => x.id);
    const t3Ids = CHARACTER_EXERCISES.map((x) => x.id);
    const t4Ids = ARGUMENT_EXERCISES.map((x) => x.id);
    const t5Ids = REACTION_EXERCISES.map((x) => x.id);
    const t6Ids = GRAMMAR_EXERCISES.map((x) => x.id);
    const t7Ids = PROVERB_EXERCISES.map((x) => x.id);
    const t8Ids = DIALOG_EXERCISES.map((x) => x.id);

    const breakdown = [
      { label: '№ 1 Синонимы (карточки + практика)', solved: t1Solved, total: t1Total },
      { label: '№ 2 Глаголы a / a se / a-și', solved: countSolved(t2Ids), total: t2Ids.length },
      { label: '№ 3 Характеристика героя', solved: countSolved(t3Ids), total: t3Ids.length },
      { label: '№ 4 3 аргумента по тексту', solved: countSolved(t4Ids), total: t4Ids.length },
      { label: '№ 5 Оценка (Apreciați / Criticați)', solved: countSolved(t5Ids), total: t5Ids.length },
      { label: '№ 6 Грамматика (стр. 6–68)', solved: countSolved(t6Ids), total: t6Ids.length },
      { label: '№ 7 Пословица в 4 предложениях', solved: countSolved(t7Ids), total: t7Ids.length },
      { label: '№ 8 Диалог по ситуации', solved: countSolved(t8Ids), total: t8Ids.length },
    ];

    const totalItems = breakdown.reduce((s, b) => s + b.total, 0);
    const totalSolved = breakdown.reduce((s, b) => s + b.solved, 0);
    const overallPct = totalItems > 0 ? Math.min(100, Math.round((totalSolved / totalItems) * 100)) : 0;
    const accuracyPct =
      progress.totalAttempts > 0
        ? Math.round((progress.totalCorrect / progress.totalAttempts) * 100)
        : 0;

    return { breakdown, totalItems, totalSolved, overallPct, accuracyPct };
  }, [progress]);

  const activeNavMeta = NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];
  const isTaskSection = activeSection.startsWith('task');

  return (
    <div className="min-h-screen flex flex-col bg-pure-white text-ink-black pb-24 lg:pb-0">
      {/* Floating Nav Bar (OpenServ spec: centered 1200px max, frosted glass, 16px radius) */}
      <header className="sticky top-0 z-40 px-2.5 sm:px-6 pt-2.5 sm:pt-5">
        <div className="max-w-[1200px] mx-auto glass-nav rounded-[16px] border border-[#e5e5e5] dark:border-[#343740] px-3 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => handleNavigate('planner')}
            className="cursor-pointer text-left shrink-0"
          >
            <LogoLockup />
          </button>

          {/* Desktop center ghost links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 text-[14px] xl:text-[15px] whitespace-nowrap" aria-label="Быстрая навигация">
            <button
              type="button"
              onClick={() => handleNavigate('planner')}
              className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                activeSection === 'planner'
                  ? 'text-[#5f79ff] dark:text-[#98aaff] bg-[#d9defc]/40 dark:bg-[#2b334f]'
                  : 'text-ink-black hover:text-[#5f79ff] dark:hover:text-[#8ea1ff]'
              }`}
            >
              План на сессию
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(isTaskSection ? activeSection : 'task1')}
              className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                isTaskSection
                  ? 'text-[#5f79ff] dark:text-[#98aaff] bg-[#d9defc]/40 dark:bg-[#2b334f]'
                  : 'text-ink-black hover:text-[#5f79ff] dark:hover:text-[#8ea1ff]'
              }`}
            >
              Тренажёры № 1–8
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('variants')}
              className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                activeSection === 'variants'
                  ? 'text-[#5f79ff] dark:text-[#98aaff] bg-[#d9defc]/40 dark:bg-[#2b334f]'
                  : 'text-ink-black hover:text-[#5f79ff] dark:hover:text-[#8ea1ff]'
              }`}
            >
              5 вариантов сессии
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('cheatsheets')}
              className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                activeSection === 'cheatsheets'
                  ? 'text-[#5f79ff] dark:text-[#98aaff] bg-[#d9defc]/40 dark:bg-[#2b334f]'
                  : 'text-ink-black hover:text-[#5f79ff] dark:hover:text-[#8ea1ff]'
              }`}
            >
              Шпоры PDF
            </button>
          </nav>

          {/* Right controls: tablet pill badge + Vocab level switcher + Theme switcher + Stats CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="hidden md:inline-block lg:hidden text-[12px] px-2.5 py-1 rounded-full bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] text-[#4d4d4d] dark:text-[#b5bac5] max-w-[120px] truncate">
              {activeNavMeta.shortTitle}
            </span>
            <VocabHeaderSwitcher />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'}
              className="os-pill-btn w-8 h-8 sm:w-9 sm:h-9 xl:w-auto xl:h-auto p-0 xl:px-3 xl:py-1.5 bg-white dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#3c404b] text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0] flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#f5c451]" />
              ) : (
                <Moon className="w-4 h-4 text-[#4d4d4d]" />
              )}
              <span className="hidden xl:inline text-[13px]">
                {theme === 'dark' ? 'Светлая' : 'Тёмная'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              className="os-pill-btn px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] border border-transparent dark:border-[#5a6ed1] text-[12px] sm:text-[13px] xl:text-[14px] flex items-center gap-1 sm:gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Статистика</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/20 dark:bg-white/15 text-[11px] sm:text-[12px]">
                {statsMetrics.overallPct}%
              </span>
            </button>
          </div>
        </div>

        {/* Desktop 10-section hairline pill switcher */}
        <div className="hidden lg:block max-w-[1200px] mx-auto mt-3">
          <div className="bg-white/95 dark:bg-[#22242a]/95 backdrop-blur-md border border-[#e5e5e5] dark:border-[#343740] rounded-[16px] p-2 flex flex-wrap gap-1.5 justify-center">
            {NAV_SECTIONS.map((sec) => {
              const active = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleNavigate(sec.id)}
                  className={`os-pill-btn px-3 py-1.5 text-[13px] border cursor-pointer ${
                    active
                      ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                      : 'bg-white dark:bg-[#262930] text-ink-black border-[#e5e5e5] dark:border-[#363943] hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff]'
                  }`}
                >
                  {sec.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-14 space-y-8">
        {/* Editorial Hero on Planner / Compact Stat Strip across all tabs */}
        {activeSection === 'planner' && (
          <section className="relative py-4 sm:py-8 text-center">
            <DecorativeSparkles />
            <div className="relative z-10 max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full border border-[#a6a6a6] dark:border-[#3c404b] bg-white dark:bg-[#22242a] text-[12px] text-[#4d4d4d] dark:text-[#b5bac5]">
                <span className="w-2 h-2 rounded-full bg-[#01fe93] dark:bg-[#3aa578] shrink-0" />
                <span>10 класс · Реальный профиль · Аллолингвы · Программа стр. 6–68</span>
              </div>
              <h1 className="font-editorial text-[42px] sm:text-[64px] text-ink-black leading-[0.94] tracking-[-0.02em]">
                Limba română. <span className="italic">Sesiune fără stres.</span>
              </h1>
              <p className="text-[15px] sm:text-[17px] text-[#4d4d4d] dark:text-[#b5bac5] leading-[1.45]">
                Тренажёр по учебнику «Limba și literatura română» (до темы Г. Кэлинеску «Tot mai înveți, maică?», стр. 68). Работает с румынской клавиатурой, без диакритики, на русском транслите и пазлах.
              </p>
            </div>
          </section>
        )}

        {/* Compact inline Progress Bar Strip */}
        <section className="os-card-muted px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <div>
              <span className="text-[#707070] dark:text-[#8e94a3]">Прогресс: </span>
              <span className="text-ink-black">{statsMetrics.overallPct}%</span>
              <span className="text-[#707070] dark:text-[#8e94a3]">
                {' '}({statsMetrics.totalSolved}/{statsMetrics.totalItems})
              </span>
            </div>
            <div>
              <span className="text-[#707070] dark:text-[#8e94a3]">Точность: </span>
              <span className="text-ink-black">{statsMetrics.accuracyPct}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#5f79ff] dark:text-[#8ea1ff]" />
              <span className="text-[#707070] dark:text-[#8e94a3]">Серия: </span>
              <span className="text-ink-black">{progress.currentStreak}</span>
              <span className="text-[#707070] dark:text-[#8e94a3]"> (рекорд {progress.bestStreak})</span>
            </div>
            <div>
              <span className="text-[#707070] dark:text-[#8e94a3]">Ошибок: </span>
              <span className="text-ink-black">{progress.totalWrong}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStatsOpen(true)}
            className="text-[#5f79ff] dark:text-[#8ea1ff] hover:underline cursor-pointer text-[13px]"
          >
            Детали и сброс →
          </button>
        </section>

        {/* Active View Switcher */}
        <section>
          {activeSection === 'planner' && (
            <PlannerView
              targetGrade={progress.planner.targetGrade}
              levels={progress.planner.levels}
              onChangeTarget={handleChangeTarget}
              onChangeLevel={handleChangeLevel}
              onNavigate={handleNavigate}
            />
          )}
          {activeSection === 'task1' && (
            <Task1Trainer
              itemStatus={progress.itemStatus}
              knownFlashcards={progress.knownFlashcards}
              onRecordAnswer={handleRecordAnswer}
              onToggleFlashcard={handleToggleFlashcard}
            />
          )}
          {activeSection === 'task2' && (
            <Task2Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'task3' && (
            <Task3Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'task4' && (
            <Task4Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'task5' && (
            <Task5Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'task6' && (
            <Task6Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'task7' && (
            <Task7Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'task8' && (
            <Task8Trainer itemStatus={progress.itemStatus} onRecordAnswer={handleRecordAnswer} />
          )}
          {activeSection === 'variants' && (
            <VariantsView
              variantStates={progress.variants}
              onUpdateVariantState={handleUpdateVariantState}
            />
          )}
          {activeSection === 'cheatsheets' && <CheatSheetsView />}
        </section>
      </main>

      {/* OpenServ Tri-color Section Divider Stripe before Footer */}
      <SectionDividerStripe />

      <footer className="bg-pure-white py-6 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#707070] dark:text-[#8e94a3]">
          <LogoLockup />
          <div>
            Материал строго по учебнику «Limba și literatura română (alolingvi), cl. X», стр. 6–68 (включая «Tot mai înveți, maică?»).
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Frosted Glass Navigation (375px+ friendly, zero horizontal scroll) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-1 pointer-events-none">
        <div className="pointer-events-auto glass-nav border border-[#e5e5e5] dark:border-[#343740] rounded-[16px] p-1.5 grid grid-cols-5 gap-1">
          <button
            type="button"
            onClick={() => handleNavigate('planner')}
            className={`py-2 px-1 rounded-[12px] flex flex-col items-center justify-center gap-0.5 text-[11px] cursor-pointer ${
              activeSection === 'planner'
                ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                : 'text-ink-black'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>План</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileTasksOpen((o) => !o)}
            className={`py-2 px-1 rounded-[12px] flex flex-col items-center justify-center gap-0.5 text-[11px] cursor-pointer ${
              isTaskSection || mobileTasksOpen
                ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                : 'text-ink-black'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span className="flex items-center gap-0.5">
              № 1–8 <ChevronUp className={`w-3 h-3 transition-transform ${mobileTasksOpen ? 'rotate-180' : ''}`} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('variants')}
            className={`py-2 px-1 rounded-[12px] flex flex-col items-center justify-center gap-0.5 text-[11px] cursor-pointer ${
              activeSection === 'variants'
                ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                : 'text-ink-black'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>5 вар.</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('cheatsheets')}
            className={`py-2 px-1 rounded-[12px] flex flex-col items-center justify-center gap-0.5 text-[11px] cursor-pointer ${
              activeSection === 'cheatsheets'
                ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa]'
                : 'text-ink-black'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>Шпоры</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileTasksOpen(false);
              setStatsOpen(true);
            }}
            className="py-2 px-1 rounded-[12px] flex flex-col items-center justify-center gap-0.5 text-[11px] text-ink-black cursor-pointer"
          >
            <BookCheck className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff]" />
            <span>{statsMetrics.overallPct}%</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Sheet for Tasks 1-8 */}
      {mobileTasksOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-black/35 dark:bg-black/65 backdrop-blur-[2px]">
          <div className="w-full bg-white dark:bg-[#22242a] border-t border-[#a6a6a6] dark:border-[#363943] rounded-t-2xl p-5 pb-8 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">Тренажёры по билету</div>
                <h3 className="text-[18px] text-ink-black">Выберите задание № 1–8</h3>
              </div>
              <button
                type="button"
                onClick={() => setMobileTasksOpen(false)}
                className="w-9 h-9 rounded-full border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {NAV_SECTIONS.filter((s) => s.taskNum).map((sec, idx) => {
                const active = activeSection === sec.id;
                const b = statsMetrics.breakdown[idx];
                const pct = b && b.total > 0 ? Math.round((b.solved / b.total) * 100) : 0;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleNavigate(sec.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border flex items-center justify-between cursor-pointer ${
                      active
                        ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/40 dark:bg-[#2b334f]'
                        : 'border-[#e5e5e5] dark:border-[#33363f] bg-[#f5f5f5] dark:bg-[#2a2d34]'
                    }`}
                  >
                    <span className="text-[15px] text-ink-black">{sec.fullTitle}</span>
                    <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-white dark:bg-[#22242a] border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black">
                      {pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Stats Modal */}
      <StatsModal
        open={statsOpen}
        onClose={() => setStatsOpen(false)}
        progress={progress}
        totalCatalogItems={statsMetrics.totalItems}
        sectionBreakdown={statsMetrics.breakdown}
        onReset={handleResetProgress}
      />
    </div>
  );
}

export default function App() {
  return (
    <VocabProvider>
      <AppContent />
    </VocabProvider>
  );
}
