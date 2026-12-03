import { useEffect, useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface QuestionHintToggleProps {
  hint?: string;
  resetKey: string;
  buttonLabel?: string;
  hideLabel?: string;
  prefixLabel?: string;
}

/**
 * Кнопка-переключатель для показа грамматической подсказки или перевода задания.
 * По умолчанию всегда скрыта на всех уровнях и автоматически сбрасывается при смене задания.
 */
export function QuestionHintToggle({
  hint,
  resetKey,
  buttonLabel = 'Показать подсказку',
  hideLabel = 'Скрыть подсказку',
  prefixLabel = 'Подсказка',
}: QuestionHintToggleProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [resetKey]);

  if (!hint) return null;

  if (!open) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4d6dc] dark:border-[#3e424d] bg-[#f5f5f5] dark:bg-[#2a2d34] px-3 py-1 text-[12px] font-medium text-[#4d4d4d] dark:text-[#b5bac5] hover:text-ink-black hover:border-[#5f79ff] dark:hover:border-[#6e82e0] transition-colors cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#5f79ff] dark:text-[#8ea1ff]" />
          {buttonLabel}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] px-3.5 py-2.5 text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] flex flex-wrap items-center justify-between gap-2">
      <span>
        {prefixLabel ? <span className="font-medium text-ink-black">{prefixLabel}: </span> : null}
        {hint}
      </span>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="text-[12px] font-medium text-[#5f79ff] dark:text-[#8ea1ff] hover:underline cursor-pointer shrink-0"
      >
        {hideLabel}
      </button>
    </div>
  );
}
