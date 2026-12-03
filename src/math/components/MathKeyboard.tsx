import { Delete } from 'lucide-react';

interface MathKeyboardProps {
  onInsert: (token: string, cursorBackOffset?: number) => void;
  onBackspace: () => void;
  onClear?: () => void;
}

interface KeyDef {
  label: string;
  insert: string;
  backOffset?: number;
  title?: string;
}

const KEYS: KeyDef[] = [
  { label: 'x', insert: 'x' },
  { label: 'y', insert: 'y' },
  { label: 't', insert: 't' },
  { label: '²', insert: '²' },
  { label: '³', insert: '³' },
  { label: '^', insert: '^' },
  { label: '√', insert: '√()', backOffset: 1, title: 'Корень √(...)' },
  { label: 'log', insert: 'log_()', backOffset: 3, title: 'Логарифм log_a(b)' },
  { label: '| |', insert: '| |', backOffset: 1 },
  { label: '( )', insert: '()', backOffset: 1 },
  { label: '[ ]', insert: '[]', backOffset: 1 },
  { label: '{ }', insert: '{}', backOffset: 1 },
  { label: ';', insert: '; ' },
  { label: '∞', insert: '∞' },
  { label: '∪', insert: ' ∪ ' },
  { label: '∩', insert: ' ∩ ' },
  { label: '∅', insert: '∅' },
  { label: '±', insert: '±' },
  { label: '∈', insert: ' ∈ ' },
  { label: '/', insert: '/' },
  { label: '−', insert: '-' },
  { label: '+', insert: '+' },
  { label: '=', insert: '=' },
];

export function MathKeyboard({ onInsert, onBackspace, onClear }: MathKeyboardProps) {
  return (
    <div className="rounded-[12px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#1c1d22] p-2.5 sm:p-3 space-y-2">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#757575] dark:text-[#898d98]">
          Математическая клавиатура
        </span>
        {onClear && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={onClear}
            className="text-[11px] font-medium text-[#757575] dark:text-[#898d98] hover:text-black dark:hover:text-[#e2e4e9] cursor-pointer px-2 py-0.5 rounded-[4px] hover:bg-black/5 dark:hover:bg-white/[0.06]"
          >
            Очистить поле
          </button>
        )}
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5">
        {KEYS.map((k) => (
          <button
            key={k.label}
            type="button"
            title={k.title ?? k.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onInsert(k.insert, k.backOffset ?? 0)}
            className="min-h-[40px] rounded-[8px] border border-black/[0.1] dark:border-white/[0.1] bg-white dark:bg-[#26282e] px-1.5 py-1.5 text-[14px] font-medium text-black dark:text-[#e2e4e9] hover:border-[#0075de] dark:hover:border-[#5ca3eb] hover:bg-[#e6f3fe] dark:hover:bg-[#1e2a38] hover:text-[#0075de] dark:hover:text-[#7db2eb] active:scale-95 transition-all cursor-pointer select-none flex items-center justify-center"
          >
            {k.label}
          </button>
        ))}

        <button
          type="button"
          title="Удалить символ"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onBackspace}
          className="min-h-[40px] rounded-[8px] border border-black/[0.12] dark:border-white/[0.12] bg-[#f6f5f4] dark:bg-[#2d3038] px-2 py-1.5 text-[13px] font-medium text-[#615d59] dark:text-[#c7cad3] hover:border-[#f64932] dark:hover:border-[#cf5a48] hover:bg-[#ffe8e4] dark:hover:bg-[#382120] hover:text-[#c62814] dark:hover:text-[#f2b3aa] active:scale-95 transition-all cursor-pointer select-none flex items-center justify-center"
          aria-label="Backspace"
        >
          <Delete className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
