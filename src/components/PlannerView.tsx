import { useMemo } from 'react';
import { ArrowRight, Clock, Compass, ListChecks, Sparkles, Target } from 'lucide-react';
import type { SectionId, TaskNumber } from '../types/exam';
import type { SkillLevel, TargetGrade } from '../utils/storage';
import { VocabLevelBar } from './VocabLevelSwitcher';

interface PlannerViewProps {
  targetGrade: TargetGrade;
  levels: Record<TaskNumber, SkillLevel>;
  onChangeTarget: (grade: TargetGrade) => void;
  onChangeLevel: (task: TaskNumber, level: SkillLevel) => void;
  onNavigate: (section: SectionId) => void;
}

interface TaskMeta {
  num: TaskNumber;
  section: SectionId;
  title: string;
  maxPoints: number;
  baseMinutes: number;
  roiNote: string;
  simplifyTip: string;
}

const TASKS_META: TaskMeta[] = [
  {
    num: 1,
    section: 'task1',
    title: '№ 1. Синонимы в контексте',
    maxPoints: 6,
    baseMinutes: 8,
    roiNote: 'Быстрые гарантированные баллы, если выучить критичный словарь.',
    simplifyTip: 'Сверь часть речи и время, перепиши предложение целиком.',
  },
  {
    num: 2,
    section: 'task2',
    title: '№ 2. Глаголы a / a se / a-și',
    maxPoints: 6,
    baseMinutes: 10,
    roiNote: 'Шаблон 3-го лица («el / el se / el își») решает задание на автомате.',
    simplifyTip: 'Строго 3-е лицо ед.ч. и НИКАКИХ «său/sa» после «își»!',
  },
  {
    num: 3,
    section: 'task3',
    title: '№ 3. Характеристика героя',
    maxPoints: 6,
    baseMinutes: 14,
    roiNote: 'Даёт стабильные 4–6 б. по готовому каркасу из 4 предложений.',
    simplifyTip: 'Назови 2 черты характера + 1 факт из текста + личное «Îl admir».',
  },
  {
    num: 4,
    section: 'task4',
    title: '№ 4. 3 аргумента по тексту',
    maxPoints: 6,
    baseMinutes: 14,
    roiNote: 'Хорошо набирает баллы за счёт чётких связок În primul/al doilea/al treilea rând.',
    simplifyTip: 'Не повторяй мысль: 3 разных факта прямо из фрагмента.',
  },
  {
    num: 5,
    section: 'task5',
    title: '№ 5. Оценка (Apreciați / Criticați)',
    maxPoints: 6,
    baseMinutes: 10,
    roiNote: 'Самый высокий ROI: одно клише + «deoarece» = почти полный балл.',
    simplifyTip: 'Обязательно «Apreciez / Nu accept faptul că... deoarece...».',
  },
  {
    num: 6,
    section: 'task6',
    title: '№ 6. Грамматика (стр. 6–68)',
    maxPoints: 8,
    baseMinutes: 12,
    roiNote: 'Весомое задание (8 б.), но содержит ловушки в падежах и cratima.',
    simplifyTip: 'При цели 5–6 сделай только очевидное (омофоны/артикль) и не застревай.',
  },
  {
    num: 7,
    section: 'task7',
    title: '№ 7. Пословица в 4 предложениях',
    maxPoints: 6,
    baseMinutes: 12,
    roiNote: '4 предложения по шаблону «смысл → текст → жизнь → вывод».',
    simplifyTip: 'Если мало времени — напиши коротко 4 точных предложения.',
  },
  {
    num: 8,
    section: 'task8',
    title: '№ 8. Диалог (6–8 реплик)',
    maxPoints: 8,
    baseMinutes: 16,
    roiNote: '8 баллов! Шаблоны Acte comunicative позволяют забрать 6–8 б. почти с нуля.',
    simplifyTip: '6–8 полных реплик с «Bună ziua», советом и «Vă mulțumesc!».',
  },
];

const GRADE_TARGET_POINTS: Record<TargetGrade, { min: number; max: number; label: string; desc: string }> = {
  '5': { min: 20, max: 25, label: 'Оценка 5 (Проходной минимум)', desc: 'Гарантируем базу без сложных грамматических ловушек: берём 22–26 б. на клише.' },
  '6': { min: 26, max: 31, label: 'Оценка 6 (Уверенный зачёт)', desc: 'Ставка на шаблоны № 1, 2, 3, 5, 8 + простые аргументы № 4 и № 7.' },
  '7': { min: 32, max: 38, label: 'Оценка 7 (Крепкий результат)', desc: 'Нужны стабильные баллы в № 1–5 и № 8, плюс половина/больше баллов в № 6 и № 7.' },
  '8+': { min: 39, max: 52, label: 'Оценка 8–10 (Максимум)', desc: 'Полная проработка всех 8 заданий, строгий контроль грамматики, артиклей и стиля.' },
};

const LEVEL_META: Record<SkillLevel, { label: string; factor: number; scoreRate: number }> = {
  zero: { label: 'Ноль', factor: 1.25, scoreRate: 0.35 },
  medium: { label: 'Средне', factor: 1.0, scoreRate: 0.7 },
  confident: { label: 'Уверенно', factor: 0.8, scoreRate: 0.95 },
};

export function PlannerView({
  targetGrade,
  levels,
  onChangeTarget,
  onChangeLevel,
  onNavigate,
}: PlannerViewProps) {
  const analysis = useMemo(() => {
    const targetInfo = GRADE_TARGET_POINTS[targetGrade];

    // Calculate expected score with current levels
    const expectedRaw = TASKS_META.reduce(
      (sum, t) => sum + t.maxPoints * LEVEL_META[levels[t.num]].scoreRate,
      0
    );
    const expectedPoints = Math.round(expectedRaw);

    // Phase ordering for the 120-minute exam
    // First lock in confident tasks + template-driven quick wins (5, 1, 2, 8)
    // Last or simplified: zero-level heavy tasks (especially 6, 4, 7 if target is 5 or 6)
    const scoredOrder = TASKS_META.map((t) => {
      const lvl = levels[t.num];
      const isQuickTemplate = [1, 2, 5, 8].includes(t.num);
      let phase: 'first' | 'middle' | 'last' = 'middle';
      let orderScore = 0;

      if (lvl === 'confident') {
        phase = 'first';
        orderScore = 100 + t.maxPoints;
      } else if (lvl === 'medium' && isQuickTemplate) {
        phase = 'first';
        orderScore = 80 + t.maxPoints;
      } else if (lvl === 'zero' && (t.num === 6 || t.num === 4 || t.num === 7) && (targetGrade === '5' || targetGrade === '6')) {
        phase = 'last';
        orderScore = 10 + t.maxPoints;
      } else if (lvl === 'zero') {
        phase = isQuickTemplate ? 'middle' : 'last';
        orderScore = (isQuickTemplate ? 40 : 20) + t.maxPoints;
      } else {
        phase = 'middle';
        orderScore = 60 + t.maxPoints;
      }

      return { ...t, level: lvl, phase, orderScore };
    }).sort((a, b) => b.orderScore - a.orderScore);

    // Minute-by-minute budget summing strictly to 120 minutes
    const readMinutes = targetGrade === '8+' ? 12 : 14;
    const checkMinutes = targetGrade === '8+' ? 12 : 10;
    const workPool = 120 - readMinutes - checkMinutes; // 96 or 98 min

    const rawWeights = TASKS_META.map((t) => {
      const lvl = levels[t.num];
      let w = t.baseMinutes * LEVEL_META[lvl].factor;
      // If target is 5/6 and task 6 is zero, trim its time so student locks in easier points
      if ((targetGrade === '5' || targetGrade === '6') && lvl === 'zero' && t.num === 6) {
        w *= 0.65;
      }
      return { num: t.num, w };
    });
    const weightSum = rawWeights.reduce((acc, x) => acc + x.w, 0);

    const taskMinutesMap: Record<number, number> = {};
    let allocated = 0;
    rawWeights.forEach((item, idx) => {
      if (idx === rawWeights.length - 1) {
        taskMinutesMap[item.num] = Math.max(6, workPool - allocated);
      } else {
        const mins = Math.max(6, Math.round((item.w / weightSum) * workPool));
        taskMinutesMap[item.num] = mins;
        allocated += mins;
      }
    });

    // Priority training queue right now
    const trainingQueue = [...TASKS_META]
      .map((t) => {
        const lvl = levels[t.num];
        const gapPoints = t.maxPoints * (1 - LEVEL_META[lvl].scoreRate);
        // Priority boosts zero-level high-point / quick-ROI tasks
        const priorityScore =
          (lvl === 'zero' ? 50 : lvl === 'medium' ? 25 : 0) +
          gapPoints * 5 +
          ([1, 2, 5, 8].includes(t.num) ? 10 : 0);
        return { ...t, level: lvl, gapPoints: Math.round(gapPoints * 10) / 10, priorityScore };
      })
      .sort((a, b) => b.priorityScore - a.priorityScore);

    return {
      targetInfo,
      expectedPoints,
      scoredOrder,
      readMinutes,
      checkMinutes,
      taskMinutesMap,
      trainingQueue,
    };
  }, [targetGrade, levels]);

  const firstPhase = analysis.scoredOrder.filter((t) => t.phase === 'first');
  const middlePhase = analysis.scoredOrder.filter((t) => t.phase === 'middle');
  const lastPhase = analysis.scoredOrder.filter((t) => t.phase === 'last');

  return (
    <div className="space-y-6">
      <VocabLevelBar />

      {/* Configuration Card */}
      <div className="os-card p-5 sm:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">
              Раздел 0 · Персональный калькулятор
            </div>
            <h2 className="text-[24px] text-ink-black leading-[1.2]">
              План на сессию и стратегия 120 минут
            </h2>
            <p className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5] mt-1">
              Выбери желаемую оценку и честно оцени текущий уровень по каждому из 8 заданий.
            </p>
          </div>
          <div className="rounded-2xl bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] px-4 py-3 shrink-0">
            <div className="text-[12px] text-[#707070] dark:text-[#8e94a3]">Текущий прогноз</div>
            <div className="text-[22px] text-ink-black">
              ~{analysis.expectedPoints} / 52 б.
            </div>
            <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
              Цель: {analysis.targetInfo.min}–{analysis.targetInfo.max} б.
            </div>
          </div>
        </div>

        {/* Target Grade Selector */}
        <div>
          <div className="text-[13px] text-ink-black mb-2 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff]" /> Целевая оценка на сессии:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['5', '6', '7', '8+'] as TargetGrade[]).map((grade) => {
              const active = targetGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => onChangeTarget(grade)}
                  className={`os-pill-btn px-4 py-2.5 text-[15px] border cursor-pointer text-center ${
                    active
                      ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                      : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                  }`}
                >
                  Оценка {grade}
                </button>
              );
            })}
          </div>
          <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] mt-2 bg-[#f5f5f5] dark:bg-[#2a2d34] border border-transparent dark:border-[#33363f] rounded-[12px] px-3.5 py-2">
            <span className="text-ink-black">{analysis.targetInfo.label}:</span> {analysis.targetInfo.desc}
          </p>
        </div>

        {/* 8 Task Skill Level Selectors */}
        <div>
          <div className="text-[13px] text-ink-black mb-2.5">Твой текущий уровень по заданиям № 1–8:</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {TASKS_META.map((task) => {
              const current = levels[task.num];
              return (
                <div
                  key={task.num}
                  className="rounded-2xl border border-[#e5e5e5] dark:border-[#363943] bg-[#f5f5f5] dark:bg-[#2a2d34] p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] text-ink-black">{task.title}</span>
                    <span className="text-[12px] text-[#707070] dark:text-[#8e94a3]">{task.maxPoints} б.</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['zero', 'medium', 'confident'] as SkillLevel[]).map((lvl) => {
                      const active = current === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => onChangeLevel(task.num, lvl)}
                          className={`os-pill-btn py-1.5 px-2 text-[12px] sm:text-[13px] border cursor-pointer ${
                            active
                              ? lvl === 'confident'
                                ? 'bg-[#01fe93] dark:bg-[#224938] text-ink-black dark:text-[#a7f3d0] border-[#01fe93] dark:border-[#3a8463]'
                                : 'bg-[#5f79ff] dark:bg-[#4658b8] text-white dark:text-[#f2f4fa] border-[#5f79ff] dark:border-[#5a6ed1]'
                              : 'bg-white dark:bg-[#202227] text-[#4d4d4d] dark:text-[#b5bac5] border-[#a6a6a6]/80 dark:border-[#3b3f4a] hover:border-[#5f79ff] dark:hover:border-[#6e82e0]'
                          }`}
                        >
                          {LEVEL_META[lvl].label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 1. Strategy on 120-min exam */}
      <div className="os-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
          <Compass className="w-4 h-4" /> Расчёт 1 · Порядок действий на экзамене
        </div>
        <h3 className="text-[20px] text-ink-black">Персональная стратегия на 120 минут</h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#01fe93] dark:border-[#2e6f52] bg-[#01fe93]/10 dark:bg-[#1d3128] p-4 space-y-2.5">
            <div className="text-[13px] text-ink-black flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#01fe93] dark:bg-[#3aa578]" />
              1. Решаем первыми (гарантия баллов)
            </div>
            {firstPhase.length === 0 ? (
              <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                Сразу начни с № 5 (оценка) и № 8 (диалог) по шаблонам.
              </p>
            ) : (
              <ul className="space-y-2">
                {firstPhase.map((t) => (
                  <li
                    key={t.num}
                    className="bg-white dark:bg-[#22252c] rounded-[12px] p-2.5 border border-[#e5e5e5] dark:border-[#333c39] text-[13px]"
                  >
                    <div className="text-ink-black">{t.title} ({t.maxPoints} б.)</div>
                    <div className="text-[#4d4d4d] dark:text-[#b5bac5] text-[12px] mt-0.5">{t.roiNote}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-[#5f79ff]/50 dark:border-[#4b5c9e] bg-[#d9defc]/25 dark:bg-[#23283d] p-4 space-y-2.5">
            <div className="text-[13px] text-ink-black flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5f79ff] dark:bg-[#6f83df]" />
              2. Основной этап (наращиваем оценку)
            </div>
            {middlePhase.length === 0 ? (
              <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                Отличная база — переходи ко всем оставшимся номерам по порядку.
              </p>
            ) : (
              <ul className="space-y-2">
                {middlePhase.map((t) => (
                  <li
                    key={t.num}
                    className="bg-white dark:bg-[#22252c] rounded-[12px] p-2.5 border border-[#e5e5e5] dark:border-[#363b4c] text-[13px]"
                  >
                    <div className="text-ink-black">{t.title} ({t.maxPoints} б.)</div>
                    <div className="text-[#4d4d4d] dark:text-[#b5bac5] text-[12px] mt-0.5">{t.simplifyTip}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-[#a6a6a6] dark:border-[#3c404b] bg-[#f5f5f5] dark:bg-[#2a2d34] p-4 space-y-2.5">
            <div className="text-[13px] text-ink-black flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-black dark:bg-[#9aa1b2]" />
              3. Напоследок или упростить
            </div>
            {lastPhase.length === 0 ? (
              <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                У тебя нет слабых мест в «нуле» — хватит времени на все 8 заданий!
              </p>
            ) : (
              <ul className="space-y-2">
                {lastPhase.map((t) => (
                  <li
                    key={t.num}
                    className="bg-white dark:bg-[#22242a] rounded-[12px] p-2.5 border border-[#e5e5e5] dark:border-[#363943] text-[13px]"
                  >
                    <div className="text-ink-black">{t.title} ({t.maxPoints} б.)</div>
                    <div className="text-[#4d4d4d] dark:text-[#b5bac5] text-[12px] mt-0.5">
                      Упрости: {t.simplifyTip}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* 2. Minute-by-minute time budget (120 min) */}
      <div className="os-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
              <Clock className="w-4 h-4" /> Расчёт 2 · Поминутный тайм-бюджет
            </div>
            <h3 className="text-[20px] text-ink-black mt-0.5">Как распределить ровно 120 минут</h3>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-[#f5f5f5] dark:bg-[#2a2d34] border border-[#e5e5e5] dark:border-[#363943] text-[13px] text-ink-black">
            Итого: 120 минут
          </span>
        </div>

        {/* Visual bar */}
        <div className="w-full h-3 rounded-full overflow-hidden flex border border-[#e5e5e5] dark:border-[#363943]">
          <div
            style={{ width: `${(analysis.readMinutes / 120) * 100}%`, backgroundColor: 'var(--bar-dark)' }}
            title={`Чтение текста: ${analysis.readMinutes} мин`}
          />
          {analysis.scoredOrder.map((t, i) => (
            <div
              key={t.num}
              style={{
                width: `${(analysis.taskMinutesMap[t.num] / 120) * 100}%`,
                backgroundColor: i % 2 === 0 ? 'var(--bar-accent)' : 'var(--bar-tint)',
              }}
              title={`${t.title}: ${analysis.taskMinutesMap[t.num]} мин`}
            />
          ))}
          <div
            style={{ width: `${(analysis.checkMinutes / 120) * 100}%`, backgroundColor: 'var(--bar-correct)' }}
            title={`Финальная проверка: ${analysis.checkMinutes} мин`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-[13px]">
          <div className="rounded-[12px] bg-[#f5f5f5] dark:bg-[#2a2d34] p-3 border border-[#e5e5e5] dark:border-[#363943]">
            <div className="text-[#707070] dark:text-[#8e94a3]">Этап 0</div>
            <div className="text-ink-black mt-0.5">Чтение текста с карандашом</div>
            <div className="text-[#5f79ff] dark:text-[#8ea1ff] mt-1">{analysis.readMinutes} мин</div>
          </div>
          {analysis.scoredOrder.map((t) => (
            <div
              key={t.num}
              className="rounded-[12px] bg-white dark:bg-[#25282f] p-3 border border-[#e5e5e5] dark:border-[#33363f]"
            >
              <div className="text-[#707070] dark:text-[#8e94a3]">Задание № {t.num}</div>
              <div className="text-ink-black mt-0.5 truncate">{t.title.replace(/^№ \d+\.\s*/, '')}</div>
              <div className="text-[#5f79ff] dark:text-[#8ea1ff] mt-1">{analysis.taskMinutesMap[t.num]} мин</div>
            </div>
          ))}
          <div className="rounded-[12px] bg-[#01fe93]/15 dark:bg-[#1d3128] p-3 border border-[#01fe93] dark:border-[#2e6f52]">
            <div className="text-[#4d4d4d] dark:text-[#a7f3d0]">Финал</div>
            <div className="text-ink-black mt-0.5">Проверка cratima, точек и în/își</div>
            <div className="text-ink-black mt-1">{analysis.checkMinutes} мин</div>
          </div>
        </div>
      </div>

      {/* 3. Priority training list right now */}
      <div className="os-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
          <ListChecks className="w-4 h-4" /> Расчёт 3 · Что тренировать прямо сейчас
        </div>
        <h3 className="text-[20px] text-ink-black">Приоритетный список тренировок</h3>

        <div className="space-y-2.5">
          {analysis.trainingQueue.map((item, idx) => (
            <div
              key={item.num}
              className="rounded-2xl border border-[#e5e5e5] dark:border-[#343742] bg-white dark:bg-[#262930] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#5f79ff] dark:hover:border-[#6e82e0] transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#f5f5f5] dark:bg-[#2f333d] border border-[#a6a6a6] dark:border-[#424652] text-[12px] text-ink-black flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-[16px] text-ink-black">{item.title}</span>
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded-full border border-transparent ${
                      item.level === 'zero'
                        ? 'bg-[#d9defc] dark:bg-[#2b334f] text-ink-black dark:text-[#dce2ff] dark:border-[#4b5c9e]'
                        : item.level === 'medium'
                          ? 'bg-[#f5f5f5] dark:bg-[#31343d] text-[#4d4d4d] dark:text-[#c5cad3]'
                          : 'bg-[#01fe93] dark:bg-[#224938] text-ink-black dark:text-[#a7f3d0] dark:border-[#3a8463]'
                    }`}
                  >
                    {LEVEL_META[item.level].label}
                  </span>
                  {idx < 3 && (
                    <span className="text-[11px] text-[#5f79ff] dark:text-[#8ea1ff] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Топ-приоритет
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] pl-8">{item.roiNote}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(item.section)}
                className="os-pill-btn px-4 py-2 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[14px] flex items-center justify-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center"
              >
                Тренировать <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
