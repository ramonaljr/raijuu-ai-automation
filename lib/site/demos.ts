// Single source of truth for Raijuu's live multi-zone industry sample websites.
// Copy rules: plain English, zero em-dashes or en-dashes.

import { SERVICE_PRICES, WEBSITES, peso, priceNow, type Price } from './pricing';

export type DemoCategoryId = 'all' | 'home-local' | 'health-beauty' | 'b2b-retail';

export type DemoTierId = 'premium' | 'basic' | 'funnel' | 'crm';

export type DemoTier = {
  id: DemoTierId;
  label: string;
  shortLabel: string;
  suffix: string;
  description: string;
};

export type SampleWebsite = {
  id: string;
  number: string;
  slug: string;
  industry: string;
  category: Exclude<DemoCategoryId, 'all'>;
  brand: string;
  summary: string;
  highlights: readonly [string, string, string];
  preview: string;
  previewAlt: string;
  accentHex: string;
};

export type BuildPackage = {
  number: string;
  price: string;
  tag: string;
  title: string;
  description: string;
  featured?: boolean;
};

export const DEMO_CATEGORIES: readonly {
  id: DemoCategoryId;
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'home-local', label: 'Home & Local' },
  { id: 'health-beauty', label: 'Health & Beauty' },
  { id: 'b2b-retail', label: 'B2B & Retail' },
];

export const DEMO_TIERS: readonly DemoTier[] = [
  {
    id: 'premium',
    label: 'Premium Website',
    shortLabel: 'Premium',
    suffix: '',
    description:
      'Custom editorial layout, rich motion, and multi-section conversion flow tailored to the brand.',
  },
  {
    id: 'basic',
    label: 'Basic Website',
    shortLabel: 'Basic',
    suffix: '/basic',
    description:
      'Fast, clean starter website with clear services, trust proof, and an inquiry form.',
  },
  {
    id: 'funnel',
    label: 'Funnel + CRM',
    shortLabel: 'Funnel + CRM',
    suffix: '/funnel',
    description:
      'Focused campaign landing page wired to a lead qualification form and a CRM pipeline.',
  },
  {
    id: 'crm',
    label: 'CRM Dashboard',
    shortLabel: 'CRM View',
    suffix: '/funnel?view=crm',
    description:
      'Live interactive pipeline, contact records, and automated follow-up dashboard preview.',
  },
];

/** Best client industries first, the same order as Ramon's portfolio. Cards print `number`, so renumber when reordering. */
export const SAMPLE_WEBSITES: readonly SampleWebsite[] = [
  {
    id: 'solar',
    number: '01',
    slug: '/solar-demo',
    industry: 'Home & Solar',
    category: 'home-local',
    brand: 'Solvale Solar',
    summary:
      'Residential solar installer site pairing savings education, local trust proof, and an instant quote funnel.',
    highlights: ['Savings Estimator', 'Quote Funnel', 'Lead Pipeline'],
    preview: '/media/demos/solar.webp',
    previewAlt: 'Live preview of the Solvale Solar sample website',
    accentHex: '#d97706',
  },
  {
    id: 'dental',
    number: '02',
    slug: '/dental-demo',
    industry: 'Dental Clinic',
    category: 'health-beauty',
    brand: 'Vela Dental Studio',
    summary:
      'Modern dental practice site focused on effortless patient booking, clear treatments, and follow-up.',
    highlights: ['Bookings', 'Treatments', 'SMS Reminders'],
    preview: '/media/demos/dental.webp',
    previewAlt: 'Live preview of the Vela Dental Studio sample website',
    accentHex: '#0f766e',
  },
  {
    id: 'real-estate',
    number: '03',
    slug: '/real-estate-demo',
    industry: 'Real Estate',
    category: 'home-local',
    brand: 'Fugari Realty',
    summary:
      'Real estate site with searchable homes, measured floor plans, viewing requests, and a home value form.',
    highlights: ['Home Search', 'Floor Plans', 'Viewing Requests'],
    preview: '/media/demos/real-estate.webp',
    previewAlt: 'Live preview of the Fugari Realty sample website',
    accentHex: '#7d6242',
  },
  {
    id: 'accounting',
    number: '04',
    slug: '/accounting-demo',
    industry: 'Professional Services',
    category: 'b2b-retail',
    brand: 'Aldergate Advisory',
    summary:
      'Tax and advisory firm website with clear client intake and pipeline tracking. Also suits law firms and consultants.',
    highlights: ['Client Intake', 'Advisory Proof', 'CRM Tracker'],
    preview: '/media/demos/accounting.webp',
    previewAlt: 'Live preview of the Aldergate Advisory sample website',
    accentHex: '#1e3a5f',
  },
  {
    id: 'medspa',
    number: '05',
    slug: '/medspa-demo',
    industry: 'MedSpa & Aesthetics',
    category: 'health-beauty',
    brand: 'Solene Aesthetics',
    summary:
      'Editorial medspa experience with treatment showcases, consultation booking, and ad-ready lead capture.',
    highlights: ['Treatments', 'Consult Funnel', 'Lead Scoring'],
    preview: '/media/demos/medspa.webp',
    previewAlt: 'Live preview of the Solene Aesthetics sample website',
    accentHex: '#9d6b53',
  },
  {
    id: 'hotel',
    number: '06',
    slug: '/hotel-demo',
    industry: 'Hotel & Resort',
    category: 'home-local',
    brand: 'Saltmere',
    summary:
      'Island hotel site with rooms, dining, spa, and offers, plus a direct booking form that quotes the stay.',
    highlights: ['Direct Booking', 'Rooms & Offers', 'Guest Requests'],
    preview: '/media/demos/hotel.webp',
    previewAlt: 'Live preview of the Saltmere sample website',
    accentHex: '#f2734f',
  },
  {
    id: 'restaurant',
    number: '07',
    slug: '/restaurant-demo',
    industry: 'Restaurant',
    category: 'home-local',
    brand: 'Cendrelle',
    summary:
      'Restaurant site for three locations with a full menu, table booking, private dining, and gift cards.',
    highlights: ['Table Booking', 'Private Dining', 'Gift Cards'],
    preview: '/media/demos/restaurant.webp',
    previewAlt: 'Live preview of the Cendrelle sample website',
    accentHex: '#7f1d2d',
  },
  {
    id: 'salon',
    number: '08',
    slug: '/salon-demo',
    industry: 'Hair Salon & Studio',
    category: 'health-beauty',
    brand: 'Marlowe Studio',
    summary:
      'Boutique salon site featuring stylist highlights, clean service pricing, and repeat rebooking flows.',
    highlights: ['Stylist Roster', 'Quick Rebook', 'Review Nudges'],
    preview: '/media/demos/salon.webp',
    previewAlt: 'Live preview of the Marlowe Studio sample website',
    accentHex: '#5b4b8a',
  },
  {
    id: 'retail',
    number: '09',
    slug: '/retail-demo',
    industry: 'Boutique Retail',
    category: 'b2b-retail',
    brand: 'Kaeva Atelier',
    summary:
      'Curated retail storefront combining lookbook storytelling, product inquiries, and VIP waitlist capture.',
    highlights: ['Lookbook Grid', 'VIP Waitlist', 'Order Alerts'],
    preview: '/media/demos/retail.webp',
    previewAlt: 'Live preview of the Kaeva Atelier sample website',
    accentHex: '#3f3f46',
  },
  {
    id: 'cafe',
    number: '10',
    slug: '/cafe-demo',
    industry: 'Cafe & Coworking',
    category: 'home-local',
    brand: 'Hearth & Desk',
    summary:
      'Neighborhood cafe and workspace site with daily menu highlights, desk pass booking, and local SEO.',
    highlights: ['Menu & Passes', 'Space Booking', 'Local Capture'],
    preview: '/media/demos/cafe.webp',
    previewAlt: 'Live preview of the Hearth & Desk sample website',
    accentHex: '#7c4a2d',
  },
];

const setupPrice = (items: readonly Price[], id: string) => {
  const item = items.find((p) => p.id === id);
  if (!item) throw new Error(`Unknown price: ${id}`);
  return peso(priceNow(item));
};
const websitePrice = (id: string) => setupPrice(WEBSITES, id);
const servicePrice = (id: string) => setupPrice(SERVICE_PRICES, id);

export const BUILD_PACKAGES: readonly BuildPackage[] = [
  {
    number: '01',
    price: websitePrice('basic'),
    tag: 'Starter layer',
    title: 'Basic Website',
    description:
      'A fast, clean mobile-first site with clear service sections, trust proof, and an inquiry form.',
  },
  {
    number: '02',
    price: websitePrice('premium'),
    tag: 'Flagship layer',
    title: 'Premium Website',
    description:
      'Custom editorial design, rich motion, technical SEO, schema markup, and full conversion flow.',
    featured: true,
  },
  {
    number: '03',
    price: `${servicePrice('funnel-crm')} setup`,
    tag: 'Growth add-on',
    title: 'Add-on: Funnel & CRM',
    description:
      'Single-offer landing pages, qualification forms, booking calendars, and a CRM pipeline.',
  },
  {
    number: '04',
    price: `From ${servicePrice('workflow-simple')}`,
    tag: 'Ops add-on',
    title: 'Add-on: AI Automation',
    description:
      'Instant follow-up, missed-call text back, and workflows in n8n, Zapier, or Make.',
  },
];

export function getDemoTier(id: DemoTierId): DemoTier {
  return DEMO_TIERS.find((tier) => tier.id === id) ?? DEMO_TIERS[0];
}

/** Screenshot of one tier. The file next to `preview` is named after the tier, e.g. solar-crm.webp. */
export function getDemoPreview(site: SampleWebsite, tier: DemoTier) {
  if (tier.id === 'premium') return { src: site.preview, alt: site.previewAlt };
  return {
    src: site.preview.replace('.webp', `-${tier.id}.webp`),
    alt: `${site.brand} ${tier.label} live preview`,
  };
}

/**
 * The scroll-through of a demo. Only the Premium site has one, so the other tiers
 * keep their picture. Made by the portfolio repo's scripts/record-demo-scrolls.mjs
 * and scripts/capture-demo-scrolls.mjs.
 */
export function getDemoMotion(site: SampleWebsite, tier: DemoTier) {
  if (tier.id !== 'premium') return undefined;
  return { clip: `/media/demos/clips/${site.id}.mp4`, page: `/media/demos/scroll/${site.id}.webp` };
}

export type DemoRef = { id: string; tier?: DemoTierId };

/** Name and address of one live demo, for links outside the gallery. */
export function getDemoLink({ id, tier = 'premium' }: DemoRef) {
  const site = SAMPLE_WEBSITES.find((item) => item.id === id);
  if (!site) throw new Error(`Unknown demo: ${id}`);
  return { brand: site.brand, industry: site.industry, href: `${site.slug}${getDemoTier(tier).suffix}` };
}
