import type { ReactNode } from 'react';
import { BarChart3, BookOpen, Calculator, Cloud, HardDrive, Home, LogOut, Moon, Sun } from 'lucide-react';
import { APP_BRAND } from './brand';
import { useAuth } from './AuthContext';
import { MemernitySponsorBar } from './MemernitySponsorBar';
import { useTheme } from './ThemeContext';
import { useNavigate, usePathname } from './router';

interface PlatformShellProps {
  children: ReactNode;
}

export function PlatformShell({ children }: PlatformShellProps) {
  const { session, syncState, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const navigate = useNavigate();

  const isMath = pathname.startsWith('/math');
  const isStats = pathname === '/math/stats';
  const isHub = pathname === '/';

  return (
    <div className="notion-shell flex flex-col">
      {/* Sticky 64px Notion Top Nav */}
      <header className="sticky top-0 z-40 notion-nav">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-5 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2 shrink-0 cursor-pointer group"
            >
              <img src="/favicon.svg" alt="" className="w-7 h-7 shrink-0 rounded-[6px]" />
              <span className="text-[15px] sm:text-[16px] font-semibold tracking-[-0.02em] text-black dark:text-[#e2e4e9]">
                {APP_BRAND.name}
              </span>
            </button>

            {session && (
              <nav className="hidden md:flex items-center gap-1" aria-label="Навигация платформы">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className={`px-3 py-1.5 rounded-[8px] text-[14px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isHub
                      ? 'bg-black/[0.06] dark:bg-white/[0.1] text-black dark:text-[#e2e4e9]'
                      : 'text-black/60 dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  Хаб
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/math')}
                  className={`px-3 py-1.5 rounded-[8px] text-[14px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isMath && !isStats
                      ? 'bg-[#e6f3fe] dark:bg-[#1e2a38] text-[#0075de] dark:text-[#7db2eb]'
                      : 'text-black/60 dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <Calculator className="w-3.5 h-3.5" />
                  Математика
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/ro')}
                  className="px-3 py-1.5 rounded-[8px] text-[14px] font-medium text-black/60 dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Румынский
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/math/stats')}
                  className={`px-3 py-1.5 rounded-[8px] text-[14px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isStats
                      ? 'bg-[#e6f3fe] dark:bg-[#1e2a38] text-[#0075de] dark:text-[#7db2eb]'
                      : 'text-black/60 dark:text-[#a5a8b1] hover:text-black dark:hover:text-[#e2e4e9] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Статистика
                </button>
              </nav>
            )}
          </div>

          {session && (
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Storage mode pill */}
              <span
                title={
                  syncState === 'synced' || syncState === 'syncing'
                    ? 'Синхронизация с Upstash Redis'
                    : 'Локальное сохранение на устройстве'
                }
                className="hidden lg:inline-flex items-center gap-1 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#26282e] px-2.5 py-1 text-[11px] font-medium text-[#615d59] dark:text-[#a5a8b1]"
              >
                {session.mode === 'cloud' ? (
                  <Cloud className="w-3 h-3 text-[#0075de] dark:text-[#7db2eb]" />
                ) : (
                  <HardDrive className="w-3 h-3 text-[#757575] dark:text-[#898d98]" />
                )}
                <span>{syncState === 'syncing' ? 'Сохраняю...' : session.mode === 'cloud' ? 'Облако' : 'Локально'}</span>
              </span>

              {/* Theme switcher */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
                title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
                className="notion-btn-outlined h-8 w-8 sm:h-auto sm:w-auto sm:px-2.5 sm:py-1.5 text-[12px] inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 text-[#e5be5c]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[#615d59]" />
                )}
                <span className="hidden xl:inline">{theme === 'dark' ? 'Светлая' : 'Тёмная'}</span>
              </button>

              {/* User chip */}
              <span className="inline-flex items-center rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#26282e] px-2.5 sm:px-3 py-1 text-[12px] sm:text-[13px] font-medium text-black dark:text-[#e2e4e9] max-w-[115px] sm:max-w-[180px] truncate">
                {session.user.firstName} {session.user.lastName}
              </span>

              <button
                type="button"
                onClick={logout}
                title="Выйти из аккаунта"
                className="notion-btn-outlined px-2.5 sm:px-3 py-1.5 text-[12px] sm:text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Выйти</span>
              </button>
            </div>
          )}
        </div>

        {/* Mobile sub-bar for quick switching on 375px screens */}
        {session && (
          <div className="md:hidden border-t border-black/[0.06] dark:border-white/[0.08] px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => navigate('/')}
              className={`shrink-0 px-2.5 py-1 rounded-[6px] text-[12px] font-medium cursor-pointer ${
                isHub ? 'bg-black/[0.08] dark:bg-white/[0.12] text-black dark:text-[#e2e4e9]' : 'text-black/60 dark:text-[#a5a8b1]'
              }`}
            >
              Хаб
            </button>
            <button
              type="button"
              onClick={() => navigate('/math')}
              className={`shrink-0 px-2.5 py-1 rounded-[6px] text-[12px] font-medium cursor-pointer ${
                isMath && !isStats ? 'bg-[#e6f3fe] dark:bg-[#1e2a38] text-[#0075de] dark:text-[#7db2eb]' : 'text-black/60 dark:text-[#a5a8b1]'
              }`}
            >
              Математика
            </button>
            <button
              type="button"
              onClick={() => navigate('/ro')}
              className="shrink-0 px-2.5 py-1 rounded-[6px] text-[12px] font-medium text-black/60 dark:text-[#a5a8b1] cursor-pointer"
            >
              Румынский
            </button>
            <button
              type="button"
              onClick={() => navigate('/math/stats')}
              className={`shrink-0 px-2.5 py-1 rounded-[6px] text-[12px] font-medium cursor-pointer ${
                isStats ? 'bg-[#e6f3fe] dark:bg-[#1e2a38] text-[#0075de] dark:text-[#7db2eb]' : 'text-black/60 dark:text-[#a5a8b1]'
              }`}
            >
              Статистика
            </button>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 w-full max-w-[1160px] mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-8">
        {children}
      </main>

      {/* Native Sponsor & Footer */}
      <footer className="w-full max-w-[1160px] mx-auto px-3.5 sm:px-6 pb-8 pt-2 space-y-4">
        <MemernitySponsorBar />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#757575] dark:text-[#898d98] px-1">
          <span>
            {APP_BRAND.name} · {APP_BRAND.shortTagline}
          </span>
          <span>Математика (10 реальный) + Limba română (alolingvi)</span>
        </div>
      </footer>
    </div>
  );
}
