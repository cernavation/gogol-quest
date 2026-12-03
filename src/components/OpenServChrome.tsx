import { useState } from 'react';
import { Flame, CheckCircle2, XCircle, RotateCcw, X, BarChart3 } from 'lucide-react';
import type { AppProgressState } from '../utils/storage';

export function LogoLockup() {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 select-none text-ink-black">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] shrink-0"
      >
        <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="3" className="fill-[#5f79ff] dark:fill-[#7c90ed]" />
      </svg>
      <span className="font-ui text-[13px] sm:text-[15px] text-ink-black tracking-[-0.017em] whitespace-nowrap">
        Sesiune RO 10
      </span>
    </div>
  );
}

export function DecorativeSparkles() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute top-2 left-4 sm:left-14 w-7 h-7 text-[#d9defc] dark:text-[#343c5e] opacity-70"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
      </svg>
      <svg
        className="hidden sm:block absolute top-10 right-12 w-5 h-5 text-[#5f79ff] dark:text-[#6f83df] opacity-20"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
      </svg>
      <div className="hidden sm:block absolute bottom-3 left-1/4 w-2.5 h-2.5 rounded-full bg-[#d9defc] dark:bg-[#343c5e] opacity-80" />
    </div>
  );
}

export function SectionDividerStripe() {
  return (
    <div className="w-full h-[3px] grid grid-cols-3" aria-hidden="true">
      <div className="bg-[#01fe93] dark:bg-[#2d7556]" />
      <div className="bg-[#5f79ff] dark:bg-[#4658b8]" />
      <div className="bg-[#000000] dark:bg-[#353842]" />
    </div>
  );
}

interface StatsModalProps {
  open: boolean;
  onClose: () => void;
  progress: AppProgressState;
  totalCatalogItems: number;
  sectionBreakdown: { label: string; solved: number; total: number }[];
  onReset: () => void;
}

export function StatsModal({
  open,
  onClose,
  progress,
  totalCatalogItems,
  sectionBreakdown,
  onReset,
}: StatsModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const solvedCount = Object.values(progress.itemStatus).filter((s) => s === 'correct').length;
  const knownCards = Object.values(progress.knownFlashcards).filter(Boolean).length;
  const totalSolved = solvedCount + knownCards;
  const overallPercent =
    totalCatalogItems > 0 ? Math.min(100, Math.round((totalSolved / totalCatalogItems) * 100)) : 0;
  const accuracy =
    progress.totalAttempts > 0
      ? Math.round((progress.totalCorrect / progress.totalAttempts) * 100)
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 dark:bg-black/65 backdrop-blur-[2px] p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-white dark:bg-[#22242a] border border-[#a6a6a6] dark:border-[#363943] rounded-t-2xl sm:rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#f5f5f5] dark:border-[#33363f]">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#d9defc] dark:bg-[#2b334f] flex items-center justify-center text-[#5f79ff] dark:text-[#8ea1ff]">
              <BarChart3 className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-ui text-[20px] text-ink-black leading-tight">Статистика подготовки</h2>
              <p className="text-[12px] text-[#707070] dark:text-[#8e94a3]">
                Сохраняется автоматически на этом устройстве
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black flex items-center justify-center hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff] transition-colors cursor-pointer"
            aria-label="Закрыть статистику"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Top KPI grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
          <div className="bg-[#f5f5f5] dark:bg-[#2a2d34] rounded-2xl p-3.5 border border-transparent dark:border-[#33363f]">
            <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">Прогресс</div>
            <div className="text-[24px] text-ink-black mt-1">{overallPercent}%</div>
            <div className="text-[12px] text-[#4d4d4d] dark:text-[#b5bac5]">
              {totalSolved} / {totalCatalogItems}
            </div>
          </div>
          <div className="bg-[#f5f5f5] dark:bg-[#2a2d34] rounded-2xl p-3.5 border border-transparent dark:border-[#33363f]">
            <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">Точность</div>
            <div className="text-[24px] text-ink-black mt-1">{accuracy}%</div>
            <div className="text-[12px] text-[#4d4d4d] dark:text-[#b5bac5]">
              {progress.totalCorrect} из {progress.totalAttempts}
            </div>
          </div>
          <div className="bg-[#f5f5f5] dark:bg-[#2a2d34] rounded-2xl p-3.5 border border-transparent dark:border-[#33363f]">
            <div className="text-[12px] text-[#707070] dark:text-[#8e94a3] flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#5f79ff] dark:text-[#8ea1ff]" /> Серия
            </div>
            <div className="text-[24px] text-ink-black mt-1">{progress.currentStreak}</div>
            <div className="text-[12px] text-[#4d4d4d] dark:text-[#b5bac5]">
              Лучшая: {progress.bestStreak}
            </div>
          </div>
          <div className="bg-[#f5f5f5] dark:bg-[#2a2d34] rounded-2xl p-3.5 border border-transparent dark:border-[#33363f]">
            <div className="text-[12px] text-[#707070] dark:text-[#8e94a3] flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5 text-[#707070] dark:text-[#8e94a3]" /> Ошибки
            </div>
            <div className="text-[24px] text-ink-black mt-1">{progress.totalWrong}</div>
            <div className="text-[12px] text-[#4d4d4d] dark:text-[#b5bac5]">за всё время</div>
          </div>
        </div>

        {/* Section Breakdown */}
        <div className="mt-5">
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-2.5">Прогресс по заданиям</div>
          <div className="space-y-2.5">
            {sectionBreakdown.map((sec) => {
              const pct = sec.total > 0 ? Math.round((sec.solved / sec.total) * 100) : 0;
              return (
                <div
                  key={sec.label}
                  className="border border-[#f5f5f5] dark:border-[#33363f] rounded-xl p-2.5 bg-transparent dark:bg-[#25282f]"
                >
                  <div className="flex items-center justify-between text-[13px] mb-1.5">
                    <span className="text-ink-black">{sec.label}</span>
                    <span className="text-[#4d4d4d] dark:text-[#b5bac5] flex items-center gap-1.5">
                      {pct === 100 && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-ink-black dark:text-[#6ee7b7] fill-[#01fe93] dark:fill-[#1d3128]" />
                      )}
                      {sec.solved} / {sec.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#f5f5f5] dark:bg-[#1a1c21] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: pct >= 80 ? 'var(--bar-correct)' : 'var(--bar-accent)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset zone with confirmation */}
        <div className="mt-6 pt-4 border-t border-[#f5f5f5] dark:border-[#33363f]">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full py-2.5 px-4 rounded-full border border-[#a6a6a6] dark:border-[#3e424d] text-[14px] text-[#4d4d4d] dark:text-[#b5bac5] hover:border-black hover:text-black dark:hover:border-[#6e82e0] dark:hover:text-[#eceef2] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Сбросить весь прогресс
            </button>
          ) : (
            <div className="border border-black dark:border-[#525866] rounded-2xl p-4 bg-[#f5f5f5] dark:bg-[#2a2d34]">
              <p className="text-[14px] text-ink-black mb-3">
                Точно сбросить всю статистику, решённые задания, серии и черновики вариантов? Действие необратимо.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                  }}
                  className="flex-1 py-2 px-4 rounded-full bg-black dark:bg-[#7c2d3c] text-white text-[14px] cursor-pointer"
                >
                  Да, сбросить
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-2 px-4 rounded-full border border-[#a6a6a6] dark:border-[#424652] bg-white dark:bg-[#262930] text-ink-black text-[14px] cursor-pointer"
                >
                  Отмена
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
