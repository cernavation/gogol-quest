import type { CompactProgress, TargetGradeMath } from '../platform/storageClient';
import { DIFFICULTY_META, MATH_TOPICS } from './topicsMeta';
import type { DifficultyTier, MathProblem, MathTopicMeta, TopicId } from './types';

export interface GradeProfile {
  grade: TargetGradeMath;
  title: string;
  targetTopicLevel: number;
  summary: string;
}

export const GRADE_PROFILES: Record<TargetGradeMath, GradeProfile> = {
  '5': {
    grade: '5',
    title: 'Оценка 5 — Уверенный зачёт',
    targetTopicLevel: 4,
    summary: 'Закрываем базовые темы (Множества, Алгебра, Интервалы, Корни) без сложных параметров.',
  },
  '6': {
    grade: '6',
    title: 'Оценка 6 — Стабильная база',
    targetTopicLevel: 5,
    summary: 'Уверенный проход через базовый и средний уровни ключевых разделов алгебры.',
  },
  '7': {
    grade: '7',
    title: 'Оценка 7 — Крепкий реальный профиль',
    targetTopicLevel: 7,
    summary: 'Полный контроль Логарифмов, Многочленов, Функций и Метода интервалов.',
  },
  '8': {
    grade: '8',
    title: 'Оценка 8 — Сильный профиль',
    targetTopicLevel: 8,
    summary: 'Добавляем профильные задачи по модулям, многочленам и аккуратную работу с ОДЗ.',
  },
  '9+': {
    grade: '9+',
    title: 'Оценка 9+ — Максимум на сессии',
    targetTopicLevel: 9,
    summary: 'Проработка всех 10 тем до уровня Эксперт *, включая параметры (a, m) и индукцию.',
  },
};

export function tierFromLevel(level: number): DifficultyTier {
  if (level <= 3) return 'base';
  if (level <= 6) return 'medium';
  if (level <= 8) return 'profi';
  return 'expert';
}

export interface TopicRecommendation {
  topic: MathTopicMeta;
  currentLevel: number;
  targetLevel: number;
  gap: number;
  priority: 'Высокий' | 'Средний' | 'Поддержка';
  recommendedTier: DifficultyTier;
  recommendedTierLabel: string;
  estimatedMinutes: number;
  accuracyPct: number | null;
  avgSec: number | null;
  solvedCount: number;
}

export function estimateProblemMinutes(problem: MathProblem, userLevel: number): number {
  const tierFactor: Record<DifficultyTier, number> = {
    base: 0.85,
    medium: 1.0,
    profi: 1.25,
    expert: 1.5,
  };
  const levelBoost = userLevel >= 7 ? 0.85 : userLevel <= 3 ? 1.25 : 1.0;
  return Math.max(1, Math.round(problem.estimatedMinutes * tierFactor[problem.difficulty] * levelBoost * 10) / 10);
}

export function buildMentorRoute(progress: CompactProgress, problems: MathProblem[]): {
  recommendations: TopicRecommendation[];
  totalEstimatedMinutes: number;
  readinessPct: number;
  currentMilestone: { pct: number; label: string } | null;
  nextMilestone: { pct: number; label: string };
} {
  const targetProfile = GRADE_PROFILES[progress.tg] ?? GRADE_PROFILES['7'];

  const recommendations: TopicRecommendation[] = MATH_TOPICS.map((topic) => {
    const currentLevel = progress.lv[String(topic.id)] ?? 3;
    // Higher grades demand higher levels on all topics; lower grades ease weight on hard topics 2 & 9
    const gradeModifier =
      progress.tg === '5' && (topic.id === 2 || topic.id === 9 || topic.id === 10)
        ? -2
        : progress.tg === '6' && (topic.id === 9 || topic.id === 2)
        ? -1
        : 0;
    const targetLevel = Math.max(2, Math.min(10, targetProfile.targetTopicLevel + gradeModifier));
    const gap = Math.max(0, targetLevel - currentLevel);

    const priority: TopicRecommendation['priority'] =
      gap >= 3 || (gap >= 1 && topic.examWeight >= 9)
        ? 'Высокий'
        : gap >= 1
        ? 'Средний'
        : 'Поддержка';

    const recommendedTier = tierFromLevel(currentLevel);
    const stat = progress.att[String(topic.id)];
    const accuracyPct = stat && stat.a > 0 ? Math.round((stat.c / stat.a) * 100) : null;
    const avgSec = stat && stat.a > 0 ? Math.round(stat.s / stat.a) : null;

    const topicProblemIds = new Set(problems.filter((p) => p.topicId === topic.id).map((p) => p.id));
    const solvedCount = progress.solved.filter((id) => topicProblemIds.has(id)).length;

    const estimatedMinutes =
      gap === 0
        ? Math.round(topic.baseMinutes * 0.25)
        : Math.round((gap / Math.max(1, targetLevel)) * topic.baseMinutes * 1.15);

    return {
      topic,
      currentLevel,
      targetLevel,
      gap,
      priority,
      recommendedTier,
      recommendedTierLabel: DIFFICULTY_META[recommendedTier].label,
      estimatedMinutes: Math.max(10, estimatedMinutes),
      accuracyPct,
      avgSec,
      solvedCount,
    };
  });

  // Sort route: Priority first (Высокий -> Средний -> Поддержка), then examWeight * gap desc, then foundational prerequisites
  const prioScore = { Высокий: 3, Средний: 2, Поддержка: 1 };
  const sorted = [...recommendations].sort((a, b) => {
    if (prioScore[b.priority] !== prioScore[a.priority]) {
      return prioScore[b.priority] - prioScore[a.priority];
    }
    const scoreA = a.gap * a.topic.examWeight;
    const scoreB = b.gap * b.topic.examWeight;
    if (scoreB !== scoreA) return scoreB - scoreA;
    return a.topic.id - b.topic.id;
  });

  const totalEstimatedMinutes = sorted
    .filter((r) => r.gap > 0)
    .reduce((acc, r) => acc + r.estimatedMinutes, 0);

  // Readiness % combines topic mastery vs target + solved problems bonus
  const masteryRatios = recommendations.map((r) => Math.min(1, r.currentLevel / Math.max(1, r.targetLevel)));
  const avgMastery = masteryRatios.reduce((s, x) => s + x, 0) / masteryRatios.length;
  const solvedBonus = problems.length > 0 ? (progress.solved.length / problems.length) * 0.15 : 0;
  const readinessPct = Math.min(100, Math.round((avgMastery * 0.85 + solvedBonus) * 100));

  const milestones = [
    { pct: 5, label: '1/20 пути позади — отличный разгон!' },
    { pct: 10, label: 'Первые 10% взяты — вошёл в рабочий ритм.' },
    { pct: 25, label: 'Четверть маршрута пройдена!' },
    { pct: 50, label: 'Экватор! Половина программы сессии готова.' },
    { pct: 75, label: '75% — уверенный уровень, осталась шлифовка!' },
    { pct: 100, label: 'Гарантированная 9+ на сессии!' },
  ];

  let currentMilestone: { pct: number; label: string } | null = null;
  for (const m of milestones) {
    if (readinessPct >= m.pct) currentMilestone = m;
  }
  const nextMilestone = milestones.find((m) => m.pct > readinessPct) ?? milestones[milestones.length - 1];

  return {
    recommendations: sorted,
    totalEstimatedMinutes,
    readinessPct,
    currentMilestone,
    nextMilestone,
  };
}

export function computeTopicLevelUp(
  currentLevel: number,
  difficulty: DifficultyTier,
  wasAlreadySolved: boolean
): number {
  if (wasAlreadySolved) return currentLevel;
  const targetByDiff: Record<DifficultyTier, number> = {
    base: 4,
    medium: 6,
    profi: 8,
    expert: 10,
  };
  if (currentLevel < targetByDiff[difficulty]) {
    return Math.min(10, currentLevel + 1);
  }
  if (difficulty === 'expert' && currentLevel < 10) {
    return Math.min(10, currentLevel + 1);
  }
  return currentLevel;
}

export function getTopicDifficultyNote(topicId: TopicId, progress: CompactProgress): DifficultyTier {
  return tierFromLevel(progress.lv[String(topicId)] ?? 3);
}
