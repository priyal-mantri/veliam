import type { DisciplineMotif } from '../../types';

interface DisciplineArtProps {
  motif: DisciplineMotif;
  className?: string;
}

/**
 * Architectural, hairline vector motifs representing each academic discipline.
 * Strictly follows the Obsidian / Deep Purple / Antique Gold palette.
 */
export function DisciplineArt({ motif, className = '' }: DisciplineArtProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      {motif === 'neural-lattice' && (
        <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="vl-neural-g" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#C6B16F" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#3B2B52" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="280" fill="url(#vl-neural-g)" />
          {[70, 145, 220, 295, 360].map((x, col) =>
            [60, 110, 160, 210].map((y, row) => {
              const nextCol = [70, 145, 220, 295, 360][col + 1];
              if (!nextCol) return null;
              return [60, 110, 160, 210].map((ny, nr) => (
                <line
                  key={`${col}-${row}-${nr}`}
                  x1={x}
                  y1={y + (col % 2) * 8}
                  x2={nextCol}
                  y2={ny + ((col + 1) % 2) * 8}
                  stroke={row === nr ? '#C6B16F' : '#AAA6B0'}
                  strokeOpacity={row === nr ? 0.28 : 0.09}
                  strokeWidth={row === nr ? 0.8 : 0.5}
                />
              ));
            }),
          )}
          {[70, 145, 220, 295, 360].map((x, col) =>
            [60, 110, 160, 210].map((y, row) => (
              <circle
                key={`n-${col}-${row}`}
                cx={x}
                cy={y + (col % 2) * 8}
                r={col === 2 && (row === 1 || row === 2) ? 3.5 : 2}
                fill={col === 2 ? '#C6B16F' : '#FFFFFF'}
                fillOpacity={col === 2 ? 0.65 : 0.25}
              />
            )),
          )}
        </svg>
      )}

      {motif === 'harmonic-geometry' && (
        <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="vl-math-g" cx="55%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#C6B16F" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="280" fill="url(#vl-math-g)" />
          <line x1="30" y1="140" x2="390" y2="140" stroke="#AAA6B0" strokeOpacity="0.16" strokeWidth="0.6" />
          <line x1="210" y1="20" x2="210" y2="260" stroke="#AAA6B0" strokeOpacity="0.16" strokeWidth="0.6" />
          {[36, 68, 102, 138].map((r, i) => (
            <ellipse
              key={r}
              cx="210"
              cy="140"
              rx={r * 1.35}
              ry={r * 0.72}
              transform={`rotate(${i * 14 - 16} 210 140)`}
              stroke={i === 1 ? '#C6B16F' : '#AAA6B0'}
              strokeOpacity={i === 1 ? 0.38 : 0.14}
              strokeWidth="0.8"
            />
          ))}
          <path
            d="M40 140 C 110 40, 170 240, 240 140 C 295 62, 345 215, 390 120"
            stroke="#C6B16F"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle cx="210" cy="140" r="3" fill="#C6B16F" fillOpacity="0.7" />
        </svg>
      )}

      {motif === 'computational-grid' && (
        <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="vl-cs-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B2B52" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="420" height="280" fill="url(#vl-cs-g)" />
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={42 * i + 20}
              y1="24"
              x2={42 * i + 20}
              y2="256"
              stroke="#AAA6B0"
              strokeOpacity="0.09"
              strokeWidth="0.6"
            />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="20"
              y1={38 * i + 24}
              x2="400"
              y2={38 * i + 24}
              stroke="#AAA6B0"
              strokeOpacity="0.09"
              strokeWidth="0.6"
            />
          ))}
          <rect x="62" y="62" width="126" height="76" stroke="#C6B16F" strokeOpacity="0.34" strokeWidth="0.9" />
          <rect x="146" y="100" width="168" height="114" stroke="#AAA6B0" strokeOpacity="0.26" strokeWidth="0.8" />
          <rect x="230" y="62" width="126" height="76" stroke="#C6B16F" strokeOpacity="0.24" strokeWidth="0.8" />
          <circle cx="146" cy="100" r="2.5" fill="#C6B16F" fillOpacity="0.7" />
          <circle cx="314" cy="138" r="2.5" fill="#C6B16F" fillOpacity="0.7" />
          <circle cx="188" cy="138" r="2.5" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      )}

      {motif === 'helix-matrix' && (
        <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="vl-bio-g" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#3B2B52" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="280" fill="url(#vl-bio-g)" />
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 32 + i * 21;
            const y1 = 140 + Math.sin(i * 0.55) * 62;
            const y2 = 140 - Math.sin(i * 0.55) * 62;
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={y1}
                  x2={x}
                  y2={y2}
                  stroke="#C6B16F"
                  strokeOpacity={0.14 + (Math.abs(Math.cos(i * 0.55)) * 0.22)}
                  strokeWidth="0.75"
                />
                <circle cx={x} cy={y1} r="2.2" fill="#C6B16F" fillOpacity="0.62" />
                <circle cx={x} cy={y2} r="2.2" fill="#D2CFD7" fillOpacity="0.35" />
              </g>
            );
          })}
          <path
            d="M32 140 Q 88 45, 144 140 T 256 140 T 368 140"
            stroke="#C6B16F"
            strokeOpacity="0.38"
            strokeWidth="0.9"
          />
          <path
            d="M32 140 Q 88 235, 144 140 T 256 140 T 368 140"
            stroke="#AAA6B0"
            strokeOpacity="0.24"
            strokeWidth="0.9"
          />
        </svg>
      )}

      {motif === 'cellular-contours' && (
        <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="vl-cell-g" cx="45%" cy="52%" r="55%">
              <stop offset="0%" stopColor="#C6B16F" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#2C1F3E" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="280" fill="url(#vl-cell-g)" />
          {[0.32, 0.52, 0.72, 0.92, 1.12].map((s, idx) => (
            <path
              key={s}
              d="M210 56 C 285 52, 345 96, 338 152 C 330 210, 265 232, 198 224 C 122 215, 76 178, 86 126 C 95 78, 148 59, 210 56 Z"
              transform={`translate(210 140) scale(${s}) translate(-210 -140) rotate(${idx * 7})`}
              stroke={idx === 2 ? '#C6B16F' : '#AAA6B0'}
              strokeOpacity={idx === 2 ? 0.42 : 0.14}
              strokeWidth="0.85"
            />
          ))}
          <circle cx="195" cy="134" r="3" fill="#C6B16F" fillOpacity="0.7" />
          <circle cx="242" cy="162" r="2" fill="#FFFFFF" fillOpacity="0.4" />
        </svg>
      )}

      {motif === 'manifold-field' && (
        <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="vl-data-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2C1F3E" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="420" height="280" fill="url(#vl-data-g)" />
          {Array.from({ length: 9 }).map((_, i) => {
            const y = 44 + i * 24;
            return (
              <path
                key={i}
                d={`M20 ${y} C 120 ${y - 24 + i * 3}, 185 ${y + 32 - i * 2}, 260 ${y - 12} C 315 ${y - 36}, 360 ${y + 18}, 400 ${y - 6}`}
                stroke={i === 4 ? '#C6B16F' : '#AAA6B0'}
                strokeOpacity={i === 4 ? 0.48 : 0.14}
                strokeWidth={i === 4 ? 1.1 : 0.7}
              />
            );
          })}
          {[88, 174, 248, 326].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={138 + (i % 2 === 0 ? -10 : 12)}
              r="2.4"
              fill="#C6B16F"
              fillOpacity={0.68}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
