'use client';

// The Rhai company homepage — public front door at heyrhai.com. Positions
// Rhai as an AI practice (not one person), leans on real proof (Hoovu +
// Bliss + Hang w AI), points at the free brand-ontology tool as top-of-
// funnel, and gives a quiet way to start a conversation.
//
// Presentation is Rhai Plates (components/plates, `.plates` in globals.css):
// every section is a plate on a flat ground — small-caps label, a figure
// drawn from the motifs, a lettered key, then the words. Brick opens and
// closes the page; plum carries the pull quote, pricing and footer.

import type { InstagramPost } from '@/lib/site/instagram';
import type { PublicTestimonial } from '@/lib/rhai/testimonials';
import { INSTAGRAM_URL, InstagramGlyph, PERSONAL_SITE, SiteFooter, SiteHeader } from './SiteChrome';
import { VoiceWall } from './VoiceWall';
import { FAQS } from '@/lib/site/faq';
import { MODULE_COUNT, TIERS } from '@/lib/site/workshops';
import {
  AtomFigure,
  CoverFigure,
  DotRing,
  Key,
  NestedFigure,
  PlateHead,
  PlateLabel,
  SpiralFigure,
  SwanFigure,
  TendrilFigure,
  TierFigure,
  TriangleFigure,
  VennFigure
} from './plates/Plates';

const MARKETING_TOOL = 'https://compai-marketing.web.app';
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

export function RhaiHome({
  instagram = [],
  testimonials
}: {
  instagram?: InstagramPost[];
  testimonials?: PublicTestimonial[];
}) {
  return (
    <main className="plates min-h-screen bg-paper text-plum">
      <SiteHeader />

      {/* Plate I · Hero — the Swan. Brick ground, cream words. */}
      <section className="pl-on-dark bg-brick text-paper">
        <div className="pl-wrap flex flex-wrap items-center gap-14 pb-24 pt-20 sm:pt-[88px]">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
            <PlateLabel>Plate I · Rhai · An AI practice</PlateLabel>
            <h1 className="pl-h1">
              AI that runs inside your business — <i>not next to it.</i>
            </h1>
            <p className="pl-lead max-w-[580px]">
              Two things we do. We teach your team to build with AI on your systems, in a day. And we build the
              intelligence dashboards those teams then run their business on. You own everything from minute one — no
              vendor, no lock-in, no waiting.
            </p>
            <div className="mt-2 flex flex-wrap gap-3.5">
              <a href="#contact" className="pl-btn-cream">
                Start a conversation
              </a>
              <a href="#tool" className="pl-btn-line-cream">
                Try a tool free ↓
              </a>
            </div>
          </div>
          <figure className="m-0 flex min-w-0 flex-[0_1_460px] flex-col items-center gap-4">
            <SwanFigure src="/img/writing/ignite-ai/agent.jpg" alt="Rhea Karuturi teaching at Ignite AI, Bengaluru" position="18% 30%" />
            <figcaption className="pl-key text-center">
              <i>a.</i> your team, in the room &nbsp;·&nbsp; <i>b.</i> your data, on your own accounts
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Plate II · What we do — two tracks, two grounds. */}
      <section id="work" className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-col gap-10">
          <PlateHead label="Plate II · What we do">
            Two tracks, <i>both hands-on.</i>
          </PlateHead>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-7">
            <article className="flex flex-col gap-5 bg-blush p-7 sm:p-9">
              <PlateLabel>01 · Workshops</PlateLabel>
              <VennFigure />
              <Key
                className="text-center"
                items={[
                  ['a', 'your people'],
                  ['b', 'your systems'],
                  ['c', 'the day you build together']
                ]}
              />
              <h3 className="pl-h3">Teach your team to build.</h3>
              <p className="pl-body">
                A discovery call to understand your operation, then a day building with your team on their machines. By
                the end you have three things: hands-on work against a real problem we scoped together, people on your
                team who know how to keep going, and a prioritised list of what to build next.
              </p>
              <p className="pl-small italic">
                One senior person present throughout — non-negotiable. Runs on your Google or Microsoft tenant, your
                API keys, your data. Nothing to migrate afterwards.
              </p>
            </article>
            <article className="flex flex-col gap-5 bg-sage p-7 sm:p-9">
              <PlateLabel>02 · Commissioned builds</PlateLabel>
              <TriangleFigure />
              <Key
                className="text-center"
                items={[
                  ['a', 'capture'],
                  ['b', 'view'],
                  ['c', 'analyse'],
                  ['d', 'insight'],
                  ['e', 'action']
                ]}
              />
              <h3 className="pl-h3">The dashboard is the company&apos;s interface to itself.</h3>
              <p className="pl-body">
                We build the intelligence layer your leadership runs the business on. Not BI. Something that reads
                everything you have, briefs every leader every morning, notices problems before they escalate, and
                drafts the response.
              </p>
              <p className="pl-small italic">
                Five stages: capture, view, analyse, insight, action. Most dashboards stop at stage three. Ours don&apos;t.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Pull quote — plum, the Rhai dot ring above. */}
      <section className="pl-on-dark bg-plum text-paper">
        <div className="pl-sec mx-auto flex max-w-[1000px] flex-col items-center gap-7 px-5 text-center sm:px-8">
          <DotRing size={64} />
          <blockquote className="m-0">
            <p className="m-0 font-garamond text-[clamp(28px,4.4vw,44px)] italic leading-[1.2]">
              &ldquo;AI doesn&apos;t augment your company. It reveals what your company actually is.&rdquo;
            </p>
          </blockquote>
          <p className="pl-key m-0">The line that anchored two days with a listed dairy major.</p>
        </div>
      </section>

      {/* Plate III · Recent engagements — two real engagements. */}
      <section className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-col gap-10">
          <PlateLabel>Plate III · Recent engagements</PlateLabel>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-7">
            <article className="flex flex-col gap-[18px]">
              <div className="flex h-[260px] items-center justify-center bg-powder p-6 sm:h-[320px]">
                <div className="h-full w-[min(320px,100%)]">
                  <NestedFigure />
                </div>
              </div>
              <PlateLabel>Dodla Dairy · 2-day leadership workshop</PlateLabel>
              <p className="pl-body">
                Two months of discovery, a 70-page demo intelligence dashboard built for their operation, then two
                days with the leadership team and department-by-department deep-dives. Every department left naming
                what it doesn&apos;t measure yet — and the dashboard was the excuse, not the point.
              </p>
              <a href="/writing/dodla-dairy" className="pl-link self-start">
                Read the field notes →
              </a>
            </article>
            <article className="flex flex-col gap-[18px]">
              <div className="flex h-[260px] items-center justify-center bg-lilac p-6 sm:h-[320px]">
                <div className="aspect-square h-full max-w-full">
                  <AtomFigure />
                </div>
              </div>
              <PlateLabel>Bliss Aerospace · build day</PlateLabel>
              <p className="pl-body">
                Twenty thousand parts and no single screen to plan them on. Six hours inside their factory, then a
                build day with their planning team on a Microsoft tenant they already owned. They walked out with a
                working scheduler, one person who could extend it, and a punch-list of what to build next. Zero new
                vendors, zero new contracts.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Counted — numbers inside discs, on ochre. */}
      <section className="bg-ochre">
        <div className="pl-wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-8 py-20">
          <Stat value={<>7 <span className="ml-1 text-[18px]">yrs</span></>} fill="bg-paper">
            Running the AI layer inside Hoovu Fresh — B2B puja-flower supply chain across 9 Indian cities.
          </Stat>
          <Stat value="350+" fill="bg-blush">
            Members in{' '}
            <a href="/hang-w-ai" className="underline underline-offset-4 hover:text-brick">
              Hang w AI
            </a>{' '}
            — the weekly hands-on community we run for operators and founders in Bangalore and Hyderabad.
          </Stat>
          <Stat value="12+" fill="bg-powder">
            Companies through our workshops so far — real estate, aerospace, manufacturing, F&amp;B, healthcare,
            fintech.
          </Stat>
        </div>
      </section>

      {/* Plate IV · Hang w AI — the community, on lilac. */}
      <section id="hang" className="bg-lilac">
        <div className="pl-wrap pl-sec flex flex-wrap items-center gap-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/site/hang-session.jpg"
            alt="A Hang w AI session in Bangalore"
            className="aspect-square w-[min(360px,100%)] flex-none rounded-full border-[1.2px] border-plum object-cover"
          />
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <PlateHead label="Plate IV · Community · Free · In person">
              We do this in public every week. <i>A room, twelve laptops, three hours.</i>
            </PlateHead>
            <p className="pl-body">
              <strong className="font-medium">Hang w AI</strong> is the free community version of the workshop. Every
              week or two, a dozen people get in a room in Bangalore or Hyderabad and actually build something with AI.
              It&apos;s where most of our work starts a conversation.
            </p>
            <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {[
                ['350+', 'Members in the intros group'],
                ['12+', 'Sessions run · capped at ~12 each'],
                ['2 cities', 'Bangalore + Hyderabad · more coming'],
                ['₹0', 'Always free · you pay for your own Claude']
              ].map(([n, body], i) => (
                <div key={n} className="pl-rule flex flex-col gap-1.5 pt-3">
                  <dt className="font-garamond text-[30px] leading-none">{n}</dt>
                  <dd className="pl-key m-0">
                    <i>{LETTERS[i]}.</i> {body}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3.5">
              <a href="/hang-w-ai" className="pl-btn">
                What Hang w AI is →
              </a>
              <a href="https://chat.whatsapp.com/BSZLG7tXuZm85IaaaVj7fN" target="_blank" rel="noreferrer" className="pl-btn-line">
                Join the WhatsApp group ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Voice testimonials — renders only if Rhea has approved any. */}
      <VoiceWall initial={testimonials} />

      {/* Instagram — the latest from @heyrhai. Renders only once connected. */}
      {instagram.length > 0 && (
        <section id="instagram" className="bg-paper">
          <div className="pl-wrap pl-sec flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <PlateHead label="Instagram · @heyrhai">
                Short answers, <i>as they come up.</i>
              </PlateHead>
              <a href="/instagram" className="pl-link">
                See all posts →
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {instagram.map(p => {
                const title = p.caption.trim().split('\n')[0];
                return (
                  <a key={p.id} href={p.permalink} target="_blank" rel="noreferrer" className="group block no-underline">
                    <div className="aspect-square overflow-hidden bg-blush">
                      {p.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.imageUrl}
                          alt={title || 'Instagram post from @heyrhai'}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    {title && <p className="pl-key mt-2 line-clamp-2 group-hover:underline">{title}</p>}
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Plate V · Try one, free — the giveaway, and the hiring tool. Blush. */}
      <section id="tool" className="bg-blush">
        <div className="pl-wrap pl-sec grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-7">
          <article className="flex flex-col gap-5 bg-paper p-7 sm:p-9">
            <PlateLabel>Plate V · Try one, free</PlateLabel>
            <h2 className="pl-h3">Build your brand ontology <i>in 15 minutes.</i></h2>
            <p className="pl-body">
              One of the things we build for clients is a <em>brand ontology</em> — a structured brain of who you are,
              who you sell to, and how you talk. It powers content, calendar, and campaigns for months. You can build
              yours here for free: paste your website, answer a handful of questions, walk away with a JSON file you
              can hand to any AI agent from tomorrow onwards.
            </p>
            <TendrilFigure label="Three steps along a tendril: onboarding, ontology and calendar, take it home" />
            <ol className="m-0 flex list-none flex-col gap-3 p-0">
              {[
                ['Onboarding', 'Paste your URL. Our AI CMO scrapes your site and interviews you about the brand.'],
                [
                  'Ontology + calendar',
                  'Personas, buckets, POV, style templates — all editable. Then a month of content, planned in two minutes.'
                ],
                ['Take it home', 'Export the JSON. Give it to Claude, ChatGPT, or your own team — every future prompt gets sharper.']
              ].map(([title, body], i) => (
                <li key={title} className="pl-key">
                  <i>{LETTERS[i]}.</i> <span className="font-semibold">{title}</span> — {body}
                </li>
              ))}
            </ol>
            <div className="mt-auto flex flex-col items-start gap-3 pt-2">
              <a href={MARKETING_TOOL} className="pl-btn">
                Build yours →
              </a>
              <p className="pl-key m-0">Sign in with Google. Yours to keep, whether we ever work together or not.</p>
            </div>
          </article>

          <article className="flex flex-col gap-5 bg-paper p-7 sm:p-9">
            <PlateLabel>A tool for hiring</PlateLabel>
            <h2 className="pl-h3">
              Rhai Interviews — <i>every applicant interviewed, ranked before you wake up.</i>
            </h2>
            <p className="pl-body">
              Upload a job description and Rhai designs a structured first-round interview with you — you edit every
              question. Share one link; every candidate gets a real, consistent interview any time of day, and you get
              transcripts summarised, scored, and ranked for fit. It&apos;s how we screen our own hires.
            </p>
            <div className="mt-auto flex flex-col items-start gap-3 pt-2">
              <div className="flex flex-wrap gap-3.5">
                <a href="/hire" className="pl-btn">
                  Try it — first job free →
                </a>
                <a href="/hire/how-it-works" className="pl-btn-line">
                  How it works
                </a>
              </div>
              <p className="pl-key m-0">Then ₹1,000 per role · pay only when applications flow.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Plate VI · How we work — the spiral route, a → b → c. */}
      <section className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-wrap items-center gap-14">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
            <PlateHead label="Plate VI · How we work">
              Days, <i>not months.</i>
            </PlateHead>
            <ol className="m-0 flex list-none flex-col gap-5 p-0">
              {[
                [
                  'Discovery call',
                  'Beforehand, a call to understand your operation and pick the real problem we’ll build against — so the day is customised to you and your team.'
                ],
                [
                  'The session',
                  'Six hours with your team, on your machines and accounts. A morning grounding in what’s possible, then a guided build. Whatever gets made that day stays with you.'
                ],
                ['After', 'You keep everything. We’re on WhatsApp for follow-ups, and there when you want to build the next one.']
              ].map(([title, body], i) => (
                <li key={title} className="pl-rule flex flex-col gap-1.5 pt-3">
                  <p className="pl-key m-0 text-[18px]">
                    <i>{LETTERS[i]}.</i> {title}
                  </p>
                  <p className="pl-small">{body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 max-w-[520px] flex-[1_1_380px]">
            <SpiralFigure label="A spiral path with three stops: discovery call, the session, after" />
          </div>
        </div>
      </section>

      {/* Plate VII · Pricing — three tiers from the shared source of truth. Plum. */}
      <section className="pl-on-dark bg-plum text-paper">
        <div className="pl-wrap pl-sec flex flex-col gap-10">
          <PlateLabel>Plate VII · Pricing</PlateLabel>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-6">
            {TIERS.map((tier, i) => (
              <article key={tier.id} className="flex flex-col gap-3.5 bg-paper p-7 text-plum sm:p-8">
                <TierFigure tier={i as 0 | 1 | 2} />
                <PlateLabel>{tier.name}</PlateLabel>
                <p className="m-0 font-garamond text-[44px] leading-none">{tier.price}</p>
                <p className="pl-key m-0">{tier.shape}</p>
                <p className="pl-small">{tier.blurb}</p>
              </article>
            ))}
          </div>
          <p className="pl-small max-w-[860px]">
            <span className="pl-label mr-2">Terms.</span> No retainers. An invoice for the discovery is shared before the
            session as an advance — 30% is the standard — and the balance is payable within 7 days of the workshop.
            Bangalore and San Francisco are home; anywhere else, travel and stay are covered by the company.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="/workshops" className="pl-btn-cream">
              The full workshop page →
            </a>
            <a href="/workshops/modules" className="pl-btn-line-cream">
              All {MODULE_COUNT} modules →
            </a>
          </div>
        </div>
      </section>

      {/* Plate VIII · The thesis — Rhea's manifesto, in her own voice. */}
      <section className="bg-paper">
        <div className="mx-auto flex max-w-[860px] flex-col items-center gap-7 px-5 py-[88px] text-center sm:px-8 sm:py-[110px]">
          <PlateLabel>Plate VIII · The thesis</PlateLabel>
          <blockquote className="m-0">
            <p className="m-0 font-garamond text-[clamp(26px,3.6vw,34px)] italic leading-[1.3]">
              &ldquo;The future is here — it&apos;s just unevenly distributed.&rdquo;
            </p>
            <cite className="pl-key mt-3 block not-italic">— William Gibson</cite>
          </blockquote>

          <div className="flex flex-col gap-5 text-left">
            <p className="pl-body text-[19px] sm:text-[20px]">
              I feel a little sheepish saying this — like a 21-year-old snake oil salesman fanning the flames of the AI
              hype bubble — but I can&apos;t quite stop, because I believe it&apos;s true. When I watch Fable spin out an
              app for me in a few hours that would have taken months to build a year ago, or take a Waymo across San
              Francisco while the people around me talk about putting data centres in space, I have to admit it: the
              future is here.
            </p>
            <p className="pl-body text-[19px] sm:text-[20px]">
              And when I look at the best Indian businesses — the ones that employ hundreds of people, touch millions of
              lives, are household names in their field — I also have to admit it isn&apos;t evenly distributed. They use
              Claude in a chat window as a slightly better search box, and still balk at building their own tools,
              preferring to wait months for a consultant&apos;s proposal.
            </p>
            <p className="pl-body text-[19px] sm:text-[20px]">
              My sense of what AI can actually deliver comes from Atul Gawande, who writes about medicine. He says the
              frontier is what captures our imagination — but most of what saves lives, what makes the largest impact, is
              the ordinary medicine we&apos;ve already solved. We know how to get most people the best outcomes; the gap
              is deployment. That&apos;s where you can have the largest effect on humanity.
            </p>
            <p className="pl-body text-[19px] sm:text-[20px]">
              Dario Amodei says deployment happens at the speed of trust — and as someone who studied trust for my
              honours thesis (in a technological space: the Aadhaar system), I couldn&apos;t agree more. Trust has always
              been my central value. At Hoovu we knew from day one that our customers&apos; trust was the one thing we
              could never gamble on — the most important asset we built.
            </p>
            <p className="pl-body text-[19px] sm:text-[20px]">
              That&apos;s at the heart of Rhai too. Trust is the reason you work with us; everything else is downstream of
              it. Trust is what lets us collaborate, play with this new technology, and discover the ways it can
              transform (sorry — I had to use one buzzword) your business.
            </p>
          </div>

          <p className="m-0 font-garamond text-[clamp(28px,4vw,40px)] leading-[1.15]">
            The future is here. <i>Let&apos;s get our hands dirty with it.</i>
          </p>
        </div>
      </section>

      {/* Plate IX · Who's behind Rhai — sage, Rhea in a disc. */}
      <section className="bg-sage">
        <div className="pl-wrap pl-sec flex flex-wrap items-center gap-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/writing/ignite-ai/agent.jpg"
            alt="Rhea Karuturi teaching"
            className="aspect-square w-[min(340px,100%)] flex-none rounded-full border-[1.2px] border-plum object-cover"
            style={{ objectPosition: '16% 40%' }}
          />
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <PlateHead label="Plate IX · Who's behind Rhai">The people you actually work with.</PlateHead>
            <p className="pl-body">
              Rhai is <strong className="font-medium">Rhea Karuturi&apos;s</strong> AI practice. Rhea has been CTO of
              Hoovu Fresh — a B2B puja-flower supply chain across 9 Indian cities — for seven years; the AI that runs it
              started as her weekend project. She studied at Stanford, teaches AI weekly in Bangalore through the{' '}
              <a href="/hang-w-ai" className="underline underline-offset-4 hover:text-brick">
                Hang w AI
              </a>{' '}
              community (~350 members), and has been on Shark Tank India. Every engagement she takes on runs through her
              directly — teaching, building, closing.
            </p>
            <div className="pl-rule flex flex-col gap-3 pt-4">
              <PlateLabel>More on Rhea</PlateLabel>
              <a href="/writing" className="pl-btn self-start">
                Read the build logs →
              </a>
              <p className="pl-small">
                Write-ups of everything we&apos;ve shipped — the Hoovu dashboard (an AI-run operating system for a
                flower supply chain), Vanaja (vernacular-voice HR), the AI CMO, and more. Also on{' '}
                <a href={PERSONAL_SITE} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brick">
                  rheakaru.github.io ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plate X · Writing — the build-log archive. */}
      <section id="writing" className="bg-paper">
        <div className="pl-wrap pl-sec flex flex-col gap-10">
          <PlateHead label="Plate X · Writing">
            Build logs, <i>not thought leadership.</i>
          </PlateHead>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6" aria-hidden>
            <div className="bg-ochre p-7">
              <CoverFigure kind="tree" />
            </div>
            <div className="bg-powder p-7">
              <CoverFigure kind="uw" />
            </div>
            <div className="bg-blush p-7">
              <CoverFigure kind="snail" />
            </div>
          </div>
          <p className="pl-body max-w-[760px]">
            Every write-up is something we actually built and shipped — including the parts that didn&apos;t work.
            An AI-run operating system for a flower supply chain across nine cities. Agents that live inside
            dashboards. A vernacular voice HR partner. A diagnosis tool that refuses to fake completeness.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="/writing" className="pl-btn">
              Read the write-ups →
            </a>
            <a href="/careers" className="pl-btn-line">
              We&apos;re hiring
            </a>
          </div>
        </div>
      </section>

      {/* Plate XI · Common questions — visible answers that mirror the FAQPage
          structured data on this route, lettered a–h. */}
      <section id="faq" className="bg-blush">
        <div className="pl-sec mx-auto flex max-w-[960px] flex-col gap-8 px-5 sm:px-8">
          <PlateHead label="Plate XI · Common questions">The things people ask first.</PlateHead>
          <div className="pl-rule flex flex-col">
            {FAQS.map((faq, i) => (
              <details key={faq.q} className="group border-b-[1.2px] border-plum py-[18px]" open={i === 0}>
                <summary className="flex items-baseline gap-4 font-garamond text-[21px] leading-[1.3] sm:text-[23px]">
                  <i className="pl-letter w-5 flex-none text-[19px]">{LETTERS[i]}.</i>
                  <span className="flex-1">{faq.q}</span>
                  <span className="flex-none font-cormorant text-[22px] leading-none transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="pl-small ml-9 mt-3 sm:text-[18px]">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="pl-small">
            More on workshops in Bangalore and San Francisco, teaching teams, marketing, real estate and AI security:{' '}
            <a href="/answers" className="pl-link">
              all answers →
            </a>
          </p>
        </div>
      </section>

      {/* Plate XII · Contact — brick closes the page. */}
      <section id="contact" className="pl-on-dark bg-brick text-paper">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-6 px-5 py-[88px] text-center sm:px-8 sm:py-[110px]">
          <DotRing size={96} />
          <PlateLabel>Plate XII · Contact</PlateLabel>
          <h2 className="pl-h2 text-[clamp(32px,4.8vw,52px)]">
            Have a short conversation with Rhai — <i>Rhea replies with something specific.</i>
          </h2>
          <p className="pl-lead max-w-[660px] text-[19px] sm:text-[20px]">
            Rhai is Rhea&apos;s AI cofounder. It takes about ten minutes to tell Rhai about you, your business, and
            what you&apos;re thinking about — by voice or text, whichever&apos;s easier. Rhea reads every conversation
            herself and gets back within a working day or two.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <a href="/talk" className="pl-btn-cream">
              Start a conversation with Rhai →
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="pl-btn-line-cream">
              <InstagramGlyph className="h-4 w-4" />
              Follow @heyrhai
            </a>
          </div>
          <p className="pl-small">
            or{' '}
            <a href={MARKETING_TOOL} className="pl-link">
              try the free tool first
            </a>
            .
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Stat({ value, fill, children }: { value: React.ReactNode; fill: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-5">
      <span
        className={`flex h-[120px] w-[120px] flex-none items-center justify-center rounded-full border border-plum font-garamond text-[40px] leading-none ${fill}`}
      >
        {value}
      </span>
      <p className="pl-small">{children}</p>
    </div>
  );
}
