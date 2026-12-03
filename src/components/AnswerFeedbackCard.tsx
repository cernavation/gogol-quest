import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

interface AnswerFeedbackCardProps {
  isCorrect: boolean;
  userSummary?: string;
  canonicalRo: string;
  matcherNote?: string;
  explanationRu: string;
  examTip?: string;
  onRetry?: () => void;
  onNext?: () => void;
  hasNext?: boolean;
}

export function AnswerFeedbackCard({
  isCorrect,
  userSummary,
  canonicalRo,
  matcherNote,
  explanationRu,
  examTip,
  onRetry,
  onNext,
  hasNext,
}: AnswerFeedbackCardProps) {
  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 border space-y-2.5 ${
        isCorrect
          ? 'border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/10 dark:bg-[#1d3128]'
          : 'border-[#f43f5e] dark:border-[#8f3d50] bg-[#fff1f2] dark:bg-[#2c1d22]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-ink-black dark:text-[#6ee7b7] fill-[#01fe93] dark:fill-[#1a3f2f] shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-[#be123c] dark:text-[#fda4af] shrink-0" />
          )}
          <span className="text-[16px] text-ink-black">
            {isCorrect ? 'Верно!' : 'Есть ошибка — смотри разбор'}
          </span>
        </div>
        {userSummary && (
          <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-white dark:bg-[#24272d] border border-[#a6a6a6]/60 dark:border-[#3e424d] text-[#4d4d4d] dark:text-[#b5bac5]">
            Ваш ответ: {userSummary}
          </span>
        )}
      </div>

      {matcherNote && <p className="text-[14px] text-ink-black">{matcherNote}</p>}

      <div className="rounded-[12px] bg-white dark:bg-[#1d1f24] border border-[#e5e5e5] dark:border-[#353843] p-3">
        <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-0.5">
          Что написать на экзамене (эталон):
        </div>
        <div className="text-[15px] text-ink-black whitespace-pre-line">{canonicalRo}</div>
      </div>

      <div className="text-[14px] text-[#4d4d4d] dark:text-[#c5cad3] leading-[1.45]">
        <span className="text-ink-black">Правило и разбор: </span>
        {explanationRu}
      </div>

      {examTip && (
        <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] bg-white/80 dark:bg-[#22252c] rounded-[12px] px-3 py-2 border border-[#e5e5e5] dark:border-[#353843]">
          <span className="text-[#5f79ff] dark:text-[#8ea1ff]">Лайфхак: </span>
          {examTip}
        </div>
      )}

      <div className="flex flex-wrap gap-2 pt-1">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="os-pill-btn px-4 py-2 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[13px] hover:border-black dark:hover:border-[#6e82e0] flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Решить заново
          </button>
        )}
        {onNext && hasNext && (
          <button
            type="button"
            onClick={onNext}
            className="os-pill-btn px-4 py-2 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[13px] flex items-center gap-1.5 cursor-pointer"
          >
            Следующее <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
