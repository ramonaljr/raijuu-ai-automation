import type { ServiceMediaKey, TeamMediaKey } from './media';

export const SITE_META = {
  name: 'Raijuu',
  legalName: 'Raijuu AI Automation',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://raijuu.vercel.app',
  email: 'hello@raijuu.ai',
  tagline: 'AI automation that gives your team back hours every week.',
  description:
    'One connected revenue and operations system: high-converting landing pages, 24/7 AI lead qualification, paid acquisition, CRM sync, and custom workflow automations. Plans from $299/month.',
  ogTitle: 'Raijuu — AI Automation Agency | Workflows, Chatbots & Revenue Systems',
  ogDescription:
    'Landing pages that convert. Chatbots that qualify. Ads that book meetings. Workflows that close deals. Productized plans starting at $299/month.',
} as const;

export const NAV_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#case-study' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Insights', href: '#insights' },
  { label: 'Portal', href: '/app' },
];

export const HERO_CONTENT = {
  badge: 'AI Automation Agency · From $299/mo',
  headline: 'AI systems that run your pipeline while you sleep.',
  subheadline:
    'We wire your landing pages, 24/7 qualification chatbots, paid ads, CRM, and back-office tools into one reliable loop — giving growth teams 30+ hours back every week.',
  primaryCta: {
    label: 'Run 60s AI Audit',
    href: '/demo',
  },
  secondaryCta: {
    label: 'Explore Pricing',
    href: '#pricing',
  },
  trustLabel: 'Trusted by 50+ growth teams · 4.9/5 client rating',
  marqueeItems: [
    'SaaS Teams',
    'Real Estate',
    'Education',
    'E-commerce',
    'Consulting',
    'Agencies',
    'Financial Services',
    'HubSpot & Salesforce',
    'n8n Orchestration',
  ] as const,
  floatingCase: {
    badge: '11 Live Builds',
    title: 'AI Invoice Processing & Approval',
    subtitle:
      '3-way PO & delivery match in n8n with Slack approval to QuickBooks — explore all 11 open-source builds.',
    metric: '3-Way',
    metricLabel: 'Invoice, PO & delivery match',
    href: '#case-study',
  },
} as const;

export const PROBLEM_CONTENT = {
  statement:
    'Most teams do not have a lead problem. They have a handoff problem — inbound prospects wait hours for a reply, reps copy-paste across five disconnected tabs, and Monday mornings start with stale spreadsheets.',
  beforeTitle: 'Before Raijuu',
  beforeItems: [
    'After-hours leads sit untouched until the next morning and go cold.',
    'Sales reps spend 2+ hours daily logging notes, updating CRM stages, and chasing reminders.',
    'Landing pages, ad campaigns, chat widgets, and calendars operate in separate silos.',
    'Weekly KPI numbers require manual CSV exports before every leadership call.',
    'Custom automation agencies quote $10k/month with six-week discovery delays.',
  ] as const,
  afterTitle: 'With Raijuu',
  afterItems: [
    '24/7 AI chat qualifies every visitor in seconds and books directly onto rep calendars.',
    'CRM records, follow-up sequences, and task handoffs sync automatically in real time.',
    'One unified stack connects acquisition, qualification, booking, and reporting.',
    'Live executive dashboards refresh themselves with plain-English weekly summaries.',
    'Productized retainers start at $299/month with weekly Friday demos on real data.',
  ] as const,
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  offerings: readonly string[];
  quote: string;
  author: string;
  role: string;
  mediaKey: ServiceMediaKey;
}

export const SERVICES_CONTENT: {
  heading: string;
  highlightPrefix: string;
  highlightPhrase: string;
  highlightSuffix: string;
  footnote: string;
  chart: {
    title: string;
    subtitle: string;
    raijuuLegend: string;
    manualLegend: string;
    rows: ReadonlyArray<{
      label: string;
      raijuuValue: number;
      raijuuLabel: string;
      manualValue: number;
      manualLabel: string;
    }>;
  };
  items: readonly ServiceItem[];
} = {
  heading: 'Five connected systems. Zero duct tape.',
  highlightPrefix: 'Built to reclaim ',
  highlightPhrase: '30+ hours every week',
  highlightSuffix: ' across marketing, sales, and operations.',
  footnote:
    '*Measured across 50+ Raijuu client deployments in SaaS, real estate, education, and B2B services.',
  chart: {
    title: 'Operational throughput: Raijuu vs. manual ops',
    subtitle: 'Normalized 90-day benchmark across deployed client stacks',
    raijuuLegend: 'With Raijuu',
    manualLegend: 'Manual Workflow',
    rows: [
      {
        label: 'Lead Response Speed',
        raijuuValue: 96,
        raijuuLabel: '< 15 sec (24/7)',
        manualValue: 22,
        manualLabel: '4.2 hrs avg',
      },
      {
        label: 'CRM Pipeline Hygiene',
        raijuuValue: 94,
        raijuuLabel: '99% logged auto',
        manualValue: 38,
        manualLabel: '38% complete',
      },
      {
        label: 'Demo Booking Rate',
        raijuuValue: 82,
        raijuuLabel: '+40% lift',
        manualValue: 45,
        manualLabel: 'Baseline',
      },
      {
        label: 'Weekly Admin Reclaimed',
        raijuuValue: 88,
        raijuuLabel: '30+ hrs saved/wk',
        manualValue: 18,
        manualLabel: 'Manual entry',
      },
    ],
  },
  items: [
    {
      id: 'workflow',
      number: '01',
      category: 'Workflow Automation',
      title: 'Stop copy-pasting between your tools.',
      description:
        'We wire your CRM, calendar, inbox, billing, and project docs into resilient n8n and API pipelines with dead-letter recovery so work moves without a human in the middle.',
      offerings: [
        'End-to-end process mapping',
        'Real-time bidirectional sync',
        'Error alerts & retry queues',
        'Webhook & custom API bridges',
        'Zero-downtime staging tests',
        'Plain-English runbooks',
      ],
      quote:
        'They connected our CRM, email, and reporting into one loop — 30+ hours saved every week and zero dropped handoffs.',
      author: 'Jonathan Reed',
      role: 'Managing Director, Nexora Digital',
      mediaKey: 'workflow',
    },
    {
      id: 'chatbot',
      number: '02',
      category: '24/7 AI Qualification',
      title: 'Never lose an inbound lead at 2 AM again.',
      description:
        'A custom-trained AI concierge embedded on your landing page that answers buyer questions, qualifies budget and timeline, and books directly onto your team calendar.',
      offerings: [
        'Custom knowledge base grounding',
        'Instant calendar booking',
        'Lead scoring & intent routing',
        'Human escalation triggers',
        'CRM transcript logging',
        'Multi-channel SMS fallback',
      ],
      quote:
        'Buyer inquiries used to sit overnight. Now AI qualifies properties and books viewings 24/7 — bookings doubled.',
      author: 'Michael Tran',
      role: 'Founder & CEO, Skyline Realty Group',
      mediaKey: 'chatbot',
    },
    {
      id: 'crm',
      number: '03',
      category: 'CRM & Pipeline Ops',
      title: 'Your reps sell. The system does the admin.',
      description:
        'Automated lead enrichment, stage transitions, meeting prep briefs, and persistent follow-up cadences inside HubSpot, Salesforce, Pipedrive, or Close.',
      offerings: [
        'Automated lead enrichment',
        'Dynamic stage progression',
        'Call summary & next-step sync',
        'Stale-deal resurrection alerts',
        'No-show rescheduling flows',
        'Clean attribution tracking',
      ],
      quote:
        'Our CRM now runs itself. Demo bookings rose 40% and reps no longer spend Fridays cleaning up deal records.',
      author: 'Sarah Mitchell',
      role: 'COO, BrightPath SaaS',
      mediaKey: 'crm',
    },
    {
      id: 'acquisition',
      number: '04',
      category: 'Paid Acquisition & Nurture',
      title: 'Personalization that feels timely, not spammy.',
      description:
        'We build high-converting landing pages, manage Meta and Google ad campaigns, and connect adaptive email and SMS sequences that react to real buyer behavior.',
      offerings: [
        'Conversion-focused landing pages',
        'Meta & Google Ads management',
        'Behavior-triggered email & SMS',
        'Abandoned flow recovery',
        'Creative & copy iteration',
        'Cost-per-booked-call tracking',
      ],
      quote:
        'Marketing automation finally feels cohesive — ads, landing page, and lifecycle triggers work as one revenue engine.',
      author: 'Laura Martinez',
      role: 'CMO, Elevate Commerce Co.',
      mediaKey: 'acquisition',
    },
    {
      id: 'dashboards',
      number: '05',
      category: 'Executive Dashboards',
      title: 'Know the numbers before the Monday meeting.',
      description:
        'Live client portal reporting that turns raw execution logs, pipeline velocity, and ad spend into clear hours-saved and dollars-influenced metrics.',
      offerings: [
        'Live execution telemetry',
        'Hours-saved ROI accounting',
        'Pipeline & conversion funnels',
        'Monthly executive narratives',
        'Role-based client portal access',
        'Automated PDF board exports',
      ],
      quote:
        'Security and visibility were non-negotiable for us. Raijuu delivered both in a dashboard our leadership actually checks.',
      author: 'Alex Johnson',
      role: 'Head of Operations, Finovate Consulting',
      mediaKey: 'dashboards',
    },
  ],
} as const;

export interface ProcessPhase {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_CONTENT = {
  heading: 'Strategy to production in weekly sprints.',
  subtext:
    'One senior team owns discovery, architecture, build, and ongoing tune-ups. You review working systems every Friday — never a surprise on launch day.',
  phases: [
    {
      id: 'audit',
      number: '01',
      label: 'P&L Audit',
      title: 'We audit where hours and revenue leak',
      description:
        'A focused working session plus async stack review. We identify the highest-payback bottleneck across lead capture, CRM follow-ups, and internal ops.',
      deliverable: 'Bottleneck map & payback estimate in 48 hours',
    },
    {
      id: 'blueprint',
      number: '02',
      label: 'Blueprint',
      title: 'You approve the exact architecture',
      description:
        'We present the trigger-to-outcome flow, tool integrations, security posture, and ROI math. If the numbers do not justify the build, we tell you upfront.',
      deliverable: 'Signed workflow blueprint & fixed milestone plan',
    },
    {
      id: 'build',
      number: '03',
      label: 'Friday Demos',
      title: 'We build and verify on real data',
      description:
        'Every Friday you see a live demo running against your actual records, leads, and CRM sandbox. We stress-test edge cases before a single customer touches it.',
      deliverable: 'Weekly live walkthrough + staging QA sign-off',
    },
    {
      id: 'launch',
      number: '04',
      label: 'Live Tune-Ups',
      title: 'Production monitoring & monthly tuning',
      description:
        'Once live, your systems report uptime and hours saved inside your Raijuu Portal. We monitor exceptions, tune prompts, and expand workflows as you scale.',
      deliverable: '24/7 error alerting + monthly ROI report',
    },
  ] as readonly ProcessPhase[],
  videoCard: {
    eyebrow: 'Inside the Build',
    title: 'Watch how a Raijuu sprint goes from raw workflow audit to live production in 14 days.',
    duration: '01:45 Reel',
    caption: 'Live n8n orchestration, AI qualification routing & portal telemetry walkthrough',
    ctaLabel: 'Watch Build Reel',
  },
  closingLine:
    'The first real run is never the first live run — every system is battle-tested on your own data before go-live.',
} as const;

export interface TeamMember {
  number: string;
  name: string;
  role: string;
  specialty: string;
  mediaKey: TeamMediaKey;
}

export const TEAM_CONTENT = {
  heading: 'One senior squad from scoping to production.',
  members: [
    {
      number: '01',
      name: 'Ramon A. Vallejera, Jr.',
      role: 'Founder & CEO',
      specialty:
        'Leads P&L-first automation strategy and revenue architecture, ensuring every workflow pays back in measurable hours and pipeline lift.',
      mediaKey: 'ramon',
    },
    {
      number: '02',
      name: 'Stephanie A. Anacio',
      role: 'Head of Finance & Operations',
      specialty:
        'Owns unit-economics modeling, payback verification, and operational governance across multi-department client rollouts.',
      mediaKey: 'stephanie',
    },
    {
      number: '03',
      name: 'Li Joon Ki',
      role: 'Design & Systems Lead',
      specialty:
        'Architects conversion-engineered landing experiences, interactive AI interfaces, and executive reporting dashboards.',
      mediaKey: 'joonki',
    },
    {
      number: '04',
      name: 'Marcus Vance',
      role: 'Principal Automation Engineer',
      specialty:
        'Builds fault-tolerant n8n workflows, custom REST/GraphQL connectors, webhook dead-letter recovery, and encrypted data pipelines.',
      mediaKey: 'marcus',
    },
    {
      number: '05',
      name: 'Rebecca Chen',
      role: 'Growth & Acquisition Lead',
      specialty:
        'Runs Meta and Google acquisition funnels paired with behavior-driven email and SMS nurture sequences that book qualified calls.',
      mediaKey: 'rebecca',
    },
    {
      number: '06',
      name: 'Elena Rostova',
      role: 'Client Delivery Lead',
      specialty:
        'Directs weekly Friday sprint demos, live-data QA, team enablement training, and ongoing monthly optimization cadences.',
      mediaKey: 'elena',
    },
  ] as readonly TeamMember[],
  hiring: {
    title: 'Want to automate with the squad?',
    description:
      'Whether you need a custom workflow audit for your company or want to build production AI systems alongside our engineers, start a conversation.',
    ctaLabel: 'Book Your Scoping Call',
    ctaHref: '#contact',
  },
} as const;

export interface TestimonialMetric {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export const TESTIMONIALS_CONTENT: {
  featured: { quote: string; author: string; role: string };
  rating: { score: string; caption: string };
  metrics: readonly TestimonialMetric[];
  cards: ReadonlyArray<{
    quote: string;
    author: string;
    role: string;
    company: string;
    avatarIndex: number;
  }>;
  founderCta: {
    statement: string;
    quote: string;
    author: string;
    role: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
} = {
  featured: {
    quote:
      'Our enrollment used to depend on manual follow-ups and messy spreadsheets. Raijuu automated lead qualification, calendar booking, reminders, and CRM updates — conversion jumped 35% in a single quarter.',
    author: 'Daniel Kim',
    role: 'Founder, ScaleLabs Education',
  },
  rating: {
    score: '4.9/5',
    caption: 'Client satisfaction across 50+ deployed systems',
  },
  metrics: [
    {
      target: 500,
      suffix: '+',
      label: 'Hours saved weekly across active client teams',
    },
    {
      target: 35,
      prefix: '+',
      suffix: '%',
      label: 'Average conversion lift within 90 days',
    },
    {
      target: 99.4,
      suffix: '%',
      decimals: 1,
      label: 'Production workflow reliability & uptime',
    },
    {
      target: 5,
      suffix: 'x',
      label: 'Faster speed-to-lead on inbound inquiries',
    },
  ],
  cards: [
    {
      quote:
        'We were drowning in repetitive admin across sales and fulfillment. Raijuu’s system gave us 30+ hours back every week while our close rate climbed.',
      author: 'David Lee',
      role: 'Founder',
      company: 'Atodio Studio',
      avatarIndex: 0,
    },
    {
      quote:
        'They gave us clarity first, execution second. Our CRM runs itself now — demo bookings are up 40% and inconsistent follow-up is gone.',
      author: 'Sarah Mitchell',
      role: 'COO',
      company: 'BrightPath SaaS',
      avatarIndex: 1,
    },
    {
      quote:
        'Admin dropped nearly 50% and qualified buyer appointments doubled. The ROI hit faster than our board forecast, and it keeps scaling.',
      author: 'Michael Tran',
      role: 'Founder & CEO',
      company: 'Skyline Realty Group',
      avatarIndex: 2,
    },
  ],
  founderCta: {
    statement:
      'Skip the 6-week agency discovery theater. See your exact automation blueprint in 60 seconds.',
    quote:
      'Every workflow we ship is tied to two numbers: hours reclaimed for your team and qualified revenue added to your pipeline.',
    author: 'Ramon A. Vallejera, Jr.',
    role: 'Founder & CEO, Raijuu',
    primaryCtaLabel: 'Run 60s AI Audit',
    primaryCtaHref: '/demo',
    secondaryCtaLabel: 'Client Portal',
    secondaryCtaHref: '/app',
  },
};

export const CASE_STUDY_CONTENT = {
  eyebrow: 'Verified Client Outcome',
  title: 'How ScaleLabs grew enrollment 35% in 90 days without adding headcount.',
  meta: [
    { label: 'Client', value: 'ScaleLabs Education' },
    { label: 'Deployment', value: '14-Day Sprint · 90-Day Audit' },
    { label: 'Architecture', value: 'AI Concierge · CRM · n8n' },
  ] as const,
  stats: [
    { value: '+35', suffix: '%', label: 'Enrollment conversion lift' },
    { value: '3', suffix: 'x', label: 'Qualified lead engagement' },
  ] as const,
  tags: [
    '24/7 AI Qualification',
    'Calendar Routing',
    'Automated CRM Sync',
    'SMS & Email Reminders',
  ],
  quote:
    'We stopped losing prospective students overnight. Every inquiry gets answered, qualified, and booked onto an advisor calendar before our team logs in at 9 AM.',
  author: 'Daniel Kim',
  role: 'Founder',
  company: 'ScaleLabs Education',
  ctaLabel: 'Generate Your 60s Automation Blueprint',
  ctaHref: '/demo',
} as const;

export interface PricingTier {
  id: 'more-leads' | 'more-sales' | 'less-admin';
  name: string;
  tagline: string;
  price: string;
  period: string;
  popular: boolean;
  summary: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_CONTENT = {
  headingBright: 'Productized retainers.',
  headingMuted: 'Built for fast payback, not agency bloat.',
  trustNote: 'No long-term lock-in · Weekly Friday demos · Portal access included',
  discoveryNote:
    'Unsure which tier matches your current stack? Run our 60-second AI Audit or book a scoping call — we calculate payback before you commit.',
  tiers: [
    {
      id: 'more-leads',
      name: 'More Leads',
      tagline: 'Catch every inbound visitor, even at 2 AM.',
      price: '$299',
      period: '/mo',
      popular: false,
      summary:
        'Ideal for service businesses and lean teams ready to turn website traffic into qualified, calendar-booked conversations 24/7.',
      features: [
        'High-converting custom landing page',
        '24/7 AI qualification & booking chatbot',
        'CRM + calendar + inbox sync',
        'Instant SMS & email lead alerts',
        'Raijuu Client Portal reporting access',
      ],
      ctaLabel: 'Start with More Leads',
      ctaHref: '#contact',
    },
    {
      id: 'more-sales',
      name: 'More Sales',
      tagline: 'Fill the funnel and automate the follow-up.',
      price: '$499',
      period: '/mo',
      popular: true,
      summary:
        'Our most popular growth engine: combines conversion capture with managed Meta & Google ads plus adaptive multi-touch follow-ups.',
      features: [
        'Everything in More Leads included',
        'Managed Meta & Google Ads campaigns',
        'Adaptive email & SMS follow-up sequences',
        'Automated no-show recovery & reminders',
        'Weekly performance & attribution report',
      ],
      ctaLabel: 'Scale with More Sales',
      ctaHref: '#contact',
    },
    {
      id: 'less-admin',
      name: 'Less Admin',
      tagline: 'Marketing, sales, and back-office ops run themselves.',
      price: 'From $1,999',
      period: '/mo',
      popular: false,
      summary:
        'Full-stack custom workflow automation across your CRM, billing, onboarding, and executive dashboards — scoped directly with our engineers.',
      features: [
        'Everything in More Sales included',
        'Custom n8n & API workflow automations',
        'Lead-to-close & client onboarding automation',
        'Live executive KPI & ROI dashboards',
        'One-time scoping fee confirmed on fit call',
      ],
      ctaLabel: 'Automate Operations',
      ctaHref: '#contact',
    },
  ] as readonly PricingTier[],
} as const;

export type FaqCategory = 'General' | 'Pricing' | 'Process' | 'Security';

export interface FaqItem {
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CONTENT = {
  heading: 'Questions, answered plainly.',
  categories: ['General', 'Pricing', 'Process', 'Security'] as readonly FaqCategory[],
  supportEmail: 'hello@raijuu.ai',
  items: [
    {
      category: 'General',
      question: 'How is Raijuu different from hiring a freelancer or a big agency?',
      answer:
        'A freelancer usually hands over a fragile zap and disappears. Traditional agencies charge $5k–$15k/month for multi-month discovery decks. Raijuu sits in the middle: productized pricing from $299/month, with one senior team owning strategy, engineering, Friday demos, and ongoing maintenance.',
    },
    {
      category: 'General',
      question: 'What industries do you work with?',
      answer:
        'We deploy across B2B SaaS, real estate, education, e-commerce, financial consulting, and digital agencies. Any business running on inbound leads, CRM pipelines, and repetitive multi-tool handoffs sees fast payback.',
    },
    {
      category: 'General',
      question: 'Do we need technical knowledge on our team?',
      answer:
        'Zero. We handle architecture, API connections, prompt grounding, error handling, and ongoing tune-ups. Your team uses your existing CRM and our clean Raijuu Portal — no scripts or code to maintain.',
    },
    {
      category: 'Pricing',
      question: 'How much does AI workflow automation cost?',
      answer:
        'Plans start at $299/month (More Leads: landing page + 24/7 AI booking chatbot + CRM sync), $499/month (More Sales: adds managed Meta & Google Ads plus adaptive email/SMS follow-ups), and from $1,999/month (Less Admin: custom workflow automations and ops integrations, plus a one-time scoping fee confirmed on your fit call).',
    },
    {
      category: 'Pricing',
      question: 'What ROI can we realistically expect?',
      answer:
        'Clients commonly reclaim 30+ hours per week in manual admin and see 30%–40% lifts in lead-to-booked-call conversion within the first 90 days. Before any custom build begins, we calculate the exact payback math inside your blueprint.',
    },
    {
      category: 'Process',
      question: 'How long does implementation take?',
      answer:
        'More Leads and More Sales launch rapidly because their architecture is productized — typically within 10–14 days. Custom Less Admin pipelines are scoped in milestones with live demos every Friday so nothing surprises you on launch day.',
    },
    {
      category: 'Process',
      question: 'What happens if an API or third-party tool changes?',
      answer:
        'Every production workflow includes automated failure detection, dead-letter queuing, and active monitoring by our engineering team. When a tool updates its webhook schema, we patch and verify it before your team notices.',
    },
    {
      category: 'Security',
      question: 'How do you protect our customer and company data?',
      answer:
        'We enforce end-to-end TLS encryption, scoped API tokens, role-based access control (RBAC), and strict data minimization by default. Credentials live in an isolated vault, and your data is never used to train public AI models.',
    },
  ] as readonly FaqItem[],
} as const;

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: readonly string[];
  imageIndex: 0 | 1;
}

export const INSIGHTS_CONTENT = {
  heading: 'Playbooks from production builds.',
  description:
    'Field notes on speed-to-lead AI systems, CRM hygiene, and resilient workflow engineering — straight from our delivery team.',
  ctaLabel: 'Run Free 60s Audit',
  ctaHref: '/demo',
  articles: [
    {
      id: 'speed-to-lead-architecture',
      category: 'Revenue Systems',
      date: 'Nov 2026',
      readTime: '5 min read',
      title: 'Why 5-minute lead response is already too late — and how 24/7 AI qualification fixes it.',
      excerpt:
        'A breakdown of the exact trigger, enrichment, and calendar-routing architecture that lifted ScaleLabs enrollment conversion by 35% in 90 days.',
      takeaways: [
        'Route inbound form and chat leads through structured intent scoring in under 15 seconds.',
        'Ground AI qualification agents strictly on approved pricing, eligibility, and FAQ docs to eliminate hallucinations.',
        'Log full transcripts and structured fields directly to HubSpot or Salesforce before the rep joins the call.',
      ],
      imageIndex: 0,
    },
    {
      id: 'resilient-workflow-design',
      category: 'Operations Engineering',
      date: 'Nov 2026',
      readTime: '6 min read',
      title: 'The hidden cost of fragile Zaps: designing workflows with dead-letter queues and real-data QA.',
      excerpt:
        'How we structure production n8n automations so silent webhook drops, duplicate leads, and rate-limit spikes never corrupt your pipeline.',
      takeaways: [
        'Idempotency keys prevent duplicate CRM contacts and double-sent client emails during retries.',
        'Dead-letter capture lets engineers replay failed payloads without losing a single inbound prospect.',
        'Weekly Friday testing against real historical records catches 95% of edge cases prior to cutover.',
      ],
      imageIndex: 1,
    },
  ] as readonly [InsightArticle, InsightArticle],
} as const;

export const CONTACT_CONTENT = {
  heading: 'Tell us where work is stalling. We will map the payback.',
  deliverables: [
    '48-Hour Bottleneck Audit — Pinpoint the manual handoffs costing your team hours and qualified pipeline.',
    'Clear Payback Math — See projected hours reclaimed and conversion lift before committing to a build.',
    'Same-Team Execution — Work directly with the senior engineers who build and monitor your stack.',
  ] as readonly string[],
  quote:
    'Raijuu replaced five brittle spreadsheets and manual follow-up habits with one system that runs every day without babysitting.',
  quoteAuthor: 'Daniel Kim',
  quoteRole: 'Founder, ScaleLabs Education',
  serviceOptions: [
    'Workflow Automation',
    '24/7 AI Chatbot',
    'CRM & Follow-Ups',
    'Paid Ads & Funnel',
    'Executive Dashboards',
  ] as const,
  revenueOptions: [
    'Under $25k/mo',
    '$25k–$100k/mo',
    '$100k–$500k/mo',
    '$500k+/mo',
  ] as const,
  stats: [
    { value: '50+', label: 'Production systems shipped' },
    { value: '99%', label: 'Client retention & uptime' },
  ] as const,
} as const;

export const FOOTER_CONTENT = {
  tagline: 'AI automation systems that give your team back hours every week.',
  location: 'Remote-first · Serving US, APAC & Global Growth Teams',
  founderQuote:
    'We start with your P&L, not the hype — shipping reliable workflows that pay for themselves fast.',
  founderName: 'Ramon A. Vallejera, Jr.',
  founderRole: 'Founder & CEO, Raijuu',
  email: 'hello@raijuu.ai',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
  ] as const,
  links: [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Case Study', href: '#case-study' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
    { label: '60s AI Audit', href: '/demo' },
    { label: 'Client Portal', href: '/app' },
  ] as const,
  copyright: '© 2026 Raijuu AI Automation. All rights reserved.',
} as const;
