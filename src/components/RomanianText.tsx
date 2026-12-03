import { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import { extractGlossaryHints, lookupGlossaryWord } from '../data/vocabGlossary';
import { useVocab } from '../utils/vocab';

interface RomanianTextProps {
  text: string;
  /** Optional tested word(s) to never highlight or gloss as a hint */
  excludeWords?: string[];
  className?: string;
  /** Whether to show the click-to-open hint toggle below text (default: true) */
  showHintStrip?: boolean;
  /** Render interactive word-tap glosses when hints are opened */
  interactiveWords?: boolean;
  /** Max number of hints shown below text when opened */
  hintLimit?: number;
}

/**
 * Рендерит румынский текст с поддержкой [выделенных] слов и адаптивных подсказок перевода
 * в зависимости от выбранного уровня словарного запаса (Простой / Средний / Крутой).
 */
export function RomanianText({
  text,
  excludeWords = [],
  className = '',
  showHintStrip = true,
  interactiveWords = true,
  hintLimit,
}: RomanianTextProps) {
  const { vocabLevel } = useVocab();
  const [peekWord, setPeekWord] = useState<{ word: string; ru: string } | null>(null);
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    setManualOpen(false);
    setPeekWord(null);
  }, [text, vocabLevel]);

  const excludeSet = useMemo(() => {
    const set = new Set(excludeWords.map((w) => w.toLowerCase().trim()).filter(Boolean));
    for (const m of text.matchAll(/\[([^\]]+)\]/g)) {
      set.add(m[1].toLowerCase().trim());
    }
    return set;
  }, [text, excludeWords]);

  const autoHints = useMemo(
    () =>
      manualOpen
        ? extractGlossaryHints(text, vocabLevel, {
            excludeWords,
            includeAllForPeek: true,
            limit: hintLimit,
          })
        : [],
    [text, vocabLevel, excludeWords, manualOpen, hintLimit]
  );

  // Available count across ALL vocab levels (only revealed on explicit button click)
  const allAvailableCount = useMemo(
    () =>
      extractGlossaryHints(text, 'basic', {
        excludeWords,
        includeAllForPeek: true,
        limit: hintLimit ?? 8,
      }).length,
    [text, excludeWords, hintLimit]
  );

  const renderedSegments = useMemo(() => {
    const parts = text.split(/(\[[^\]]+\])/g);
    return parts.map((segment, segIdx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        const inner = segment.slice(1, -1);
        return (
          <mark
            key={`hl-${segIdx}`}
            className="mx-0.5 rounded-md bg-amber-100/90 dark:bg-amber-900/50 px-1.5 py-0.5 font-semibold text-amber-950 dark:text-amber-200 border border-amber-300/70 dark:border-amber-700/60"
          >
            {inner}
          </mark>
        );
      }

      if (!interactiveWords) return <span key={`seg-${segIdx}`}>{segment}</span>;

      const tokens = segment.split(/([A-Za-zăâîșțĂÂÎȘȚşţŞŢ-]+)/g);
      return (
        <span key={`seg-${segIdx}`}>
          {tokens.map((tok, tokIdx) => {
            if (!tok || !/^[A-Za-zăâîșțĂÂÎȘȚşţŞŢ-]+$/.test(tok)) {
              return <span key={`t-${segIdx}-${tokIdx}`}>{tok}</span>;
            }
            const clean = tok.toLowerCase().replace(/ş/g, 'ș').replace(/ţ/g, 'ț');
            if (excludeSet.has(clean)) {
              return <span key={`t-${segIdx}-${tokIdx}`}>{tok}</span>;
            }
            const entry = lookupGlossaryWord(tok);
            const showUnderline = Boolean(entry) && manualOpen;

            if (!entry || !showUnderline) {
              return <span key={`t-${segIdx}-${tokIdx}`}>{tok}</span>;
            }

            const isActive = peekWord?.word.toLowerCase() === clean;
            return (
              <button
                key={`t-${segIdx}-${tokIdx}`}
                type="button"
                title={`${entry.lemma} — ${entry.ru}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPeekWord(isActive ? null : { word: tok, ru: entry.ru });
                }}
                className={`inline p-0 bg-transparent text-inherit font-inherit border-b border-dotted transition-colors cursor-pointer ${
                  isActive
                    ? 'border-indigo-500 text-indigo-700 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-950/50 rounded-xs px-0.5'
                    : 'border-indigo-400/75 dark:border-zinc-500 hover:border-indigo-600 dark:hover:border-zinc-300'
                }`}
              >
                {tok}
              </button>
            );
          })}
        </span>
      );
    });
  }, [text, interactiveWords, excludeSet, manualOpen, peekWord]);

  return (
    <div>
      <div className={className}>{renderedSegments}</div>

      {manualOpen && peekWord && (
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 dark:bg-[#2a2d34] border border-indigo-200/80 dark:border-[#363943] px-2.5 py-1 text-[12px] text-indigo-900 dark:text-[#eceef2]">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span className="font-semibold">{peekWord.word}</span>
          <span className="text-[#4d4d4d] dark:text-[#b5bac5]">— {peekWord.ru}</span>
        </div>
      )}

      {showHintStrip && manualOpen && autoHints.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-[#6e6f73] dark:text-[#989ea8] mr-0.5">
            Словарь задания:
          </span>
          {autoHints.map((h) => (
            <span
              key={h.entry.lemma}
              className="inline-flex items-center gap-1 rounded-md bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] px-2 py-0.5 text-[11px] text-[#35373d] dark:text-[#d0d4dc]"
            >
              <span className="font-semibold text-[#111111] dark:text-[#f0f2f6]">{h.wordInText}</span>
              <span className="text-[#6e6f73] dark:text-[#8f95a0]">— {h.entry.ru}</span>
            </span>
          ))}
          <button
            type="button"
            onClick={() => {
              setManualOpen(false);
              setPeekWord(null);
            }}
            className="text-[11px] font-medium text-[#6e6f73] dark:text-[#8f95a0] hover:text-[#111111] dark:hover:text-[#eceef2] underline ml-1 cursor-pointer"
          >
            Скрыть
          </button>
        </div>
      )}

      {showHintStrip && allAvailableCount > 0 && !manualOpen && (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setManualOpen(true)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6e6f73] dark:text-[#8f95a0] hover:text-[#111111] dark:hover:text-[#eceef2] transition-colors cursor-pointer"
          >
            <HelpCircle className="w-3 h-3" />
            Показать подсказки слов ({allAvailableCount})
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Компактная плашка с переводом сложных слов (без рендера исходного текста).
 * Удобно для заданий сборки диалога (8 реплик), порядка 4 предложений и т.д.
 * Открывается только по нажатию кнопки.
 */
export function VocabHintSummary({
  text,
  excludeWords = [],
  limit = 6,
  label,
}: {
  text: string;
  excludeWords?: string[];
  limit?: number;
  label?: string;
}) {
  const { vocabLevel } = useVocab();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [text, vocabLevel]);

  const hints = useMemo(
    () => extractGlossaryHints(text, vocabLevel, { excludeWords, includeAllForPeek: true, limit }),
    [text, vocabLevel, excludeWords, limit]
  );

  if (hints.length === 0) return null;

  if (!open) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4d6dc] dark:border-[#3e424d] bg-[#f5f5f5] dark:bg-[#2a2d34] px-3 py-1 text-[12px] font-medium text-[#4d4d4d] dark:text-[#b5bac5] hover:text-[#111111] dark:hover:text-[#eceef2] hover:border-[#5f79ff] dark:hover:border-[#6e82e0] transition-colors cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#5f79ff] dark:text-[#8ea1ff]" />
          {label ? `Показать: ${label.replace(/:$/, '')}` : 'Показать подсказки слов'} ({hints.length})
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] px-3 py-2">
      <span className="text-[11px] font-medium text-[#6e6f73] dark:text-[#989ea8] mr-0.5">
        {label ?? 'Словарь задания:'}
      </span>
      {hints.map((h) => (
        <span
          key={h.entry.lemma}
          className="inline-flex items-center gap-1 rounded-md bg-white dark:bg-[#22242a] border border-[#e5e5e5] dark:border-[#363943] px-2 py-0.5 text-[11px] text-[#35373d] dark:text-[#d0d4dc]"
        >
          <span className="font-semibold text-[#111111] dark:text-[#f0f2f6]">{h.wordInText}</span>
          <span className="text-[#6e6f73] dark:text-[#8f95a0]">— {h.entry.ru}</span>
        </span>
      ))}
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="text-[11px] font-medium text-[#6e6f73] dark:text-[#8f95a0] hover:text-[#111111] dark:hover:text-[#eceef2] underline ml-1 cursor-pointer"
      >
        Скрыть
      </button>
    </div>
  );
}
