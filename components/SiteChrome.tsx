'use client';

// Shared public-site chrome for heyrhai.com — the marketing header and footer
// used by the homepage, the writing archive, and the careers pages, so every
// public surface carries the same nav, the same social links, and the same
// internal linking (which is also what makes the site legible to search and
// answer engines).

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { PlatesWordmark } from './plates/Plates';

export const INSTAGRAM_URL = 'https://www.instagram.com/heyrhai/';
export const PERSONAL_SITE = 'https://rheakaru.github.io';
export const SUBSTACK_URL = 'https://rheakaruturi.substack.com';
export const WHATSAPP_GROUP = 'https://chat.whatsapp.com/BSZLG7tXuZm85IaaaVj7fN';
export const CONTACT_EMAIL = 'rhea@heyrhai.com';

const NAV = [
  { href: '/#work', label: 'Work' },
  { href: '/workshops', label: 'Workshops' },
  { href: '/writing', label: 'Writing' },
  { href: '/hang-w-ai', label: 'Hang w AI' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/#contact', label: 'Contact' }
];

export function SiteHeader() {
  const { user } = useAuth();
  const pathname = usePathname();
  // Below `md` the nav links live behind a disclosure button, so the site
  // stays navigable on a phone.
  const [open, setOpen] = useState(false);
  const cta = { href: user ? '/leads' : '/#contact', label: user ? 'Dashboard →' : 'Start a conversation' };
  const isActive = (href: string) => {
    const path = href.split('#')[0];
    return path !== '/' && !!pathname?.startsWith(path);
  };

  return (
    <header className="plates relative border-b border-plum/20 bg-paper text-plum">
      <div className="pl-wrap flex min-h-[72px] items-center gap-4 py-3 lg:gap-8">
        <Link href="/" className="mr-auto no-underline" onClick={() => setOpen(false)} aria-label="Rhai, home">
          <PlatesWordmark size="lg" />
        </Link>

        <nav aria-label="Site" className="hidden flex-wrap items-center gap-x-6 gap-y-2 font-cormorant text-[17px] font-medium md:flex">
          {NAV.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b-[1.2px] pb-0.5 no-underline hover:text-brick ${
                isActive(item.href) ? 'border-plum' : 'border-transparent'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={cta.href} className="pl-btn hidden whitespace-nowrap sm:inline-flex">
          {cta.label}
        </Link>
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="site-mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
            {open ? (
              <path d="M5 5 L17 17 M17 5 L5 17" />
            ) : (
              <path d="M3 6 H19 M3 11 H19 M3 16 H19" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="site-mobile-nav" aria-label="Site" className="absolute inset-x-0 top-full z-40 border-b border-plum/20 bg-paper md:hidden">
          <ul className="pl-wrap py-2">
            {NAV.map(item => (
              <li key={item.href} className="border-b border-plum/15 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3.5 font-cormorant text-[19px] font-medium no-underline hover:text-brick ${
                    isActive(item.href) ? 'underline underline-offset-4' : ''
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="py-4 sm:hidden">
              <Link href={cta.href} onClick={() => setOpen(false)} className="pl-btn">
                {cta.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

const FOOTER_LINKS: { href: string; label: string }[] = [
  { href: '/#work', label: 'What we do' },
  { href: '/workshops', label: 'Workshops' },
  { href: '/workshops/modules', label: 'Module library' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/answers', label: 'Answers' },
  { href: '/instagram', label: 'Instagram posts' },
  { href: '/careers', label: 'Careers' },
  { href: '/hang-w-ai', label: 'Hang w AI' },
  { href: '/hire', label: 'Rhai Interviews' },
  { href: '/diagnosis', label: 'Diagnosis tool' },
  { href: '/talk', label: 'Talk to Rhai' },
  { href: '/privacy', label: 'Privacy' }
];

export function SiteFooter() {
  return (
    <footer className="plates pl-on-dark bg-plum text-paper">
      <div className="pl-wrap flex flex-col gap-9 pb-10 pt-16">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-sm flex-col gap-3">
            <PlatesWordmark onDark size="lg" />
            <p className="font-garamond text-[17px] italic leading-snug">
              An AI practice by{' '}
              <Link href="/about/rhea-karuturi" className="underline decoration-paper/50 underline-offset-4 hover:decoration-paper">
                Rhea Karuturi
              </Link>
              . Workshops and intelligence dashboards for Indian companies —
              Bangalore and San Francisco.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid min-w-0 flex-[1_1_480px] grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-x-10 gap-y-2.5 font-cormorant text-[17px] font-medium"
          >
            {FOOTER_LINKS.map(l => (
              <Link key={l.href} href={l.href} className="no-underline hover:underline hover:underline-offset-4">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 border-t border-paper/35 pt-5 font-cormorant text-[16px] font-medium">
          <p>© {new Date().getFullYear()} Rhai · Rhea Karuturi</p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 no-underline hover:underline"
              aria-label="Rhai on Instagram — @heyrhai"
            >
              <InstagramGlyph />
              @heyrhai
            </a>
            <a href={SUBSTACK_URL} target="_blank" rel="noreferrer" className="no-underline hover:underline">
              Substack
            </a>
            <a href={PERSONAL_SITE} target="_blank" rel="noreferrer" className="no-underline hover:underline">
              rheakaru.github.io
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="no-underline hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Inline Instagram mark — no icon dependency, inherits currentColor. */
export function InstagramGlyph({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
