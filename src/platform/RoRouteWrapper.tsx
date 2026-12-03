import { Suspense, lazy } from 'react';
import { Calculator, Home, LogOut } from 'lucide-react';
import { useAuth } from './AuthContext';
import { APP_BRAND } from './brand';
import { useNavigate } from './router';

const RoApp = lazy(() => import('../RoApp'));

export function RoRouteWrapper() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal non-intrusive platform switcher bar above the untouched Romanian trainer */}
      <div className="bg-[#f6f5f4] dark:bg-[#18191d] border-b border-black/[0.08] dark:border-white/[0.1] px-3 sm:px-6 py-2">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-2 text-[12px] sm:text-[13px]">
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 rounded-[6px] bg-white dark:bg-[#22242a] border border-black/[0.1] dark:border-white/[0.12] px-2.5 py-1 font-medium text-black dark:text-[#eceef2] hover:border-[#0075de] dark:hover:border-[#6e82e0] cursor-pointer shrink-0"
            >
              <Home className="w-3.5 h-3.5 text-[#0075de] dark:text-[#7db2eb]" />
              <span>{APP_BRAND.name} · Хаб</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/math')}
              className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#e6f3fe] dark:bg-[#1e2a38] px-2.5 py-1 font-medium text-[#0075de] dark:text-[#7db2eb] hover:opacity-90 cursor-pointer shrink-0"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Математика</span>
              <span className="xs:hidden">Мат.</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {session && (
              <span className="hidden sm:inline text-black/65 dark:text-white/70 truncate max-w-[160px]">
                {session.user.firstName} {session.user.lastName}
              </span>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1 rounded-[6px] border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#22242a] px-2.5 py-1 font-medium text-black dark:text-[#eceef2] hover:border-black/30 dark:hover:border-white/30 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-10 text-[14px] text-[#615d59] dark:text-[#a5a8b1]">
            Загрузка тренажёра по румынскому языку...
          </div>
        }
      >
        <RoApp />
      </Suspense>
    </div>
  );
}
