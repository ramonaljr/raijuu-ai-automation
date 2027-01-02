// Single source of truth for public prices. All amounts are whole Philippine pesos.
// Three packages carry a price. Everything else is quoted.

/** Starter rates for the first clients. Set `active` to false once the spots are taken. */
export const STARTER_OFFER = {
  active: true,
  spots: 5,
  label: 'First 5 clients',
  text: '30% off setup, in exchange for an honest review and permission to show the work. Monthly fees stay the same.',
};

export type Price = {
  id: string;
  name: string;
  /** One-time setup price. */
  price: number;
  /** One-time price while the starter offer runs. */
  starterPrice?: number;
};

export type Package = Price & {
  starterPrice: number;
  monthly: number;
  monthlyOptional?: boolean;
  /** What the monthly fee covers. */
  monthlyCovers: string;
  sub: string;
  featured?: boolean;
  features: readonly string[];
  cta: string;
};

export type QuoteService = { id: string; name: string; text: string };

export const PACKAGES: readonly Package[] = [
  {
    id: 'website',
    name: 'Website',
    price: 12000,
    starterPrice: 8400,
    monthly: 999,
    monthlyOptional: true,
    monthlyCovers: 'Care plan: hosting and SSL, backups and uptime checks, and 1 small change a month.',
    sub: 'A site that brings in inquiries',
    features: [
      'Up to 5 pages',
      'Inquiry form and Messenger button',
      'We edit your text',
      'Mobile layout and basic SEO',
      '2 revision rounds',
    ],
    cta: 'Start with a website',
  },
  {
    id: 'crm',
    name: 'Website plus CRM',
    price: 29999,
    starterPrice: 20999,
    monthly: 3999,
    monthlyCovers:
      'Website hosting, upkeep of your lead tracking and follow ups, fixes, and small edits. The CRM software is paid separately.',
    sub: 'Follow up every inquiry',
    featured: true,
    features: ['Everything in Website', 'Lead tracking for every inquiry', 'Automatic follow ups'],
    cta: 'Start with CRM',
  },
  {
    id: 'automate',
    name: 'Automate',
    price: 59999,
    starterPrice: 41999,
    monthly: 7999,
    monthlyCovers:
      'Everything in the Website plus CRM monthly fee, plus upkeep of the chatbot and online booking. The CRM software is paid separately.',
    sub: 'Answer and book customers automatically',
    features: [
      'Everything in Website plus CRM',
      'AI chatbot on your website and Messenger',
      'Up to 500 chats a month',
      'Online booking',
    ],
    cta: 'Start with Automate',
  },
];

export const CARE_NOTES = [
  'A small change takes up to 30 minutes.',
  'Pay the care plan yearly and get 2 months free.',
  'Website with no care plan? We host your site free for 30 days, then move it to your own hosting account. Later changes are ₱750 each.',
] as const;

export const QUOTE_SERVICES: readonly QuoteService[] = [
  { id: 'custom-website', name: 'Bigger or custom website', text: 'More pages, custom design and motion, or copywriting.' },
  { id: 'online-store', name: 'Online store', text: 'Products, a cart, GCash, Maya, and card payments, and order emails.' },
  { id: 'funnel', name: 'Sales funnel', text: 'One offer page, a qualifying form, and a booking calendar for your ads.' },
  { id: 'ads', name: 'Ads management', text: 'Meta or Google ads, set up and managed. Your ad spend is separate.' },
  { id: 'workflows', name: 'Custom workflows', text: 'Invoices, approvals, support, and other repeat work.' },
  { id: 'voice-agent', name: 'AI voice agent', text: 'Answers calls and books appointments.' },
  { id: 'monitoring', name: 'Workflow monitoring', text: 'Monitoring, fixes, and small changes for your workflows.' },
  {
    id: 'extras',
    name: 'Extras',
    text: 'SEO setup, online payments, Google Business Profile, domain and business email, more app connections, and rush delivery.',
  },
];

export const PRICING_NOTE =
  'Websites start at ₱12,000 setup. The Website care plan is optional at ₱999 a month. Every price is in Philippine pesos.';

export const PAYMENT_NOTE =
  'Pay 50% to start and 50% before launch. For ₱50,000 and up, it is 40%, 30%, and 30%. Domains, ad spend, call minutes, and software accounts, including the CRM, are billed at cost. Text messages are ₱1 each, prepaid.';

export function peso(amount: number): string {
  return `₱${amount.toLocaleString('en-US')}`;
}

/** What a client pays today: the starter price while the offer runs, otherwise the regular one. */
export function priceNow(item: Price, offerActive: boolean = STARTER_OFFER.active): number {
  return offerActive && item.starterPrice !== undefined ? item.starterPrice : item.price;
}

/** One line of plain text, for the llms files. */
export function describePrice(item: Package): string {
  const parts = [`${peso(item.price)} setup`];
  if (STARTER_OFFER.active) parts.push(`${peso(item.starterPrice)} for the first ${STARTER_OFFER.spots} clients`);
  parts.push(`${peso(item.monthly)} a month${item.monthlyOptional ? ' (optional)' : ''}`);
  return parts.join('; ');
}

/** Name shown on the booking form for a `?plan=` id. Unknown ids are ignored. */
export function getPlanName(id: string | undefined): string | undefined {
  return [...PACKAGES, ...QUOTE_SERVICES].find((p) => p.id === id)?.name;
}
