'use client';

// The workshops front door at heyrhai.com/workshops — the page Rhea sends to
// anyone who asks "what does a session actually involve, and what does it
// cost." It's the web version of the intro note: who she is, what a session
// is, how dashboards are thought about, the three tiers, and the commercial
// fine print. The module library lives one level down at /workshops/modules.
//
// Presentation is Rhai Plates. The hero sets af Klint's Adulthood forms (white,
// black, lemon) on sage; the rest alternate the core grounds.

import Link from 'next/link';
import { CONTACT_EMAIL, SiteFooter, SiteHeader } from './SiteChrome';
import { FINE_PRINT, MODULE_COUNT, TIERS } from '@/lib/site/workshops';
import { AtomFigure, BLUSH, CREAM, DotRing, OCHRE, PLUM, POWDER, PhotoDiscs, PlateHead, PlateLabel, TierFigure } from './plates/Plates';

const DASHBOARD_STAGES = [
  { stage: 'Capture', body: 'What the company actually knows, in one place it can be read from.' },
  { stage: 'View', body: 'The screen most companies already have. Reporting on what happened.' },
  { stage: 'Analyse', body: 'Where most dashboards stop — slices, comparisons, a chart someone asked for.' },
  { stage: 'Insight', body: 'The layer that notices. Problems surfaced before anyone thinks to look.' },
  { stage: 'Action', body: 'The dashboard drafts the response. A report becomes an operator.' }
];

const LETTERS = 'abcdefgh';

// Each tier plate gets its own ground, and its disc is drawn in the other two.
const TIER_GROUNDS = ['bg-blush', 'bg-powder', 'bg-ochre'];
const TIER_FILLS: [string, string, string][] = [
  [CREAM, CREAM, CREAM],
  [CREAM, OCHRE, CREAM],
  [CREAM, POWDER, BLUSH]
];

export function WorkshopsPage() {
  return (
    <main className="plates min-h-screen bg-paper text-plum">
      <SiteHeader />

      {/* Hero — Adulthood forms on sage: white, lemon, one black form. */}
      <section className="bg-sage">
        <div className="pl-wrap flex flex-wrap items-center gap-14 pb-24 pt-20 sm:pt-[88px]">
          <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-6">
            <PlateLabel>Workshops · In person · Bangalore &amp; San Francisco</PlateLabel>
            <h1 className="pl-h1 text-[clamp(42px,6.4vw,68px)]">
              A workshop, <i>not a webinar.</i>
            </h1>
            <p className="pl-lead max-w-[580px]">
              A room, your team&apos;s own laptops, and a few hours where everyone builds something for their own work by
              the end of it. Nobody is sold software. The output is a thing that runs, and a team that knows why it runs.
            </p>
            <div className="mt-2 flex flex-wrap gap-3.5">
              <a href="#pricing" className="pl-btn">
                See the three formats
              </a>
              <Link href="/workshops/modules" className="pl-btn-line">
                The module library →
              </Link>
            </div>
          </div>
          <div className="relative aspect-square min-w-0 flex-[0_1_440px]" style={{ maxWidth: 'min(440px,100%)' }}>
            <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
              <ellipse cx="160" cy="180" rx="140" ry="168" fill="#fbf6f4" />
              <path d="M250 20 C392 34 404 166 300 180 C364 130 340 64 250 20Z" fill="#2e2a28" />
              <circle cx="318" cy="300" r="74" fill="#f4c846" />
              <circle cx="350" cy="66" r="26" fill="#a7beda" />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/site/hang-group-3.jpg"
              alt="A room of people building with AI"
              className="absolute left-[15%] top-[20%] aspect-square w-1/2 rounded-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Plate I · So far — one hundred circles, and the counts. */}
      <section className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-wrap items-center gap-14">
          <div className="flex flex-[0_1_320px] flex-col gap-4">
            <PlateLabel>Plate I · So far</PlateLabel>
            <div className="grid aspect-square w-[min(300px,100%)] grid-cols-10 gap-[6px]" aria-hidden>
              {Array.from({ length: 100 }, (_, i) => (
                <span key={i} className="rounded-full bg-plum" />
              ))}
            </div>
          </div>
          <div className="grid min-w-0 flex-[1_1_480px] grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-10 gap-y-8">
            {[
              ['100+', 'People trained since March, across corporate sessions and the free community.'],
              ['12', 'Companies — real estate, aerospace, manufacturing, F&B, healthcare, fintech.'],
              [String(MODULE_COUNT), 'Tested modules in the library. Every session is assembled from pieces that already work.'],
              ['1', 'Person running every engagement, start to finish. That’s the constraint and the point.']
            ].map(([n, body]) => (
              <div key={body} className="pl-rule pt-4">
                <p className="m-0 font-garamond text-[56px] leading-none">{n}</p>
                <p className="pl-small mt-2.5 sm:text-[18px]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plate II · In the room — photos from sessions, in discs. */}
      <section className="bg-paper">
        <div className="pl-wrap flex flex-col gap-10 pb-[72px] sm:pb-24">
          <PlateLabel>Plate II · In the room</PlateLabel>
          <PhotoDiscs
            photos={[
              { src: '/img/site/nightschool-hub.jpg', alt: 'The Night School group outside The Hub, holding certificates', caption: 'Night School at The Hub', position: '50% 70%' },
              { src: '/img/site/renaissance-soorya.jpg', alt: 'Rhea with Soorya in front of an "AI at Renaissance" slide', caption: 'AI at Renaissance, with Soorya', position: '50% 45%' },
              { src: '/img/site/hang-episode-seven.jpg', alt: 'Rhea laughing beside an "Episode Seven" slide', caption: 'Hang w AI, Episode Seven', position: '35% 50%' },
              { src: '/img/site/hang-room.jpg', alt: 'People building on laptops around a table at Hang w AI', caption: 'A Hang w AI session', position: '60% 70%' }
            ]}
          />
        </div>
      </section>

      {/* Plate III · Who runs it — powder. */}
      <section id="who" className="bg-powder">
        <div className="pl-wrap pl-sec flex flex-wrap items-center gap-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/site/nightschool-talk.jpg"
            alt="Rhea Karuturi teaching at Night School, The Hub"
            className="aspect-square w-[min(340px,100%)] flex-none rounded-full border-[1.2px] border-plum object-cover"
            style={{ objectPosition: '50% 30%' }}
          />
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <PlateHead label="Plate III · Who runs it">Rhea Karuturi.</PlateHead>
            <p className="pl-body">
              For the last seven years I&apos;ve been co-founder and CTO of Hoovu Fresh, a B2B puja-flower supply
              chain running across nine Indian cities. The AI that runs Hoovu became the operating system the
              business runs on day to day — so most of what I teach is what I&apos;ve already had to build and deploy
              myself, not theory.
            </p>
            <p className="pl-body">
              I studied at Stanford, where I did a B.S. in Science, Technology &amp; Society, and I&apos;ve been on
              Shark Tank India. My background is really in teaching — which is what Rhai is. Since March I&apos;ve run
              AI workshops that have trained over 100 people across 12 companies, plus{' '}
              <Link href="/hang-w-ai" className="underline underline-offset-4 hover:text-brick">
                Hang w AI
              </Link>
              , a free weekly hands-on community in Bangalore and Hyderabad where a dozen people get in a room and
              actually build something.
            </p>
            <p className="m-0 font-garamond text-[24px] italic leading-[1.3]">Every engagement runs through me directly.</p>
          </div>
        </div>
      </section>

      {/* Plate IV · The method — the atom square, a–d. */}
      <section className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-wrap items-center gap-14">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
            <PlateHead label="Plate IV · The method">
              Nothing here is written <i>for the first time.</i>
            </PlateHead>
            <ol className="m-0 flex list-none flex-col p-0">
              {[
                ['Tested modules', 'Each one run in front of a real room and revised after it.'],
                ['Assembled to the audience', 'A founder room and a finance team get different sessions.'],
                ['Customised to the company', 'Your workflows replace our examples.'],
                ['Built live', 'Everyone leaves having made a real thing, not heard about one.']
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-4 border-t-[1.2px] border-plum py-4 last:border-b-[1.2px]">
                  <i className="pl-letter flex-none text-[19px] leading-[1.5]">{LETTERS[i]}.</i>
                  <p className="pl-small sm:text-[18px]">
                    <span className="font-medium">{title}</span> — {body}
                  </p>
                </li>
              ))}
            </ol>
            <p className="pl-small sm:text-[18px]">
              The full library is public.{' '}
              <Link href="/workshops/modules" className="pl-link">
                Read all {MODULE_COUNT} modules →
              </Link>
            </p>
          </div>
          <div className="aspect-square min-w-0 flex-[0_1_360px]" style={{ maxWidth: 'min(360px,100%)' }}>
            <AtomFigure letters label="An atom square: the four parts of the method, a to d" />
          </div>
        </div>
      </section>

      {/* Plate V · Dashboards — plum, the split circle. */}
      <section id="dashboards" className="pl-on-dark bg-plum text-paper">
        <div className="pl-wrap pl-sec flex flex-wrap items-start gap-14">
          <div className="min-w-0 flex-[0_1_380px]" style={{ maxWidth: 'min(380px,100%)' }}>
            <svg viewBox="0 0 380 380" className="h-auto w-full" role="img" aria-label="A split circle: a report you read against an operator that works">
              <path d="M190 10 A180 180 0 0 0 190 370Z" fill={CREAM} />
              <path d="M190 10 A180 180 0 0 1 190 370Z" fill={POWDER} />
              <path d="M190 70 A120 120 0 0 1 190 310Z" fill={OCHRE} />
              <path d="M190 130 A60 60 0 0 1 190 250Z" fill={BLUSH} />
              <g stroke={PLUM} strokeWidth="1.2">
                <line x1="70" y1="150" x2="170" y2="150" />
                <line x1="70" y1="180" x2="170" y2="180" />
                <line x1="70" y1="210" x2="150" y2="210" />
                <line x1="70" y1="240" x2="130" y2="240" />
              </g>
            </svg>
          </div>
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5">
            <PlateHead label="Plate V · The part that's different">
              A report you read, <i>or an operator that works.</i>
            </PlateHead>
            <p className="pl-body">
              &ldquo;Dashboard&rdquo; is an overloaded word, so it&apos;s worth a minute. A traditional BI dashboard
              reports what happened. An intelligence dashboard reads everything you have, briefs every leader each
              morning, notices problems before they escalate, and drafts the response. Five stages — and most dashboards
              stop at stage three.
            </p>
            <ol className="m-0 flex list-none flex-col p-0">
              {DASHBOARD_STAGES.map((s, i) => (
                <li key={s.stage} className="flex gap-4 border-t border-paper/40 py-3 last:border-b">
                  <span className="pl-key w-[110px] flex-none">
                    <i>{LETTERS[i]}.</i> {s.stage}
                  </span>
                  <p className="pl-small text-[16px] sm:text-[17px]">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="pl-body">
              The harder half is getting it used. A dashboard is only as good as what people put into it, so we design it
              around one daily headache it solves for each person — that&apos;s the reason they actually open it — and
              their usage feeds the intelligence layer underneath. Deployment happens at the speed of trust, which is why
              we do this in person, on your systems, with a senior person in the room throughout.
            </p>
          </div>
        </div>
      </section>

      {/* Plate VI · What it costs — three plates, three grounds. */}
      <section id="pricing" className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-col gap-10">
          <PlateHead label="Plate VI · What it costs">
            Three formats. <i>Same terms for everyone.</i>
          </PlateHead>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
            {TIERS.map((tier, i) => (
              <article key={tier.id} className={`flex flex-col gap-4 p-7 sm:p-8 ${TIER_GROUNDS[i]}`}>
                <TierFigure tier={i as 0 | 1 | 2} size={88} fills={TIER_FILLS[i]} />
                <PlateLabel>{tier.name}</PlateLabel>
                <p className="m-0 font-garamond text-[46px] leading-none">{tier.price}</p>
                <p className="pl-key m-0">{tier.shape}</p>
                <p className="pl-small">{tier.blurb}</p>
                <ul className="m-0 flex list-disc flex-col gap-1.5 border-t-[1.2px] border-plum pl-5 pt-4 font-garamond text-[17px] leading-[1.45]">
                  {tier.includes.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plate VII · The finer print — lilac, lettered. */}
      <section className="bg-lilac">
        <div className="pl-wrap flex flex-col gap-8 py-[72px] sm:py-[88px]">
          <PlateLabel>Plate VII · The finer print</PlateLabel>
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-7">
            {FINE_PRINT.map((item, i) => (
              <div key={item.label} className="pl-rule flex flex-col gap-2 pt-4">
                <dt className="pl-letter text-[20px] leading-none">
                  {LETTERS[i]}. {item.label}
                </dt>
                <dd className="pl-small m-0">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Plate VIII · Next step — brick closes the page. */}
      <section className="pl-on-dark bg-brick text-paper">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-6 px-5 py-[88px] text-center sm:px-8 sm:py-[110px]">
          <DotRing size={96} />
          <PlateLabel>Plate VIII · Next step</PlateLabel>
          <h2 className="pl-h2 text-[clamp(36px,5vw,56px)]">
            Tell me <i>the room.</i>
          </h2>
          <p className="pl-lead max-w-[640px] text-[19px] sm:text-[20px]">
            Who&apos;s in it, what they do, and the one thing that would make the day worth their time. The session
            gets assembled from there.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Rhai%20workshop`} className="pl-btn-cream">
              {CONTACT_EMAIL}
            </a>
            <Link href="/workshops/modules" className="pl-btn-line-cream">
              Browse the modules ↓
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
