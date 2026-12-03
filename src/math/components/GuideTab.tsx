import { AlertTriangle, BookOpen, ListOrdered, ArrowRightLeft } from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import type { MathTopicMeta } from '../types';
import { RichMathText } from './RichMathText';

interface GuideTabProps {
  topic: MathTopicMeta;
}

export function GuideTab({ topic }: GuideTabProps) {
  const { progress, setNotationStyle } = useAuth();
  const { guide } = topic;
  const style = progress.style;

  return (
    <div className="space-y-5">
      {/* Textbook & Summary */}
      <div className="notion-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e6f3fe] dark:bg-[#1e2a38] px-3 py-1 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>{guide.pages}</span>
          </div>

          <div className="inline-flex items-center rounded-[8px] border border-black/[0.1] dark:border-white/[0.1] bg-[#f6f5f4] dark:bg-[#191a1e] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setNotationStyle('steps')}
              className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                style === 'steps'
                  ? 'bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]'
                  : 'text-[#615d59] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9]'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              По действиям (1, 2, 3...)
            </button>
            <button
              type="button"
              onClick={() => setNotationStyle('inline')}
              className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                style === 'inline'
                  ? 'bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]'
                  : 'text-[#615d59] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9]'
              }`}
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              В строчку (⇔ / ⇒)
            </button>
          </div>
        </div>

        <p className="font-lyon text-[17px] sm:text-[18px] text-[#615d59] dark:text-[#b4b7c0] leading-[1.56]">
          <RichMathText text={guide.summary} />
        </p>
      </div>

      {/* Key Formulas */}
      <div className="notion-card p-5 sm:p-6 space-y-3">
        <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
          Ключевые формулы и правила
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {guide.keyFormulas.map((f, idx) => (
            <div
              key={idx}
              className="rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#26282e] p-3.5 sm:p-4 space-y-1.5"
            >
              <div className="text-[13px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
                <RichMathText text={f.title} />
              </div>
              <div className="text-[15px] text-black dark:text-[#e2e4e9] overflow-x-auto">
                <RichMathText text={`$$${f.latex}$$`} />
              </div>
              {f.note && (
                <div className="text-[12px] text-[#0075de] dark:text-[#7db2eb] font-medium pt-0.5">
                  <RichMathText text={f.note} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Traps */}
      <div className="rounded-[12px] bg-[#ffb110]/20 dark:bg-[#382d1a] border border-[#ffb110]/50 dark:border-[#9e7d32]/50 p-5 sm:p-6 space-y-2.5">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-black dark:text-[#ebd8aa]">
          <AlertTriangle className="w-4 h-4 text-[#b37400] dark:text-[#e0ba63]" />
          <span>Частые ловушки на сессии</span>
        </div>
        <ul className="space-y-2 text-[14px] text-black/85 dark:text-[#dcd5c5] leading-[1.5]">
          {guide.traps.map((trap, i) => (
            <li key={i} className="flex gap-2">
              <span className="font-bold text-[#9a6700] dark:text-[#e0ba63]">•</span>
              <span>
                <RichMathText text={trap} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Dual-style worked example */}
      <div className="notion-card p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-black dark:text-[#e2e4e9]">
            Образец оформления ({style === 'steps' ? 'По действиям' : 'В строчку ⇔ / ⇒'})
          </h3>
          <button
            type="button"
            onClick={() => setNotationStyle(style === 'steps' ? 'inline' : 'steps')}
            className="notion-btn-ghost-blue px-3 py-1.5 text-[12px] cursor-pointer"
          >
            Переключить на {style === 'steps' ? '«В строчку»' : '«По действиям»'}
          </button>
        </div>

        <div className="rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#f6f5f4] dark:bg-[#191a1e] p-3.5 text-[14px] font-medium text-black dark:text-[#e2e4e9]">
          <RichMathText text={guide.workedExample.prompt} />
        </div>

        <div className="space-y-2 text-[14px] text-black/90 dark:text-[#d5d8e0] leading-[1.55]">
          {(style === 'steps' ? guide.workedExample.stepsMode : guide.workedExample.inlineMode).map(
            (line, i) => (
              <div
                key={i}
                className="rounded-[8px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#26282e] px-3.5 py-2.5 overflow-x-auto"
              >
                <RichMathText text={line} />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
