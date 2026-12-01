'use client';

// A short clip in a disc: plays muted on a loop (like a moving photo), with a
// button to hear it. Respects reduced motion by starting paused on the poster.

import { useEffect, useRef, useState } from 'react';

export function VideoDisc({
  src,
  poster,
  label,
  position = '50% 50%',
  size = 'w-[min(340px,100%)]'
}: {
  src: string;
  poster: string;
  label: string;
  position?: string;
  size?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      v.currentTime = 0;
      v.play().then(() => setPlaying(true)).catch(() => undefined);
    }
  };

  return (
    <figure className={`relative m-0 aspect-square flex-none ${size}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="h-full w-full rounded-full border-[1.2px] border-plum object-cover"
        style={{ objectPosition: position }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? 'Play with sound' : 'Mute'}
        className="absolute bottom-[6%] right-[6%] flex h-12 w-12 items-center justify-center rounded-full border-[1.2px] border-plum bg-paper text-plum hover:bg-ochre"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
          <path d="M3 8 H6 L10 4 V16 L6 12 H3 Z" fill="currentColor" />
          {muted || !playing ? <path d="M13 7 L18 13 M18 7 L13 13" /> : <path d="M13 7 Q16 10 13 13 M15 5 Q20 10 15 15" />}
        </svg>
      </button>
    </figure>
  );
}
