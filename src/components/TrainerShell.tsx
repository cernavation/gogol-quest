import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Shuffle } from 'lucide-react';
import type { ExerciseFilter } from '../types/exam';

export interface TrainerItemBase {
  id: string;
}

interface TrainerShellProps<T extends TrainerItemBase> {
  items: T[];
  itemStatus: Record<string, 'correct' | 'wrong'>;
  renderItem: (
    item: T,
    helpers: { goNext: () => void; hasNext: boolean; shuffleTick: number }
  ) => React.ReactNode;
  extraControls?: React.ReactNode;
  onShuffle?: () => void;
}

const FILTER_LABELS: { id: ExerciseFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'unsolved', label: 'Нерешённые' },
  { id: 'mistakes', label: 'Только ошибки' },
];

export function TrainerShell<T extends TrainerItemBase>({
  items,
  itemStatus,
  renderItem,
  extraControls,
  onShuffle,
}: TrainerShellProps<T>) {
  const [filter, setFilter] = useState<ExerciseFilter>('all');
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);
  const [shuffleTick, setShuffleTick] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const orderedItems = useMemo(() => {
    if (!shuffleOrder) return items;
    const map = new Map(items.map((it) => [it.id, it]));
    const result: T[] = [];
    for (const id of shuffleOrder) {
      const found = map.get(id);
      if (found) result.push(found);
    }
    for (const it of items) {
      if (!shuffleOrder.includes(it.id)) result.push(it);
    }
    return result;
  }, [items, shuffleOrder]);

  const filteredItems = useMemo(() => {
    return orderedItems.filter((it) => {
      const status = itemStatus[it.id];
      if (filter === 'unsolved') return status !== 'correct';
      if (filter === 'mistakes') return status === 'wrong';
      return true;
    });
  }, [orderedItems, itemStatus, filter]);

  const safeIndex =
    filteredItems.length === 0 ? 0 : Math.min(currentIndex, filteredItems.length - 1);
  const activeItem = filteredItems[safeIndex];

  const handleShuffle = () => {
    const prevActiveId = activeItem?.id;
    const matchesActiveFilter = (id: string) => {
      const status = itemStatus[id];
      if (filter === 'unsolved') return status !== 'correct';
      if (filter === 'mistakes') return status === 'wrong';
      return true;
    };

    const ids = items.map((it) => it.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }

    // Guarantee the first visible card changes when there are at least 2 matching items
    if (prevActiveId) {
      const firstVisibleIdx = ids.findIndex(matchesActiveFilter);
      if (firstVisibleIdx !== -1 && ids[firstVisibleIdx] === prevActiveId) {
        const altIdx = ids.findIndex((id, idx) => idx !== firstVisibleIdx && matchesActiveFilter(id));
        if (altIdx !== -1) {
          [ids[firstVisibleIdx], ids[altIdx]] = [ids[altIdx], ids[firstVisibleIdx]];
        }
      }
    }

    setShuffleOrder(ids);
    setShuffleTick((t) => t + 1);
    setCurrentIndex(0);
    onShuffle?.();
  };

  const handleFilterChange = (nextFilter: ExerciseFilter) => {
    setFilter(nextFilter);
    setCurrentIndex(0);
  };

  const solvedCount = items.filter((it) => itemStatus[it.id] === 'correct').length;
  const wrongCount = items.filter((it) => itemStatus[it.id] === 'wrong').length;

  return (
    <div className="space-y-4">
      {/* Control bar */}
      <div className="os-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            {FILTER_LABELS.map((f) => {
              const active = filter === f.id;
              const badgeCount =
                f.id === 'all'
                  ? items.length
                  : f.id === 'unsolved'
                    ? items.length - solvedCount
                    : wrongCount;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  className={`os-pill-btn px-3.5 py-1.5 text-[13px] border cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                      : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[11px] ${
                      active ? 'text-white/90 dark:text-[#e2e6f5]' : 'text-[#707070] dark:text-[#8e94a3]'
                    }`}
                  >
                    ({badgeCount})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {extraControls}
            <button
              type="button"
              onClick={handleShuffle}
              className="os-pill-btn px-3.5 py-1.5 text-[13px] border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black hover:border-[#5f79ff] hover:text-[#5f79ff] dark:hover:border-[#6e82e0] dark:hover:text-[#8ea1ff] flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" /> Перемешать
            </button>
          </div>
        </div>

        {/* Dot Navigator */}
        {filteredItems.length > 0 && (
          <div className="pt-2 border-t border-[#f5f5f5] dark:border-[#33363f]">
            <div className="flex items-center justify-between text-[12px] text-[#707070] dark:text-[#8e94a3] mb-2">
              <span>
                Задание {safeIndex + 1} из {filteredItems.length}
              </span>
              <span>
                Решено: {solvedCount}/{items.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filteredItems.map((it, idx) => {
                const st = itemStatus[it.id];
                const isActive = idx === safeIndex;
                let bg = 'bg-[#e5e5e5] dark:bg-[#2f323b] text-[#4d4d4d] dark:text-[#b5bac5]';
                if (st === 'correct') {
                  bg =
                    'bg-[#01fe93] dark:bg-[#224938] text-ink-black dark:text-[#a7f3d0] border border-transparent dark:border-[#3a8463]';
                }
                if (st === 'wrong') {
                  bg =
                    'bg-[#ffdfe3] dark:bg-[#4a222b] text-[#9f1239] dark:text-[#fda4af] border border-[#fda4af] dark:border-[#9e4257]';
                }
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    title={`Задание ${idx + 1}`}
                    className={`w-7 h-7 rounded-full text-[11px] flex items-center justify-center transition-all cursor-pointer ${bg} ${
                      isActive
                        ? 'ring-2 ring-[#5f79ff] dark:ring-[#7a8ee8] ring-offset-1 dark:ring-offset-[#22242a]'
                        : 'hover:opacity-85'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active Card */}
      {!activeItem ? (
        <div className="os-card p-8 text-center space-y-3">
          <div className="text-[18px] text-ink-black">
            {filter === 'mistakes'
              ? 'Ошибок в этом режиме нет — отличная работа!'
              : 'Все задания в этом фильтре уже решены!'}
          </div>
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] cursor-pointer"
          >
            Показать все задания
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {renderItem(activeItem, {
            goNext: () => setCurrentIndex((i) => Math.min(filteredItems.length - 1, i + 1)),
            hasNext: safeIndex < filteredItems.length - 1,
            shuffleTick,
          })}

          {/* Bottom Prev / Next bar */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="os-pill-btn px-4 py-2.5 border border-[#a6a6a6] dark:border-[#3e424d] bg-white dark:bg-[#262930] text-ink-black text-[14px] hover:border-black dark:hover:border-[#6e82e0] disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Предыдущее
            </button>
            <button
              type="button"
              disabled={safeIndex >= filteredItems.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(filteredItems.length - 1, i + 1))}
              className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
            >
              Следующее <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
