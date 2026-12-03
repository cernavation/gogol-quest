import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Keyboard, Languages, Puzzle, RotateCcw, Type } from 'lucide-react';
import type { InputMode } from '../types/exam';
import { shuffleWithSeed } from '../utils/shuffle';
import { matchAnswer, type MatchResult } from '../utils/smartMatcher';

interface SmartAnswerInputProps {
  acceptedRo: string[];
  ruMeanings?: string[];
  options?: string[];
  puzzleTokens?: string[];
  strictHyphen?: boolean;
  placeholderRoStrict?: string;
  placeholderRo?: string;
  placeholderRu?: string;
  allowedModes?: InputMode[];
  defaultMode?: InputMode;
  resetKey?: string | number;
  onEvaluated: (result: MatchResult, rawAnswer: string) => void;
  disabled?: boolean;
}

const MODE_META: Record<InputMode, { label: string; shortLabel: string; icon: React.ReactNode; hint: string }> = {
  ro_strict: {
    label: 'Румынский (RO)',
    shortLabel: 'Румынский RO',
    icon: <Keyboard className="w-3.5 h-3.5" />,
    hint: 'Точная румынская орфография с диакритикой (ă, â, î, ș, ț; принимаются и ş, ţ). Для удобства пользуйся кнопками букв под полем.',
  },
  ro_en: {
    label: 'Латиница (EN без диакритики)',
    shortLabel: 'EN латиница',
    icon: <Type className="w-3.5 h-3.5" />,
    hint: 'Для клавиатуры без румынской раскладки: a вместо ă/â, i вместо î, s вместо ș, t вместо ț (диакритика тоже принимается, прощается 1 опечатка).',
  },
  ru_translit: {
    label: 'На русском (перевод / транслит)',
    shortLabel: 'RU / Транслит',
    icon: <Languages className="w-3.5 h-3.5" />,
    hint: 'Пиши либо русский перевод, либо румынское слово кириллицей (напр.: «сперанца», «зымбет», «ышь апарэ»).',
  },
  puzzle: {
    label: 'Без клавиатуры (Пазл / Выбор)',
    shortLabel: 'Без клавиатуры',
    icon: <Puzzle className="w-3.5 h-3.5" />,
    hint: 'Нажимай на готовые варианты или собирай предложение по блокам без набора текста.',
  },
};

const DIACRITICS = ['ă', 'â', 'î', 'ș', 'ț'];
const CYRILLIC_RE = /[а-яА-ЯёЁ]/g;
const LATIN_RE = /[a-zA-ZăâîșțĂÂÎȘȚşţŞŢ]/g;

export function SmartAnswerInput({
  acceptedRo,
  ruMeanings = [],
  options,
  puzzleTokens,
  strictHyphen = false,
  placeholderRoStrict = 'Ответ по-румынски (ă, â, î, ș, ț)...',
  placeholderRo = 'Ответ латиницей (можно без ă, ș, ț)...',
  placeholderRu = 'Перевод на русском или транслит («сперанца»)...',
  allowedModes = ['ro_strict', 'ro_en', 'ru_translit', 'puzzle'],
  defaultMode,
  resetKey,
  onEvaluated,
  disabled = false,
}: SmartAnswerInputProps) {
  const initialMode: InputMode =
    defaultMode && allowedModes.includes(defaultMode) ? defaultMode : allowedModes[0];
  const [mode, setMode] = useState<InputMode>(initialMode);
  const [textValue, setTextValue] = useState('');
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [layoutWarning, setLayoutWarning] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setTextValue('');
    setSelectedIndices([]);
    setLayoutWarning(null);
  }, [resetKey]);

  const shuffledTokens = useMemo(() => {
    if (!puzzleTokens || puzzleTokens.length === 0) return [];
    const base = shuffleWithSeed(puzzleTokens, puzzleTokens.join('|'), true);
    if (base.join(' ') === puzzleTokens.join(' ') && base.length > 1) {
      return [...base.slice(1), base[0]];
    }
    return base;
  }, [puzzleTokens]);

  const shuffledOptions = useMemo(() => {
    if (!options || options.length === 0) return [];
    return shuffleWithSeed(options, options.join('|'), true);
  }, [options]);

  const getLatinWarningText = (activeMode: InputMode) =>
    activeMode === 'ro_strict'
      ? 'Сейчас включён режим «Румынский (RO)». Переключи раскладку на RO/EN или нажми вкладку «На русском».'
      : 'Сейчас включён режим латиницы (EN без диакритики). Переключи раскладку на английскую или нажми вкладку «На русском».';

  const handleSwitchMode = (nextMode: InputMode) => {
    setMode(nextMode);
    setTextValue('');
    setSelectedIndices([]);
    setLayoutWarning(null);
  };

  const handleTextChange = (raw: string) => {
    if (mode === 'ro_strict' || mode === 'ro_en') {
      if (CYRILLIC_RE.test(raw)) {
        CYRILLIC_RE.lastIndex = 0;
        const filtered = raw.replace(CYRILLIC_RE, '');
        setTextValue(filtered);
        setLayoutWarning(getLatinWarningText(mode));
        return;
      }
      if (LATIN_RE.test(raw) || raw === '') {
        LATIN_RE.lastIndex = 0;
        setLayoutWarning(null);
      }
      LATIN_RE.lastIndex = 0;
      setTextValue(raw);
      return;
    }

    if (mode === 'ru_translit') {
      if (LATIN_RE.test(raw)) {
        LATIN_RE.lastIndex = 0;
        const filtered = raw.replace(LATIN_RE, '');
        setTextValue(filtered);
        setLayoutWarning(
          'Сейчас включён русский режим. Переключи раскладку на русскую или выбери «Румынский (RO)» / «Латиница (EN)».'
        );
        return;
      }
      if (CYRILLIC_RE.test(raw) || raw === '') {
        CYRILLIC_RE.lastIndex = 0;
        setLayoutWarning(null);
      }
      CYRILLIC_RE.lastIndex = 0;
      setTextValue(raw);
      return;
    }

    setTextValue(raw);
  };

  const handleInsertDiacritic = (ch: string) => {
    setLayoutWarning(null);
    const el = inputRef.current;
    if (el && typeof el.selectionStart === 'number' && typeof el.selectionEnd === 'number') {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = textValue.slice(0, start) + ch + textValue.slice(end);
      setTextValue(next);
      requestAnimationFrame(() => {
        el.focus();
        const pos = start + ch.length;
        el.setSelectionRange(pos, pos);
      });
      return;
    }
    setTextValue((prev) => prev + ch);
    inputRef.current?.focus();
  };

  const handleSubmitText = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (disabled) return;
    const trimmed = textValue.trim();
    if (!trimmed) return;

    if (mode === 'ro_strict' || mode === 'ro_en') {
      CYRILLIC_RE.lastIndex = 0;
      LATIN_RE.lastIndex = 0;
      if (CYRILLIC_RE.test(trimmed) || !LATIN_RE.test(trimmed)) {
        CYRILLIC_RE.lastIndex = 0;
        LATIN_RE.lastIndex = 0;
        setLayoutWarning(getLatinWarningText(mode));
        return;
      }
      LATIN_RE.lastIndex = 0;
    }

    if (mode === 'ru_translit') {
      LATIN_RE.lastIndex = 0;
      CYRILLIC_RE.lastIndex = 0;
      if (LATIN_RE.test(trimmed) || !CYRILLIC_RE.test(trimmed)) {
        LATIN_RE.lastIndex = 0;
        CYRILLIC_RE.lastIndex = 0;
        setLayoutWarning(
          'Сейчас включён русский режим. Переключи раскладку на русскую или выбери «Румынский (RO)» / «Латиница (EN)».'
        );
        return;
      }
      CYRILLIC_RE.lastIndex = 0;
    }

    const result = matchAnswer(
      textValue,
      { acceptedRo, ruMeanings, strictHyphen },
      mode
    );
    onEvaluated(result, textValue);
  };

  const handlePickOption = (opt: string) => {
    if (disabled) return;
    const result = matchAnswer(opt, { acceptedRo, ruMeanings, strictHyphen }, 'puzzle');
    onEvaluated(result, opt);
  };

  const assembledText = selectedIndices.map((idx) => shuffledTokens[idx]).join(' ');

  const handleCheckPuzzle = () => {
    if (disabled || selectedIndices.length === 0) return;
    const result = matchAnswer(assembledText, { acceptedRo, ruMeanings, strictHyphen }, 'puzzle');
    onEvaluated(result, assembledText);
  };

  const isTextMode = mode === 'ro_strict' || mode === 'ro_en' || mode === 'ru_translit';

  return (
    <div className="space-y-3">
      {/* Mode Switcher directly above the input */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Режим ввода ответа">
        {allowedModes.map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSwitchMode(m)}
              className={`os-pill-btn px-3 py-1.5 text-[12px] sm:text-[13px] flex items-center gap-1.5 border cursor-pointer ${
                active
                  ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                  : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff]'
              }`}
            >
              {MODE_META[m].icon}
              <span className="hidden sm:inline">{MODE_META[m].label}</span>
              <span className="sm:hidden">{MODE_META[m].shortLabel}</span>
            </button>
          );
        })}
      </div>

      <p className="text-[12px] text-[#707070] dark:text-[#8e94a3] leading-[1.35]">
        {MODE_META[mode].hint}
      </p>

      {isTextMode && (
        <form onSubmit={handleSubmitText} className="space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              ref={inputRef}
              type="text"
              lang={mode === 'ro_strict' ? 'ro' : mode === 'ro_en' ? 'en' : 'ru'}
              value={textValue}
              disabled={disabled}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={
                mode === 'ro_strict'
                  ? placeholderRoStrict
                  : mode === 'ro_en'
                  ? placeholderRo
                  : placeholderRu
              }
              className="flex-1 px-4 py-3 text-[15px] bg-white dark:bg-[#1d1f24] text-ink-black placeholder:text-[#8c8c8c] dark:placeholder:text-[#7c8393] border border-[#a6a6a6] dark:border-[#3e424d] rounded-[12px] focus:outline-none focus:border-[#5f79ff] dark:focus:border-[#6e82e0] disabled:bg-[#f5f5f5] dark:disabled:bg-[#262930]"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
            <button
              type="submit"
              disabled={disabled || !textValue.trim()}
              className="os-pill-btn px-5 py-3 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[15px] disabled:opacity-45 cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Check className="w-4 h-4" /> Проверить
            </button>
          </div>

          {layoutWarning && (
            <div
              role="alert"
              className="rounded-[12px] border border-[#f59e0b] dark:border-[#9b6b21] bg-[#fffbeb] dark:bg-[#31291b] px-3.5 py-2 text-[13px] text-[#92400e] dark:text-[#fde68a]"
            >
              {layoutWarning}
            </div>
          )}

          {mode === 'ro_strict' && !disabled && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="hidden sm:inline text-[12px] text-[#707070] dark:text-[#8e94a3] mr-0.5">
                Быстрый ввод:
              </span>
              <div className="grid grid-cols-5 sm:flex gap-1.5 w-full sm:w-auto">
                {DIACRITICS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleInsertDiacritic(ch)}
                    className="min-w-[36px] min-h-[36px] sm:min-h-[32px] px-2.5 py-1 text-[14px] font-medium rounded-full border border-[#a6a6a6] dark:border-[#3e424d] bg-[#f5f5f5] dark:bg-[#2a2d34] text-ink-black hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff] active:bg-[#d9defc]/50 dark:active:bg-[#2b334f] cursor-pointer transition-colors"
                    aria-label={`Вставить букву ${ch}`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      )}

      {mode === 'puzzle' && (
        <div className="space-y-3">
          {puzzleTokens && puzzleTokens.length > 0 ? (
            <>
              {/* Assembled answer zone */}
              <div className="min-h-[58px] p-3 rounded-[12px] border border-[#a6a6a6] dark:border-[#3c404b] bg-[#f5f5f5] dark:bg-[#2a2d34] flex flex-wrap gap-1.5 items-center">
                {selectedIndices.length === 0 ? (
                  <span className="text-[14px] text-[#707070] dark:text-[#8e94a3]">
                    Нажимайте на слова ниже в нужном порядке...
                  </span>
                ) : (
                  selectedIndices.map((tokIdx, pos) => (
                    <button
                      key={`${tokIdx}-${pos}`}
                      type="button"
                      disabled={disabled}
                      onClick={() =>
                        setSelectedIndices((prev) => prev.filter((_, i) => i !== pos))
                      }
                      className="px-3 py-1.5 rounded-full bg-white dark:bg-[#22252c] border border-[#5f79ff] dark:border-[#5a6ed1] text-ink-black text-[14px] cursor-pointer hover:bg-[#d9defc] dark:hover:bg-[#2b334f]"
                    >
                      {shuffledTokens[tokIdx]}
                    </button>
                  ))
                )}
              </div>

              {/* Available word chips */}
              <div className="flex flex-wrap gap-2">
                {shuffledTokens.map((tok, idx) => {
                  const used = selectedIndices.includes(idx);
                  return (
                    <button
                      key={`${tok}-${idx}`}
                      type="button"
                      disabled={disabled || used}
                      onClick={() => setSelectedIndices((prev) => [...prev, idx])}
                      className={`px-3.5 py-2 rounded-full text-[14px] border transition-colors ${
                        used
                          ? 'border-[#e5e5e5] dark:border-[#2e313a] bg-[#f5f5f5] dark:bg-[#1e2025] text-[#a6a6a6] dark:text-[#575c69] cursor-default'
                          : 'border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff] cursor-pointer'
                      }`}
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  disabled={disabled || selectedIndices.length === 0}
                  onClick={handleCheckPuzzle}
                  className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[15px] disabled:opacity-45 cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Проверить сборку
                </button>
                <button
                  type="button"
                  disabled={disabled || selectedIndices.length === 0}
                  onClick={() => setSelectedIndices([])}
                  className="os-pill-btn px-4 py-2.5 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] hover:border-black dark:hover:border-[#6e82e0] disabled:opacity-45 cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Очистить
                </button>
              </div>
            </>
          ) : shuffledOptions.length > 0 ? (
            <div className="grid grid-cols-1 gap-2">
              {shuffledOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={disabled}
                  onClick={() => handlePickOption(opt)}
                  className="w-full text-left px-4 py-3 rounded-[12px] border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-[15px] text-ink-black hover:border-[#5f79ff] hover:bg-[#d9defc]/25 dark:hover:border-[#6e82e0] dark:hover:bg-[#2e323b] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <div className="p-3 rounded-[12px] bg-[#f5f5f5] dark:bg-[#2a2d34] text-[14px] text-[#4d4d4d] dark:text-[#b5bac5]">
              Для этого задания используйте режим «Румынский (RO)», «Латиница (EN)» или «На русском».
            </div>
          )}
        </div>
      )}
    </div>
  );
}
