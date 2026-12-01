// Rhai Plates — the shared pieces of heyrhai.com's public look: the wordmark,
// the plate label, the dot ring, and the motif figures (drawn after Hilma af
// Klint: half-circles, rings, a rising triangle, a tendril, a spiral). Flat
// fills, 1.2px plum hairlines, no texture. Figures are decorative unless they
// carry a label, and scale with their container.

import type { ReactNode } from 'react';

export const PLUM = '#3a2a3f';
export const CREAM = '#f1e8d8';
export const BRICK = '#a8472a';
export const BLUSH = '#ebb8b5';
export const OCHRE = '#dfa33a';
export const POWDER = '#8fb0d3';
export const SAGE = '#9fb08a';
export const LILAC = '#c8b3d6';
export const DOT = '#e3743a';

/** The Rhai mark: the orange dot in a hairline ring, then the name. */
export function PlatesWordmark({ onDark = false, size = 'md' }: { onDark?: boolean; size?: 'md' | 'lg' }) {
  const ring = size === 'lg' ? 30 : 26;
  const dot = size === 'lg' ? 10 : 9;
  return (
    <span className="flex items-center gap-2.5" style={{ color: onDark ? CREAM : PLUM }}>
      <span
        className="flex items-center justify-center rounded-full"
        style={{ width: ring, height: ring, border: '1.2px solid currentColor' }}
        aria-hidden
      >
        <span className="rounded-full" style={{ width: dot, height: dot, background: DOT }} />
      </span>
      <span className="font-garamond font-medium leading-none" style={{ fontSize: size === 'lg' ? 28 : 24 }}>
        Rhai
      </span>
    </span>
  );
}

/** The large dot-in-ring that opens the pull quote and the contact plate. */
export function DotRing({ size = 64, onDark = true }: { size?: number; onDark?: boolean }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{ width: size, height: size, border: `1.2px solid ${onDark ? CREAM : PLUM}` }}
      aria-hidden
    >
      <span className="rounded-full" style={{ width: size / 4.2, height: size / 4.2, background: DOT }} />
    </span>
  );
}

/** Small-caps plate label: `PLATE II · WHAT WE DO`. */
export function PlateLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`pl-label m-0 ${className}`}>{children}</p>;
}

/** Label + headline, the opening of most plates. */
export function PlateHead({ label, children, as = 'h2' }: { label: ReactNode; children: ReactNode; as?: 'h1' | 'h2' }) {
  const H = as;
  return (
    <div className="flex flex-col gap-3">
      <PlateLabel>{label}</PlateLabel>
      <H className={as === 'h1' ? 'pl-h1' : 'pl-h2'}>{children}</H>
    </div>
  );
}

/** A lettered key line: <Key items={[['a', 'capture'], …]} />. */
export function Key({ items, className = '', sep = ' · ' }: { items: [string, ReactNode][]; className?: string; sep?: string }) {
  return (
    <p className={`pl-key m-0 ${className}`}>
      {items.map(([letter, text], i) => (
        <span key={letter}>
          {i > 0 && sep}
          <i>{letter}.</i> {text}
        </span>
      ))}
    </p>
  );
}

const LETTER = { fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontWeight: 600 } as const;

/** Swan's halves: a photo in the left half-disc, powder / ochre / blush half-rings right. */
export function SwanFigure({ src, alt, position = '50% 30%' }: { src: string; alt: string; position?: string }) {
  return (
    <div className="relative aspect-square w-[min(420px,100%)]">
      <svg viewBox="0 0 420 420" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M210 10 A200 200 0 0 0 210 410Z" fill={CREAM} />
        <path d="M210 10 A200 200 0 0 1 210 410Z" fill={POWDER} />
        <path d="M210 78 A132 132 0 0 1 210 342Z" fill={OCHRE} />
        <path d="M210 146 A64 64 0 0 1 210 274Z" fill={BLUSH} />
        <circle cx="210" cy="210" r="200" fill="none" stroke={PLUM} strokeWidth="1.2" />
      </svg>
      <div
        className="absolute overflow-hidden"
        style={{ left: '19.05%', top: '19.05%', width: '30.95%', height: '61.9%', borderRadius: '9999px 0 0 9999px' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-full max-w-none object-cover" style={{ width: '200%', objectPosition: position }} />
      </div>
    </div>
  );
}

/** Vesica: the people photo and the dot-screen of the systems, overlapping. */
export function VennFigure() {
  return (
    <div className="relative mx-auto aspect-[400/220] w-[min(400px,100%)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/site/hang-group.jpg"
        alt="A Hang w AI group, building together"
        className="absolute left-0 top-0 aspect-square w-[55%] rounded-full object-cover"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/site/hang-halftone.png"
        alt=""
        className="absolute left-[45%] top-0 aspect-square w-[55%] rounded-full object-cover mix-blend-multiply"
      />
      <span
        className="absolute left-1/2 top-1/2 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-plum bg-ochre text-[18px] leading-none"
        style={LETTER}
        aria-hidden
      >
        c
      </span>
    </div>
  );
}

/** Rising triangle: five stages, most stop at the third. */
export function TriangleFigure({ caption = 'Five stages of an intelligence dashboard; most stop at the third' }: { caption?: string }) {
  return (
    <svg viewBox="0 0 440 240" className="h-auto w-full" role="img" aria-label={caption}>
      <polygon points="220,10 252,58 188,58" fill={CREAM} stroke={PLUM} />
      <polygon points="188,58 252,58 284,106 156,106" fill={LILAC} stroke={PLUM} />
      <polygon points="156,106 284,106 316,154 124,154" fill={POWDER} stroke={PLUM} />
      <polygon points="124,154 316,154 348,202 92,202" fill={OCHRE} stroke={PLUM} />
      <polygon points="92,202 348,202 364,226 76,226" fill={BLUSH} stroke={PLUM} />
      <line x1="40" y1="106" x2="150" y2="106" stroke={PLUM} strokeDasharray="2 5" strokeLinecap="round" />
      <line x1="290" y1="106" x2="400" y2="106" stroke={PLUM} strokeDasharray="2 5" strokeLinecap="round" />
      <g fontSize="19" fill={PLUM} style={LETTER}>
        <text x="380" y="220">a</text>
        <text x="362" y="186">b</text>
        <text x="330" y="138">c</text>
        <text x="298" y="90">d</text>
        <text x="266" y="44">e</text>
      </g>
    </svg>
  );
}

/** Tendril: three lettered stops along a growing line. */
export function TendrilFigure({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 440 120" className="h-auto w-full" role="img" aria-label={label}>
      <path d="M20 90 C80 20 140 110 200 60 S320 10 380 60" fill="none" stroke={PLUM} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="120" cy="58" rx="7" ry="15" fill={SAGE} stroke={PLUM} transform="rotate(-30 120 58)" />
      <ellipse cx="300" cy="34" rx="7" ry="15" fill={SAGE} stroke={PLUM} transform="rotate(30 300 34)" />
      <g fontSize="16" fill={PLUM} style={LETTER}>
        <circle cx="20" cy="90" r="14" fill={CREAM} stroke={PLUM} />
        <text x="20" y="95" textAnchor="middle">a</text>
        <circle cx="200" cy="60" r="14" fill={CREAM} stroke={PLUM} />
        <text x="200" y="65" textAnchor="middle">b</text>
        <circle cx="380" cy="60" r="14" fill={OCHRE} stroke={PLUM} />
        <text x="380" y="65" textAnchor="middle">c</text>
      </g>
    </svg>
  );
}

/** Spiral route: a → b → c, the shape of an engagement. */
export function SpiralFigure({ label }: { label: string }) {
  return (
    <svg viewBox="70 0 260 280" className="h-auto w-full" role="img" aria-label={label}>
      <path
        d="M210 150 C230 140 240 170 220 182 C190 200 160 170 170 140 C182 100 240 92 268 120 C300 152 290 220 240 240 C180 262 112 230 96 170 C80 108 120 40 200 26"
        fill="none"
        stroke={OCHRE}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <g fontSize="16" fill={PLUM} style={LETTER}>
        <circle cx="210" cy="150" r="14" fill={CREAM} stroke={PLUM} />
        <text x="210" y="155" textAnchor="middle">a</text>
        <circle cx="268" cy="120" r="14" fill={CREAM} stroke={PLUM} />
        <text x="268" y="125" textAnchor="middle">b</text>
        <circle cx="200" cy="26" r="14" fill={DOT} stroke={PLUM} />
        <text x="200" y="31" textAnchor="middle">c</text>
      </g>
    </svg>
  );
}

/**
 * The three pricing formats, drawn as the same disc growing: a circle, a split
 * circle, a split circle with a ring. `fills` sets the halves for the ground.
 */
export function TierFigure({ tier, size = 96, fills = [BLUSH, POWDER, OCHRE] }: { tier: 0 | 1 | 2; size?: number; fills?: [string, string, string] }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      {tier === 0 ? (
        <circle cx="60" cy="60" r="56" fill={fills[0]} stroke={PLUM} />
      ) : (
        <>
          <path d="M60 4 A56 56 0 0 0 60 116Z" fill={fills[0]} stroke={PLUM} />
          <path d="M60 4 A56 56 0 0 1 60 116Z" fill={fills[1]} stroke={PLUM} />
          {tier === 2 && <path d="M60 30 A30 30 0 0 1 60 90Z" fill={fills[2]} stroke={PLUM} />}
        </>
      )}
    </svg>
  );
}

/** Nested circles: levels inside levels (used for the Dodla plate). */
export function NestedFigure() {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden>
      <circle cx="160" cy="120" r="104" fill={CREAM} stroke={PLUM} strokeWidth="1.2" />
      <circle cx="172" cy="132" r="72" fill={BLUSH} stroke={PLUM} strokeWidth="1.2" />
      <circle cx="184" cy="144" r="40" fill={OCHRE} stroke={PLUM} strokeWidth="1.2" />
      <circle cx="192" cy="152" r="12" fill={PLUM} />
    </svg>
  );
}

/** Atom square: a square split into four (used for the Bliss plate and the method). */
export function AtomFigure({ letters = false, label }: { letters?: boolean; label?: string }) {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect x="10" y="10" width="150" height="150" fill={POWDER} stroke={PLUM} strokeWidth="1.2" />
      <rect x="160" y="10" width="150" height="150" fill={OCHRE} stroke={PLUM} strokeWidth="1.2" />
      <rect x="10" y="160" width="150" height="150" fill={BLUSH} stroke={PLUM} strokeWidth="1.2" />
      <rect x="160" y="160" width="150" height="150" fill={SAGE} stroke={PLUM} strokeWidth="1.2" />
      <circle cx="85" cy="85" r="44" fill="none" stroke={PLUM} />
      <circle cx="235" cy="85" r="16" fill={PLUM} />
      <path d="M41 235 A44 44 0 0 1 129 235Z" fill={CREAM} stroke={PLUM} />
      <line x1="188" y1="235" x2="282" y2="235" stroke={PLUM} />
      <line x1="235" y1="188" x2="235" y2="282" stroke={PLUM} />
      {letters && (
        <g fontSize="20" fill={PLUM} style={LETTER}>
          <text x="22" y="34">a</text>
          <text x="290" y="34">b</text>
          <text x="22" y="298">c</text>
          <text x="290" y="298">d</text>
        </g>
      )}
    </svg>
  );
}

/** Build-log covers: tree, U and W, snail. Decorative. */
export function CoverFigure({ kind }: { kind: 'tree' | 'uw' | 'snail' }) {
  return (
    <svg viewBox="0 0 200 120" className="h-[120px] w-full" aria-hidden>
      {kind === 'tree' && (
        <>
          <line x1="100" y1="118" x2="100" y2="30" stroke={PLUM} strokeWidth="2" />
          <path d="M100 96 Q60 90 54 70" fill="none" stroke={PLUM} />
          <path d="M100 80 Q140 74 146 56" fill="none" stroke={PLUM} />
          <circle cx="54" cy="64" r="10" fill={POWDER} stroke={PLUM} />
          <circle cx="146" cy="50" r="16" fill={CREAM} stroke={PLUM} />
          <ellipse cx="100" cy="22" rx="24" ry="16" fill={BLUSH} stroke={PLUM} />
        </>
      )}
      {kind === 'uw' && (
        <>
          <text x="62" y="104" textAnchor="middle" fontFamily="'EB Garamond', serif" fontSize="116" fill={BLUSH} stroke={PLUM}>
            U
          </text>
          <text x="140" y="104" textAnchor="middle" fontFamily="'EB Garamond', serif" fontSize="116" fill={OCHRE} stroke={PLUM}>
            W
          </text>
        </>
      )}
      {kind === 'snail' && (
        <>
          <path
            d="M100 60 C108 56 112 66 104 70 C92 76 84 64 88 54 C94 40 116 38 126 50 C138 66 132 88 112 94 C86 102 66 86 64 62 C62 34 86 14 116 14"
            fill="none"
            stroke={OCHRE}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="116" cy="14" r="7" fill={DOT} />
        </>
      )}
    </svg>
  );
}

/** Play triangle for the voice-testimonial discs. */
export function PlayGlyph({ playing }: { playing: boolean }) {
  return playing ? (
    <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden>
      <rect x="2" y="1" width="4" height="16" fill={PLUM} />
      <rect x="10" y="1" width="4" height="16" fill={PLUM} />
    </svg>
  ) : (
    <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden>
      <path d="M2 1 L17 10 L2 19Z" fill={PLUM} />
    </svg>
  );
}

/** Roman numerals for plate labels. */
export function roman(n: number): string {
  const map: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I']
  ];
  let out = '';
  for (const [v, s] of map) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
}

/** A row of photos cropped to discs, each with a lettered key line below. */
export function PhotoDiscs({ photos }: { photos: { src: string; alt: string; caption?: string; position?: string }[] }) {
  const letters = 'abcdefgh';
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-x-6 gap-y-8 p-0">
      {photos.map((p, i) => (
        <li key={p.src} className="flex flex-col items-center gap-3 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.src}
            alt={p.alt}
            loading="lazy"
            className="aspect-square w-full max-w-[260px] rounded-full border-[1.2px] border-plum object-cover"
            style={{ objectPosition: p.position ?? '50% 50%' }}
          />
          {p.caption && (
            <p className="pl-key m-0 max-w-[240px]">
              <i>{letters[i]}.</i> {p.caption}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
