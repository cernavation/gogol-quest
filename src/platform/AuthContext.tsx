import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  authenticateUser,
  checkCloudAvailability,
  createDefaultProgress,
  getLocalUserProgress,
  hydrateSessionFromCloud,
  loadSavedSession,
  pushProgressToCloud,
  saveLocalUserProgress,
  saveSession,
  type AuthResult,
  type AuthSession,
  type CompactProgress,
  type NotationStyle,
  type TargetGradeMath,
} from './storageClient';
import { computeTopicLevelUp } from '../math/mentor';
import type { DifficultyTier, TopicId } from '../math/types';

interface RecordMathOutcome {
  leveledUpTo?: number;
}

interface AuthContextValue {
  ready: boolean;
  cloudAvailable: boolean | null;
  session: AuthSession | null;
  progress: CompactProgress;
  syncState: 'idle' | 'syncing' | 'synced' | 'local';
  loginOrRegister: (params: {
    action: 'login' | 'register';
    firstName: string;
    lastName: string;
    password: string;
  }) => Promise<AuthResult>;
  logout: () => void;
  saveCalibration: (targetGrade: TargetGradeMath, levels: Record<TopicId, number>) => void;
  setNotationStyle: (style: NotationStyle) => void;
  recordMathResult: (params: {
    problemId: string;
    topicId: TopicId;
    difficulty: DifficultyTier;
    isCorrect: boolean;
    elapsedSec: number;
  }) => RecordMathOutcome;
  resetMathProgress: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cloudAvailable, setCloudAvailable] = useState<boolean | null>(null);
  const [session, setSession] = useState<AuthSession | null>(() => loadSavedSession());
  const [progress, setProgress] = useState<CompactProgress>(() => {
    const saved = loadSavedSession();
    return saved ? getLocalUserProgress(saved.user.id) : createDefaultProgress();
  });
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced' | 'local'>('idle');

  useEffect(() => {
    let active = true;
    (async () => {
      const cloud = await checkCloudAvailability();
      if (!active) return;
      setCloudAvailable(cloud);

      const saved = loadSavedSession();
      if (saved) {
        const hydrated = await hydrateSessionFromCloud(saved);
        if (!active) return;
        if (hydrated) {
          setSession(hydrated.session);
          setProgress(hydrated.progress);
          setSyncState(hydrated.session.mode === 'cloud' ? 'synced' : 'local');
        } else {
          // Token expired or invalid
          saveSession(null);
          setSession(null);
        }
      }
      setReady(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const persistProgress = useCallback(
    (next: CompactProgress, activeSession: AuthSession | null) => {
      if (!activeSession) return;
      saveLocalUserProgress(activeSession.user, next);
      if (activeSession.mode === 'cloud') {
        setSyncState('syncing');
        void pushProgressToCloud(activeSession, next).then((ok) => {
          setSyncState(ok ? 'synced' : 'local');
        });
      } else {
        setSyncState('local');
      }
    },
    []
  );

  const loginOrRegister = useCallback(
    async (params: {
      action: 'login' | 'register';
      firstName: string;
      lastName: string;
      password: string;
    }): Promise<AuthResult> => {
      const res = await authenticateUser(params);
      if (res.ok && res.session && res.progress) {
        setSession(res.session);
        setProgress(res.progress);
        setSyncState(res.session.mode === 'cloud' ? 'synced' : 'local');
      }
      return res;
    },
    []
  );

  const logout = useCallback(() => {
    saveSession(null);
    setSession(null);
    setProgress(createDefaultProgress());
    setSyncState('idle');
  }, []);

  const saveCalibration = useCallback(
    (targetGrade: TargetGradeMath, levels: Record<TopicId, number>) => {
      setProgress((prev) => {
        const lv: Record<string, number> = {};
        const selfLv: Record<string, number> = {};
        for (let i = 1; i <= 10; i++) {
          const val = levels[i as TopicId] ?? 3;
          lv[String(i)] = Math.max(prev.lv[String(i)] ?? 1, val);
          selfLv[String(i)] = val;
        }
        const next: CompactProgress = {
          ...prev,
          tg: targetGrade,
          cal: true,
          lv,
          selfLv,
          u: Date.now(),
        };
        persistProgress(next, session);
        return next;
      });
    },
    [persistProgress, session]
  );

  const setNotationStyle = useCallback(
    (style: NotationStyle) => {
      setProgress((prev) => {
        const next: CompactProgress = { ...prev, style, u: Date.now() };
        persistProgress(next, session);
        return next;
      });
    },
    [persistProgress, session]
  );

  const recordMathResult = useCallback(
    ({
      problemId,
      topicId,
      difficulty,
      isCorrect,
      elapsedSec,
    }: {
      problemId: string;
      topicId: TopicId;
      difficulty: DifficultyTier;
      isCorrect: boolean;
      elapsedSec: number;
    }): RecordMathOutcome => {
      let leveledUpTo: number | undefined;
      const safeSec = Math.max(1, Math.min(3600, Math.round(elapsedSec)));

      setProgress((prev) => {
        const wasSolved = prev.solved.includes(problemId);
        const solvedSet = new Set(prev.solved);
        const wrongSet = new Set(prev.wrong);

        if (isCorrect) {
          solvedSet.add(problemId);
          wrongSet.delete(problemId);
        } else {
          wrongSet.add(problemId);
        }

        const key = String(topicId);
        const prevTopic = prev.att[key] ?? { a: 0, c: 0, s: 0 };
        const prevLevel = prev.lv[key] ?? 3;
        const nextLevel = isCorrect
          ? computeTopicLevelUp(prevLevel, difficulty, wasSolved)
          : prevLevel;

        if (nextLevel > prevLevel) {
          leveledUpTo = nextLevel;
        }

        const nextStreak = isCorrect ? prev.tot.st + 1 : 0;

        const next: CompactProgress = {
          ...prev,
          lv: { ...prev.lv, [key]: nextLevel },
          solved: Array.from(solvedSet),
          wrong: Array.from(wrongSet),
          att: {
            ...prev.att,
            [key]: {
              a: prevTopic.a + 1,
              c: prevTopic.c + (isCorrect ? 1 : 0),
              s: prevTopic.s + safeSec,
            },
          },
          tot: {
            a: prev.tot.a + 1,
            c: prev.tot.c + (isCorrect ? 1 : 0),
            s: prev.tot.s + safeSec,
            st: nextStreak,
            bst: Math.max(prev.tot.bst, nextStreak),
          },
          u: Date.now(),
        };

        persistProgress(next, session);
        return next;
      });

      return { leveledUpTo };
    },
    [persistProgress, session]
  );

  const resetMathProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    persistProgress(fresh, session);
  }, [persistProgress, session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      cloudAvailable,
      session,
      progress,
      syncState,
      loginOrRegister,
      logout,
      saveCalibration,
      setNotationStyle,
      recordMathResult,
      resetMathProgress,
    }),
    [
      ready,
      cloudAvailable,
      session,
      progress,
      syncState,
      loginOrRegister,
      logout,
      saveCalibration,
      setNotationStyle,
      recordMathResult,
      resetMathProgress,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
