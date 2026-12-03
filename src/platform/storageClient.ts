export type TargetGradeMath = '5' | '6' | '7' | '8' | '9+';
export type NotationStyle = 'steps' | 'inline';
export type StorageMode = 'cloud' | 'local';

export interface TopicStatCompact {
  a: number; // attempts
  c: number; // correct
  s: number; // seconds spent
}

export interface CompactProgress {
  v: number;
  tg: TargetGradeMath;
  cal: boolean;
  lv: Record<string, number>;
  selfLv: Record<string, number>;
  solved: string[];
  wrong: string[];
  att: Record<string, TopicStatCompact>;
  tot: {
    a: number;
    c: number;
    s: number;
    st: number;
    bst: number;
  };
  style: NotationStyle;
  ro?: unknown;
  u: number;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
}

export interface AuthSession {
  mode: StorageMode;
  token?: string;
  user: UserProfile;
}

interface LocalAccountRecord {
  id: string;
  firstName: string;
  lastName: string;
  pwHash: string;
  progress: CompactProgress;
}

const SESSION_KEY = 'gq_session_v1';
const LOCAL_ACCOUNTS_KEY = 'gq_local_accounts_v1';

export function createDefaultProgress(): CompactProgress {
  const lv: Record<string, number> = {};
  const selfLv: Record<string, number> = {};
  for (let i = 1; i <= 10; i++) {
    lv[String(i)] = 3;
    selfLv[String(i)] = 3;
  }
  return {
    v: 1,
    tg: '7',
    cal: false,
    lv,
    selfLv,
    solved: [],
    wrong: [],
    att: {},
    tot: { a: 0, c: 0, s: 0, st: 0, bst: 0 },
    style: 'steps',
    u: Date.now(),
  };
}

function normalizePart(v: string): string {
  return v.trim().replace(/\s+/g, ' ');
}

function buildLocalUserId(firstName: string, lastName: string): string {
  return `${normalizePart(firstName).toLowerCase()}|${normalizePart(lastName).toLowerCase()}`;
}

async function hashLocalPassword(password: string, uid: string): Promise<string> {
  const input = `${uid}::${password}::gq`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return String(h >>> 0);
}

function loadLocalAccounts(): Record<string, LocalAccountRecord> {
  try {
    const raw = window.localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, LocalAccountRecord>;
  } catch {
    return {};
  }
}

function saveLocalAccounts(accounts: Record<string, LocalAccountRecord>): void {
  try {
    window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // ignore storage quota
  }
}

export function loadSavedSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed?.user?.firstName || !parsed?.user?.lastName) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession | null): void {
  try {
    if (!session) {
      window.localStorage.removeItem(SESSION_KEY);
    } else {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // ignore
  }
}

export function getLocalUserProgress(userId: string): CompactProgress {
  const accounts = loadLocalAccounts();
  return accounts[userId]?.progress ?? createDefaultProgress();
}

export function saveLocalUserProgress(
  user: UserProfile,
  progress: CompactProgress,
  pwHash?: string
): void {
  const accounts = loadLocalAccounts();
  const existing = accounts[user.id];
  accounts[user.id] = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    pwHash: pwHash ?? existing?.pwHash ?? '',
    progress: { ...progress, u: Date.now() },
  };
  saveLocalAccounts(accounts);
}

export function readRoSummaryFromStorage(): {
  started: boolean;
  solvedCount: number;
  targetGrade: string;
} {
  try {
    const raw = window.localStorage.getItem('ro_session_prep_v1');
    if (!raw) return { started: false, solvedCount: 0, targetGrade: '7' };
    const parsed = JSON.parse(raw) as {
      itemStatus?: Record<string, string>;
      knownFlashcards?: Record<string, boolean>;
      planner?: { targetGrade?: string };
    };
    const itemSolved = Object.values(parsed.itemStatus ?? {}).filter((s) => s === 'correct').length;
    const cardsSolved = Object.values(parsed.knownFlashcards ?? {}).filter(Boolean).length;
    const total = itemSolved + cardsSolved;
    return {
      started: total > 0,
      solvedCount: total,
      targetGrade: parsed.planner?.targetGrade ?? '7',
    };
  } catch {
    return { started: false, solvedCount: 0, targetGrade: '7' };
  }
}

export async function checkCloudAvailability(): Promise<boolean> {
  try {
    const res = await fetch('/api/auth', { method: 'GET' });
    if (!res.ok) return false;
    const data = (await res.json()) as { cloud?: boolean };
    return Boolean(data.cloud);
  } catch {
    return false;
  }
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  session?: AuthSession;
  progress?: CompactProgress;
}

export async function authenticateUser(params: {
  action: 'login' | 'register';
  firstName: string;
  lastName: string;
  password: string;
}): Promise<AuthResult> {
  const firstName = normalizePart(params.firstName);
  const lastName = normalizePart(params.lastName);
  const password = params.password;

  if (!firstName || !lastName) {
    return { ok: false, error: 'Введите Имя и Фамилию.' };
  }
  if (password.length < 4) {
    return { ok: false, error: 'Пароль должен содержать минимум 4 символа.' };
  }

  const localUid = buildLocalUserId(firstName, lastName);
  const localExisting = loadLocalAccounts()[localUid];

  // Try Vercel + Upstash Redis API first
  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: params.action,
        firstName,
        lastName,
        password,
        localProgress: params.action === 'register' && localExisting ? localExisting.progress : undefined,
      }),
    });

    const data = (await res.json()) as {
      ok?: boolean;
      fallback?: boolean;
      error?: string;
      token?: string;
      user?: UserProfile;
      progress?: CompactProgress;
    };

    if (data.ok && data.token && data.user && data.progress) {
      const session: AuthSession = {
        mode: 'cloud',
        token: data.token,
        user: data.user,
      };
      const pwHash = await hashLocalPassword(password, localUid);
      saveLocalUserProgress(data.user, data.progress, pwHash);
      saveSession(session);
      return { ok: true, session, progress: data.progress };
    }

    if (!data.fallback) {
      return { ok: false, error: data.error || 'Не удалось выполнить вход.' };
    }
  } catch {
    // Network / local Vite dev fallback below
  }

  // Reliable localStorage fallback when Redis is not connected or offline
  const accounts = loadLocalAccounts();
  const pwHash = await hashLocalPassword(password, localUid);
  const existing = accounts[localUid];

  if (params.action === 'register') {
    if (existing) {
      return {
        ok: false,
        error: 'Аккаунт с таким именем уже есть на этом устройстве. Нажмите «Войти».',
      };
    }
    const freshProgress = createDefaultProgress();
    const user: UserProfile = { id: localUid, firstName, lastName };
    saveLocalUserProgress(user, freshProgress, pwHash);
    const session: AuthSession = { mode: 'local', user };
    saveSession(session);
    return { ok: true, session, progress: freshProgress };
  }

  // Local login
  if (!existing) {
    return {
      ok: false,
      error: 'Аккаунт не найден (локальный режим). Создайте новый во вкладке «Регистрация».',
    };
  }
  if (existing.pwHash && existing.pwHash !== pwHash) {
    return { ok: false, error: 'Неверный пароль.' };
  }

  const user: UserProfile = {
    id: existing.id,
    firstName: existing.firstName,
    lastName: existing.lastName,
  };
  const session: AuthSession = { mode: 'local', user };
  saveSession(session);
  return { ok: true, session, progress: existing.progress };
}

export async function hydrateSessionFromCloud(session: AuthSession): Promise<{
  session: AuthSession;
  progress: CompactProgress;
} | null> {
  if (session.mode !== 'cloud' || !session.token) {
    return {
      session,
      progress: getLocalUserProgress(session.user.id),
    };
  }

  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({ action: 'me' }),
    });
    if (res.status === 401 || res.status === 404) {
      return null;
    }
    const data = (await res.json()) as {
      ok?: boolean;
      fallback?: boolean;
      user?: UserProfile;
      progress?: CompactProgress;
    };
    if (data.ok && data.user && data.progress) {
      const localPrev = getLocalUserProgress(data.user.id);
      const chosen = localPrev.u > data.progress.u ? localPrev : data.progress;
      if (localPrev.u > data.progress.u) {
        void pushProgressToCloud(session, localPrev);
      } else {
        saveLocalUserProgress(data.user, chosen);
      }
      return { session: { ...session, user: data.user }, progress: chosen };
    }
  } catch {
    // keep local snapshot
  }

  return {
    session,
    progress: getLocalUserProgress(session.user.id),
  };
}

export async function pushProgressToCloud(
  session: AuthSession,
  progress: CompactProgress
): Promise<boolean> {
  if (session.mode !== 'cloud' || !session.token) return false;
  try {
    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({ progress }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { ok?: boolean };
    return Boolean(data.ok);
  } catch {
    return false;
  }
}
