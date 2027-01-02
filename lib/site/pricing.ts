// Single source of truth for public prices. All amounts are whole Philippine pesos.
// Three packages and three AI Automation levels carry a price. Other work carries a starting price.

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

/** Work outside the packages, with the amount it starts at. */
export type OtherService = QuoteService & { price: string };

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
    monthly: 2499,
    monthlyCovers:
      'Website hosting, upkeep of your lead tracking and follow ups, fixes, and 1 small change a month. The CRM software is paid separately.',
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
    extraCost: 'CRM software is paid separately, from about ₱580 a month per user',
    cta: 'Start with CRM',
  },
  {
    id: 'automate',
    name: 'Automate',
    price: 59999,
    monthly: 4999,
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
    extraCost: 'CRM software is paid separately, from about ₱580 a month per user',
    cta: 'Start with Automate',
  },
];

export const CARE_NOTES = [
  'Every monthly fee includes 1 small change a month, however many workflows you have. Extra small changes are ₱750 each.',
  'A small change takes up to 30 minutes. Fixing something that breaks is not counted as a change.',
  'Pay the care plan yearly and get 2 months free.',
  'Website with no care plan? We host your site free for 30 days, then move it to your own hosting account. Later changes are ₱750 each.',
] as const;

/** What the CRM companies list in US dollars before tax, shown in rounded pesos at 64.28 to US$1. Checked January 2027. */
export const CRM_OPTIONS = [
  {
    name: 'Zoho Bigin',
    price: 'About ₱580 per user a month',
    text: 'The one we suggest for most small businesses. Express plan, US$9, or US$7 when billed yearly. A free plan covers 1 user and 500 records.',
  },
  {
    name: 'HubSpot',
    price: 'About ₱1,290 per user a month',
    text: 'Starter plan, US$20. New customers often get a lower rate. A free plan covers 2 users and 1,000 contacts.',
  },
  {
    name: 'GoHighLevel',
    price: 'About ₱6,240 a month',
    text: 'Starter plan, US$97. Texts, calls, and emails are charged on top by usage.',
  },
] as const;

export const CRM_NOTE =
  'The CRM subscription is not part of our fee. It is paid separately at the CRM company\'s price, and we agree on which one before we start. The CRM companies charge in US dollars. Peso amounts use ₱64.28 to US$1, were checked in January 2027, and can change.';

export const GOOD_TO_KNOW = [
  'Most builds go live within 14 days of kickoff.',
  'You provide your logo, photos, text, and access to your accounts.',
  'Not included: domain, ad spend, call minutes, CRM subscription, and text messages.',
] as const;

export const QUOTE_SERVICES: readonly OtherService[] = [
  { id: 'custom-website', name: 'Bigger or custom website', price: 'From ₱25,000', text: 'More pages, custom design and motion, or copywriting.' },
  { id: 'online-store', name: 'Online store', price: 'From ₱45,000', text: 'Products, a cart, GCash, Maya, and card payments, and order emails.' },
  { id: 'funnel', name: 'Sales funnel', price: 'From ₱12,000', text: 'One offer page, a qualifying form, and a booking calendar for your ads.' },
  { id: 'ads', name: 'Ads management', price: 'From ₱12,000 a month', text: 'Meta or Google ads, set up and managed. Your ad spend is separate.' },
  { id: 'messenger-chatbot', name: 'Messenger chatbot', price: 'From ₱15,000 setup and ₱3,000 a month', text: 'An AI chatbot for your Facebook page, with no website or CRM needed. It answers only from information you approve, up to 500 chats a month.' },
  { id: 'voice-agent', name: 'AI voice agent', price: 'From ₱30,000 setup and ₱6,000 a month', text: 'Answers calls and books appointments. Call minutes are separate.' },
  { id: 'monitoring', name: 'Workflow monitoring', price: 'From ₱1,000 a month per workflow', text: 'Monitoring and fixes for workflows you already have, plus 1 small change a month. Simple ₱1,000, Standard ₱2,500, Complex from ₱5,000.' },
  {
    id: 'extras',
    name: 'Extras',
    price: 'From ₱1,500',
    text: 'Extra page ₱1,500. Domain and business email setup ₱2,500. Extra app connection ₱3,000. Google Business Profile setup ₱3,500. Online payments ₱8,000. SEO setup ₱8,000. Rush delivery adds 30% to the setup fee.',
  },
];

export const OTHER_PRICE_NOTE =
  'These are starting prices. We confirm your price in writing before we start. Ad spend, call minutes, domain fees, and software subscriptions are paid separately.';

/** Booked and quoted under one plan id; the levels below give the price guide. */
export const AI_AUTOMATION: QuoteService = {
  id: 'workflows',
  name: 'AI Automation',
  text: 'Invoices, approvals, support, and other repeat work. Setup and monthly fees are per workflow. A workflow is one task from start to finish, such as handling new inquiries or approving invoices.',
};

/** Home page wording. Tells AI Automation apart from the Automate package. */
export const AUTOMATION_VS_PACKAGE = {
  title: 'Just need one task done for you?',
  text: 'The Automate package is a website with a chatbot and online booking. AI Automation takes one repeat task off your hands, such as handling new inquiries or approving invoices. Each price below is for one task, from start to finish.',
} as const;

export const EXTRA_WORKFLOW_NOTE =
  'More than one workflow? The one with the highest monthly fee counts as your first and pays in full. Each extra one pays half the monthly fee for its level.';

export type AutomationLevel = {
  name: string;
  /** Setup price: the lowest one when `from` is set, otherwise fixed. */
  setup: number;
  from?: boolean;
  monthly: number;
  monthlyAndUp?: boolean;
  text: string;
  example: string;
  /** The example in a few words, for tight spots. */
  short: string;
};

export const AUTOMATION_LEVELS: readonly AutomationLevel[] = [
  {
    name: 'Simple',
    setup: 5000,
    from: true,
    monthly: 1000,
    text: 'One trigger and one action.',
    example: 'A new inquiry form sends the customer an instant reply.',
    short: 'Instant reply to a new inquiry',
  },
  {
    name: 'Standard',
    setup: 18000,
    monthly: 2500,
    text: 'Up to 8 steps that follow fixed rules, across up to 4 apps. One step can wait for your yes or no.',
    example: 'A new inquiry is saved to your CRM, your team gets an alert, and a follow up goes out after 2 days with no reply.',
    short: 'Save the lead, alert you, then follow up',
  },
  {
    name: 'Complex',
    setup: 50000,
    from: true,
    monthly: 5000,
    monthlyAndUp: true,
    text: 'AI reads, decides, and asks you to approve its work.',
    example: 'AI reads supplier invoices, checks them against purchase orders, flags mismatches, and records each one after you approve it.',
    short: 'AI checks invoices, then asks you to approve',
  },
];

/** Helps people who can't tell the two bigger levels apart. */
export const LEVEL_TEST =
  'Standard or Complex? If you can write down every step in advance, it is Standard. If AI has to read or judge something, it is Complex. One simple yes or no from you still counts as Standard.';

export const AUTOMATION_NOTES = [
  'Every level includes mapping your steps and building the workflow.',
  'Need more than 8 steps or 4 apps on Standard? We quote the extra work before we start.',
  'Software accounts are paid separately at cost. The finished workflow is yours.',
  'We confirm your level and price in writing before we start.',
] as const;

/** One line of plain text, for the llms files. */
export function describeLevel(level: AutomationLevel): string {
  const setup = `${level.from ? 'from ' : ''}${peso(level.setup)}`;
  return `${setup} setup; ${peso(level.monthly)} a month${level.monthlyAndUp ? ' and up' : ''}`;
}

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
  return [...PACKAGES, AI_AUTOMATION, ...QUOTE_SERVICES].find((p) => p.id === id)?.name;
}

/** A tick, a dash, or a short value, in the order of PACKAGES. */
export type CompareValue = boolean | string;

export type CompareRow = { label: string; values: readonly [CompareValue, CompareValue, CompareValue] };

const ALL = [true, true, true] as const;
const CRM_UP = [false, true, true] as const;
const AUTOMATE_ONLY = [false, false, true] as const;

/** Side by side view of the three packages. Keep in step with PACKAGES. */
export const COMPARE_GROUPS: readonly { name: string; rows: readonly CompareRow[] }[] = [
  {
    name: 'Website',
    rows: [
      { label: 'Pages', values: ['Up to 5', 'Up to 5', 'Up to 5'] },
      { label: 'Inquiry form that sends you each new lead', values: ALL },
      { label: 'Messenger and click to call buttons', values: ALL },
      { label: 'We edit your text', values: ALL },
      { label: 'Mobile layout and basic SEO', values: ALL },
      { label: 'Google Business Profile setup', values: ALL },
      { label: 'Visitor analytics', values: ALL },
      { label: 'Revision rounds', values: ['2', '2', '2'] },
    ],
  },
  {
    name: 'Leads and follow up',
    rows: [
      { label: 'One lead list with every inquiry and its status', values: CRM_UP },
      { label: 'Form questions that sort serious inquiries', values: CRM_UP },
      { label: 'Instant email reply to every new inquiry', values: CRM_UP },
      { label: 'Automatic follow ups by email or text', values: CRM_UP },
      { label: 'New lead alerts sent to you', values: CRM_UP },
      { label: 'Short walkthrough video and plain guide', values: CRM_UP },
    ],
  },
  {
    name: 'Chatbot and booking',
    rows: [
      { label: 'AI chatbot on your website and Messenger', values: AUTOMATE_ONLY },
      { label: 'Answers only from information you approve', values: AUTOMATE_ONLY },
      { label: 'Hard questions are passed to you', values: AUTOMATE_ONLY },
      { label: 'Chats a month', values: [false, false, 'Up to 500'] },
      { label: 'Online booking with Google Calendar or Outlook', values: AUTOMATE_ONLY },
      { label: 'Booking confirmations and reminders', values: AUTOMATE_ONLY },
      { label: 'Chatbot tested before launch', values: AUTOMATE_ONLY },
    ],
  },
  {
    name: 'Monthly and other costs',
    rows: [
      { label: 'Monthly fee', values: [`${peso(PACKAGES[0].monthly)}, optional`, peso(PACKAGES[1].monthly), peso(PACKAGES[2].monthly)] },
      { label: 'Website hosting', values: ['With care plan', true, true] },
      { label: 'Small changes', values: ['1 a month with care plan', '1 a month', '1 a month'] },
      { label: 'CRM subscription', values: [false, 'Paid separately', 'Paid separately'] },
    ],
  },
];

const STANDARD_UP = [false, true, true] as const;
const COMPLEX_ONLY = [false, false, true] as const;

/** Rows for the automation table, in the order of AUTOMATION_LEVELS. */
export const LEVEL_COMPARE_GROUPS: readonly { name: string; rows: readonly CompareRow[] }[] = [
  {
    name: 'How it works',
    rows: [
      { label: 'Steps', values: ['1 trigger, 1 action', 'Up to 8, fixed rules', 'Several, AI decides'] },
      { label: 'Apps connected', values: ['Up to 2', 'Up to 4', '5 or more'] },
      { label: 'Follow ups and reminders', values: STANDARD_UP },
      { label: 'Different paths by simple rules', values: STANDARD_UP },
      { label: 'One yes or no approval from you', values: STANDARD_UP },
      { label: 'AI reads emails or documents and picks the next step', values: COMPLEX_ONLY },
      { label: 'Several approvals, or approving what AI decided', values: COMPLEX_ONLY },
      { label: 'Handles exceptions and records each decision', values: COMPLEX_ONLY },
      { label: 'Example', values: [AUTOMATION_LEVELS[0].short, AUTOMATION_LEVELS[1].short, AUTOMATION_LEVELS[2].short] },
    ],
  },
  {
    name: 'Every level',
    rows: [
      { label: 'Testing before launch', values: ALL },
      { label: 'Retries, duplicate protection, and error alerts', values: ALL },
      { label: 'Monitoring and fixes', values: ALL },
      { label: 'Small changes, across all your workflows', values: ['1 a month', '1 a month', '1 a month'] },
    ],
  },
  {
    name: 'Price and timing, per workflow',
    rows: [
      { label: 'Setup', values: ['From ₱5,000', '₱18,000 fixed', 'From ₱50,000'] },
      { label: 'Monthly fee', values: ['₱1,000', '₱2,500', '₱5,000 and up'] },
      { label: 'Usual time to go live', values: ['Within 14 days', 'Within 14 days', 'Dates set in week one'] },
    ],
  },
];
