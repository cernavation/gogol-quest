import { AlertTriangle, BookOpen, CheckCircle2, Sparkles, XOctagon, Zap } from 'lucide-react';
import type { HeroProfile, TaskGuideData } from '../types/exam';
import { useVocab } from '../utils/vocab';
import { adaptHeroProfile, adaptTaskGuide } from '../utils/vocabAdapter';
import { RomanianText } from './RomanianText';

interface TaskGuideViewProps {
  guide: TaskGuideData;
  heroProfiles?: HeroProfile[];
  onStartTraining: () => void;
}

export function TaskGuideView({ guide: rawGuide, heroProfiles: rawHeroProfiles, onStartTraining }: TaskGuideViewProps) {
  const { vocabLevel } = useVocab();
  const guide = adaptTaskGuide(rawGuide, vocabLevel);
  const heroProfiles = rawHeroProfiles?.map((h) => adaptHeroProfile(h, vocabLevel));
  return (
    <div className="space-y-6">
      {/* Header banner card */}
      <div className="os-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">
            Экзаменационный формат · до {guide.maxPoints} баллов
          </div>
          <h2 className="font-ui text-[22px] sm:text-[24px] text-ink-black leading-[1.2]">
            № {guide.taskNumber}. {guide.title}
          </h2>
          <p className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5] mt-1.5">{guide.examFormat}</p>
        </div>
        <button
          type="button"
          onClick={onStartTraining}
          className="os-pill-btn px-5 py-2.5 bg-[#5f79ff] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white dark:text-[#f2f4fa] text-[15px] shrink-0 cursor-pointer self-start sm:self-center"
        >
          К тренировкам →
        </button>
      </div>

      {/* Special Cheat Code block (e.g., Task 2 3rd person) */}
      {guide.cheatCode && (
        <div className="rounded-2xl border border-[#5f79ff] dark:border-[#4b5c9e] bg-[#d9defc]/35 dark:bg-[#23283d] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[#5f79ff] dark:text-[#8ea1ff] text-[12px] mb-1.5">
            <Zap className="w-4 h-4" /> ЭКЗАМЕНАЦИОННЫЙ ЧИТ-КОД
          </div>
          <h3 className="text-[20px] text-ink-black mb-2">{guide.cheatCode.title}</h3>
          <p className="text-[15px] text-[#4d4d4d] dark:text-[#b5bac5] mb-3">{guide.cheatCode.summary}</p>
          <ul className="space-y-2">
            {guide.cheatCode.bullets.map((b, i) => (
              <li
                key={i}
                className="text-[14px] text-ink-black bg-white dark:bg-[#20232b] border border-[#a6a6a6]/60 dark:border-[#3c4256] rounded-[12px] px-3.5 py-2.5"
              >
                {b}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Optional Hero Profiles Cheat Sheet for Task 3 */}
      {heroProfiles && heroProfiles.length > 0 && (
        <div className="os-card p-5 sm:p-6">
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">
            Шпаргалка по программе (стр. 6–68)
          </div>
          <h3 className="text-[20px] text-ink-black mb-4">Все 6 главных героев и произведений</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {heroProfiles.map((hero) => (
              <div
                key={hero.id}
                className="rounded-2xl border border-[#e5e5e5] dark:border-[#363943] bg-[#f5f5f5] dark:bg-[#2a2d34] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[16px] text-ink-black">{hero.name}</div>
                    <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
                      {hero.author} · {hero.work} ({hero.pages})
                    </div>
                  </div>
                </div>
                <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                  <span className="text-ink-black">Кто/откуда:</span> {hero.origin}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {hero.traits.map((t) => (
                    <span
                      key={t}
                      className="text-[12px] px-2.5 py-0.5 rounded-full bg-white dark:bg-[#22242a] border border-[#a6a6a6]/70 dark:border-[#3e424d] text-ink-black"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">
                  <span className="text-ink-black">Эпизод:</span> {hero.keyEpisode}
                </p>
                <div className="bg-white dark:bg-[#202227] rounded-[12px] p-2.5 border border-[#e5e5e5] dark:border-[#353843] text-[13px]">
                  <RomanianText
                    text={`«${hero.sampleSentenceRo}»`}
                    className="text-ink-black"
                    showHintStrip={false}
                  />
                  <div className="text-[#707070] dark:text-[#8e94a3] text-[12px] mt-1">{hero.sampleSentenceRu}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Algorithm + Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="os-card p-5 sm:p-6">
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">Алгоритм</div>
          <h3 className="text-[20px] text-ink-black mb-4">Пошаговый план выполнения</h3>
          <ol className="space-y-3">
            {guide.algorithm.map((step, i) => (
              <li key={i} className="flex gap-3 text-[15px] text-[#4d4d4d] dark:text-[#c5cad3] leading-[1.45]">
                <span className="w-6 h-6 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-[#5f79ff] dark:text-[#9cb0ff] text-[13px] flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="os-card p-5 sm:p-6">
          <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">Готовые конструкции</div>
          <h3 className="text-[20px] text-ink-black mb-4">Румынские шаблоны и клише</h3>
          <div className="space-y-2.5">
            {guide.templates.map((tpl, i) => (
              <div
                key={i}
                className="rounded-[12px] bg-[#f5f5f5] dark:bg-[#2a2d34] border border-transparent dark:border-[#363943] p-3"
              >
                <RomanianText text={tpl.ro} className="text-[15px] text-ink-black" hintLimit={4} />
                <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] mt-0.5">{tpl.ru}</div>
                {tpl.usage && (
                  <div className="text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mt-1">{tpl.usage}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strict Teachers vs Deductions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="os-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[12px] text-ink-black mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#01fe93] dark:bg-[#3aa578]" />
            Что любят строгие учителя
          </div>
          <ul className="space-y-2.5">
            {guide.strictTeachersLove.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#4d4d4d] dark:text-[#c5cad3]">
                <CheckCircle2 className="w-4 h-4 text-ink-black dark:text-[#6ee7b7] fill-[#01fe93] dark:fill-[#1d3128] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="os-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[12px] text-[#707070] dark:text-[#8e94a3] mb-2">
            <XOctagon className="w-4 h-4 text-ink-black dark:text-[#fda4af]" />
            За что сразу снимают баллы
          </div>
          <ul className="space-y-2.5">
            {guide.pointsDeductedFor.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#4d4d4d] dark:text-[#c5cad3]">
                <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-[#8e94a3] shrink-0 mt-2" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Top Mistakes */}
      <div className="os-card p-5 sm:p-6">
        <div className="flex items-center gap-2 text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">
          <AlertTriangle className="w-3.5 h-3.5" /> Типичные ловушки
        </div>
        <h3 className="text-[20px] text-ink-black mb-4">Топ частых ошибок и как их избежать</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {guide.topMistakes.map((m, i) => (
            <div
              key={i}
              className="rounded-[12px] border border-[#e5e5e5] dark:border-[#353843] bg-transparent dark:bg-[#262930] p-3.5 space-y-1.5"
            >
              <div className="text-[14px] text-ink-black">❌ {m.mistake}</div>
              <div className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">✅ {m.fix}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Worked Examples */}
      <div className="os-card p-5 sm:p-6">
        <div className="flex items-center gap-2 text-[12px] text-[#5f79ff] dark:text-[#8ea1ff] mb-1">
          <BookOpen className="w-3.5 h-3.5" /> Эталоны из программы
        </div>
        <h3 className="text-[20px] text-ink-black mb-4">Полностью разобранные примеры</h3>
        <div className="space-y-4">
          {guide.examples.map((ex, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#e5e5e5] dark:border-[#363943] bg-[#f5f5f5] dark:bg-[#2a2d34] p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[16px] text-ink-black">{ex.title}</div>
                <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-white dark:bg-[#202227] border border-[#a6a6a6] dark:border-[#3e424d] text-ink-black">
                  {ex.source}
                </span>
              </div>
              <div className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5]">
                <span className="text-ink-black">Задание:</span> {ex.prompt}
              </div>
              {ex.badAnswer && (
                <div className="rounded-[12px] bg-white dark:bg-[#2c1d22] border border-[#e5e5e5] dark:border-[#6a3441] p-3 text-[13px] text-[#707070] dark:text-[#fda4af]">
                  <span className="text-ink-black dark:text-[#fecdd3]">❌ Слабый вариант:</span> {ex.badAnswer}
                </div>
              )}
              <div className="rounded-[12px] bg-white dark:bg-[#1d3128] border border-[#01fe93] dark:border-[#2e6f52] p-3 text-[14px] text-ink-black whitespace-pre-line">
                <div className="text-[12px] text-[#4d4d4d] dark:text-[#a7f3d0] flex items-center gap-1 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#5f79ff] dark:text-[#8ea1ff]" /> Эталонный ответ:
                </div>
                <RomanianText text={ex.goodAnswer} className="whitespace-pre-line" hintLimit={5} />
              </div>
              <div className="text-[13px] text-[#4d4d4d] dark:text-[#c5cad3]">
                <span className="text-ink-black">Разбор:</span> {ex.explanationRu}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
