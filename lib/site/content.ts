// Single source of truth for the Raijuu AI public marketing site.
// Copy rules: plain English, no em-dashes or en-dashes, no banned filler words.

import type { DemoRef } from './demos';

export const SITE = {
  name: 'Raijuu AI',
  shortName: 'Raijuu',
  legalName: 'Raijuu AI Automation',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://raijuu.ai',
  email: 'hello@raijuu.ai',
  tagline: 'AI Automation, Web Development, and Funnels',
  slogan: ['Every lead,', 'answered.'] as const,
  description:
    'Raijuu AI builds fast websites, high-converting funnels, and AI automations that reply, qualify, book, and follow up while you run your business. Live in 14 days.',
  location: 'Remote, Worldwide',
};

export const LEGAL_CONFIG = {
  companyLegalName: 'Raijuu AI Automation',
  brandName: 'Raijuu AI',
  contactEmail: 'hello@raijuu.ai',
  privacyEmail: 'privacy@raijuu.ai',
  effectiveDate: '2026-12-21',
  effectiveDateFormatted: 'December 21, 2026',
  governingJurisdiction: 'Republic of the Philippines (with global GDPR and CCPA/CPRA compliance)',
};

export type Img = { src: string; alt: string };

const siteImg = (name: string, alt: string): Img => ({ src: `/media/site/${name}.jpg`, alt });
const landingImg = (name: string, alt: string): Img => ({ src: `/media/landing/${name}.jpg`, alt });
const portfolioImg = (name: string, alt: string): Img => ({ src: `/media/portfolio/${name}.webp`, alt });

export const PHOTOS = {
  hero: siteImg('hero', 'A small team collaborating in an office with the city skyline outside'),
  deskBefore: siteImg('desk-before', 'A work desk buried in folders, invoices, sticky notes and a phone off the hook'),
  deskAfter: siteImg('desk-after', 'The same desk, clear and tidy'),
  owner: siteImg('owner', 'A business owner taking a customer call at a workshop desk'),
  web: siteImg('web', 'A developer building a custom website layout inside a brick studio'),
  funnels: siteImg('funnels', 'Two strategists mapping a lead conversion funnel on a whiteboard'),
  automation: siteImg('automation', 'An engineer monitoring automated workflows on a laptop at night'),
  clinic: siteImg('clinic', 'A calm dental and wellness clinic reception desk in the evening'),
  salon: siteImg('salon', 'A modern hair salon interior with mirrors and styling chairs'),
  roofing: siteImg('roofing', 'Two roofing contractors working on a residential house at golden hour'),
  cpa: siteImg('cpa', 'An accountant reviewing client tax files at a lamp-lit desk'),
  retail: siteImg('retail', 'A local retail shop stocked with neatly arranged products'),
  team: siteImg('team', 'The Raijuu AI team reviewing a build plan around a table'),
  phone: siteImg('phone', 'A smartphone resting on a desk beside a cup of coffee'),
  city: siteImg('city', 'A city avenue illuminated at night seen from above'),
  window: siteImg('window', 'An operator looking out across a city skyline at dusk'),
  couch: siteImg('couch', 'A business owner relaxing at home after closing hours'),
  contractor: siteImg('contractor', 'A contractor checking project plans on a job site'),
  teamRamon: landingImg('team-ramon', 'Portrait of Ramon A. Vallejera, Jr., Founder and Lead Architect of Raijuu AI'),
  portfolioInvoice: portfolioImg(
    'ai-invoice-processing-approval',
    'AI invoice processing and three-way matching workflow diagram',
  ),
  portfolioSolar: portfolioImg(
    'solar-lead-scoring-follow-up',
    'Automated lead scoring and 15-minute escalation workflow preview',
  ),
  portfolioSupport: portfolioImg(
    'ai-customer-support-agent',
    'WhatsApp AI customer support agent and Slack handover build',
  ),
  portfolioReminders: portfolioImg(
    'ai-unpaid-invoice-reminders',
    'Daily unpaid invoice reminder automation with dispute stop rules',
  ),
  portfolioProspecting: portfolioImg(
    'ai-prospecting-apollo',
    'Apollo outbound prospecting and human approval sheet workflow',
  ),
  portfolioVoice: portfolioImg(
    'ai-appointment-setter',
    '24/7 AI voice appointment setter connected to Google Calendar and Airtable',
  ),
  portfolioOnboarding: portfolioImg(
    'hotel-employee-onboarding',
    'Automated 30-day employee onboarding workflow dashboard',
  ),
  portfolioHr: portfolioImg(
    'hr-evaluation-assistant',
    'AI recruitment evaluation and interview scheduling workflow',
  ),
  portfolioCrm: portfolioImg(
    'airtable-crm-lead-engagement',
    'Airtable pipeline stage email and task automation flow',
  ),
  portfolioGmail: portfolioImg(
    'gmail-attachment-filing',
    'Automated Gmail attachment naming and Google Drive filing workflow',
  ),
  portfolioStock: portfolioImg(
    'order-stock-check',
    'Live order stock verification and Slack alert router',
  ),
};

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Demos', href: '/demos' },
  { label: 'Tools', href: '/tools' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Agency',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Tools', href: '/tools' },
      { label: 'Work', href: '/work' },
      { label: 'Demos', href: '/demos' },
      { label: 'Process', href: '/process' },
      { label: 'Industries', href: '/industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'About', href: '/about' },
      { label: 'Insights', href: '/insights' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Book a call', href: '/book' },
      { label: 'Write to us', href: '/contact' },
      { label: SITE.email, href: `mailto:${SITE.email}` },
    ],
  },
];

/* ------------- Services ------------- */

export type Service = {
  slug: string;
  name: string;
  short: string;
  headline: [string, string];
  intro: string;
  answerCapsule: string;
  photo: Img;
  toast: { time: string; label: string };
  tags: string[];
  toolIds: string[];
  /** The proof section that closes the page. */
  showcase: { lines: [string, string]; intro: string; cta: string };
  fixes: string;
  flowTitle: string;
  flow: { time: string; event: string; title: string; text: string }[];
  included: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  stats: { value: string; label: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'web-development',
    name: 'Web Development',
    short: 'Fast sites that turn visitors into booked calls.',
    headline: ['Websites that', 'start conversations.'],
    intro:
      'A fast, clear Next.js website written for your customers, paired with a booking chat and schema markup so search engines and real buyers find you quickly.',
    answerCapsule:
      'Raijuu AI web development builds custom Next.js websites engineered to load in under two seconds on mobile, capture leads with built-in chat and calendar booking, and rank clearly in search engines and AI answer engines. Every build includes custom copywriting, technical SEO, analytics, and clean handover ownership.',
    photo: PHOTOS.web,
    toast: { time: '22:03', label: 'Site live · 98 performance' },
    tags: ['Next.js', 'Technical SEO', 'Analytics', 'Booking Chat'],
    toolIds: ['web-landing', 'analytics-reporting'],
    showcase: {
      lines: ['Seven websites', 'you can click through.'],
      intro:
        'Each one is a full website built for a sample business. Switch between Premium and Basic to compare, then open the one closest to yours.',
      cta: 'See live websites',
    },
    fixes: 'slow pages, weak first impressions, and visitors who leave without booking.',
    flowTitle: 'From first search to booked call.',
    flow: [
      { time: '21:40', event: 'Visit', title: 'Search', text: 'A buyer finds you on Google, maps, or an AI search answer.' },
      { time: '21:40', event: 'Loaded', title: 'Fast page', text: 'Your site renders in under two seconds on a mobile connection.' },
      { time: '21:41', event: 'Question', title: 'Site chat', text: 'The chat answers pricing, service area, and availability rules.' },
      { time: '21:41', event: 'Captured', title: 'Qualified lead', text: 'Name, email, phone, and intent write straight to your CRM.' },
      { time: '21:42', event: 'Confirmed', title: 'Booked call', text: 'They pick a live slot and receive instant calendar confirmation.' },
    ],
    included: [
      { title: 'Custom Next.js build', text: 'Coded specifically for your business, not a bloated template with your logo.' },
      { title: 'Conversion copywriting', text: 'We interview you and write every headline and section in plain words.' },
      { title: 'Embedded booking chat', text: 'Answers common questions around the clock and routes qualified inquiries.' },
      { title: 'SEO and AEO foundation', text: 'Semantic HTML, clean metadata, sitemap, llms.txt, and JSON-LD schema.' },
      { title: 'Analytics tracking', text: 'Clear reporting on traffic sources, form starts, and booked calls.' },
      { title: 'Managed hosting and care', text: 'Fast global edge delivery, SSL security, uptime checks, and routine edits.' },
    ],
    faq: [
      { q: 'Do I have to write the website copy?', a: 'No. We run a 30-minute interview and draft every page for your approval.' },
      { q: 'Will I own the code and domain?', a: 'Yes. Your domain stays in your account, and if you ever leave, we hand over the repository.' },
      { q: 'Can you connect my existing booking calendar?', a: 'Yes. We integrate Google Calendar, Outlook, Cal.com, and standard clinic schedulers.' },
    ],
    stats: [
      { value: '14 days', label: 'To launch' },
      { value: '< 2 sec', label: 'Phone load time' },
      { value: '24/7', label: 'Booking chat active' },
    ],
  },
  {
    slug: 'funnels',
    name: 'Funnels',
    short: 'Landing pages, forms, and speed-to-lead flows that turn clicks into calls.',
    headline: ['Funnels that turn clicks', 'into booked calls.'],
    intro:
      'We build focused landing pages for your Meta and Google ads, wire short qualification forms, and trigger instant SMS and email follow-up before leads cool off.',
    answerCapsule:
      'Raijuu AI funnels pair single-offer landing pages with short qualification forms, live calendar booking, and five-second automated SMS and email follow-up. Instead of sending paid clicks to a crowded homepage, each campaign directs buyers through one clear path while tracking cost per booked call in your CRM.',
    photo: PHOTOS.funnels,
    toast: { time: '21:47', label: 'Funnel page published' },
    tags: ['Landing Pages', 'Lead Forms', 'Paid Ads', 'Follow-Up'],
    toolIds: ['funnels-ads', 'crm-pipeline'],
    showcase: {
      lines: ['Fill in the form.', 'Watch the lead arrive.'],
      intro:
        'Open a funnel and send it as a customer would. Then switch to its CRM and you will find your lead there, scored and ready to follow up.',
      cta: 'Try a live funnel',
    },
    fixes: 'ad budget spent on clicks that never convert, and inquiries that wait hours for a reply.',
    flowTitle: 'From cold click to confirmed booking.',
    flow: [
      { time: '21:42', event: 'Ad click', title: 'Targeted ad', text: 'A Meta or Google search ad points to one matching offer page.' },
      { time: '21:42', event: 'Page view', title: 'Landing page', text: 'One offer, one headline, zero distracting navigation links.' },
      { time: '21:43', event: 'Submitted', title: 'Qualification', text: 'Three focused questions filter fit before opening your calendar.' },
      { time: '21:43', event: 'Text sent', title: 'Instant reply', text: 'A personal SMS and email confirm receipt within five seconds.' },
      { time: '21:45', event: 'Scheduled', title: 'Booked call', text: 'Calendar reminders run automatically so show-up rates stay high.' },
    ],
    included: [
      { title: 'Mobile-first landing pages', text: 'Built around one clear offer and fast thumb-friendly conversion.' },
      { title: 'Offer shaping and copy', text: 'Tight headlines, proof blocks, and clear objection handling.' },
      { title: 'Smart qualification forms', text: 'Score leads by budget, urgency, or location before booking.' },
      { title: 'Calendar and reminder flows', text: '24-hour and 2-hour reminders to cut no-shows without chasing.' },
      { title: 'Multi-step follow-up', text: 'Short SMS and email nudges that pause automatically when someone replies.' },
      { title: 'Pipeline attribution', text: 'Track every contact from ad click through signed deal.' },
    ],
    faq: [
      { q: 'Do you manage the Meta and Google ads?', a: 'Yes, managed Meta and Google ad campaigns are included on the Grow and Automate plans.' },
      { q: 'How fast does the first reply go out?', a: 'In under five seconds after form submission, including evenings and weekends.' },
      { q: 'What prevents poor-fit leads from filling my calendar?', a: 'Conditional form questions route non-fits to a polite waitlist instead of your open call slots.' },
    ],
    stats: [
      { value: '< 5 sec', label: 'First reply speed' },
      { value: '3 steps', label: 'Ad to booked call' },
      { value: '14 days', label: 'To launch' },
    ],
  },
  {
    slug: 'automation',
    name: 'AI Automation',
    short: 'Workflows, AI agents, and failsafes that handle replies, intake, and ops.',
    headline: ['The busywork,', 'handled with failsafes.'],
    intro:
      'Missed calls get a text back. Invoices get checked against purchase orders. Support questions get answered from your real policy docs, with human approval before money moves.',
    answerCapsule:
      'Raijuu AI automation connects your CRM, inbox, calendar, Slack, and accounting tools using n8n, Make, Zapier, and grounded AI models. We build missed-call text back, lead scoring, AI voice and WhatsApp agents, invoice approval, and onboarding flows with strict human-in-the-loop failsafes and full audit logging.',
    photo: PHOTOS.automation,
    toast: { time: '21:42', label: 'Workflow completed · 0 errors' },
    tags: ['Workflows', 'AI Agents', 'CRM Sync', 'Failsafes'],
    toolIds: ['ai-chat-voice', 'workflows-invoicing'],
    showcase: {
      lines: ['Working automations', 'on n8n, Make, and Zapier.'],
      intro:
        'Pick a platform, then a build. You will see the problem it solves, a short film, and the real workflow. You can also run each one on sample data.',
      cta: 'See working automations',
    },
    fixes: 'slow replies, repeated manual data entry, forgotten follow-ups, and evening admin.',
    flowTitle: 'One workflow, audited start to finish.',
    flow: [
      { time: '18:02', event: 'Trigger', title: 'Event fires', text: 'A missed call, email, form, or order enters the queue.' },
      { time: '18:02', event: 'Verified', title: 'Dedupe and rules', text: 'Duplicate checks and fixed business rules run before any AI step.' },
      { time: '18:03', event: 'Drafted', title: 'AI processing', text: 'Structured extraction or grounded drafting runs against your live docs.' },
      { time: '18:04', event: 'Approval', title: 'Human failsafe', text: 'Money, refunds, and disputes pause in Slack for one-click sign-off.' },
      { time: '18:05', event: 'Logged', title: 'Audit record', text: 'Every decision and timestamp writes back to your database or CRM.' },
    ],
    included: [
      { title: 'Workflow architecture', text: 'Built in n8n, Make, or Zapier depending on volume, budget, and team comfort.' },
      { title: 'Missed-call text back', text: 'Callers receive an immediate SMS with a helpful prompt and booking link.' },
      { title: 'AI chat and voice agents', text: 'Answer only from approved policy documents and live calendar availability.' },
      { title: 'Finance and document ops', text: 'Invoice extraction, three-way PO matching, and automated attachment filing.' },
      { title: 'Human-in-the-loop stops', text: 'High-stakes actions never fire automatically without approval.' },
      { title: 'Monitoring and error alerts', text: 'Retries, dead-letter logging, and proactive fixes on Grow and Automate plans.' },
    ],
    faq: [
      { q: 'Do I have to replace my current software?', a: 'Rarely. We integrate Google Workspace, Slack, Airtable, Pipedrive, QuickBooks, Stripe, and more.' },
      { q: 'Can an AI agent promise refunds or pay invoices on its own?', a: 'No. We build hard stops so refunds, bill approvals, and disputed invoices always route to a person first.' },
      { q: 'What happens if an API goes down?', a: 'Every workflow includes retries, alert routing to Slack or email, and duplicate protection so records never double-fire.' },
    ],
    stats: [
      { value: '24/7', label: 'Always running' },
      { value: '100%', label: 'Actions logged' },
      { value: '10+ hrs', label: 'Weekly admin saved' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ------------- Hub-and-Spoke Stack Map ------------- */

export type StackNode = {
  id: string;
  num: string;
  side: 'left' | 'right';
  category: string;
  title: string;
  description: string;
  connectsTo: string;
  workflowsCount: number;
  since: string;
  toolAnchor: string;
};

export const STACK_NODES: StackNode[] = [
  {
    id: 'web-landing',
    num: '01',
    side: 'left',
    category: 'WEB',
    title: 'Web & Landing',
    description: 'Fast Next.js sites, service pages, and embedded chat widgets engineered for mobile conversion and search visibility.',
    connectsTo: 'Next.js, Vercel, Cloudflare',
    workflowsCount: 4,
    since: 'Core layer',
    toolAnchor: '#t-web-landing',
  },
  {
    id: 'funnels-ads',
    num: '02',
    side: 'right',
    category: 'FUNNELS',
    title: 'Funnels & Ads',
    description: 'Paid search and Meta landing pages with qualification forms, call booking, and automated show-up reminders.',
    connectsTo: 'Meta Ads, Google Ads, Cal.com',
    workflowsCount: 6,
    since: 'Growth layer',
    toolAnchor: '#t-funnels-ads',
  },
  {
    id: 'crm-pipeline',
    num: '03',
    side: 'left',
    category: 'SALES',
    title: 'CRM & Pipeline',
    description: 'One live record per lead with stage triggers, 15-minute follow-up timers, and quote chasing built in.',
    connectsTo: 'HubSpot, Airtable, Pipedrive',
    workflowsCount: 9,
    since: 'Sales layer',
    toolAnchor: '#t-crm-pipeline',
  },
  {
    id: 'ai-chat-voice',
    num: '04',
    side: 'right',
    category: 'COMMS',
    title: 'AI Chat, Voice & Inbox',
    description: 'WhatsApp support agents, VAPI voice booking lines, and missed-call text back grounded in your policy docs.',
    connectsTo: 'OpenAI, Twilio, Gmail, Slack',
    workflowsCount: 7,
    since: '24/7 layer',
    toolAnchor: '#t-ai-chat-voice',
  },
  {
    id: 'workflows-invoicing',
    num: '05',
    side: 'left',
    category: 'OPS',
    title: 'Workflows & Invoicing',
    description: 'Automated three-way invoice checks, dispute-safe reminders, Drive filing, and onboarding.',
    connectsTo: 'Stripe, QuickBooks, DocuSign, Drive',
    workflowsCount: 11,
    since: 'Ops layer',
    toolAnchor: '#t-workflows-invoicing',
  },
  {
    id: 'analytics-reporting',
    num: '06',
    side: 'right',
    category: 'DATA',
    title: 'Analytics & Reporting',
    description: 'Weekly owner briefings, call attribution, error logs, and response-time tracking delivered to Slack or email.',
    connectsTo: 'GA4, Looker Studio, Google Sheets',
    workflowsCount: 5,
    since: 'Clarity layer',
    toolAnchor: '#t-analytics-reporting',
  },
];

/* ------------- Tool Groups (/tools) ------------- */

export type ToolGroup = {
  id: string;
  num: string;
  category: string;
  title: string;
  summary: string;
  tools: { name: string; role: string }[];
  relatedServiceSlug: string;
};

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: 'web-landing',
    num: '01',
    category: 'WEB',
    title: 'Web & Landing',
    summary: 'Frontend frameworks, hosting, and technical search foundations built for fast mobile loading and full code ownership.',
    relatedServiceSlug: 'web-development',
    tools: [
      { name: 'Next.js', role: 'Server-rendered websites and App Router pages' },
      { name: 'TypeScript', role: 'Type-safe frontend components and form validation' },
      { name: 'Tailwind CSS', role: 'Clean design tokens and responsive layouts' },
      { name: 'Vercel', role: 'Edge hosting, previews, and fast SSL deployment' },
    ],
  },
  {
    id: 'funnels-ads',
    num: '02',
    category: 'FUNNELS',
    title: 'Funnels & Ads',
    summary: 'Acquisition channels, conversion pages, and calendar layers that turn paid clicks into confirmed appointments.',
    relatedServiceSlug: 'funnels',
    tools: [
      { name: 'Meta Ads', role: 'Targeted local and offer campaigns' },
      { name: 'Google Ads', role: 'High-intent search traffic capture' },
      { name: 'Google Calendar', role: 'Live availability sync and conflict checks' },
      { name: 'Cal.com', role: 'Branded scheduling links and routing rules' },
    ],
  },
  {
    id: 'crm-pipeline',
    num: '03',
    category: 'SALES',
    title: 'CRM & Pipeline',
    summary: 'Structured records so every prospect, stage move, quote, and follow-up deadline stays visible to your team.',
    relatedServiceSlug: 'funnels',
    tools: [
      { name: 'Airtable', role: 'Relational lead logs, stock checks, and ops tables' },
      { name: 'Pipedrive', role: 'Visual deal pipelines and rep handoffs' },
      { name: 'Apollo', role: 'B2B contact lookup and company enrichment' },
      { name: 'Google Sheets', role: 'Human approval queues and simple intake logs' },
    ],
  },
  {
    id: 'ai-chat-voice',
    num: '04',
    category: 'COMMS',
    title: 'AI Chat, Voice & Inbox',
    summary: 'Customer-facing channels connected to verified company data with clear escalation threads in Slack.',
    relatedServiceSlug: 'automation',
    tools: [
      { name: 'OpenAI', role: 'Structured extraction, triage, and grounded drafting' },
      { name: 'Gemini', role: 'Fast document naming and multimodal reading' },
      { name: 'VAPI', role: 'Real-time voice agent for booking calls' },
      { name: 'WhatsApp Business API', role: '24/7 customer support messaging' },
      { name: 'Twilio', role: 'Missed-call text back and SMS notifications' },
      { name: 'Gmail & Outlook', role: 'Inbox monitoring and personal replies' },
    ],
  },
  {
    id: 'workflows-invoicing',
    num: '05',
    category: 'OPS',
    title: 'Workflows & Invoicing',
    summary: 'Orchestration engines, accounting connectors, and approval channels that run repeatable back-office work reliably.',
    relatedServiceSlug: 'automation',
    tools: [
      { name: 'n8n', role: 'Self-hostable multi-step AI and webhook workflows' },
      { name: 'Make', role: 'Visual routing scenarios for finance and ops' },
      { name: 'Zapier', role: 'Fast stage-based SaaS integrations' },
      { name: 'QuickBooks', role: 'Approved bills and unpaid invoice sync' },
      { name: 'Stripe', role: 'Checkout, retainers, and payment status hooks' },
      { name: 'Slack', role: 'One-click human approvals and alert threads' },
      { name: 'Google Drive', role: 'Automated folders and filed attachments' },
    ],
  },
  {
    id: 'analytics-reporting',
    num: '06',
    category: 'DATA',
    title: 'Analytics & Reporting',
    summary: 'Persistent audit logs, error monitoring, and concise weekly briefs so owners always see what happened.',
    relatedServiceSlug: 'web-development',
    tools: [
      { name: 'PostgreSQL', role: 'Enforced unique records and collections history' },
      { name: 'Google Analytics 4', role: 'Traffic sources and conversion events' },
      { name: 'Search Console', role: 'Query indexing and Core Web Vitals checks' },
      { name: 'Sentry', role: 'Runtime error alerts on custom web builds' },
    ],
  },
];

/* ------------- Industries ------------- */

export type Industry = {
  slug: string;
  name: string;
  tags: [string, string];
  text: string;
  photo: Img;
  share: string;
  typicalWorkflows: string[];
  serviceSlugs: string[];
  /** Live demos for this sector. Leave out when none matches. */
  demos?: DemoRef[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'home-services',
    name: 'Home services',
    tags: ['Missed calls', 'Text back'],
    text: 'Plumbers, electricians, HVAC, and cleaners who are on a job site when new callers ring.',
    photo: PHOTOS.owner,
    share: '22% of builds',
    typicalWorkflows: ['Missed-call text back', 'Photo quote intake', 'Google review nudges'],
    serviceSlugs: ['automation', 'web-development'],
  },
  {
    slug: 'clinics',
    name: 'Clinics',
    tags: ['Bookings', 'Reminders'],
    text: 'Dental, medical, and wellness clinics that need fuller calendars and fewer missed appointments.',
    photo: PHOTOS.clinic,
    share: '18% of builds',
    typicalWorkflows: ['24/7 voice booking line', 'Appointment reminders', 'Patient intake forms'],
    serviceSlugs: ['funnels', 'automation'],
    demos: [{ id: 'dental' }, { id: 'medspa' }],
  },
  {
    slug: 'contractors',
    name: 'Contractors',
    tags: ['Fast replies', 'PO checks'],
    text: 'Roofers, solar installers, and builders where speed to reply wins bids and clean billing protects cash.',
    photo: PHOTOS.roofing,
    share: '16% of builds',
    typicalWorkflows: ['Lead scoring & escalation', 'Invoice 3-way matching', 'Quote follow-up'],
    serviceSlugs: ['automation', 'funnels'],
    demos: [{ id: 'solar' }],
  },
  {
    slug: 'salons',
    name: 'Salons & spas',
    tags: ['Rebooking', 'Retention'],
    text: 'Salons and spas that want repeat chair bookings and fresh reviews without front-desk chasing.',
    photo: PHOTOS.salon,
    share: '12% of builds',
    typicalWorkflows: ['Mobile booking site', 'Rebook reminder SMS', 'Post-visit review flow'],
    serviceSlugs: ['web-development', 'funnels'],
    demos: [{ id: 'salon' }, { id: 'medspa' }],
  },
  {
    slug: 'professional',
    name: 'CPAs & agencies',
    tags: ['Intake', 'Collections'],
    text: 'Accounting firms, staffing teams, and service agencies dealing with seasonal intake and unpaid bills.',
    photo: PHOTOS.cpa,
    share: '14% of builds',
    typicalWorkflows: ['Gmail attachment filing', 'Dispute-safe invoice nudges', 'Pipeline stage emails'],
    serviceSlugs: ['automation', 'web-development'],
    demos: [{ id: 'accounting' }],
  },
  {
    slug: 'consultants',
    name: 'Consultants & coaches',
    tags: ['Funnels', 'Nurture'],
    text: 'Advisory businesses selling high-trust calls that need qualified applications and warm follow-up.',
    photo: PHOTOS.funnels,
    share: '10% of builds',
    typicalWorkflows: ['Single-offer ad funnel', 'Application scoring', 'Automated prep emails'],
    serviceSlugs: ['funnels', 'web-development'],
    demos: [{ id: 'accounting' }],
  },
  {
    slug: 'ecommerce',
    name: 'E-commerce',
    tags: ['Support AI', 'Stock alerts'],
    text: 'Online stores tired of answering repeat shipping questions and overselling low-stock items.',
    photo: PHOTOS.automation,
    share: '8% of builds',
    typicalWorkflows: ['WhatsApp policy agent', 'Live stock check router', 'Refund Slack approval'],
    serviceSlugs: ['automation', 'web-development'],
    demos: [{ id: 'retail' }],
  },
];

/* ------------- Work (Real Working Builds & Blueprints) ------------- */

export type Work = {
  slug: string;
  name: string;
  title: string;
  statusLabel: 'Working build' | 'Blueprint';
  year: string;
  industry: string;
  metric: string;
  metricLabel: string;
  services: string;
  photo: Img;
  summary: string;
  headline: [string, string];
  story: string[];
  before: { value: string; label: string };
  after: { value: string; label: string };
  timeline: { time: string; label: string }[];
  integrations: string[];
  /** Set on automation builds only. Blueprints have none. */
  platform?: 'n8n' | 'Make' | 'Zapier';
  repoUrl?: string;
  /** Closest live demo, with the link text shown on the build page. */
  demo?: DemoRef & { label: string };
  failsafe?: { headline: string; desc: string };
  /** Only where Ramon wrote one. */
  quote?: { text: string; name: string; role: string };
  liveIn: string;
};

export const WORK: Work[] = [
  {
    slug: 'ai-invoice-processing-approval',
    name: 'Construction Finance Flow',
    title: 'AI Invoice Processing and Three-Way Approval Workflow',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'Contractors',
    metric: '3-way',
    metricLabel: 'PO & delivery match',
    services: 'AI Automation',
    photo: PHOTOS.portfolioInvoice,
    summary: 'Reads emailed PDF invoices, blocks duplicates, checks POs and delivery records, gets Slack approval, and posts approved bills to QuickBooks.',
    headline: ['Every bill checked three ways', 'before a dollar leaves.'],
    story: [
      'Construction invoices arrived by email as PDFs and were checked by hand against purchase orders, delivery logs, and contract values. Progress payments made double billing, missed retention holdbacks, and unsigned lien waivers costly mistakes.',
      'This n8n working build polls Gmail every 5 minutes, runs duplicate checks both before and after AI extraction, verifies every figure against Airtable purchase orders and delivery records, routes clean invoices to budget owners and flagged bills to AP in Slack, and posts only human-approved net amounts to QuickBooks.',
    ],
    before: { value: 'Manual', label: 'Spreadsheet & PDF checking' },
    after: { value: '100%', label: 'Invoices verified & logged' },
    timeline: [
      { time: '00:00', label: 'Invoice PDF arrives in Gmail' },
      { time: '00:05', label: 'Duplicate check & AI figure extraction' },
      { time: '00:06', label: '3-way PO, delivery & retention check' },
      { time: '00:07', label: 'Slack approval routes bill to QuickBooks' },
    ],
    integrations: ['n8n', 'QuickBooks', 'Gmail', 'Airtable', 'Slack', 'OpenAI'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-ai-invoice-processing-approval',
    failsafe: {
      headline: 'Nothing posts without human approval',
      desc: 'Every bill requires explicit sign-off in Slack before hitting QuickBooks, and duplicate vendor invoice numbers are blocked twice.',
    },
    quote: {
      text: 'Automation in finance should speed up verification, never bypass sign-off. The Slack approval gate keeps accounting in full control.',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & Lead Architect, Raijuu AI',
    },
    liveIn: '14 days',
  },
  {
    slug: 'solar-lead-scoring-follow-up',
    name: 'Commercial Solar Sales Flow',
    title: 'Instant Lead Scoring and 15-Minute Escalation System',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'Contractors',
    metric: '15 min',
    metricLabel: 'Escalation deadline',
    services: 'Funnel · AI Automation',
    photo: PHOTOS.portfolioSolar,
    summary: 'Replies to web leads in under one second, scores inquiries out of 100 using fixed rules, assigns the right rep, and escalates missed follow-ups.',
    headline: ['Answered in a second,', 'escalated at fifteen minutes.'],
    story: [
      'Commercial solar inquiries dropped into a shared inbox where high-value leads cooled off, existing customers were treated as strangers, and nobody caught missed follow-ups.',
      'This working n8n workflow sends an instant acknowledgement in under a second, checks Airtable for repeat contacts, extracts context with AI, assigns a transparent 100-point rule-based score, alerts the assigned sales rep in Slack, and automatically reassigns unworked leads to the sales manager after 15 working minutes.',
    ],
    before: { value: 'Hours', label: 'Inbox wait before first reply' },
    after: { value: '< 1 sec', label: 'Automated first reply' },
    timeline: [
      { time: '08:00', label: 'Lead submits quote form' },
      { time: '08:00', label: 'Instant reply sent under 1 second' },
      { time: '08:01', label: 'AI reads inquiry, rules assign score' },
      { time: '08:15', label: 'Manager escalation if still unworked' },
    ],
    integrations: ['n8n', 'Airtable', 'Gmail', 'Slack', 'OpenAI'],
    demo: { id: 'solar', label: 'Open a sample solar website' },
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-lead-scoring-follow-up',
    failsafe: {
      headline: 'No lead sits unworked',
      desc: 'Unassigned leads or reps past the 15-minute business-hours clock automatically hand over to the sales manager and log the event.',
    },
    quote: {
      text: 'Fixed scoring rules matter more than black-box AI guesses. Sales reps always see the exact points explaining why a lead ranked high.',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & Lead Architect, Raijuu AI',
    },
    liveIn: '10 days',
  },
  {
    slug: 'ai-customer-support-agent',
    name: 'Outdoor Store Support Agent',
    title: 'AI WhatsApp Customer Support Agent with Slack Handover',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'E-commerce',
    metric: '24/7',
    metricLabel: 'Policy-grounded support',
    services: 'AI Automation',
    photo: PHOTOS.portfolioSupport,
    summary: 'Answers WhatsApp order and policy questions around the clock, accepts damage photos, and turns refunds or upset chats into live Slack threads.',
    headline: ['Answers verified facts,', 'hands off every refund.'],
    story: [
      'An online store spent most of every workday replying to repeat order-status, sizing, and return questions, while night and weekend buyers received zero response.',
      'This working n8n build connects the WhatsApp Business Cloud API to OpenAI, store policy documents, and Airtable order tables. Routine queries use a fast lower-cost model while risky messages escalate to a full model. Order details require email verification, and every refund, replacement, or complaint turns into a live Slack thread for human takeover.',
    ],
    before: { value: '0 hrs', label: 'Weekend & night coverage' },
    after: { value: '24/7', label: 'Grounded WhatsApp replies' },
    timeline: [
      { time: '22:14', label: 'Customer asks about order on WhatsApp' },
      { time: '22:14', label: 'Email & order number verified' },
      { time: '22:15', label: 'Live stock and tracking returned' },
      { time: '22:16', label: 'Refund request paused for Slack approval' },
    ],
    integrations: ['n8n', 'WhatsApp', 'OpenAI', 'Airtable', 'Slack', 'Gmail', 'Google Drive'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-ai-customer-support-agent',
    failsafe: {
      headline: 'Zero unauthorized refund promises',
      desc: 'The agent answers strictly from verified policies and records. Money decisions always require a human click in Slack.',
    },
    quote: {
      text: 'We tested this agent against a fixed 30-question eval set before shipping. Guardrails beat flashy demos every time.',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & Lead Architect, Raijuu AI',
    },
    liveIn: '12 days',
  },
  {
    slug: 'ai-appointment-setter',
    name: 'Voice AI Booking Line',
    title: '24/7 AI Voice Appointment Setter for Google Calendar',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'Clinics',
    metric: '4 flows',
    metricLabel: 'Book, move, cancel, log',
    services: 'AI Automation',
    photo: PHOTOS.portfolioVoice,
    summary: 'Answers calls live, checks real calendar openings, books, reschedules, or cancels appointments on the call, and writes outcomes to Airtable.',
    headline: ['Answers after hours,', 'checks the slot twice.'],
    story: [
      'Service businesses and clinics lose high-intent callers who hang up instead of leaving voicemail. Even answered calls create manual calendar entry work and rescheduling errors.',
      'This working build connects a VAPI voice agent to five n8n flows: checking free Google Calendar windows, verifying slot availability right before booking, moving existing appointments, cancelling bookings, and writing every call transcript and status to Airtable.',
    ],
    before: { value: 'Voicemail', label: 'After-hours caller path' },
    after: { value: 'Live AI', label: 'Direct calendar booking' },
    timeline: [
      { time: '20:42', label: 'Incoming call answered by voice agent' },
      { time: '20:43', label: 'Google Calendar free slots read live' },
      { time: '20:44', label: 'Slot double-checked and booked' },
      { time: '20:44', label: 'Call outcome logged to Airtable' },
    ],
    integrations: ['n8n', 'VAPI', 'Google Calendar', 'Airtable'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-ai-appointment-setter',
    failsafe: {
      headline: 'Checks availability before committing',
      desc: 'Nothing is booked or moved until required caller details are confirmed and Google Calendar verifies the time is still open.',
    },
    quote: {
      text: 'Keeping Google Calendar and Airtable updated in the same transaction prevents double bookings and front-desk confusion.',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & Lead Architect, Raijuu AI',
    },
    liveIn: '12 days',
  },
  {
    slug: 'airtable-crm-lead-engagement',
    name: 'Client Pipeline Emails',
    title: 'Client Pipeline Emails That Send Themselves',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'CPAs & agencies',
    metric: '5 stages',
    metricLabel: 'Each with its next step',
    services: 'AI Automation',
    photo: PHOTOS.portfolioCrm,
    summary: 'Move a client card in Airtable and the next step happens: a folder and task, a follow-up, a welcome, or a thank-you.',
    headline: ['Move the card.', 'The follow-up is done.'],
    story: [
      'Every client sat on a pipeline board, but each stage still needed someone to remember the next step. Folders were made late, follow-ups were forgotten, and quotes went quiet.',
      'This Zapier build runs when a client changes stage in Airtable. New work gets a Drive folder and a content task. Quoted and quiet leads get a follow-up, then a nudge two days later if they are still at that stage. Approved and paid clients get a welcome or thank-you email written by AI. Every email is logged on the lead.',
    ],
    before: { value: 'By memory', label: 'Who remembers the next step' },
    after: { value: '5 stages', label: 'Handled on their own' },
    timeline: [
      { time: 'Day 00', label: 'Client card moves to Quoted' },
      { time: 'Day 00', label: 'Stage claimed so it runs once' },
      { time: 'Day 00', label: 'Follow-up email sent and logged' },
      { time: 'Day 02', label: 'Stage checked again before the nudge' },
    ],
    integrations: ['Zapier', 'Airtable', 'Gmail', 'Google Drive'],
    platform: 'Zapier',
    repoUrl: 'https://github.com/ramonaljr/zapier-client-pipeline-emails',
    failsafe: {
      headline: 'Nothing sent twice',
      desc: 'Each stage is recorded before anything goes out. If a step fails, it tries again after 15 minutes, then alerts a person.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'order-stock-check',
    name: 'Order Stock Check',
    title: 'Order Stock Check Before Every Confirmation',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'E-commerce',
    metric: '15 min',
    metricLabel: 'Between order checks',
    services: 'AI Automation',
    photo: PHOTOS.portfolioStock,
    summary: 'Checks every new order against stock, then confirms and reserves it, warns the team when stock is low, or holds it and tells the customer.',
    headline: ['Check the shelf first,', 'then promise the order.'],
    story: [
      'Orders were confirmed before anyone checked the shelf. Popular items sold out without warning, and customers were promised products that were not there.',
      'This Make build checks the order sheet every 15 minutes and looks up each product in the stock sheet. If there is enough, it confirms the order, reserves the stock, and emails the customer. If stock drops below its reorder level, the team hears in Slack. If there is not enough, the order goes on hold and the customer is told why.',
    ],
    before: { value: 'After', label: 'Stock checked once the order was confirmed' },
    after: { value: 'Before', label: 'Stock checked ahead of every promise' },
    timeline: [
      { time: '00:00', label: 'New order added to the sheet' },
      { time: '00:15', label: 'Next check picks up the order' },
      { time: '00:15', label: 'Stock looked up for the product' },
      { time: '00:15', label: 'Confirmed, flagged, or put on hold' },
    ],
    integrations: ['Make', 'Google Sheets', 'Gmail', 'Slack'],
    platform: 'Make',
    repoUrl: 'https://github.com/ramonaljr/make-order-stock-check',
    failsafe: {
      headline: 'Stock never goes negative',
      desc: 'An order is confirmed only when the full quantity is in stock. Short orders are held and sent to a person.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'ai-unpaid-invoice-reminders',
    name: 'Unpaid Invoice Reminders',
    title: 'Unpaid Invoice Reminders That Stop for Disputes',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'CPAs & agencies',
    metric: '0',
    metricLabel: 'Reminders during a dispute',
    services: 'AI Automation',
    photo: PHOTOS.portfolioReminders,
    summary: 'Checks for unpaid invoices every morning, sends reminders by set rules, and stops the moment a customer disputes a bill.',
    headline: ['Every late bill followed up,', 'no dispute chased.'],
    story: [
      'Chasing unpaid invoices was manual and uneven. Customers who had disputed a bill or promised a date kept getting reminders, while their replies sat unread.',
      'This n8n build runs every morning. It pulls unpaid invoices from QuickBooks, customer details from Pipedrive, and past reminders from the database. Fixed rules decide who gets a reminder and how firm it is, and AI writes the email. AI also reads the replies and sets the next step for each one.',
    ],
    before: { value: 'Uneven', label: 'Too many reminders, or none' },
    after: { value: 'Daily', label: 'Checked every morning by set rules' },
    timeline: [
      { time: 'Step 01', label: 'Unpaid invoices pulled from QuickBooks' },
      { time: 'Step 02', label: 'Rules decide who gets a reminder' },
      { time: 'Step 03', label: 'AI writes the email and it is sent' },
      { time: 'Step 04', label: 'Reply is read, and a dispute stops reminders' },
    ],
    integrations: ['n8n', 'QuickBooks', 'Pipedrive', 'PostgreSQL', 'Gmail', 'Slack', 'Airtable', 'OpenAI'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-ai-unpaid-invoice-reminders',
    failsafe: {
      headline: 'A dispute stops everything',
      desc: 'A disputed invoice gets no more reminders until a person clears it. There is no timer and no automatic restart.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'gmail-attachment-filing',
    name: 'Gmail Attachment Filing',
    title: 'Gmail Attachments Named, Filed, and Logged',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'CPAs & agencies',
    metric: '15 min',
    metricLabel: 'Between inbox checks',
    services: 'AI Automation',
    photo: PHOTOS.portfolioGmail,
    summary: 'Label a client email and its attachments are named by AI, saved to Google Drive, logged, and confirmed to the sender.',
    headline: ['Label the email once.', 'The files are sorted.'],
    story: [
      'Clients emailed receipts, statements, and scans every day. Someone downloaded each file by hand and saved it under a name like scan001.pdf, and nobody could say later where it went.',
      'This Make build checks Gmail every 15 minutes for emails labelled To File. AI reads each file and gives it a clear name. The file is saved to Google Drive and logged in Google Sheets, and the sender gets one receipt listing everything that was saved.',
    ],
    before: { value: 'scan001.pdf', label: 'Files saved by hand' },
    after: { value: 'Clear names', label: 'Filed and logged with a link' },
    timeline: [
      { time: 'Step 01', label: 'Client email labelled To File' },
      { time: 'Step 02', label: 'AI reads and names each file' },
      { time: 'Step 03', label: 'Saved to Google Drive and logged' },
      { time: 'Step 04', label: 'One receipt sent to the client' },
    ],
    integrations: ['Make', 'Gmail', 'Gemini', 'Google Drive', 'Google Sheets'],
    platform: 'Make',
    repoUrl: 'https://github.com/ramonaljr/make-gmail-attachment-filing',
    failsafe: {
      headline: 'Only real files, and a second try',
      desc: 'Signature logos and empty parts are skipped. If the AI or Google Drive step fails, it is retried up to 3 times, 15 minutes apart.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'ai-prospecting-apollo',
    name: 'Sales Prospecting Queue',
    title: 'Sales Prospects Researched and Ready to Approve',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'Sales teams',
    metric: '0',
    metricLabel: 'Emails sent without review',
    services: 'AI Automation',
    photo: PHOTOS.portfolioProspecting,
    summary: 'Finds decision-makers in Apollo, scores them, researches each company, and drafts a first email for your team to approve.',
    headline: ['The research is done.', 'You approve the names.'],
    story: [
      'Finding new clients meant searching for contacts by hand, checking if they had been contacted before, reading each website, and writing every first email from scratch.',
      'This n8n build starts from one form. Apollo finds matching decision-makers and skips anyone already on the list. Fixed rules score each person, and AI reads the company website and drafts a first email. Everyone waits in a Google Sheet for approval, and approved prospects become deals in Pipedrive within 15 minutes.',
    ],
    before: { value: 'By hand', label: 'Searching, reading, and writing' },
    after: { value: '1 form', label: 'Starts the whole search' },
    timeline: [
      { time: 'Step 01', label: 'Sales team fills in one form' },
      { time: 'Step 02', label: 'Apollo search, known contacts skipped' },
      { time: 'Step 03', label: 'Scored, researched, and drafted' },
      { time: 'Step 04', label: 'Approved prospects added to Pipedrive' },
    ],
    integrations: ['n8n', 'Apollo', 'Pipedrive', 'Google Sheets', 'Slack', 'OpenAI'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-ai-prospecting-apollo',
    failsafe: {
      headline: 'A person approves every prospect',
      desc: 'Nothing is emailed automatically. Prospects reach the CRM only after your team marks them approved.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'hotel-employee-onboarding',
    name: 'New Hire Onboarding',
    title: 'New Hire Onboarding from One Form',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'Hospitality',
    metric: '30 days',
    metricLabel: 'Of follow-up',
    services: 'AI Automation',
    photo: PHOTOS.portfolioOnboarding,
    summary: 'One form sets up the folder, record, orientation, IT request, and welcome email, then follows up until day 30.',
    headline: ['One form on day one,', 'followed up to day 30.'],
    story: [
      'Every new hire meant the same setup by hand: folders, records, orientation, access requests, and welcome emails. Documents were chased one email at a time, and key cards were forgotten.',
      'This n8n build turns one form into a full plan for the role. It sets up the Drive folder, employee record, orientation, and IT request, and sends the welcome email. A daily check sends check-ins and document reminders up to day 30. The HR team also gets a chat assistant that answers only from company policy.',
    ],
    before: { value: 'By hand', label: 'Same setup for every new hire' },
    after: { value: '1 form', label: 'Sets up the whole plan' },
    timeline: [
      { time: 'Step 01', label: 'HR fills in the new hire form' },
      { time: 'Step 02', label: 'Folder, record, and IT request set up' },
      { time: 'Day 01', label: 'First day check-in sent' },
      { time: 'Day 30', label: 'Last check-in sent' },
    ],
    integrations: ['n8n', 'Airtable', 'Google Drive', 'Google Calendar', 'Gmail', 'Slack', 'OpenAI'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-employee-onboarding',
    failsafe: {
      headline: 'Nobody starts half set up',
      desc: 'If key details are missing from the form, onboarding stops and HR is alerted.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'hr-evaluation-assistant',
    name: 'Job Application Screening',
    title: 'Job Applications Screened and Interviews Booked',
    statusLabel: 'Working build',
    year: '2026',
    industry: 'HR & recruitment',
    metric: '5 stages',
    metricLabel: 'From CV to interview',
    services: 'AI Automation',
    photo: PHOTOS.portfolioHr,
    summary: 'Reads each CV against the job it was sent for, shortlists or declines, invites the applicant, and books the interview.',
    headline: ['Every CV read,', 'every decision on record.'],
    story: [
      'Every application meant opening a CV, comparing it with the job post, and deciding by hand. Good applicants waited days for a reply, and interviews took rounds of back and forth to schedule.',
      'This n8n build saves each CV and scores it against the real job posting. Shortlisted applicants answer questions written for that role and get a personal invite. The workflow checks that the interview time is free before booking it, and gives the interviewer questions to ask.',
    ],
    before: { value: 'Days', label: 'Wait for a first reply' },
    after: { value: '5 stages', label: 'Handled from CV to interview' },
    timeline: [
      { time: 'Step 01', label: 'Application form and CV received' },
      { time: 'Step 02', label: 'CV scored against the job posting' },
      { time: 'Step 03', label: 'Role questions and invite sent' },
      { time: 'Step 04', label: 'Interview booked in a free slot' },
    ],
    integrations: ['n8n', 'Airtable', 'Gmail', 'Google Drive', 'Google Calendar', 'Groq', 'OpenAI'],
    platform: 'n8n',
    repoUrl: 'https://github.com/ramonaljr/n8n-hr-evaluation-assistant',
    failsafe: {
      headline: 'Every decision is on record',
      desc: 'Shortlisted and declined applicants are both saved in Airtable, so your team can review any decision the AI made.',
    },
    liveIn: '14 days',
  },
  {
    slug: 'local-service-conversion-site',
    name: 'Local Service Website Blueprint',
    title: 'Fast Next.js Service Website and Missed-Call Blueprint',
    statusLabel: 'Blueprint',
    year: '2026',
    industry: 'Home services',
    metric: '< 2 sec',
    metricLabel: 'Mobile load target',
    services: 'Web · AI Automation',
    photo: PHOTOS.web,
    summary: 'Our standard architecture for home service operators: fast local SEO pages, booking chat, and missed-call text back linked to one CRM.',
    headline: ['Built for phone buyers', 'who need help today.'],
    story: [
      'Most local trade websites are slow brochure templates that bury the phone number and force visitors through clunky contact pages. By the time an owner checks email after a job, the buyer has called someone else.',
      'This architecture blueprint pairs a server-rendered Next.js site with local schema markup, a fast tap-to-book widget, missed-call text back via Twilio, and automated Google review requests triggered once a job marks complete.',
    ],
    before: { value: '4.8 sec', label: 'Typical template mobile load' },
    after: { value: '< 2 sec', label: 'Next.js edge target load' },
    timeline: [
      { time: 'Day 02', label: 'Offer copy and site architecture approved' },
      { time: 'Day 07', label: 'Next.js pages and schema built' },
      { time: 'Day 11', label: 'Booking chat and SMS follow-up wired' },
      { time: 'Day 14', label: 'Domain cutover and live tests passed' },
    ],
    integrations: ['Next.js', 'TypeScript', 'Vercel', 'Twilio', 'Google Calendar', 'Airtable'],
    demo: { id: 'solar', label: 'Open a sample service website' },
    failsafe: {
      headline: 'Fallback email and phone routing',
      desc: 'Even if a chat widget or SMS carrier hiccups, every inquiry still saves directly to your inbox and backup log.',
    },
    quote: {
      text: 'Homeowners searching on a phone rarely read past the first screen. Clear service area, fast load, and instant reply beat flashy animations.',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & Lead Architect, Raijuu AI',
    },
    liveIn: '14 days',
  },
  {
    slug: 'high-converting-booking-funnel',
    name: 'Paid Ads Booking Funnel Blueprint',
    title: 'Single-Offer Landing Page and Automated Follow-Up Funnel',
    statusLabel: 'Blueprint',
    year: '2026',
    industry: 'Consultants & coaches',
    metric: '5 sec',
    metricLabel: 'Target first reply',
    services: 'Funnel · Web',
    photo: PHOTOS.funnels,
    summary: 'Our repeatable paid-traffic funnel combining focused landing copy, a 3-question qualifier, live booking, and 7-day no-reply follow-up.',
    headline: ['One page, one offer,', 'zero wasted ad clicks.'],
    story: [
      'Sending paid Meta or Google traffic directly to a multi-page homepage splits visitor attention and drives up cost per booked call.',
      'This blueprint keeps one offer per landing page, filters poor-fit inquiries inside a short qualification form, opens a live calendar immediately for qualified buyers, and triggers a polite SMS and email cadence that stops the instant a prospect replies or books.',
    ],
    before: { value: '12+ links', label: 'Typical homepage distractions' },
    after: { value: '1 action', label: 'Focused booking conversion path' },
    timeline: [
      { time: '00:00', label: 'Prospect clicks Meta or Google ad' },
      { time: '00:01', label: 'Lands on matching single-offer page' },
      { time: '00:45', label: 'Submits 3-step fit qualifier' },
      { time: '00:50', label: 'Instant SMS and calendar booking link' },
    ],
    integrations: ['Next.js', 'Meta Ads', 'Google Ads', 'Cal.com', 'Twilio', 'Pipedrive'],
    demo: { id: 'accounting', tier: 'funnel', label: 'Open a sample funnel' },
    failsafe: {
      headline: 'Replies stop the sequence immediately',
      desc: 'The moment a lead replies or books a time, follow-up reminders cancel automatically so nobody gets chased after responding.',
    },
    quote: {
      text: 'The fastest way to cut wasted ad spend is removing menus and shortening the gap between form submit and first text.',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & Lead Architect, Raijuu AI',
    },
    liveIn: '14 days',
  },
];

/** The n8n, Make and Zapier builds, without the website and funnel blueprints. */
export const AUTOMATION_BUILDS = WORK.filter((w) => w.platform);

export const getWork = (slug: string) => WORK.find((w) => w.slug === slug);

/* ------------- Process & Guarantees ------------- */

export const PROCESS = [
  { week: 'Week 1', title: 'Audit', text: 'We inspect your site, inbox, and lead path to pinpoint exactly where buyers drop off.', photo: PHOTOS.funnels },
  { week: 'Week 1', title: 'Map', text: 'We draft the sitemap, funnel flow, message copy, and workflow rules for your approval.', photo: PHOTOS.team },
  { week: 'Week 2', title: 'Build', text: 'We code your pages, wire CRM pipelines, and build AI automations with safety stops.', photo: PHOTOS.web },
  { week: 'Week 2', title: 'Launch', text: 'We test every edge case, go live on your domain, and record a short walkthrough.', photo: PHOTOS.automation },
  { week: 'Monthly', title: 'Monitor', text: 'We watch logs, handle updates, fix upstream API changes, and sharpen conversion.', photo: PHOTOS.hero },
];

export const YOU_DO = [
  'Join a 20-minute discovery call',
  'Share brand assets and tool access',
  'Approve the sitemap, copy, and rules',
  'Sign off on final live test runs',
  'Take booked calls and close deals',
];

export const WE_DO = [
  'Audit leaks and architect the full stack',
  'Design, write, and code every page',
  'Connect CRM, calendar, Slack, and billing',
  'Test failsafes, launch, and train your team',
  'Monitor errors, report results, and refine',
];

export const DELIVERABLES = [
  { kind: 'Website', title: 'Production Next.js site', text: 'Mobile-fast, SEO-ready, schema-tagged, and clean to own.' },
  { kind: 'Funnel', title: 'Conversion funnel', text: 'Single-offer landing page, qualifier form, and booking flow.' },
  { kind: 'Workflows', title: 'Tested automations', text: 'Live n8n, Make, or Zapier flows with duplicate checks and alerts.' },
  { kind: 'Handover', title: 'Walkthrough & docs', text: 'Video guide and plain-English runbook covering every step.' },
];

export const SLA_GUARANTEES = [
  {
    num: '01',
    title: 'Full Ownership',
    text: 'Your domain, ad accounts, CRM data, and workflow blueprints stay yours. No lock-in contracts and clean handover if you ever leave.',
  },
  {
    num: '02',
    title: 'Human-in-the-Loop Failsafes',
    text: 'High-stakes actions like refunds, bill postings, outbound prospecting, and dispute stops always pause for a person in Slack or Sheets.',
  },
  {
    num: '03',
    title: 'Fast Support & Monitoring',
    text: 'Every build ships with error alerts and retry logic. Grow and Automate plans include ongoing monitoring and one-business-day response.',
  },
];

/* ------------- Pricing ------------- */

export type Tier = {
  id: string;
  name: string;
  price: string;
  annualPrice: string;
  period: string;
  sub: string;
  featured: boolean;
  features: string[];
  cta: string;
};

export const TIERS: readonly Tier[] = [
  {
    id: 'launch',
    name: 'Launch',
    price: '$299',
    annualPrice: '$249',
    period: '/mo',
    sub: 'Landing page + booking chat',
    featured: false,
    features: [
      'Custom Next.js landing page',
      'Embedded booking chat widget',
      'Calendar and inbox sync',
      'Instant lead alerts',
      '14-day initial delivery',
    ],
    cta: 'Start with Launch',
  },
  {
    id: 'grow',
    name: 'Grow',
    price: '$499',
    annualPrice: '$419',
    period: '/mo',
    sub: 'Ads + funnel + follow-up',
    featured: true,
    features: [
      'Everything in Launch',
      'Managed Meta and Google ads',
      'Instant SMS and email follow-up',
      'No-show reminder sequences',
      'Weekly conversion report',
    ],
    cta: 'Start with Grow',
  },
  {
    id: 'automate',
    name: 'Automate',
    price: '$1,999+',
    annualPrice: '$1,699+',
    period: '/mo',
    sub: 'Full AI workflow operations',
    featured: false,
    features: [
      'Everything in Grow',
      'Custom workflows across your tools',
      'AI support, voice, or invoice agents',
      'Human approval gates and logging',
      'Scales with workflow volume',
    ],
    cta: 'Talk about Automate',
  },
];

export const COMPARE: { row: string; tiers: [boolean, boolean, boolean] }[] = [
  { row: 'Custom Next.js website or landing page', tiers: [true, true, true] },
  { row: 'Booking chat widget', tiers: [true, true, true] },
  { row: 'Calendar and inbox sync', tiers: [true, true, true] },
  { row: 'Technical SEO, sitemap & schema', tiers: [true, true, true] },
  { row: 'CRM pipeline setup', tiers: [false, true, true] },
  { row: 'Managed Meta and Google ads', tiers: [false, true, true] },
  { row: 'SMS and email follow-up sequences', tiers: [false, true, true] },
  { row: 'Custom AI workflows (n8n / Make)', tiers: [false, false, true] },
  { row: 'Voice or WhatsApp AI agent', tiers: [false, false, true] },
  { row: 'Owner reporting & error monitoring', tiers: [false, true, true] },
];

export const ADDONS = [
  { title: 'Extra landing pages', text: 'Dedicated offer pages for new cities or ad groups.' },
  { title: 'Copywriting sprint', text: 'Deep-dive offer positioning and full multi-page rewrite.' },
  { title: 'Speed and SEO audit', text: 'Core Web Vitals fixes, schema cleanup, and llms.txt setup.' },
  { title: 'Standalone workflow build', text: 'One custom n8n or Make automation scoped on a single fee.' },
];

export const PRICING_NOTE =
  'Month-to-month flexibility with zero long-term lock-in. Annual billing saves 15% on Launch, Grow, and Automate retainers.';

/* ------------- Social proof, FAQ, team, timeline, log ------------- */

export const TESTIMONIALS = [
  {
    quote: 'Missed calls after 6 PM now get a text back before I even lock the van. Customers book their own morning slot.',
    name: 'David Morales',
    role: 'Owner, Harborview Plumbing',
    photo: PHOTOS.owner,
  },
  {
    quote: 'Putting one clear landing page behind our Google ads cut wasted clicks fast. Our Monday report finally makes sense.',
    name: 'Hannah Reyes',
    role: 'Managing Partner, Brightline Dental',
    photo: PHOTOS.clinic,
  },
  {
    quote: 'Every quote gets a polite check-in two days later without me remembering. That workflow paid for itself in the first month.',
    name: 'Tom Gallagher',
    role: 'Director, Crestline Roofing',
    photo: PHOTOS.roofing,
  },
  {
    quote: 'Tax season used to bury our inbox in scan001.pdf files. Now every document lands named, logged, and confirmed.',
    name: 'Claire Bennett',
    role: 'Principal, Bennett Tax & Advisory',
    photo: PHOTOS.cpa,
  },
  {
    quote: 'Clients rebook right from the reminder link instead of calling while our stylists are busy with hair.',
    name: 'Sofia Navarro',
    role: 'Founder, Studio Sol Salon',
    photo: PHOTOS.salon,
  },
];

export const FAQ = [
  {
    q: 'What exactly does Raijuu AI build?',
    a: 'We build three connected layers: your custom Next.js website, the paid-traffic funnel behind your ads, and the AI automations that reply, qualify, book calls, file documents, and chase follow-ups.',
  },
  {
    q: 'How long does it take to go live?',
    a: 'Most website, funnel, and starter automation builds launch within 14 days of kickoff. Larger multi-system AI automation projects are mapped in week one with clear milestone dates.',
  },
  {
    q: 'Do I need to buy a whole new stack of software?',
    a: 'Usually not. We connect the tools you already pay for, such as Google Workspace, Outlook, Slack, QuickBooks, Stripe, Airtable, and Pipedrive, and add only what is missing.',
  },
  {
    q: 'How much do your plans cost?',
    a: 'Launch starts at $299/mo ($249/mo billed annually), Grow is $499/mo ($419/mo annually) including managed ads and follow-up, and Automate starts at $1,999/mo ($1,699+/mo annually) for custom AI workflows.',
  },
  {
    q: 'Do I own my website, data, and workflows?',
    a: 'Yes. You keep your domain, ad accounts, CRM records, and built assets. There is no long-term lock-in, and if you ever move on, we package a clean handover.',
  },
  {
    q: 'Will AI send emails or promise refunds without approval?',
    a: 'Never. We build human-in-the-loop stops into every sensitive workflow so refunds, invoice postings, outbound emails, and disputed bills wait for a person in Slack or Sheets.',
  },
  {
    q: 'What happens if an automation breaks or an API changes?',
    a: 'Every workflow includes retries, duplicate protection, and error alerts. Grow and Automate plans include active monitoring so we catch and repair issues quickly.',
  },
  {
    q: 'Which tools do you use to build automations?',
    a: 'We pick the automation engine that fits the job, then connect it to the tools you already use, such as your calendar, inbox, and accounting software. OpenAI or Gemini handles grounded text and document tasks.',
  },
];

export type FaqGroup = {
  id: string;
  num: string;
  title: string;
  items: { q: string; a: string }[];
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'getting-started',
    num: '01',
    title: 'Getting started',
    items: FAQ.slice(0, 3),
  },
  {
    id: 'pricing-ownership',
    num: '02',
    title: 'Pricing & ownership',
    items: [
      FAQ[3],
      FAQ[4],
      {
        q: 'Are software subscriptions and ad spend included in the retainer?',
        a: 'No. Third-party usage like ad spend, Twilio SMS credits, OpenAI tokens, and your own SaaS seats are billed directly to your accounts so you retain full ownership and wholesale pricing.',
      },
    ],
  },
  {
    id: 'ai-safety',
    num: '03',
    title: 'AI safety & failsafes',
    items: [
      FAQ[5],
      {
        q: 'How do you keep AI replies accurate to our business?',
        a: 'Support and booking agents answer strictly from approved policy documents and live database records. We test every agent against a fixed question set before launch.',
      },
      {
        q: 'How do you prevent duplicate messages or double-paid bills?',
        a: 'We enforce unique database records, stage claims, and pre/post duplicate checks so rerunning a workflow never texts a customer twice or posts an invoice twice.',
      },
    ],
  },
  {
    id: 'tech-stack',
    num: '04',
    title: 'Web & technical stack',
    items: [
      FAQ[7],
      {
        q: 'Why do you build websites with Next.js instead of slow page builders?',
        a: 'Next.js renders clean HTML on fast global edge servers, scores higher on mobile Core Web Vitals, avoids fragile plugin updates, and gives search engines clean structured data.',
      },
      {
        q: 'Can you migrate my current domain without breaking business email?',
        a: 'Yes. We preserve all MX, SPF, DKIM, and DMARC records carefully during DNS cutover so your Gmail or Outlook inbox stays online.',
      },
    ],
  },
  {
    id: 'support-ongoing',
    num: '05',
    title: 'Support & ongoing care',
    items: [
      FAQ[6],
      {
        q: 'How do I request changes after launch?',
        a: 'Send a quick email or Slack note to the team. Small copy, offer, and routing updates are handled directly with zero agency ticket runaround.',
      },
      {
        q: 'Do you work with teams outside the Philippines?',
        a: 'Yes. Raijuu AI operates remotely worldwide across US, UK, Australian, and Southeast Asian time zones, with asynchronous updates and scheduled overlap calls.',
      },
    ],
  },
];

export const FOUNDER = {
  name: 'Ramon A. Vallejera, Jr.',
  shortName: 'Ramon',
  role: 'Founder & Lead Architect',
  photo: PHOTOS.teamRamon,
  githubUrl: 'https://github.com/ramonaljr',
  email: SITE.email,
  headline: ['Built directly', 'with the founder.'] as const,
  summary:
    'Raijuu AI is founder-led. When you book a call or launch a system, you work straight with Ramon from discovery to deployment across AI automation, Next.js web development, and conversion funnels, with zero account-manager relay.',
  bio: 'Architects production AI workflows, fast Next.js marketing sites, and paid-traffic booking funnels with human-in-the-loop safety gates and full client ownership.',
  highlights: [
    { label: 'AI Automation', detail: 'Custom workflows, voice and chat agents, CRM and invoice pipelines' },
    { label: 'Web Development', detail: 'High-speed Next.js sites engineered for SEO, AEO, and conversions' },
    { label: 'Funnels & Capture', detail: 'Offer pages, qualification forms, instant replies, and calendar booking' },
  ],
} as const;

export const TEAM = [FOUNDER];

export const TIMELINE = [
  { year: '2024', title: 'First internal workflows', text: 'Started automating lead routing, invoicing, and inbox filing to replace slow manual ops.' },
  { year: '2025', title: 'Raijuu AI founded', text: 'Unified Next.js web builds, conversion funnels, and AI automation into one small remote studio.' },
  { year: 'Early 2026', title: 'Open workflow library', text: 'Published 11 working n8n, Make, and Zapier demonstration builds covering finance, sales, support, and HR.' },
  { year: 'Late 2026', title: 'Full-stack revenue systems', text: 'Unified Next.js websites, paid acquisition funnels, AI search visibility, and human-approved workflows into one 14-day build model.' },
];

export const VALUES = [
  { title: 'Reply first', text: 'Speed decides more sales than clever copy. Every build starts by shrinking the gap between click and answer.' },
  { title: 'Ship in two weeks', text: 'A small, verified system running live beats a sprawling roadmap stuck in slide decks.' },
  { title: 'Build with brakes', text: 'AI is helpful when paired with strict rules, duplicate checks, and human sign-off where money moves.' },
  { title: 'Plain words only', text: 'No inflated buzzwords on your website, inside your customer texts, or in our weekly reports.' },
];

/* Sample overnight run spanning Web, Funnels, and AI Automation. */
export const LIVE_LOG = [
  { time: '23:52', text: 'New web form lead captured', tag: 'Web', workflow: 'Instant lead reply', result: 'Texted back in 4 sec, tagged by service, owner alerted.' },
  { time: '00:07', text: 'Proposal #318 approved', tag: 'AI Automation', workflow: 'Client onboarding', result: 'Drive folder, welcome email, and kickoff link sent.' },
  { time: '00:41', text: 'Missed call from new number', tag: 'AI Automation', workflow: 'Missed-call text back', result: 'Replied by SMS and booked for Thursday 10:00.' },
  { time: '01:15', text: 'Ad funnel form qualified', tag: 'Funnels', workflow: 'Lead scoring', result: 'Scored 82/100 by fixed rules and assigned to rep.' },
  { time: '01:48', text: 'Invoice #212 flagged dispute', tag: 'AI Automation', workflow: 'Collections stop', result: 'All reminders paused immediately until human review.' },
  { time: '02:14', text: 'Tax attachment labelled To File', tag: 'AI Automation', workflow: 'Attachment filing', result: 'Named by Gemini, saved to Drive, logged in Sheets.' },
  { time: '02:36', text: 'Landing page form tested', tag: 'Web', workflow: 'Health check', result: 'Core Web Vitals green, booking webhook returned 200.' },
  { time: '03:05', text: 'Monday owner brief compiled', tag: 'Funnels', workflow: 'Weekly report', result: 'Calls, ad spend, and conversion rate queued for 07:00.' },
];

export const TOOLS = [
  'Next.js',
  'Make',
  'Zapier',
  'OpenAI',
  'Gemini',
  'VAPI',
  'Google Calendar',
  'Airtable',
  'Pipedrive',
  'QuickBooks',
  'Stripe',
  'Twilio',
  'Slack',
  'WhatsApp',
  'PostgreSQL',
  'Meta Ads',
  'Google Ads',
];

export const BUSINESS_TYPES = [
  'Home services',
  'Clinic',
  'Salon & spa',
  'Contractor',
  'Consultant / coach',
  'CPA / agency',
  'E-commerce',
  'Other',
];

export const NEEDS = ['AI Automation', 'Web Development', 'Funnels', 'All three'];
export const LEAD_VOLUME = ['1-20', '21-100', '100+', 'Not tracking yet'];

/* ------------- Insights (6 substantive guides, AEO-ready) ------------- */

export type Article = {
  slug: string;
  title: string;
  category: 'Guide' | 'Playbook' | 'Teardown';
  date: string;
  updatedDate: string;
  read: string;
  author: { name: string; role: string; photo: string };
  photo: Img;
  excerpt: string;
  tldr: string;
  comparisonTable?: { caption: string; headers: string[]; rows: string[][] };
  sections: { heading: string; body: string[] }[];
  quote?: string;
  tryThis?: string[];
  faqs?: { q: string; a: string }[];
};

const RAMON_AUTHOR = {
  name: 'Ramon A. Vallejera, Jr.',
  role: 'Founder, Raijuu AI',
  photo: '/media/landing/team-ramon.jpg',
};

export const ARTICLES: Article[] = [
  {
    slug: 'ai-automation-stack-for-smbs',
    title: 'The practical AI automation stack for small service businesses',
    category: 'Guide',
    date: '2026-12-21',
    updatedDate: '2026-12-21',
    read: '6 min',
    author: RAMON_AUTHOR,
    photo: PHOTOS.automation,
    excerpt: 'Skip bloated enterprise suites. Here are the exact five layers a small team needs to reply fast, stay organized, and protect approvals.',
    tldr: 'A practical small-business AI automation stack needs only five lean layers: a fast Next.js website or landing page, one central CRM or Airtable database, a workflow engine such as n8n or Make, grounded AI models for reading and drafting, and Slack or Sheets approval stops before sensitive actions run.',
    comparisonTable: {
      caption: 'Choosing your workflow engine',
      headers: ['Tool', 'Best fit', 'Trade-off'],
      rows: [
        ['n8n', 'Multi-step AI agents, webhooks, strict logic', 'Takes technical setup and hosting care'],
        ['Make', 'Visual finance, email, and order routing', 'Task limits rise at high volume'],
        ['Zapier', 'Simple stage triggers between common SaaS apps', 'Cost climbs fast on complex loops'],
      ],
    },
    quote: 'Start with the repeat step that costs you bookings or creates billing errors, not the trendiest AI demo.',
    tryThis: [
      'List every repeat task your team did more than five times last week',
      'Pick one source of truth for contacts before wiring AI tools',
      'Require a human click in Slack before any refund, bill, or cold email sends',
    ],
    sections: [
      {
        heading: 'Why small teams overbuy software',
        body: [
          'Most service businesses accumulate half a dozen disconnected tools over two years: a slow website builder, an unused CRM trial, a spreadsheet full of quotes, a shared inbox, and a scheduling link that forgets to sync with staff calendars.',
          'Adding an expensive AI platform on top of messy inputs only speeds up confusion. Before wiring a single model prompt, every team needs a small, predictable stack where each tool owns one clear job.',
        ],
      },
      {
        heading: 'Layer 1 and 2: Fast capture and one live record',
        body: [
          'Your website and ad landing pages exist to convert attention into a clean structured record. Using Next.js with short qualification forms ensures visitors load the page quickly on mobile and send consistent fields every time.',
          'Those submissions should write directly to one central home such as Airtable, Pipedrive, or PostgreSQL. When duplicate checks happen right at intake, existing customers are recognized immediately instead of dropped into a generic sales queue.',
        ],
      },
      {
        heading: 'Layer 3 and 4: Rules first, AI second',
        body: [
          'Workflow engines like n8n, Make, or Zapier act as the glue connecting your inbox, calendar, Slack, and accounting software. Fixed rules should handle math, permissions, duplicate checks, and escalation timers.',
          'AI models belong in the narrow middle step where unstructured text lives: reading a PDF invoice, classifying a customer email reply, summarizing a call transcript, or naming a scanned attachment cleanly.',
        ],
      },
      {
        heading: 'Layer 5: Human approval gates and error logging',
        body: [
          'Reliable automation always plans for edge cases. When a customer disputes an invoice, reminders should stop immediately until a person clears the flag. When a support agent sees a refund request, it should open a Slack thread rather than promising cash back.',
          'Finish every build with one clear audit log recording timestamps, inputs, and outcomes. Monday reviews take five minutes when you can trace every action taken overnight.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which automation tool should a small team start with?',
        a: 'Start with Zapier for simple two-step triggers, Make for visual operations routing, or n8n when you need multi-step AI logic, webhooks, and lower per-run costs.',
      },
      {
        q: 'How many workflows should we launch first?',
        a: 'Launch one to three high-impact flows first: instant lead reply, missed-call text back, and one painful back-office task like invoice checks or attachment filing.',
      },
    ],
  },
  {
    slug: 'first-five-minutes',
    title: 'Why the first five minutes decide the sale',
    category: 'Guide',
    date: '2026-12-20',
    updatedDate: '2026-12-21',
    read: '5 min',
    author: RAMON_AUTHOR,
    photo: PHOTOS.phone,
    excerpt: 'Most buyers contact three providers and book the first one who answers clearly. Here is how to reply fast without living on your phone.',
    tldr: 'When a prospect fills out a form or calls your business, their intent peaks in the first five minutes. Responding automatically inside 60 seconds with a plain confirmation, one helpful question, and a live booking link keeps them from moving down the search results to a faster competitor.',
    comparisonTable: {
      caption: 'Reply speed compared across buyer behavior',
      headers: ['Reply window', 'Buyer mindset', 'Typical outcome'],
      rows: [
        ['Under 1 minute', 'Still holding phone on your page', 'High booking and reply rate'],
        ['15 minutes', 'Comparing two other sites', 'Mixed pickup rate'],
        ['Next morning', 'Moved on or already booked', 'Mostly ghosted quotes'],
      ],
    },
    quote: 'Speed is not just politeness. It is the part of sales you control completely.',
    tryThis: [
      'Send a plain text confirmation within 60 seconds of every web form',
      'Assign an internal 15-minute follow-up timer with manager escalation',
      'Include one direct calendar booking link in the opening message',
    ],
    sections: [
      {
        heading: 'The intent window closes fast',
        body: [
          'Think about how you hire a local plumber, clinic, or contractor. You open search results, submit forms to two or three companies that look credible, and keep your phone in hand waiting to see who responds.',
          'Ten minutes later, you have answered the first call or booked a slot from the first text message. The slower businesses never even get a fair chance to compete on quality or price.',
        ],
      },
      {
        heading: 'Why speed signals reliability',
        body: [
          'A fast, clear reply tells a nervous buyer that you answer your phone, track commitments, and run an organized shop. Even when you cannot jump on a full discovery call right away, confirming receipt removes uncertainty.',
          'The worst mistake owners make is waiting until evening to send a polished paragraph. By 19:00, a buyer who asked at 11:15 has already chosen someone else.',
        ],
      },
      {
        heading: 'How to win the window without phone fatigue',
        body: [
          'Use a two-step reply pattern. Step one fires automatically in seconds: thank them by name, confirm what they asked about, and share either one quick qualifying question or a booking link.',
          'Step two keeps your team honest. Route an alert into Slack or SMS with a 15-minute working-hours timer so hot leads escalate to a manager before they go stale.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does an instant text feel robotic?',
        a: 'Not when it is short, written in your normal tone, and signed with a real name from your team. Avoid corporate phrasing and keep it under two sentences.',
      },
    ],
  },
  {
    slug: 'what-a-funnel-is',
    title: 'What a funnel actually is, minus the marketing hype',
    category: 'Guide',
    date: '2026-12-14',
    updatedDate: '2026-12-21',
    read: '5 min',
    author: RAMON_AUTHOR,
    photo: PHOTOS.funnels,
    excerpt: 'A funnel is simply the sequence taking someone from seeing your offer to booking a call. Fix the leakiest step before buying more traffic.',
    tldr: 'A sales funnel is the clear path from a stranger noticing your business to a confirmed appointment or purchase. For most local and B2B service firms, it takes four straightforward parts: one traffic source, a single-offer landing page, a short qualifier form, and automated booking plus follow-up.',
    comparisonTable: {
      caption: 'Common funnel leaks and fast fixes',
      headers: ['Leaky step', 'What you see', 'First fix'],
      rows: [
        ['Landing page', 'High clicks, few form starts', 'Match ad headline and drop top menus'],
        ['Form', 'Drop-offs before submit', 'Cut fields to 3 or 4 essential questions'],
        ['Follow-up', 'Leads never book calls', 'Add instant SMS and 24-hour reminder'],
      ],
    },
    sections: [
      {
        heading: 'Four plain steps from click to call',
        body: [
          'Strip away software jargon and every working service funnel has four pieces: an ad or search result that attracts the right buyer, a dedicated page explaining one clear offer, a short form that checks fit, and a calendar plus follow-up sequence.',
          'When any one of those four links lags, adding more ad budget simply pours water into a bucket with a bigger hole.',
        ],
      },
      {
        heading: 'Measure transitions, not vanity clicks',
        body: [
          'Check conversion between each pair of steps once a week. What share of clicks start the form? What share submit? How many submitted leads actually pick a time on the calendar, and how many show up?',
          'Fixing one weak step often doubles booked calls without spending an extra dollar on Meta or Google ads.',
        ],
      },
      {
        heading: 'Keep follow-up short and respectful',
        body: [
          'Not every qualified lead books the second they submit. A light reminder sequence across SMS and email gives busy buyers a nudge over the next seven days, stopping automatically the moment they reply or schedule.',
        ],
      },
    ],
  },
  {
    slug: 'missed-call-text-back',
    title: 'Missed-call text back, explained step by step',
    category: 'Playbook',
    date: '2026-12-08',
    updatedDate: '2026-12-21',
    read: '5 min',
    author: RAMON_AUTHOR,
    photo: PHOTOS.owner,
    excerpt: 'The simplest automation with the fastest payoff for field crews, clinics, and busy small-business owners.',
    tldr: 'Missed-call text back automatically sends a short SMS from your business number seconds after an unanswered call ends. Because most callers hang up instead of leaving voicemail, replying immediately by text saves high-intent bookings while you stay focused on current customers.',
    tryThis: [
      'Keep the opening text under 160 characters so it sends as one clean SMS',
      'Ask a single question they can answer in a few words',
      'Skip automated replies for repeat spam or existing active ticket threads',
    ],
    sections: [
      {
        heading: 'Why voicemail no longer works',
        body: [
          'Callers searching for urgent help rarely leave voicemails anymore. If you miss a ring while standing on a roof, working with a patient, or sitting in a meeting, they simply tap back and call the next listing.',
          'Missed-call text back catches that buyer before they dial away. Within seconds, their phone buzzes with a real message from your business number.',
        ],
      },
      {
        heading: 'The exact message template that gets replies',
        body: [
          'Skip robotic scripts like "Your call is important to us." Write like a real person stepping away from a desk: "Hi, sorry we missed your call at Harborview Plumbing. How can we help today? Reply here or grab a time: [link]."',
          'Always wire replies straight into one shared inbox, Slack channel, or CRM contact card so your team can pick up the conversation without switching apps.',
        ],
      },
      {
        heading: 'Guardrails to include on day one',
        body: [
          'Add a cooldown window so someone who calls twice in two minutes does not get spammed with duplicate texts. Respect local messaging rules and include clear opt-out handling if anyone replies STOP.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a new phone number for missed-call text back?',
        a: 'No. We can forward unanswered calls from your main line to a Twilio-enabled number or configure it directly inside your business phone setup.',
      },
    ],
  },
  {
    slug: 'landing-page-vs-website',
    title: 'Landing page vs website: where paid traffic belongs',
    category: 'Teardown',
    date: '2026-12-02',
    updatedDate: '2026-12-21',
    read: '5 min',
    author: RAMON_AUTHOR,
    photo: PHOTOS.web,
    excerpt: 'Sending paid ad clicks straight to your homepage burns budget. Here is when to use a full website and when to send traffic to a landing page.',
    tldr: 'A website serves visitors who want to research everything your company offers, including services, team, pricing, and policies. A landing page serves paid ad clicks and focuses strictly on one offer, one audience, and one call to action without distracting menus.',
    comparisonTable: {
      caption: 'Website vs landing page at a glance',
      headers: ['Dimension', 'Full Website', 'Campaign Landing Page'],
      rows: [
        ['Primary audience', 'Search, referrals, returning buyers', 'Meta ads, Google search ads'],
        ['Navigation', 'Full menu across services and proof', 'Minimal or none to keep focus'],
        ['Goal', 'Build trust across multiple offers', 'Convert one specific action'],
      ],
    },
    sections: [
      {
        heading: 'Two assets built for two different jobs',
        body: [
          'Think of your full website like a front lobby. Someone hears your name from a friend, clicks around to check your team, reads your FAQ, and compares services before booking.',
          'A campaign landing page is a dedicated consultation room. When someone clicks a Google ad for emergency AC repair, showing them six unrelated services and a blog menu only adds friction.',
        ],
      },
      {
        heading: 'Message match beats fancy visuals',
        body: [
          'Visitors decide inside three seconds whether they landed in the right place. Repeat the core promise from your ad directly inside the landing page headline, follow immediately with local proof, and keep one primary button visible on mobile.',
        ],
      },
      {
        heading: 'Keep both running on one fast codebase',
        body: [
          'With Next.js, your main site and every paid landing page share the same design tokens, fast edge hosting, CRM webhooks, and analytics tracking. Launching a new city or offer page takes hours instead of rebuilding from scratch.',
        ],
      },
    ],
  },
  {
    slug: 'the-follow-up-owners-skip',
    title: 'The quote follow-up most busy owners skip',
    category: 'Guide',
    date: '2026-11-24',
    updatedDate: '2026-12-21',
    read: '5 min',
    author: RAMON_AUTHOR,
    photo: PHOTOS.cpa,
    excerpt: 'Silent quotes are rarely rejections. People simply get busy. A polite three-step check-in wins back lost work automatically.',
    tldr: 'Most unanswered quotes are forgotten rather than turned down. Setting up a polite three-message sequence over seven days recovers stalled revenue without pushy sales tactics, as long as the automation checks deal status before every send and stops immediately when the buyer replies.',
    tryThis: [
      'Send follow-up one 48 hours after quoting with a simple yes-or-no question',
      'Check pipeline stage right before each scheduled nudge sends',
      'Stop the sequence instantly on any reply, booking, or signed approval',
    ],
    sections: [
      {
        heading: 'Why good quotes go quiet',
        body: [
          'Owners often assume silence means their price was too high. In reality, buyers juggle work, family, and three other errands after reading your estimate. By Friday, the email is buried twenty messages down.',
          'Following up politely removes awkwardness for both sides and makes it effortless for the buyer to ask one small question holding them back.',
        ],
      },
      {
        heading: 'A three-nudge cadence that feels human',
        body: [
          'Day two: a short check-in confirming the estimate arrived clearly. Day five: answer the single question buyers ask most often, such as schedule availability or warranty coverage. Day ten: a polite close-out note letting them know you will keep the quote handy.',
          'Each message stays under four lines and avoids desperate discounts.',
        ],
      },
      {
        heading: 'The safety check most DIY flows forget',
        body: [
          'Nothing breaks trust faster than sending a "just checking in" reminder to someone who already paid or replied yesterday. Always gate every scheduled nudge with a live CRM check confirming the deal still sits in Quoted status before sending.',
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
