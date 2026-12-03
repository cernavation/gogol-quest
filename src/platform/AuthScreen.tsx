import { useState, type FormEvent } from 'react';
import { ArrowRight, Cloud, HardDrive, Lock, Moon, Sun, UserCheck } from 'lucide-react';
import { APP_BRAND } from './brand';
import { useAuth } from './AuthContext';
import { MemernitySponsorBar } from './MemernitySponsorBar';
import { NotionCharacterRow } from './NotionMarks';
import { useTheme } from './ThemeContext';

export function AuthScreen() {
  const { cloudAvailable, loginOrRegister } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await loginOrRegister({
        action: mode,
        firstName,
        lastName,
        password,
      });
      if (!res.ok) {
        setError(res.error ?? 'Ошибка авторизации.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="notion-shell min-h-screen flex flex-col justify-between px-4 py-6 sm:py-10">
      {/* Top minimal bar */}
      <div className="w-full max-w-[1040px] mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <img src="/favicon.svg" alt="" className="w-7 h-7 rounded-[6px]" />
          <span className="text-[16px] font-semibold tracking-[-0.02em] text-black dark:text-[#e2e4e9]">
            {APP_BRAND.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#202126] px-3 py-1 text-[12px] font-medium text-[#615d59] dark:text-[#a5a8b1]">
            {cloudAvailable ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-[#0075de] dark:text-[#7db2eb]" />
                Облачная синхронизация активна
              </>
            ) : (
              <>
                <HardDrive className="w-3.5 h-3.5 text-[#757575] dark:text-[#898d98]" />
                Авто-сохранение на устройстве
              </>
            )}
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="notion-btn-outlined px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-[#e5be5c]" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#615d59]" />
            )}
            <span>{theme === 'dark' ? 'Светлая' : 'Тёмная'}</span>
          </button>
        </div>
      </div>

      {/* Hero + Auth Form */}
      <div className="w-full max-w-[520px] mx-auto my-8 space-y-6">
        <div className="text-center space-y-4">
          <NotionCharacterRow />

          <h1 className="text-[36px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.035em] text-black dark:text-[#e2e4e9]">
            Сессия 10 класса{' '}
            <span className="inline-block rounded-full bg-[#f6d5b8] dark:bg-[#3f3126] px-4 py-0.5 font-semibold text-black dark:text-[#ebd2bc]">
              без паники
            </span>
          </h1>

          <p className="font-lyon text-[17px] sm:text-[18px] text-[#615d59] dark:text-[#a5a8b1] leading-[1.5]">
            Единая тетрадь подготовки по математике и румынскому языку. Войдите, чтобы сохранять маршрут, уровень тем и ошибки.
          </p>
        </div>

        <div className="notion-card p-5 sm:p-7 space-y-5">
          {/* Tabs */}
          <div className="grid grid-cols-2 rounded-[8px] border border-black/[0.08] dark:border-white/[0.08] bg-[#f6f5f4] dark:bg-[#191a1e] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`rounded-[6px] py-2 text-[14px] font-medium cursor-pointer transition-colors ${
                mode === 'login'
                  ? 'bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]'
                  : 'text-[#615d59] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9]'
              }`}
            >
              Войти
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`rounded-[6px] py-2 text-[14px] font-medium cursor-pointer transition-colors ${
                mode === 'register'
                  ? 'bg-white dark:bg-[#26282e] text-black dark:text-[#e2e4e9] border border-black/[0.08] dark:border-white/[0.1]'
                  : 'text-[#615d59] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9]'
              }`}
            >
              Регистрация
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-black/80 dark:text-[#c7cad3]">Имя</span>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Например: Максим"
                  className="w-full rounded-[8px] border border-black/[0.14] dark:border-white/[0.12] bg-white dark:bg-[#26282e] px-3.5 py-2.5 text-[15px] text-black dark:text-[#e2e4e9] placeholder:text-[#757575]/70 dark:placeholder:text-[#80848f] focus:border-[#0075de] dark:focus:border-[#5ca3eb] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-black/80 dark:text-[#c7cad3]">Фамилия</span>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Например: Попов"
                  className="w-full rounded-[8px] border border-black/[0.14] dark:border-white/[0.12] bg-white dark:bg-[#26282e] px-3.5 py-2.5 text-[15px] text-black dark:text-[#e2e4e9] placeholder:text-[#757575]/70 dark:placeholder:text-[#80848f] focus:border-[#0075de] dark:focus:border-[#5ca3eb] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-black/80 dark:text-[#c7cad3]">Пароль</span>
              <div className="relative">
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Минимум 4 символа"
                  className="w-full rounded-[8px] border border-black/[0.14] dark:border-white/[0.12] bg-white dark:bg-[#26282e] px-3.5 py-2.5 pr-10 text-[15px] text-black dark:text-[#e2e4e9] placeholder:text-[#757575]/70 dark:placeholder:text-[#80848f] focus:border-[#0075de] dark:focus:border-[#5ca3eb] focus:outline-none"
                />
                <Lock className="w-4 h-4 text-[#757575] dark:text-[#898d98] absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </label>

            {error && (
              <div className="rounded-[8px] border border-[#f64932]/40 dark:border-[#a8463c]/60 bg-[#ffe8e4] dark:bg-[#382120] px-3.5 py-2.5 text-[13px] text-[#c62814] dark:text-[#f2b3aa]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="notion-btn-primary w-full py-3 px-4 text-[15px] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {mode === 'login' ? <UserCheck className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              <span>
                {submitting
                  ? 'Проверяем...'
                  : mode === 'login'
                  ? 'Войти на платформу'
                  : 'Создать аккаунт и начать'}
              </span>
            </button>
          </form>

          <p className="text-[12px] text-[#757575] dark:text-[#898d98] leading-[1.45] text-center">
            {cloudAvailable
              ? 'Прогресс синхронизируется с Vercel + Upstash Redis между телефоном и компьютером.'
              : 'Когда Upstash Redis не подключён локально, прогресс надёжно хранится в памяти браузера и не пропадёт.'}
          </p>
        </div>
      </div>

      {/* Bottom Sponsor Bar */}
      <div className="w-full max-w-[520px] mx-auto">
        <MemernitySponsorBar compact />
      </div>
    </div>
  );
}
