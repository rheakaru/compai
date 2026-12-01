'use client';

// Plate III on the homepage: a horizontal, snap-scrolling strip of plates —
// the client engagements first, then the build logs. Every plate with a
// write-up is one link (figure, title and all). Fed from the writing archive
// (lib/writing/posts.ts) by app/page.tsx, so a new post appears here on its own.

import { useRef, type ReactNode } from 'react';
import {
  AtomFigure,
  CoverFigure,
  NestedFigure,
  PlateLabel,
  SpiralFigure,
  TendrilFigure,
  TriangleFigure
} from './Plates';

export interface StripPost {
  slug: string;
  title: string;
  dek: string;
  tags: string[];
}

type Art = { ground: string; figure: ReactNode };

const disc = (src: string, alt: string, position = '50% 50%') => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className="aspect-square h-full max-h-full rounded-full border-[1.2px] border-plum object-cover"
    style={{ objectPosition: position }}
  />
);

// A plate for each known post; anything new cycles through the motifs.
const ART: Record<string, Art> = {
  'ignite-ai-chief-of-staff': { ground: 'bg-ochre', figure: disc('/img/writing/ignite-ai/hall.jpg', 'The hall at Ignite.AI, Bengaluru') },
  'kmc-constructions': { ground: 'bg-sage', figure: disc('/img/writing/kmc-constructions/with-ananya.jpg', 'The KMC Constructions workshop', '50% 35%') },
  'hester-biosciences': { ground: 'bg-blush', figure: <NestedFigure /> },
  'dodla-dairy': { ground: 'bg-powder', figure: <NestedFigure /> },
  'hoovu-dashboard': { ground: 'bg-ochre', figure: <CoverFigure kind="tree" /> },
  'hoovu-ai-agents': { ground: 'bg-lilac', figure: <TriangleFigure caption="" /> },
  'ai-cmo': { ground: 'bg-blush', figure: <CoverFigure kind="snail" /> },
  throughline: { ground: 'bg-sage', figure: <SpiralFigure label="" /> },
  vanaja: { ground: 'bg-powder', figure: <CoverFigure kind="uw" /> }
};
const FALLBACK: Art[] = [
  { ground: 'bg-sage', figure: <TendrilFigure label="" /> },
  { ground: 'bg-lilac', figure: <CoverFigure kind="snail" /> },
  { ground: 'bg-ochre', figure: <CoverFigure kind="tree" /> },
  { ground: 'bg-blush', figure: <CoverFigure kind="uw" /> }
];

const isEngagement = (p: StripPost) => p.tags.some(t => t === 'case-study' || t === 'workshop' || t === 'advisory');

export function EngagementStrip({ posts }: { posts: StripPost[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 820), behavior: 'smooth' });
  };

  const engagements = posts.filter(isEngagement);
  const logs = posts.filter(p => !isEngagement(p));
  let fallback = 0;
  const artFor = (slug: string) => ART[slug] ?? FALLBACK[fallback++ % FALLBACK.length];

  return (
    <section className="bg-paper" aria-labelledby="engagements-label">
      <div className="pl-wrap flex flex-wrap items-end justify-between gap-4 pt-[72px] sm:pt-24">
        <PlateLabel>
          <span id="engagements-label">Plate III · Recent engagements</span>
        </PlateLabel>
        <div className="flex items-center gap-5">
          <a href="/writing" className="pl-link">
            All writing →
          </a>
          <div className="hidden gap-2 sm:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label="Scroll back" className="pl-btn-line h-11 w-11 justify-center p-0">
              ←
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Scroll forward" className="pl-btn-line h-11 w-11 justify-center p-0">
              →
            </button>
          </div>
        </div>
      </div>

      {/* The strip lines up with the page column on the left and runs to the
          edge of the screen on the right. */}
      <div
        ref={scroller}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-[72px] sm:pb-24"
        style={{
          paddingLeft: 'max(20px, calc((100vw - 1240px) / 2 + 32px))',
          paddingRight: 'max(20px, calc((100vw - 1240px) / 2 + 32px))',
          scrollPaddingLeft: 'max(20px, calc((100vw - 1240px) / 2 + 32px))'
        }}
      >
        {engagements.map(p =>
          p.slug === 'dodla-dairy' ? (
            <Card
              key={p.slug}
              href={`/writing/${p.slug}`}
              art={artFor(p.slug)}
              label="Dodla Dairy · 2-day leadership workshop"
              cta="Read the field notes →"
            >
              Two months of discovery, a 70-page demo intelligence dashboard built for their operation, then two days
              with the leadership team and department-by-department deep-dives. Every department left naming what it
              doesn&apos;t measure yet — and the dashboard was the excuse, not the point.
            </Card>
          ) : (
            <Card key={p.slug} href={`/writing/${p.slug}`} art={artFor(p.slug)} label="Field notes" title={p.title} cta="Read the field notes →">
              {p.dek}
            </Card>
          )
        )}

        {/* No write-up yet, so this plate is not a link. */}
        <Card art={{ ground: 'bg-lilac', figure: <AtomFigure /> }} label="Bliss Aerospace · build day">
          Twenty thousand parts and no single screen to plan them on. Six hours inside their factory, then a build day
          with their planning team on a Microsoft tenant they already owned. They walked out with a working scheduler,
          one person who could extend it, and a punch-list of what to build next. Zero new vendors, zero new contracts.
        </Card>

        {logs.map(p => (
          <Card key={p.slug} href={`/writing/${p.slug}`} art={artFor(p.slug)} label="Build log" title={p.title} cta="Read the build log →">
            {p.dek}
          </Card>
        ))}
      </div>
    </section>
  );
}

function Card({
  href,
  art,
  label,
  title,
  cta,
  children
}: {
  href?: string;
  art: Art;
  label: string;
  title?: string;
  cta?: string;
  children: ReactNode;
}) {
  const body = (
    <>
      <div className={`flex h-[220px] items-center justify-center p-6 sm:h-[260px] ${art.ground}`} aria-hidden>
        <div className="flex h-full w-full max-w-[300px] items-center justify-center">{art.figure}</div>
      </div>
      <PlateLabel className="mt-[18px]">{label}</PlateLabel>
      {title && <h3 className="mt-2 font-garamond text-[23px] leading-[1.2] group-hover:underline group-hover:underline-offset-4">{title}</h3>}
      <p className="pl-small mt-2 line-clamp-5">{children}</p>
      {cta && <span className="pl-link mt-auto self-start pt-4 group-hover:text-brick">{cta}</span>}
    </>
  );
  const cls = 'group flex w-[min(380px,82vw)] flex-none snap-start flex-col text-plum';
  return href ? (
    <a href={href} className={`${cls} no-underline`}>
      {body}
    </a>
  ) : (
    <article className={cls}>{body}</article>
  );
}
