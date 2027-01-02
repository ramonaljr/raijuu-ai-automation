// Single source of truth for public prices. All amounts are whole Philippine pesos.
// Three packages carry a price. Everything else is quoted.

export type Price = {
  id: string;
  name: string;
  /** One-time setup price. */
  price: number;
};

export type Package = Price & {
  monthly: number;
  monthlyOptional?: boolean;
  /** Short line on the card for a cost that the fees don't include. */
  extraCost?: string;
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
    monthly: 999,
    monthlyOptional: true,
    monthlyCovers: 'Care plan: hosting and SSL, backups and uptime checks, and 1 small change a month.',
    sub: 'A site that brings in inquiries',
    features: [
      'Up to 5 pages, such as Home, Services, About, and Contact',
      'Inquiry form that sends you each new lead',
      'Messenger and click to call buttons',
      'We edit your text',
      'Mobile layout and basic SEO',
      'Google Business Profile setup',
      'Visitor analytics',
      '2 revision rounds',
    ],
    cta: 'Start with a website',
  },
  {
    id: 'crm',
    name: 'Website plus CRM',
    price: 29999,
    monthly: 3999,
    monthlyCovers:
      'Website hosting, upkeep of your lead tracking and follow ups, fixes, and small edits. The CRM software is paid separately.',
    sub: 'Follow up every inquiry',
    featured: true,
    features: [
      'Everything in Website',
      'One lead list showing every inquiry and its status',
      'Form questions that sort serious inquiries',
      'Instant email reply to every new inquiry',
      'Automatic follow ups by email or text',
      'New lead alerts sent to you',
      'Short walkthrough video and plain guide',
    ],
    extraCost: 'CRM subscription is paid separately',
    cta: 'Start with CRM',
  },
  {
    id: 'automate',
    name: 'Automate',
    price: 59999,
    monthly: 7999,
    monthlyCovers:
      'Everything in the Website plus CRM monthly fee, plus upkeep of the chatbot and online booking. The CRM software is paid separately.',
    sub: 'Answer and book customers automatically',
    features: [
      'Everything in Website plus CRM',
      'AI chatbot on your website and Messenger',
      'Chatbot answers only from information you approve',
      'Hard questions are passed to you',
      'Up to 500 chats a month',
      'Online booking with Google Calendar or Outlook',
      'Booking confirmations and reminders',
      'Chatbot tested with sample questions before launch',
    ],
    extraCost: 'CRM subscription is paid separately',
    cta: 'Start with Automate',
  },
];

export const CARE_NOTES = [
  'A small change takes up to 30 minutes.',
  'Pay the care plan yearly and get 2 months free.',
  'Website with no care plan? We host your site free for 30 days, then move it to your own hosting account. Later changes are ₱750 each.',
] as const;

/** What the CRM companies list, in US dollars before tax. Checked January 2027. */
export const CRM_OPTIONS = [
  {
    name: 'HubSpot',
    price: 'US$20 per user a month',
    text: 'Starter plan. New customers often get a lower rate. A free plan covers 2 users and 1,000 contacts.',
  },
  {
    name: 'Zoho Bigin',
    price: 'US$9 per user a month',
    text: 'Express plan, or US$7 when billed yearly. A free plan covers 1 user and 500 records.',
  },
  {
    name: 'GoHighLevel',
    price: 'US$97 a month',
    text: 'Starter plan. Texts, calls, and emails are charged on top by usage.',
  },
] as const;

export const CRM_NOTE =
  'The CRM subscription is not part of our fee. It is paid separately at the CRM company\'s price, and we agree on which one before we start. Prices were checked in January 2027 and can change.';

export const GOOD_TO_KNOW = [
  'Most builds go live within 14 days of kickoff.',
  'You provide your logo, photos, text, and access to your accounts.',
  'Not included: domain, ad spend, call minutes, CRM subscription, and text messages.',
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
  'Pay 50% to start and 50% before launch. For ₱50,000 and up, it is 40%, 30%, and 30%. Domains, ad spend, call minutes, and software accounts, including the CRM, are paid separately at cost. Text messages are ₱1 each, prepaid.';

export function peso(amount: number): string {
  return `₱${amount.toLocaleString('en-US')}`;
}

/** One line of plain text, for the llms files. */
export function describePrice(item: Package): string {
  const parts = [`${peso(item.price)} setup`];
  parts.push(`${peso(item.monthly)} a month${item.monthlyOptional ? ' (optional)' : ''}`);
  return parts.join('; ');
}

/** Name shown on the booking form for a `?plan=` id. Unknown ids are ignored. */
export function getPlanName(id: string | undefined): string | undefined {
  return [...PACKAGES, ...QUOTE_SERVICES].find((p) => p.id === id)?.name;
}
