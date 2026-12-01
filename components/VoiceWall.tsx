'use client';

// The interactive voice testimonials on heyrhai.com. Renders only the ones
// Rhea has approved. Each is a card you play — animated bars while it speaks,
// the transcript as a quote underneath. Renders nothing if there are none, so
// it can sit on the homepage unconditionally.

import { useEffect, useRef, useState } from 'react';
import type { PublicTestimonial } from '@/lib/rhai/testimonials';
import { PlayGlyph } from './plates/Plates';

export function VoiceWall({ initial }: { initial?: PublicTestimonial[] }) {
  // `initial` comes from the server render, so the transcripts are in the page
  // HTML for crawlers and AI agents; the fetch below is only a fallback.
  const [items, setItems] = useState<PublicTestimonial[] | null>(initial ?? null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (initial) return;
    fetch('/api/testimonial')
      .then(r => (r.ok ? r.json() : { testimonials: [] }))
      .then((d: { testimonials: PublicTestimonial[] }) => setItems(d.testimonials))
      .catch(() => setItems([]));
  }, [initial]);

  const toggle = (t: PublicTestimonial) => {
    const el = audioRef.current;
    if (!el) return;
    if (playing === t.id) {
      el.pause();
      setPlaying(null);
      return;
    }
    setFailed(null);
    // iOS Safari will not start a new source unless the element is reloaded,
    // and it only honours play() inside the user gesture that triggered it —
    // so pause, swap, load and play synchronously here. Anything awaited
    // before play() loses the gesture and the promise rejects.
    el.pause();
    el.src = t.audioUrl;
    el.load();
    const started = el.play();
    // Older WebKit returns undefined rather than a promise.
    if (started && typeof started.then === 'function') {
      started.then(() => setPlaying(t.id)).catch(() => {
        setPlaying(null);
        setFailed(t.id);
      });
    } else {
      setPlaying(t.id);
    }
  };

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onEnd = () => setPlaying(null);
    // A silent pause (headphones out, a call, the OS interrupting) would
    // otherwise leave the card stuck showing as playing.
    const onPause = () => setPlaying(p => (el.ended || el.paused ? null : p));
    const onError = () => setPlaying(null);
    el.addEventListener('ended', onEnd);
    el.addEventListener('pause', onPause);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('ended', onEnd);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('error', onError);
    };
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <section className="bg-paper">
      <div className="pl-wrap pl-sec relative flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <p className="pl-label m-0">In their own voice</p>
          <h2 className="pl-h2">
            What people say <i>after a session.</i>
          </h2>
          <p className="pl-body max-w-[640px]">Real voices from the room — tap to listen, or read what they said.</p>
        </div>

        {/* Not `hidden`: a display:none media element is not reliably playable
            on iOS, so it stays in the render tree but out of sight. */}
        <audio
          ref={audioRef}
          preload="none"
          playsInline
          className="pointer-events-none absolute h-px w-px opacity-0"
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-6 gap-y-10">
          {items.map((t, i) => {
            const on = playing === t.id;
            return (
              <article key={t.id} className="pl-rule flex flex-col gap-3 pt-[18px]">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => toggle(t)}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[1.2px] transition-colors"
                    style={{ background: DISC_FILLS[i % DISC_FILLS.length], borderColor: on ? '#3a2a3f' : 'transparent' }}
                    aria-label={on ? `Pause ${t.name}` : `Play ${t.name}`}
                  >
                    <PlayGlyph playing={on} />
                  </button>
                  <Bars active={on} />
                </div>
                <div>
                  <p className="m-0 font-garamond text-[20px] font-medium leading-tight">{t.name}</p>
                  {t.role && <p className="pl-key m-0">{t.role}</p>}
                </div>
                {failed === t.id && (
                  <p className="pl-small m-0 text-brick">
                    Couldn&apos;t play that one here —{' '}
                    <a href={t.audioUrl} target="_blank" rel="noreferrer" className="underline">
                      open the audio
                    </a>
                    .
                  </p>
                )}
                {t.transcript && (
                  <blockquote className="m-0 font-garamond text-[17px] italic leading-[1.45]">&ldquo;{t.transcript}&rdquo;</blockquote>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Five grounds for the five play discs, from the Plates palette.
const DISC_FILLS = ['#ebb8b5', '#dfa33a', '#8fb0d3', '#9fb08a', '#c8b3d6'];

function Bars({ active }: { active: boolean }) {
  return (
    <div className="flex h-8 items-end gap-[3px]" aria-hidden>
      {[0, 1, 2, 3, 4].map(i => (
        <span
          key={i}
          className={`w-[3px] ${active ? 'bg-plum' : 'bg-plum/25'}`}
          style={
            active
              ? { height: '100%', animation: `vw-bar 0.9s ease-in-out ${i * 0.12}s infinite alternate` }
              : { height: '30%' }
          }
        />
      ))}
      <style>{`@keyframes vw-bar { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }`}</style>
    </div>
  );
}
