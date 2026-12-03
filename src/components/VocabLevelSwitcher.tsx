import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpenCheck, Check, ChevronDown, Sparkles, X } from 'lucide-react';
import type { VocabLevel } from '../types/vocab';
import { VOCAB_LEVELS, VOCAB_LEVEL_META, useVocab } from '../utils/vocab';

const LEVEL_COMPARE_SAMPLE: Record<VocabLevel, { ro: string; label: string }> = {
  basic: {
    label: 'Простой (A2–B1)',
    ro: '«Sunt de acord cu tine! Fără scrisori nu înțelegem viața lor.»',
  },
  medium: {
    label: 'Средний (учебник)',
    ro: '«Împărtășesc aceeași opinie! Fără scrisori, biografia ar fi incompletă.»',
  },
  advanced: {
    label: 'Крутой (9–10 б.)',
    ro: '«Subscriu pe deplin la această observație! Fără mărturii epistolare...»',
  },
};

export function VocabHeaderSwitcher() {
  const { vocabLevel, setVocabLevel, meta } = useVocab();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const badgeColors: Record<VocabLevel, string> = {
    basic:
      'bg-emerald-50 text-emerald-800 border-emerald-200/90 hover:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70',
    medium:
      'bg-sky-50 text-sky-800 border-sky-200/90 hover:border-sky-400 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/70',
    advanced:
      'bg-indigo-50 text-indigo-800 border-indigo-200/90 hover:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/70',
  };

  const compactShort: Record<VocabLevel, string> = {
    basic: 'База',
    medium: 'Сред.',
    advanced: 'Крутой',
  };

  const modalNode =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
            onClick={() => setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="vocab-modal-title"
              data-testid="vocab-level-modal"
              className="w-full sm:max-w-[600px] bg-white dark:bg-[#22242a] border border-[#a6a6a6] dark:border-[#363943] rounded-t-2xl sm:rounded-2xl p-4 sm:p-6 space-y-3.5 sm:space-y-4 max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="inline-flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#5f79ff] dark:text-[#8ea1ff]">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" /> Адаптация всей платформы (стр. 6–68)
                  </div>
                  <h2
                    id="vocab-modal-title"
                    className="font-editorial text-[24px] sm:text-[30px] text-ink-black leading-[1.08] mt-1"
                  >
                    Уровень словарного запаса
                  </h2>
                  <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] mt-1 leading-[1.45]">
                    Перестраивает тексты диалогов, варианты ответов, пазлы, 5 вариантов сессии и шаблоны гайдов. Все подсказки к заданиям и словам скрыты по умолчанию и открываются только по кнопке. Прогресс ответов при переключении сохраняется.
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="vocab-modal-close"
                  onClick={() => setOpen(false)}
                  aria-label="Закрыть выбор уровня"
                  className="p-2 rounded-full border border-transparent hover:border-[#e5e5e5] dark:hover:border-[#3c404b] hover:bg-[#f5f5f5] dark:hover:bg-[#2a2d34] text-[#4d4d4d] dark:text-[#b5bac5] cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {VOCAB_LEVELS.map((lvl) => {
                  const info = VOCAB_LEVEL_META[lvl];
                  const sample = LEVEL_COMPARE_SAMPLE[lvl];
                  const active = vocabLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      data-testid={`vocab-option-${lvl}`}
                      onClick={() => {
                        setVocabLevel(lvl);
                        setOpen(false);
                      }}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? 'border-[#5f79ff] dark:border-[#6e82e0] bg-[#d9defc]/30 dark:bg-[#2b334f]/80'
                          : 'border-[#e5e5e5] dark:border-[#363943] bg-white dark:bg-[#22242a] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <span className="text-[16px] font-semibold text-ink-black">{info.label}</span>
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${info.accentLight} ${info.accentDark}`}
                          >
                            {info.cefrBadge}
                          </span>
                        </div>
                        {active && (
                          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5f79ff] dark:text-[#8ea1ff] shrink-0">
                            <Check className="w-4 h-4" /> Выбрано
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] mt-1.5 leading-[1.45]">
                        {info.description}
                      </p>
                      <div className="mt-2.5 rounded-xl bg-[#f5f5f5] dark:bg-[#2a2d34] px-3 py-2 text-[12px] text-[#35373d] dark:text-[#d0d4dc] border border-[#e5e5e5] dark:border-[#363943]">
                        {sample.ro}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-testid="vocab-level-trigger"
        title="Выбрать уровень словарного запаса"
        aria-label={`Словарный запас: ${meta.label}`}
        className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-full border text-[11px] sm:text-[13px] font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap ${badgeColors[vocabLevel]}`}
      >
        <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
        <span className="sm:hidden">{compactShort[vocabLevel]}</span>
        <span className="hidden lg:inline xl:hidden">{meta.label}</span>
        <span className="hidden sm:inline lg:hidden xl:inline">Словарь: {meta.label}</span>
        <ChevronDown className="w-3 h-3 opacity-70 shrink-0" />
      </button>

      {modalNode}
    </>
  );
}

export function VocabLevelBar() {
  const { vocabLevel, setVocabLevel, meta } = useVocab();

  return (
    <div
      data-testid="vocab-level-bar"
      className="os-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 lg:gap-6"
    >
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between sm:justify-start gap-x-2.5 gap-y-1.5">
          <div className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-black">
            <BookOpenCheck className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff] shrink-0" />
            <span className="leading-tight">Словарный уровень</span>
          </div>
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${meta.accentLight} ${meta.accentDark}`}
          >
            {meta.cefrBadge}
          </span>
        </div>
        <p className="text-[12px] sm:text-[13px] text-[#707070] dark:text-[#8e94a3] leading-[1.45]">
          {meta.tagline}
        </p>
      </div>

      <div className="w-full lg:w-[348px] grid grid-cols-3 gap-1 bg-[#f5f5f5] dark:bg-[#2a2d34] p-1 rounded-full border border-[#e5e5e5] dark:border-[#363943] shrink-0">
        {VOCAB_LEVELS.map((lvl) => {
          const info = VOCAB_LEVEL_META[lvl];
          const active = vocabLevel === lvl;
          return (
            <button
              key={lvl}
              type="button"
              data-testid={`vocab-bar-${lvl}`}
              onClick={() => setVocabLevel(lvl)}
              className={`px-2 sm:px-3.5 py-2 rounded-full text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer text-center ${
                active
                  ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] shadow-xs'
                  : 'text-[#4d4d4d] dark:text-[#b5bac5] hover:text-ink-black'
              }`}
            >
              {info.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
