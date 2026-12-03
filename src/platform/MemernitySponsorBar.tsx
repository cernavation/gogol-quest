import { ArrowUpRight } from 'lucide-react';
import { APP_BRAND } from './brand';

interface MemernitySponsorBarProps {
  compact?: boolean;
  className?: string;
}

export function MemernitySponsorBar({ compact = false, className = '' }: MemernitySponsorBarProps) {
  return (
    <a
      href={APP_BRAND.sponsorUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center justify-between gap-3 rounded-[12px] border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#202126] px-4 transition-colors duration-200 hover:border-black/20 dark:hover:border-white/20 hover:bg-[#fafaf9] dark:hover:bg-[#25272d] ${
        compact ? 'py-2.5' : 'py-3.5 sm:px-5'
      } ${className}`}
      aria-label="Перейти на сайт спонсора Memernity"
    >
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 min-w-0">
        <span className="inline-flex items-center rounded-[6px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f6f5f4] dark:bg-[#191a1e] px-2.5 py-1.5 shrink-0">
          <img
            src="/memernity-light.png"
            alt="Memernity"
            className="h-[17px] sm:h-[19px] w-auto object-contain block dark:hidden"
          />
          <img
            src="/memernity-dark.png"
            alt="Memernity"
            className="h-[17px] sm:h-[19px] w-auto object-contain hidden dark:block opacity-90"
          />
        </span>

        <div className="min-w-0">
          <div className="text-[11px] uppercase tracking-[0.06em] text-[#757575] dark:text-[#898d98] font-medium">
            {APP_BRAND.sponsorLabel}
          </div>
          {!compact && (
            <p className="text-[12px] text-[#615d59] dark:text-[#a5a8b1] truncate max-w-[260px] sm:max-w-none">
              Поддерживает бесплатную подготовку к сессии
            </p>
          )}
        </div>
      </div>

      <span className="inline-flex shrink-0 items-center gap-1 rounded-[8px] bg-[#f6f5f4] dark:bg-[#26282e] px-2.5 py-1 text-[12px] font-medium text-black/75 dark:text-[#c7cad3] group-hover:bg-[#e6f3fe] dark:group-hover:bg-[#1e2a38] group-hover:text-[#0075de] dark:group-hover:text-[#7db2eb] transition-colors">
        <span className="hidden sm:inline">memernity.com</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}
