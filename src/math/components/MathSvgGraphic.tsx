import type { SvgGraphicKind } from '../types';

interface MathSvgGraphicProps {
  kind: SvgGraphicKind;
  compact?: boolean;
}

export function MathSvgGraphic({ kind, compact = false }: MathSvgGraphicProps) {
  if (kind === 'log2-graph') {
    return (
      <div className="my-3 rounded-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-[#faf9f8] dark:bg-[#25272d] p-3 flex justify-center text-[#111111] dark:text-[#d5d8e0]">
        <svg
          viewBox="0 0 320 200"
          className="w-full max-w-[320px] h-auto"
          role="img"
          aria-label="График функции f(x) = log_a(x) через точку (4, 2)"
        >
          {/* Grid lines */}
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line
              key={`gx-${x}`}
              x1={x}
              y1="15"
              x2={x}
              y2="185"
              stroke="currentColor"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          ))}
          {[30, 60, 90, 120, 150].map((y) => (
            <line
              key={`gy-${y}`}
              x1="20"
              y1={y}
              x2="305"
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          ))}

          {/* Axes */}
          <line x1="20" y1="120" x2="302" y2="120" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="304,120 296,116 296,124" fill="currentColor" />
          <line x1="60" y1="185" x2="60" y2="16" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="60,14 56,22 64,22" fill="currentColor" />

          <text x="295" y="135" fontSize="11" fill="currentColor" fillOpacity="0.75">x</text>
          <text x="48" y="24" fontSize="11" fill="currentColor" fillOpacity="0.75">y</text>
          <text x="48" y="133" fontSize="10" fill="currentColor" fillOpacity="0.6">0</text>

          {/* Ticks */}
          <line x1="100" y1="116" x2="100" y2="124" stroke="currentColor" strokeWidth="1.2" />
          <text x="97" y="136" fontSize="10" fill="currentColor" fillOpacity="0.8">1</text>

          <line x1="140" y1="116" x2="140" y2="124" stroke="currentColor" strokeWidth="1.2" />
          <text x="137" y="136" fontSize="10" fill="currentColor" fillOpacity="0.8">2</text>

          <line x1="220" y1="116" x2="220" y2="124" stroke="currentColor" strokeWidth="1.2" />
          <text x="217" y="136" fontSize="10" fill="currentColor" fillOpacity="0.8">4</text>

          <line x1="56" y1="90" x2="64" y2="90" stroke="currentColor" strokeWidth="1.2" />
          <text x="45" y="94" fontSize="10" fill="currentColor" fillOpacity="0.8">1</text>

          <line x1="56" y1="60" x2="64" y2="60" stroke="currentColor" strokeWidth="1.2" />
          <text x="45" y="64" fontSize="10" fill="currentColor" fillOpacity="0.8">2</text>

          {/* Curve y = log_2(x) */}
          <path
            d="M 68 184 C 74 162, 82 145, 100 120 C 118 96, 132 94, 140 90 C 170 76, 196 68, 220 60 C 245 52, 266 47, 290 43"
            fill="none"
            stroke="#3d88d6"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Dashed projections */}
          <line x1="220" y1="60" x2="220" y2="120" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="60" y1="60" x2="220" y2="60" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Key points */}
          <circle cx="100" cy="120" r="3.5" className="fill-white dark:fill-[#25272d]" stroke="#3d88d6" strokeWidth="2" />
          <circle cx="220" cy="60" r="4.5" fill="#d95f4d" className="stroke-white dark:stroke-[#25272d]" strokeWidth="1.5" />
          <rect
            x="226"
            y="42"
            width="44"
            height="18"
            rx="4"
            className="fill-white dark:fill-[#1d1e22] stroke-black/15 dark:stroke-white/15"
          />
          <text x="233" y="54" fontSize="10" fontWeight="600" fill="currentColor">(4; 2)</text>
        </svg>
      </div>
    );
  }

  // Euler-Venn diagrams for Topic 1
  const w = compact ? 150 : 210;
  const h = compact ? 92 : 124;
  const uid = kind;

  return (
    <svg
      viewBox="0 0 180 110"
      style={{ width: w, height: h }}
      className="shrink-0 text-[#111111] dark:text-[#d5d8e0]"
      role="img"
      aria-label={`Диаграмма Венна: ${kind}`}
    >
      <defs>
        <clipPath id={`clipA-${uid}`}>
          <circle cx="68" cy="55" r="34" />
        </clipPath>
        <clipPath id={`clipB-${uid}`}>
          <circle cx="112" cy="55" r="34" />
        </clipPath>
        <mask id={`maskSym-${uid}`}>
          <rect x="0" y="0" width="180" height="110" fill="black" />
          <circle cx="68" cy="55" r="34" fill="white" />
          <circle cx="112" cy="55" r="34" fill="white" />
          <circle cx="112" cy="55" r="34" fill="black" clipPath={`url(#clipA-${uid})`} />
        </mask>
        <mask id={`maskDiffA-${uid}`}>
          <rect x="0" y="0" width="180" height="110" fill="black" />
          <circle cx="68" cy="55" r="34" fill="white" />
          <circle cx="112" cy="55" r="34" fill="black" />
        </mask>
      </defs>

      <rect
        x="4"
        y="4"
        width="172"
        height="102"
        rx="10"
        className="fill-[#faf9f8] dark:fill-[#25272d] stroke-black/10 dark:stroke-white/12"
      />

      {kind === 'venn-symdiff' && (
        <rect x="0" y="0" width="180" height="110" fill="#5ca3eb" fillOpacity="0.48" mask={`url(#maskSym-${uid})`} />
      )}
      {kind === 'venn-union' && (
        <>
          <circle cx="68" cy="55" r="34" fill="#5ca3eb" fillOpacity="0.45" />
          <circle cx="112" cy="55" r="34" fill="#5ca3eb" fillOpacity="0.45" />
        </>
      )}
      {kind === 'venn-inter' && (
        <circle cx="112" cy="55" r="34" fill="#3d88d6" fillOpacity="0.55" clipPath={`url(#clipA-${uid})`} />
      )}
      {kind === 'venn-diff-ab' && (
        <rect x="0" y="0" width="180" height="110" fill="#d9a130" fillOpacity="0.52" mask={`url(#maskDiffA-${uid})`} />
      )}

      <circle cx="68" cy="55" r="34" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="112" cy="55" r="34" fill="none" stroke="currentColor" strokeWidth="1.6" />

      <text x="45" y="34" fontSize="11" fontWeight="700" fill="currentColor">A</text>
      <text x="128" y="34" fontSize="11" fontWeight="700" fill="currentColor">B</text>
      <text x="15" y="20" fontSize="10" fontWeight="600" fill="currentColor" fillOpacity="0.6">U</text>
    </svg>
  );
}
