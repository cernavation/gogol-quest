import { useState } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Printer,
  Scissors,
  Sparkles,
} from 'lucide-react';

interface CheatSheetItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  pagesLabel: string;
  fileName: string;
  url: string;
  highlights: string[];
}

const ALL_IN_ONE: CheatSheetItem = {
  id: 'all',
  badge: 'Комплект 3 в 1 · A4',
  title: 'Все 3 листа одним файлом (ALL_3_PAGES.pdf)',
  subtitle: 'Оптимизировано для быстрой печати за один прогон — 3 векторные страницы A4 с микрошрифтом 5.8–6.35 pt.',
  pagesLabel: '3 стр. A4',
  fileName: 'ALL_3_PAGES.pdf',
  url: '/pdf/ALL_3_PAGES.pdf',
  highlights: [
    'Стр. 1: Словарь A–Z (366 единиц со стр. 6–68)',
    'Стр. 2: Диалоги, герои, 3 аргумента, пословицы (8 карточек)',
    'Стр. 3: Глаголы a/a se/a-și, грамматика и дефис (6 карточек)',
  ],
};

const CHEAT_SHEETS: CheatSheetItem[] = [
  {
    id: 'sheet-01',
    badge: 'Лист 1 · № 1',
    title: 'Синонимы (=), антонимы (≠), Vocabular, Expresii (A→Z)',
    subtitle: '5 плотных колонок с крупными чёрными буквенными маркерами для мгновенного поиска.',
    pagesLabel: '1 стр. A4',
    fileName: '01_sinonime_antonime_AZ.pdf',
    url: '/pdf/01_sinonime_antonime_AZ.pdf',
    highlights: [
      '366 слов и выражений строго по стр. 6–68 (без «Lia»)',
      'Глаголы отсортированы по корню (a bănui → B, a se furișa → F)',
      'Включены паронимы стр. 57, омографы/омофоны стр. 68 и блок «a lua»',
    ],
  },
  {
    id: 'sheet-02',
    badge: 'Лист 2 · № 3, 4, 5, 7, 8',
    title: 'Диалоги, герои, 3 аргумента, оценка и 12 пословиц',
    subtitle: 'Сетка 2×4 из 8 прямоугольных карточек с пунктирными линиями отреза под гармошку.',
    pagesLabel: '1 стр. A4',
    fileName: '02_dialog_shabloane_eroi.pdf',
    url: '/pdf/02_dialog_shabloane_eroi.pdf',
    highlights: [
      '№ 8: все 6 ситуаций Acte comunicative (стр. 13, 20, 30, 40, 65)',
      '№ 3: герои Blaga, Romanciuc, Eminescu, Dabija, Călinescu + 24 качества',
      '№ 4, 5, 7: связки, 6 хвостов «deoarece», каркас в 4 фразах + 12 пословиц',
    ],
  },
  {
    id: 'sheet-03',
    badge: 'Лист 3 · № 2, 6',
    title: 'Глаголы a / a se / a-și и вся грамматика',
    subtitle: 'Сетка 2×3 из 6 вырезаемых карточек с таблицами и правилами дефиса.',
    pagesLabel: '1 стр. A4',
    fileName: '03_verbe_gramatica_micro.pdf',
    url: '/pdf/03_verbe_gramatica_micro.pdf',
    highlights: [
      '№ 2: чит-код 3-го лица и 10 микро-троек (a prezenta, a cunoaște и др.)',
      '№ 6: 4 типа прилагательных, степени сравнения, Dativ/Acuzativ, politețe',
      '5 правил дефиса (cratima), ортограммы (m-ai/mai), 4 спряжения и артикли',
    ],
  },
];

export function CheatSheetsView() {
  const [selectedId, setSelectedId] = useState<string>(ALL_IN_ONE.id);

  const activeItem =
    selectedId === ALL_IN_ONE.id
      ? ALL_IN_ONE
      : CHEAT_SHEETS.find((s) => s.id === selectedId) ?? ALL_IN_ONE;

  const handlePrintActive = () => {
    const win = window.open(activeItem.url, '_blank', 'noopener,noreferrer');
    if (win) {
      win.addEventListener('load', () => {
        try {
          win.print();
        } catch {
          // Cross-viewer fallback: browser PDF viewer already opened in tab
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="os-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[12px] text-[#5f79ff] dark:text-[#8ea1ff]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ультракомпактная микро-печать · Векторный текст · Программа стр. 6–68 (без «Lia»)</span>
            </div>
            <h2 className="font-editorial text-[30px] sm:text-[38px] text-ink-black leading-[1.02]">
              Шпоры PDF для печати
            </h2>
            <p className="text-[14px] text-[#4d4d4d] dark:text-[#b5bac5] max-w-2xl">
              Все три шпаргалки сделаны чистым векторным шрифтом (чёрный по белому, поля 5 мм) — буквы читаются как бритва даже при мелкой печати и нарезке гармошкой.
            </p>
          </div>

          <div className="os-card-muted px-4 py-3 text-[13px] space-y-1 shrink-0 max-w-xs">
            <div className="flex items-center gap-1.5 text-ink-black font-medium">
              <Scissors className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff]" />
              <span>Совет по печати</span>
            </div>
            <p className="text-[12px] text-[#4d4d4d] dark:text-[#b5bac5] leading-snug">
              Печатайте в масштабе <b>100% (Реальный размер)</b> на A4. Листы 2 и 3 удобно резать по пунктиру и склеивать гармошкой.
            </p>
          </div>
        </div>

        {/* All-in-one Featured Banner */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
            selectedId === ALL_IN_ONE.id
              ? 'border-[#5f79ff] dark:border-[#5a6ed1] bg-[#d9defc]/30 dark:bg-[#2b334f]'
              : 'border-[#e5e5e5] dark:border-[#363943] bg-[#f5f5f5] dark:bg-[#2a2d34]'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#01fe93] dark:bg-[#2d7556] text-black dark:text-white text-[11px] font-medium">
                  {ALL_IN_ONE.badge}
                </span>
                <span className="text-[12px] text-[#707070] dark:text-[#8e94a3]">
                  {ALL_IN_ONE.pagesLabel}
                </span>
              </div>
              <h3 className="text-[17px] sm:text-[19px] text-ink-black">{ALL_IN_ONE.title}</h3>
              <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5]">{ALL_IN_ONE.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedId(ALL_IN_ONE.id)}
                className={`os-pill-btn px-3.5 py-2 text-[13px] border flex items-center gap-1.5 cursor-pointer ${
                  selectedId === ALL_IN_ONE.id
                    ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white border-[#5f79ff] dark:border-[#5a6ed1]'
                    : 'bg-white dark:bg-[#22242a] text-ink-black border-[#a6a6a6] dark:border-[#3e424d]'
                }`}
              >
                <Eye className="w-4 h-4" /> Предпросмотр
              </button>
              <a
                href={ALL_IN_ONE.url}
                download={ALL_IN_ONE.fileName}
                className="os-pill-btn px-4 py-2 text-[13px] bg-[#5f79ff] hover:bg-[#4c67f0] dark:bg-[#4658b8] dark:hover:bg-[#5265ca] text-white border border-transparent flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Скачать всё (PDF)
              </a>
              <button
                type="button"
                onClick={handlePrintActive}
                className="os-pill-btn px-3.5 py-2 text-[13px] bg-white dark:bg-[#22242a] text-ink-black border border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Печать
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Individual 3 Sheets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHEAT_SHEETS.map((sheet) => {
          const isSelected = selectedId === sheet.id;
          return (
            <div
              key={sheet.id}
              className={`os-card p-5 flex flex-col justify-between gap-4 transition-colors ${
                isSelected ? 'border-[#5f79ff] dark:border-[#6e82e0] ring-1 ring-[#5f79ff]/30' : ''
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#d9defc] dark:bg-[#2b334f] text-[#5f79ff] dark:text-[#98aaff] text-[12px]">
                    {sheet.badge}
                  </span>
                  <span className="text-[12px] text-[#707070] dark:text-[#8e94a3]">
                    {sheet.pagesLabel}
                  </span>
                </div>

                <h3 className="text-[16px] text-ink-black leading-snug">{sheet.title}</h3>
                <p className="text-[13px] text-[#4d4d4d] dark:text-[#b5bac5] leading-relaxed">
                  {sheet.subtitle}
                </p>

                <ul className="space-y-1 pt-1 text-[12px] text-[#4d4d4d] dark:text-[#b5bac5]">
                  {sheet.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5f79ff] dark:bg-[#8ea1ff] mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#f5f5f5] dark:border-[#33363f] flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedId(sheet.id)}
                  className={`os-pill-btn flex-1 px-3 py-2 text-[13px] border flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#5f79ff] dark:bg-[#4658b8] text-white border-[#5f79ff] dark:border-[#5a6ed1]'
                      : 'bg-white dark:bg-[#262930] text-ink-black border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Смотреть
                </button>
                <a
                  href={sheet.url}
                  download={sheet.fileName}
                  className="os-pill-btn px-3 py-2 text-[13px] bg-white dark:bg-[#262930] text-ink-black border border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] flex items-center justify-center gap-1.5"
                  title={`Скачать ${sheet.fileName}`}
                >
                  <Download className="w-3.5 h-3.5" /> PDF
                </a>
                <a
                  href={sheet.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-pill-btn w-9 h-9 bg-white dark:bg-[#262930] text-ink-black border border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] flex items-center justify-center"
                  title="Открыть в новой вкладке"
                  aria-label={`Открыть ${sheet.fileName} в новой вкладке`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Embedded Live PDF Viewer */}
      <div className="os-card overflow-hidden">
        <div className="px-4 sm:px-5 py-3 border-b border-[#e5e5e5] dark:border-[#33363f] bg-[#f5f5f5] dark:bg-[#2a2d34] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-[#5f79ff] dark:text-[#8ea1ff] shrink-0" />
            <span className="text-[14px] text-ink-black truncate">
              Предпросмотр: <b>{activeItem.fileName}</b>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={activeItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="os-pill-btn px-3 py-1.5 text-[12px] bg-white dark:bg-[#22242a] text-ink-black border border-[#a6a6a6] dark:border-[#3e424d] hover:border-[#5f79ff] flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" /> На весь экран
            </a>
            <a
              href={activeItem.url}
              download={activeItem.fileName}
              className="os-pill-btn px-3 py-1.5 text-[12px] bg-[#5f79ff] dark:bg-[#4658b8] text-white border border-transparent flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Скачать
            </a>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a1c21]">
          <iframe
            key={activeItem.url}
            src={`${activeItem.url}#view=FitH`}
            title={activeItem.title}
            className="w-full h-[65vh] sm:h-[78vh] border-0"
          />
        </div>
      </div>
    </div>
  );
}
