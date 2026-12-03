import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Keyboard,
  NotebookPen,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../platform/AuthContext';
import { PlatformShell } from '../../platform/PlatformShell';
import { useNavigate } from '../../platform/router';
import { getProblemsForTopic } from '../demoProblems';
import { tierFromLevel } from '../mentor';
import { DIFFICULTY_META, getTopicById } from '../topicsMeta';
import type { MathCardProblem, MathHardcoreProblem, MathNotebookProblem } from '../types';
import { CardModeView } from './CardModeView';
import { GuideTab } from './GuideTab';
import { HardcoreModeView } from './HardcoreModeView';
import { NotebookModeView } from './NotebookModeView';

type TopicTab = 'guide' | 'cards' | 'hardcore' | 'notebook';

interface MathTopicViewProps {
  topicId: number;
}

export function MathTopicView({ topicId }: MathTopicViewProps) {
  const { progress } = useAuth();
  const navigate = useNavigate();

  const topic = getTopicById(topicId);
  const allProblems = getProblemsForTopic(topic.id);
  const cardProblems = allProblems.filter((p): p is MathCardProblem => p.mode === 'card');
  const hardcoreProblems = allProblems.filter((p): p is MathHardcoreProblem => p.mode === 'hardcore');
  const notebookProblems = allProblems.filter((p): p is MathNotebookProblem => p.mode === 'notebook');

  const [activeTab, setActiveTab] = useState<TopicTab>('guide');
  const [mentorNotice, setMentorNotice] = useState<string | null>(null);

  useEffect(() => {
    const tabParam = new URLSearchParams(window.location.search).get('tab');
    if (tabParam === 'cards' || tabParam === 'hardcore' || tabParam === 'notebook' || tabParam === 'guide') {
      setActiveTab(tabParam);
    } else {
      setActiveTab('guide');
    }
    setMentorNotice(null);
  }, [topicId]);

  const currentLevel = progress.lv[String(topic.id)] ?? 3;
  const recTier = DIFFICULTY_META[tierFromLevel(currentLevel)];

  const tabs: { id: TopicTab; label: string; mobileLabel: string; count?: number; icon: typeof BookOpen }[] = [
    { id: 'guide', label: 'Гайд + Учебник', mobileLabel: 'Гайд', icon: BookOpen },
    { id: 'cards', label: 'Карточки (Блиц)', mobileLabel: 'Карточки', count: cardProblems.length, icon: CreditCard },
    { id: 'hardcore', label: 'Интерактивный хардкор', mobileLabel: 'Хардкор', count: hardcoreProblems.length, icon: Keyboard },
    { id: 'notebook', label: 'В тетрадке', mobileLabel: 'В тетрадке', count: notebookProblems.length, icon: NotebookPen },
  ];

  return (
    <PlatformShell>
      <div className="space-y-6">
        {/* Back + Topic Header */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => navigate('/math')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#615d59] dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Назад ко всем 10 темам
          </button>

          <div className="notion-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="rounded-full bg-[#f6f5f4] dark:bg-[#26282e] border border-black/[0.08] dark:border-white/[0.08] px-3 py-0.5 text-[12px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
                  Тема {topic.id} из 10 · {topic.pages}
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-[12px] font-medium ${recTier.badgeClass}`}
                >
                  Твой уровень: {currentLevel}/10 ({recTier.shortLabel})
                </span>
              </div>

              {allProblems.length > 0 && (
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0075de] dark:text-[#7db2eb]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Решено {allProblems.filter((p) => progress.solved.includes(p.id)).length} из {allProblems.length}
                </span>
              )}
            </div>

            <h1 className="text-[26px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.025em] text-black dark:text-[#e2e4e9]">
              {topic.title}
            </h1>

            {/* 4 Mode Tabs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-w-0 rounded-[10px] border px-2.5 sm:px-3 py-2.5 text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 min-h-[46px] ${
                      active
                        ? 'border-[#0075de] dark:border-[#5ca3eb] bg-[#0075de] dark:bg-[#3b78b8] text-white'
                        : 'border-black/[0.1] dark:border-white/[0.1] bg-[#faf9f8] dark:bg-[#26282e] text-black dark:text-[#e2e4e9] hover:border-black/25 dark:hover:border-white/25'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[13px] font-medium leading-tight min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="sm:hidden truncate">{tab.mobileLabel}</span>
                      <span className="hidden sm:inline truncate">{tab.label}</span>
                    </span>
                    {typeof tab.count === 'number' && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-white dark:bg-[#202126] border border-black/[0.08] dark:border-white/[0.1] text-[#615d59] dark:text-[#a5a8b1]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mentor Notice Toast */}
        {mentorNotice && (
          <div className="rounded-[12px] bg-[#02093a] dark:bg-[#1e253d] border border-transparent dark:border-white/10 text-[#eef2f8] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[14px]">
              <Sparkles className="w-4 h-4 text-[#e0ba63] shrink-0" />
              <span>{mentorNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setMentorNotice(null)}
              className="text-[12px] text-white/70 hover:text-white cursor-pointer"
            >
              Скрыть
            </button>
          </div>
        )}

        {/* Active Tab View */}
        {activeTab === 'guide' && <GuideTab topic={topic} />}
        {activeTab === 'cards' && (
          <CardModeView problems={cardProblems} onMentorNotice={setMentorNotice} />
        )}
        {activeTab === 'hardcore' && (
          <HardcoreModeView problems={hardcoreProblems} onMentorNotice={setMentorNotice} />
        )}
        {activeTab === 'notebook' && (
          <NotebookModeView problems={notebookProblems} onMentorNotice={setMentorNotice} />
        )}
      </div>
    </PlatformShell>
  );
}
