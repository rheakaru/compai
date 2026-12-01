import type { Metadata } from 'next';
import { TIERS } from '@/lib/site/workshops';
import { RhaiHome } from '@/components/RhaiHome';
import { FAQS } from '@/lib/site/faq';
import { getInstagramPosts } from '@/lib/site/instagram';
import { listPublicTestimonials } from '@/lib/rhai/testimonials-server';
import { allPosts } from '@/lib/writing/posts';

export const dynamic = 'force-dynamic';

const SITE = 'https://heyrhai.com';

export const metadata: Metadata = {
  title: 'Rhai — AI workshops and intelligence dashboards for Indian companies',
  description:
    'Rhai is an AI practice in Bangalore. We teach your team to build with AI in a day, and we build the intelligence dashboards they run the business on. You own everything from minute one.',
  alternates: { canonical: '/' }
};

export default async function HomePage() {
  const [instagram, testimonials] = await Promise.all([
    getInstagramPosts(6),
    listPublicTestimonials().catch(() => [])
  ]);
  // Organization + service + FAQ structured data. `sameAs` is how search and
  // answer engines tie heyrhai.com to the Instagram account and Rhea's other
  // profiles into one entity.
  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE}/#organization`,
    name: 'Rhai',
    alternateName: 'Rhai — AI practice',
    url: SITE,
    description:
      'AI consulting practice in Bangalore. Hands-on AI workshops and custom intelligence dashboards for Indian companies.',
    email: 'rhea@heyrhai.com',
    // What people said after a session — the same transcripts shown on the page.
    review: testimonials
      .filter(t => t.transcript)
      .map(t => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: t.name, ...(t.role ? { description: t.role } : {}) },
        reviewBody: t.transcript
      })),
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'City', name: 'San Francisco' }
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
    sameAs: [
      'https://www.instagram.com/heyrhai/',
      'https://rheakaru.github.io',
      'https://rheakaruturi.substack.com'
    ],
    founder: {
      '@type': 'Person',
      name: 'Rhea Karuturi',
      jobTitle: 'Founder',
      '@id': `${SITE}/about/rhea-karuturi#person`,
      url: `${SITE}/about/rhea-karuturi`,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Stanford University' },
      sameAs: ['https://www.instagram.com/heyrhai/', 'https://rheakaruturi.substack.com']
    },
    knowsAbout: [
      'AI consulting',
      'AI workshops',
      'Intelligence dashboards',
      'AI agents',
      'AI deployment',
      'Large language models'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Rhai services',
      // Generated from the single source of truth in lib/site/workshops.ts, so
      // the structured data can never drift from the prices on the page.
      itemListElement: [
        ...TIERS.map(t => ({
          '@type': 'Offer',
          name: t.name,
          description: t.blurb,
          priceCurrency: 'INR',
          price: t.priceInr,
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'INR',
            price: t.priceInr,
            valueAddedTaxIncluded: false
          },
          itemOffered: { '@type': 'Service', name: t.name, serviceType: 'AI workshop' },
          url: `${SITE}/workshops#pricing`
        })),
        {
          '@type': 'Offer',
          name: 'Commissioned intelligence dashboard',
          description:
            'A custom intelligence layer that reads your data, briefs each leader daily, and drafts the response.',
          itemOffered: { '@type': 'Service', name: 'Intelligence dashboard build', serviceType: 'Software development' }
        }
      ]
    }
  };

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE,
    name: 'Rhai',
    publisher: { '@id': `${SITE}/#organization` },
    inLanguage: 'en-IN'
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationLd, websiteLd, faqLd]) }}
      />
      <RhaiHome
        instagram={instagram}
        testimonials={testimonials}
        posts={allPosts().map(({ slug, title, dek, tags }) => ({ slug, title, dek, tags }))}
      />
    </>
  );
}
