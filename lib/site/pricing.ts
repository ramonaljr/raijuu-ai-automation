// Single source of truth for public prices. All amounts are whole Philippine pesos.
// Reasoning and market research: docs/plans/2026-12-23-pricing-proposal.md

/** Starter rates for the first clients. Set `active` to false once the spots are taken. */
export const STARTER_OFFER = {
  active: true,
  spots: 5,
  label: 'First 5 clients',
  text: '30% off setup, in exchange for an honest review and permission to show the work. Monthly fees and the Basic Website stay the same.',
};

export type Price = {
  id: string;
  name: string;
  /** One-time price. */
  price: number;
  /** One-time price while the starter offer runs. */
  starterPrice?: number;
  /** Shown as "from": the final price depends on scope. */
  from?: boolean;
};

export type WebsitePackage = Price & {
  sub: string;
  featured?: boolean;
  features: readonly string[];
  cta: string;
};

export type ServicePrice = Price & {
  text: string;
  monthly?: number;
  monthlyNote?: string;
};

export type MonthlyPlan = { id: string; name: string; monthly: number; features: readonly string[] };

export type Bundle = Price & {
  monthly: number;
  monthlyOptional?: boolean;
  text: string;
  includes: readonly string[];
  setupParts: readonly string[];
  monthlyParts: readonly string[];
};

export const WEBSITES: readonly WebsitePackage[] = [
  {
    id: 'basic',
    name: 'Basic Website',
    price: 4999,
    sub: 'One page, ready to share',
    features: [
      'One page, up to 5 sections',
      'Built on one of our designs',
      'Inquiry form, call and Messenger buttons',
      'Mobile layout and basic SEO',
      'You supply the text and photos',
      '1 revision round',
    ],
    cta: 'Start with Basic',
  },
  {
    id: 'business',
    name: 'Business Website',
    price: 14999,
    starterPrice: 10499,
    sub: 'A full site for your services',
    featured: true,
    features: [
      'Up to 5 pages',
      'We edit your text',
      'Google Business Profile setup',
      'Visitor analytics',
      'Mobile layout and SEO basics',
      '2 revision rounds',
    ],
    cta: 'Start with Business',
  },
  {
    id: 'premium',
    name: 'Premium Website',
    price: 34999,
    starterPrice: 24499,
    sub: 'Custom design, written for you',
    features: [
      'Up to 8 pages',
      'Custom design and motion',
      'We write the copy',
      'Online booking',
      'Full technical SEO and schema',
      '3 revision rounds',
    ],
    cta: 'Start with Premium',
  },
];

export const CARE_PLANS: readonly MonthlyPlan[] = [
  {
    id: 'care',
    name: 'Care',
    monthly: 999,
    features: ['Hosting and SSL', 'Backups and uptime checks', '1 small change a month'],
  },
  {
    id: 'care-plus',
    name: 'Care Plus',
    monthly: 1999,
    features: ['Everything in Care', '4 small changes a month', 'Monthly report'],
  },
  {
    id: 'care-pro',
    name: 'Care Pro',
    monthly: 3999,
    features: ['Everything in Care Plus', '10 small changes a month', 'Priority replies'],
  },
];

export const CARE_NOTES = [
  'A small change takes up to 30 minutes.',
  'Pay yearly and get 2 months free.',
  'No plan? We host your site free for 30 days, then move it to your own hosting account. Later changes are ₱750 each.',
] as const;

export const MONITORING_PLANS: readonly MonthlyPlan[] = [
  {
    id: 'monitoring-3',
    name: 'Up to 3 workflows',
    monthly: 2499,
    features: ['Monitoring, fixes, and small changes'],
  },
  {
    id: 'monitoring-10',
    name: 'Up to 10 workflows',
    monthly: 5999,
    features: ['Monitoring, fixes, and small changes'],
  },
];

export const SERVICE_PRICES: readonly ServicePrice[] = [
  {
    id: 'funnel-crm',
    name: 'Funnel + CRM',
    text: 'One offer page, a qualifying form, a booking calendar, a lead pipeline, and reminders.',
    price: 14999,
    starterPrice: 10499,
    monthly: 5999,
  },
  {
    id: 'chatbot',
    name: 'AI chatbot',
    text: 'Answers on your website and Messenger from information you approve. Up to 500 chats a month.',
    price: 9999,
    starterPrice: 6999,
    monthly: 2999,
  },
  {
    id: 'ads',
    name: 'Ads management',
    text: 'Meta or Google ads, set up and managed. Your ad spend is separate.',
    price: 4999,
    starterPrice: 3499,
    monthly: 7999,
    monthlyNote: 'or 15% of ad spend, if higher',
  },
  {
    id: 'workflow-simple',
    name: 'Simple workflow',
    text: 'One trigger and up to 3 apps, with no AI step.',
    price: 7999,
    starterPrice: 5599,
  },
  {
    id: 'workflow-standard',
    name: 'Standard workflow',
    text: 'Different paths, an AI step, approvals, and error alerts.',
    price: 19999,
    starterPrice: 13999,
  },
  {
    id: 'workflow-advanced',
    name: 'Advanced system',
    text: 'Several linked workflows, such as invoice checks or customer support.',
    price: 44999,
    starterPrice: 31499,
    from: true,
  },
  {
    id: 'voice-agent',
    name: 'AI voice agent',
    text: 'Answers calls and books appointments.',
    price: 34999,
    starterPrice: 24499,
    from: true,
    monthly: 6999,
    monthlyNote: 'plus call minutes at cost',
  },
  {
    id: 'online-store',
    name: 'Online store',
    text: 'Up to 30 products, a cart, GCash, Maya, and card payments, and order emails.',
    price: 39999,
    starterPrice: 27999,
    from: true,
  },
];

export const BUNDLES: readonly Bundle[] = [
  {
    id: 'launch',
    name: 'Launch',
    text: 'Get online.',
    price: 4999,
    monthly: 999,
    monthlyOptional: true,
    includes: ['Basic Website', 'Care, if you want it'],
    setupParts: ['basic'],
    monthlyParts: ['care'],
  },
  {
    id: 'grow',
    name: 'Grow',
    text: 'Catch and follow up every lead.',
    price: 34999,
    starterPrice: 27999,
    monthly: 9499,
    includes: ['Business Website', 'Funnel + CRM', 'AI chatbot', 'Care Plus'],
    setupParts: ['business', 'funnel-crm', 'chatbot'],
    monthlyParts: ['care-plus', 'funnel-crm', 'chatbot'],
  },
  {
    id: 'automate',
    name: 'Automate',
    text: 'Hand over the repeat work too.',
    price: 84999,
    starterPrice: 69999,
    monthly: 12999,
    includes: [
      'Premium Website',
      'Funnel + CRM',
      'AI chatbot',
      '2 Standard workflows',
      'Care Pro',
      'Monitoring for up to 3 workflows',
    ],
    setupParts: ['premium', 'funnel-crm', 'chatbot', 'workflow-standard', 'workflow-standard'],
    monthlyParts: ['care-pro', 'funnel-crm', 'chatbot', 'monitoring-3'],
  },
];

export const ADDONS: readonly { title: string; price: string }[] = [
  { title: 'Extra page', price: '₱1,500' },
  { title: 'Copywriting, per page', price: '₱1,000' },
  { title: 'Online booking', price: '₱4,999' },
  { title: 'Online payments', price: '₱7,999' },
  { title: 'SEO setup', price: '₱5,999' },
  { title: 'Google Business Profile setup', price: '₱2,499' },
  { title: 'Domain and business email setup', price: '₱1,499' },
  { title: 'Extra app connection', price: '₱4,999' },
  { title: 'Text messages', price: '₱1 each, prepaid' },
  { title: 'Rush delivery', price: '+30%' },
];

export const PRICING_NOTE =
  'Websites start at ₱4,999, paid once. Monthly maintenance is optional and starts at ₱999. Every price is in Philippine pesos.';

export const PAYMENT_NOTE =
  'Pay 50% to start and 50% before launch. For ₱50,000 and up, it is 40%, 30%, and 30%. Domains, ad spend, call minutes, and software accounts are billed at cost.';

export function peso(amount: number): string {
  return `₱${amount.toLocaleString('en-US')}`;
}

/** What a client pays today: the starter price while the offer runs, otherwise the regular one. */
export function priceNow(item: Price, offerActive: boolean = STARTER_OFFER.active): number {
  return offerActive && item.starterPrice !== undefined ? item.starterPrice : item.price;
}

/** "₱14,999", or "from ₱34,999" when scope decides the final price. */
export function priceLabel(item: Price, amount: number = priceNow(item)): string {
  return `${item.from ? 'from ' : ''}${peso(amount)}`;
}

/** One line of plain text, for the llms files and FAQ. */
export function describePrice(item: Price & { monthly?: number; monthlyNote?: string; monthlyOptional?: boolean }): string {
  const parts = [`${priceLabel(item, item.price)} one time`];
  if (STARTER_OFFER.active && item.starterPrice !== undefined) {
    parts.push(`${priceLabel(item)} for the first ${STARTER_OFFER.spots} clients`);
  }
  if (item.monthly) {
    const note = item.monthlyNote ? ` ${item.monthlyNote}` : item.monthlyOptional ? ' (optional)' : '';
    parts.push(`${peso(item.monthly)} a month${note}`);
  }
  return parts.join('; ');
}

/** Name shown on the booking form for a `?plan=` id. Unknown ids are ignored. */
export function getPlanName(id: string | undefined): string | undefined {
  const bundle = BUNDLES.find((b) => b.id === id);
  if (bundle) return `${bundle.name} bundle`;
  return [...WEBSITES, ...SERVICE_PRICES].find((p) => p.id === id)?.name;
}
