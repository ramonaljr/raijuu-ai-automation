// Content for the public marketing site (light, Runbook-inspired rebuild).
// Everything here is placeholder until real work, numbers and photos replace it.
// Copy rules: plain words, no em dashes, never name the CRM or workflow engine.

export const SITE = {
  name: 'Raijuu',
  legalName: 'Raijuu AI Automation',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://raijuu.ai',
  email: 'hello@raijuu.ai',
  slogan: ['Every lead,', 'answered.'] as const,
  description:
    'We build the website, the funnel and the automations that reply, book and follow up while you are with customers. Live in 14 days.',
};

export type Img = { src: string; alt: string };

const img = (name: string, alt: string): Img => ({ src: `/media/site/${name}.jpg`, alt });

export const PHOTOS = {
  hero: img('hero', 'A small team talking in a sunlit office with the city skyline outside'),
  owner: img('owner', 'A business owner taking a call at his workshop desk'),
  web: img('web', 'A designer working on a website layout in a brick studio'),
  funnels: img('funnels', 'Two colleagues mapping a lead flow on a whiteboard'),
  automation: img('automation', 'Someone working on a laptop by a window at night'),
  clinic: img('clinic', 'A calm clinic reception desk in the evening'),
  salon: img('salon', 'A warm hair salon with mirrors and chairs'),
  roofing: img('roofing', 'Two roofers working on a house at golden hour'),
  cpa: img('cpa', 'An accountant reviewing papers at a lamp-lit desk'),
  retail: img('retail', 'A small retail shop with shelves of goods'),
  team: img('team', 'The team planning together around a table'),
  phone: img('phone', 'A phone on a desk next to a coffee cup'),
  city: img('city', 'A city street at night seen from above'),
  window: img('window', 'Someone looking out of an apartment window'),
  couch: img('couch', 'An owner relaxing at home in the evening'),
  contractor: img('contractor', 'A contractor reviewing plans on site'),
};

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Funnels', href: '/services/funnels' },
      { label: 'Automation', href: '/services/automation' },
      { label: 'Industries', href: '/industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Work', href: '/work' },
      { label: 'Process', href: '/process' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'About', href: '/about' },
      { label: 'Insights', href: '/insights' },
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

/* ───────────── Services ───────────── */

export type Service = {
  slug: string;
  name: string;
  short: string;
  headline: [string, string];
  intro: string;
  photo: Img;
  toast: { time: string; label: string };
  tags: string[];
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
    short: 'Fast sites that turn visitors into enquiries.',
    headline: ['Websites that', 'start conversations.'],
    intro:
      'A fast, clear website written for your customers, with a chat that answers questions and books calls when you cannot.',
    photo: PHOTOS.web,
    toast: { time: '22:03', label: 'Site live · 98 performance' },
    tags: ['Next.js', 'SEO', 'Analytics', 'Hosting'],
    fixes: 'Slow pages, weak first impressions and visitors who leave without asking anything.',
    flowTitle: 'From first visit to first message.',
    flow: [
      { time: '21:40', event: 'Visit', title: 'Search', text: 'Someone finds you on Google or a map listing.' },
      { time: '21:40', event: 'Page loaded', title: 'Fast page', text: 'Loads in under two seconds on a phone.' },
      { time: '21:41', event: 'Question', title: 'Chat', text: 'The site chat answers prices, hours and service area.' },
      { time: '21:41', event: 'Details sent', title: 'Enquiry', text: 'Name and number land in your pipeline.' },
      { time: '21:42', event: 'Call booked', title: 'Booked', text: 'They pick a time that suits your calendar.' },
    ],
    included: [
      { title: 'Custom design', text: 'Built for your business, not a theme with your logo on it.' },
      { title: 'Copy that sells', text: 'We write every page in the words your customers use.' },
      { title: 'Site chat', text: 'Answers common questions and books calls around the clock.' },
      { title: 'Local SEO', text: 'Set up so nearby customers can find you.' },
      { title: 'Analytics', text: 'See where visitors come from and what they do.' },
      { title: 'Hosting and care', text: 'We keep it fast, safe and up to date.' },
    ],
    faq: [
      { q: 'Do I need to write anything?', a: 'No. We interview you for 30 minutes and write the pages from that.' },
      { q: 'Can I edit it later?', a: 'Yes. Small changes are included, or we can show you how to make them.' },
      { q: 'What about my current domain?', a: 'We move it over for you. Your email stays as it is.' },
    ],
    stats: [
      { value: '14 days', label: 'To launch' },
      { value: '< 2 sec', label: 'Phone load time' },
      { value: '24/7', label: 'Chat answers' },
    ],
  },
  {
    slug: 'funnels',
    name: 'Funnels',
    short: 'Landing pages, forms and booking that turn clicks into calls.',
    headline: ['Funnels that turn clicks', 'into booked calls.'],
    intro:
      'We plan, write and build the pages behind your ads, then reply to every new lead in seconds so they book before they cool off.',
    photo: PHOTOS.funnels,
    toast: { time: '21:47', label: 'Funnel page published' },
    tags: ['Landing pages', 'Forms', 'Booking', 'Ads'],
    fixes: 'Ad money spent on clicks that never become calls, and leads that wait hours for a reply.',
    flowTitle: 'From cold scroller to confirmed booking.',
    flow: [
      { time: '21:42', event: 'Ad clicked', title: 'Ad', text: 'A short ad on Meta or Google sends people to one page.' },
      { time: '21:42', event: 'Page viewed', title: 'Landing page', text: 'One offer, one action, no menu to wander off into.' },
      { time: '21:43', event: 'Details submitted', title: 'Form', text: 'Three or four questions that sort good leads from tyre kickers.' },
      { time: '21:43', event: 'Instant text sent', title: 'Instant text', text: 'A friendly text goes out within seconds.' },
      { time: '21:45', event: 'Call booked', title: 'Booked call', text: 'They pick a time and get reminders before it.' },
    ],
    included: [
      { title: 'Landing pages', text: 'Built for one offer and tested on phones first.' },
      { title: 'Offer and copy', text: 'We help shape what you sell and write every word.' },
      { title: 'Lead forms', text: 'Short forms that ask the questions that matter.' },
      { title: 'Calendar booking', text: 'Booking straight into your calendar, with reminders.' },
      { title: 'Text and email follow-up', text: 'Replies in seconds, then gentle nudges for a week.' },
      { title: 'Pipeline tracking', text: 'Every lead tracked from click to closed.' },
    ],
    faq: [
      { q: 'Do you run the ads too?', a: 'On the Grow plan, yes. We set up and manage Meta and Google ads.' },
      { q: 'How fast is the first reply?', a: 'Within seconds of the form being sent, day or night.' },
      { q: 'What if a lead is not a fit?', a: 'The form questions filter them out before they reach your calendar.' },
    ],
    stats: [
      { value: '5 sec', label: 'First reply' },
      { value: '3 steps', label: 'Ad to call' },
      { value: '14 days', label: 'To launch' },
    ],
  },
  {
    slug: 'automation',
    name: 'Automation',
    short: 'Replies, follow-ups and reminders that run while you work.',
    headline: ['The busywork,', 'handled for you.'],
    intro:
      'Missed calls get a text back. Quotes get chased. Reviews get asked for. Invoices go out. You stay with your customers.',
    photo: PHOTOS.automation,
    toast: { time: '21:42', label: 'Text reply sent' },
    tags: ['CRM', 'Text back', 'Reviews', 'Invoices'],
    fixes: 'Slow replies, forgotten follow-ups and evenings spent on admin.',
    flowTitle: 'One missed call, handled start to finish.',
    flow: [
      { time: '18:02', event: 'Missed call', title: 'Missed call', text: 'You are on a job and cannot pick up.' },
      { time: '18:02', event: 'Text back sent', title: 'Text back', text: 'They get a text asking how you can help.' },
      { time: '18:05', event: 'Reply received', title: 'Reply', text: 'The answer is saved to their contact record.' },
      { time: '18:09', event: 'Call booked', title: 'Booked', text: 'A booking link closes the loop.' },
      { time: '21:15', event: 'Review requested', title: 'Review', text: 'After the job, a review request goes out.' },
    ],
    included: [
      { title: 'CRM setup', text: 'One place for every contact, conversation and deal.' },
      { title: 'Missed-call text back', text: 'Nobody who calls you goes unanswered.' },
      { title: 'Follow-up sequences', text: 'Quotes and no-shows get followed up for you.' },
      { title: 'Review requests', text: 'Happy customers are asked at the right moment.' },
      { title: 'Invoices and reminders', text: 'Bills go out and late ones get a polite nudge.' },
      { title: 'Custom workflows', text: 'Anything repeatable in your week, we can usually automate.' },
    ],
    faq: [
      { q: 'Do I need new software?', a: 'Usually not. We connect what you already use and add only what is missing.' },
      { q: 'What if something breaks?', a: 'Tell us and we fix it. Grow and Automate plans include monitoring.' },
      { q: 'Will it sound like a robot?', a: 'No. We write every message in your voice and you approve them first.' },
    ],
    stats: [
      { value: '24/7', label: 'Always on' },
      { value: '0', label: 'Missed calls ignored' },
      { value: '10+ hrs', label: 'Admin saved a week' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ───────────── Industries ───────────── */

export type Industry = { slug: string; name: string; tags: [string, string]; text: string; photo: Img };

export const INDUSTRIES: Industry[] = [
  { slug: 'home-services', name: 'Home services', tags: ['Missed calls', 'Text back'], text: 'Plumbers, electricians and cleaners who are on the job when the phone rings.', photo: PHOTOS.owner },
  { slug: 'clinics', name: 'Clinics', tags: ['Bookings', 'Reminders'], text: 'Dental, medical and wellness clinics that need full calendars and fewer no-shows.', photo: PHOTOS.clinic },
  { slug: 'salons', name: 'Salons & spas', tags: ['Booking', 'Retention'], text: 'Salons and spas that want rebookings and reviews without chasing.', photo: PHOTOS.salon },
  { slug: 'contractors', name: 'Contractors', tags: ['Fast response', 'Estimates'], text: 'Roofers, builders and landscapers where the first to reply wins the quote.', photo: PHOTOS.roofing },
  { slug: 'consultants', name: 'Consultants & coaches', tags: ['Conversion', 'Nurture'], text: 'Consultants and coaches who sell time and need warm, booked calls.', photo: PHOTOS.funnels },
  { slug: 'professional', name: 'CPAs & professional services', tags: ['Intake', 'Follow-up'], text: 'Accountants, law firms and insurance agents with busy seasons and long intakes.', photo: PHOTOS.cpa },
  { slug: 'ecommerce', name: 'E-commerce', tags: ['Abandoned carts', 'Support'], text: 'Online stores that lose sales to slow answers and abandoned carts.', photo: PHOTOS.automation },
  { slug: 'retail', name: 'Retail', tags: ['Foot traffic', 'Repeat visits'], text: 'Local shops that want more visits and customers who come back.', photo: PHOTOS.retail },
];

/* ───────────── Work (all samples) ───────────── */

export type Work = {
  slug: string;
  name: string;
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
  quote: { text: string; name: string; role: string };
  liveIn: string;
};

export const WORK: Work[] = [
  {
    slug: 'sample-clinic',
    name: 'Sample Clinic',
    industry: 'Clinics',
    metric: '3×',
    metricLabel: 'Booked calls',
    services: 'Funnel · Automation',
    photo: PHOTOS.clinic,
    summary: 'After-hours calls now get a text and a booking link.',
    headline: ['Every missed call now gets a text,', 'and the diary fills itself.'],
    story: [
      'The clinic was losing patients who called after hours. Nobody could reply until the next morning, and by then most had booked somewhere else.',
      'We added a missed-call text back, a short booking page and reminder texts. Patients now book themselves, often before the clinic opens.',
    ],
    before: { value: '9.4%', label: 'Calls never returned' },
    after: { value: '3.6%', label: 'Calls never returned' },
    timeline: [
      { time: '21:42', label: 'Missed call' },
      { time: '21:42', label: 'Text sent' },
      { time: '21:46', label: 'Reply: Thursday?' },
      { time: '21:46', label: 'Booked' },
    ],
    quote: {
      text: 'We used to spend every morning returning voicemails. Now patients book themselves before we even open.',
      name: 'S. C.',
      role: 'Owner, Sample Clinic',
    },
    liveIn: '12 days',
  },
  {
    slug: 'sample-salon',
    name: 'Sample Salon',
    industry: 'Salons & spas',
    metric: '2.4×',
    metricLabel: 'Rebookings',
    services: 'Web · Funnel',
    photo: PHOTOS.salon,
    summary: 'A new site with booking, plus rebook reminders after every visit.',
    headline: ['Clients rebook before', 'they leave the chair.'],
    story: [
      'The salon had a busy Instagram but an old site that sent people to a phone number. Most enquiries came in while the team was with clients.',
      'We built a new booking site and set up rebook reminders and review requests after each visit.',
    ],
    before: { value: '18%', label: 'Clients who rebooked' },
    after: { value: '43%', label: 'Clients who rebooked' },
    timeline: [
      { time: '16:10', label: 'Visit finished' },
      { time: '16:12', label: 'Thank you text' },
      { time: '09:00', label: 'Rebook reminder' },
      { time: '09:04', label: 'Booked' },
    ],
    quote: { text: 'Our chairs are full and nobody is glued to the phone anymore.', name: 'M. R.', role: 'Owner, Sample Salon' },
    liveIn: '14 days',
  },
  {
    slug: 'sample-roofing',
    name: 'Sample Roofing',
    industry: 'Contractors',
    metric: '+42%',
    metricLabel: 'Leads',
    services: 'Automation · Web',
    photo: PHOTOS.roofing,
    summary: 'Quotes get chased automatically until they get a yes or a no.',
    headline: ['First to reply,', 'first to quote.'],
    story: [
      'Roof enquiries went to three or four contractors at once. The crew was on roofs all day, so replies came late.',
      'We set up instant replies, a quick photo upload form and a follow-up sequence for every quote sent.',
    ],
    before: { value: '6 hrs', label: 'Average first reply' },
    after: { value: '1 min', label: 'Average first reply' },
    timeline: [
      { time: '10:15', label: 'Form sent' },
      { time: '10:15', label: 'Reply sent' },
      { time: '10:40', label: 'Photos uploaded' },
      { time: '14:00', label: 'Quote sent' },
    ],
    quote: { text: 'We win jobs now just because we answer first.', name: 'D. P.', role: 'Owner, Sample Roofing' },
    liveIn: '10 days',
  },
  {
    slug: 'sample-cpa-firm',
    name: 'Sample CPA Firm',
    industry: 'CPAs & professional services',
    metric: '4.1×',
    metricLabel: 'Bookings',
    services: 'Funnel · Automation',
    photo: PHOTOS.cpa,
    summary: 'Tax-season intake moved from email threads to one simple form.',
    headline: ['Tax season, without', 'the inbox chaos.'],
    story: [
      'Every spring the firm drowned in emails asking for appointments and documents.',
      'We built an intake form, a booking page and reminders that ask for missing documents before the appointment.',
    ],
    before: { value: '40 min', label: 'Admin per new client' },
    after: { value: '8 min', label: 'Admin per new client' },
    timeline: [
      { time: '08:30', label: 'Intake sent' },
      { time: '08:31', label: 'Booking link' },
      { time: '12:00', label: 'Docs reminder' },
      { time: '15:20', label: 'Docs received' },
    ],
    quote: { text: 'The busiest month of the year finally felt calm.', name: 'J. L.', role: 'Partner, Sample CPA Firm' },
    liveIn: '14 days',
  },
  {
    slug: 'sample-retail-store',
    name: 'Sample Retail Store',
    industry: 'Retail',
    metric: '+68',
    metricLabel: 'Calls a month',
    services: 'Web · Automation',
    photo: PHOTOS.retail,
    summary: 'A local site and a text list that brings regulars back.',
    headline: ['Regulars come back', 'when you ask them.'],
    story: [
      'The shop had loyal customers but no way to reach them when new stock arrived.',
      'We built a simple site with stock highlights and a text list customers join at the till.',
    ],
    before: { value: '0', label: 'Customers on a list' },
    after: { value: '640', label: 'Customers on a list' },
    timeline: [
      { time: '11:00', label: 'New stock in' },
      { time: '11:05', label: 'Text sent' },
      { time: '13:30', label: 'Calls start' },
      { time: '17:45', label: 'Sold out' },
    ],
    quote: { text: 'One text on a Tuesday and the shop is busy by lunch.', name: 'A. K.', role: 'Owner, Sample Retail Store' },
    liveIn: '9 days',
  },
];

export const getWork = (slug: string) => WORK.find((w) => w.slug === slug);

/* ───────────── Process ───────────── */

export const PROCESS = [
  { week: 'Week 1', title: 'Audit', text: 'We map where your leads come from and where they leak.', photo: PHOTOS.funnels },
  { week: 'Week 1', title: 'Map', text: 'We plan the pages, messages and workflows, and you approve them.', photo: PHOTOS.team },
  { week: 'Week 2', title: 'Build', text: 'We design, write and connect everything.', photo: PHOTOS.web },
  { week: 'Week 2', title: 'Launch', text: 'We test every path, go live and show you how it works.', photo: PHOTOS.automation },
  { week: 'Monthly', title: 'Ongoing', text: 'We watch the numbers, fix issues and improve what is working.', photo: PHOTOS.hero },
];

export const YOU_DO = ['A 20-minute discovery call', 'Share logins and brand files', 'Approve the plan and copy', 'Final sign-off', 'Run your business'];
export const WE_DO = ['Audit, strategy and plan', 'Design, copy and build', 'Connect your tools and calendar', 'Test, launch and train you', 'Monitor, report and improve'];

export const DELIVERABLES = [
  { kind: 'Live site', title: 'Your website', text: 'Fast, written for your customers, and yours to keep.' },
  { kind: 'Funnel', title: 'Lead funnel', text: 'Landing page, form and booking, tested on phones.' },
  { kind: 'Workflows', title: 'Automations', text: 'Replies, follow-ups and reminders, switched on.' },
  { kind: 'Video', title: 'Walkthrough', text: 'A short recording that shows how everything works.' },
];

/* ───────────── Pricing ───────────── */

export const TIERS = [
  {
    id: 'launch',
    name: 'Launch',
    price: '$299',
    period: '/mo',
    sub: 'Landing page + chatbot',
    featured: false,
    features: ['Custom landing page', 'Site chat that books calls', 'Calendar and inbox sync', 'Instant lead alerts', '14-day delivery'],
    cta: 'Start with Launch',
  },
  {
    id: 'grow',
    name: 'Grow',
    price: '$499',
    period: '/mo',
    sub: 'Ads + funnel',
    featured: true,
    features: ['Everything in Launch', 'Managed Meta and Google ads', 'Text and email follow-up', 'No-show reminders', 'Weekly results report'],
    cta: 'Start with Grow',
  },
  {
    id: 'automate',
    name: 'Automate',
    price: '$1,999+',
    period: '/mo',
    sub: 'Workflows',
    featured: false,
    features: ['Everything in Grow', 'Custom workflow automation', 'Onboarding and invoicing flows', 'Owner dashboard', 'Scales with your workflows'],
    cta: 'Talk about Automate',
  },
] as const;

export const COMPARE: { row: string; tiers: [boolean, boolean, boolean] }[] = [
  { row: 'Custom website or landing page', tiers: [true, true, true] },
  { row: 'Site chat that books calls', tiers: [true, true, true] },
  { row: 'Calendar and inbox sync', tiers: [true, true, true] },
  { row: 'CRM pipeline', tiers: [false, true, true] },
  { row: 'Managed ads', tiers: [false, true, true] },
  { row: 'Text and email follow-up', tiers: [false, true, true] },
  { row: 'Custom workflows', tiers: [false, false, true] },
  { row: 'Owner dashboard', tiers: [false, false, true] },
];

export const ADDONS = ['Extra landing pages', 'Copywriting bundle', 'Speed tune-up', 'Extra workflows'];

export const PRICING_NOTE = 'No long-term contract. Add-ons are quoted on the call.';

/* ───────────── Social proof, FAQ, team, log ───────────── */

export const TESTIMONIALS = [
  { quote: 'We stopped losing the calls we miss after six. They get a text before we have put the phone down.', name: 'S. L.', role: 'Founder, Sample Salon', photo: PHOTOS.salon },
  { quote: 'Our quotes get followed up without me thinking about it. That alone paid for the year.', name: 'D. P.', role: 'Owner, Sample Roofing', photo: PHOTOS.roofing },
  { quote: 'Patients book themselves now. The front desk finally has time for the people in the room.', name: 'S. C.', role: 'Owner, Sample Clinic', photo: PHOTOS.clinic },
];

export const FAQ = [
  { q: 'What exactly do you build?', a: 'Your website, the funnel behind your ads, and the automations that reply to leads, book calls and follow up. One team builds all three so they work together.' },
  { q: 'How long does it take?', a: 'Most builds go live in 14 days. Bigger automation projects are planned on the call.' },
  { q: 'Do I need new tools?', a: 'Usually not. We connect what you already use, like your calendar, inbox and payment tools, and add only what is missing.' },
  { q: 'What does it cost each month?', a: 'Plans start at $299 a month. The Automate plan starts at $1,999 and grows with the number of workflows.' },
  { q: 'What if something breaks?', a: 'Tell us and we fix it. Grow and Automate plans include monitoring, so we often spot issues before you do.' },
  { q: 'Who owns the website?', a: 'You do. If you ever leave, we hand everything over.' },
];

export const TEAM = [
  { name: 'Ramon A. Vallejera, Jr.', role: 'Founder' },
  { name: 'Stephanie A. Anacio', role: 'Operations' },
  { name: 'Li Joon Ki', role: 'Design' },
  { name: 'Marcus Vance', role: 'Automation' },
];

export const VALUES = [
  { title: 'Reply first', text: 'Speed wins leads. Everything we build starts with how fast a customer hears back.' },
  { title: 'Ship in two weeks', text: 'Small, finished and live beats big and almost done.' },
  { title: 'Plain words', text: 'No jargon on your site and none in our reports.' },
];

/* One sample night across client businesses. Loops in the Night log on the homepage. */
export const LIVE_LOG = [
  { time: '23:52', text: 'New lead from the website form', tag: 'Lead routing', workflow: 'Lead reply', result: 'Texted back in 4 sec, tagged by service, owner pinged.' },
  { time: '00:07', text: 'Proposal #318 signed', tag: 'Onboarding', workflow: 'Client onboarding', result: 'Invoice, welcome email and kickoff link sent.' },
  { time: '00:41', text: 'Missed call from a new number', tag: 'Missed calls', workflow: 'Missed-call text back', result: 'Texted back and booked for Thu 10:00.' },
  { time: '01:15', text: 'Cart left with 3 items', tag: 'E-commerce', workflow: 'Cart recovery', result: 'Reminder sent with the items, second nudge queued for noon.' },
  { time: '01:48', text: 'Quote #212 viewed, not signed', tag: 'Quotes', workflow: 'Quote follow-up', result: 'Friendly nudge set for 9:00, a day before it expires.' },
  { time: '02:14', text: 'Tax docs still missing', tag: 'Client intake', workflow: 'Document chase', result: 'Reminder two of three sent, upload link included.' },
  { time: '02:36', text: '5-star review left on Google', tag: 'Reviews', workflow: 'Review requests', result: 'Thank-you sent, review shared in the team chat.' },
  { time: '03:05', text: 'Monday report built', tag: 'Reporting', workflow: 'Owner report', result: 'Leads, bookings and revenue on one page, in your inbox at 7:00.' },
];

export const TOOLS = ['Google Calendar', 'Gmail', 'Outlook', 'Stripe', 'QuickBooks', 'Shopify', 'Meta Ads', 'Google Ads', 'Slack', 'Twilio', 'OpenAI', 'Next.js'];

export const BUSINESS_TYPES = ['Home services', 'Clinic', 'Salon', 'Contractor', 'Consultant', 'CPA / Professional', 'E-commerce', 'Retail'];
export const NEEDS = ['Website', 'Funnel', 'Automation', 'All of them'];
export const LEAD_VOLUME = ['1-20', '21-100', '100+', 'Not tracking yet'];

/* ───────────── Insights ───────────── */

export type Article = {
  slug: string;
  title: string;
  category: 'Guide' | 'Playbook' | 'Teardown';
  date: string;
  read: string;
  photo: Img;
  excerpt: string;
  sections: { heading: string; body: string[] }[];
  quote?: string;
  tryThis?: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'first-five-minutes',
    title: 'Why the first five minutes decide the sale',
    category: 'Guide',
    date: '2026-12-20',
    read: '5 min',
    photo: PHOTOS.phone,
    excerpt: 'Most leads choose whoever answers first. Here is how to be that business.',
    quote: 'Speed is not a courtesy. It is the part of sales you control most.',
    tryThis: ['Send a text reply within 60 seconds of every form', 'Route hot leads to whoever is free', 'Offer a booking link in the first message'],
    sections: [
      { heading: 'The speed window', body: ['When someone fills in your form, they are ready to talk right then. Ten minutes later they are on another site, or on the phone with someone else.', 'Replying in the first five minutes makes you far more likely to reach them than replying after half an hour.'] },
      { heading: 'Why a fast reply works', body: ['A quick reply tells people you are organised and that you want their business. It also catches them while they still have their phone in their hand.'] },
      { heading: 'How to reply fast without living on your phone', body: ['Set up an instant text that thanks them, asks one simple question and offers a booking link. You can follow up properly when you are free.'] },
    ],
  },
  {
    slug: 'what-a-funnel-is',
    title: 'What a funnel actually is',
    category: 'Guide',
    date: '2026-12-14',
    read: '4 min',
    photo: PHOTOS.funnels,
    excerpt: 'A funnel is the path from a stranger seeing you to a booked call. Nothing more mysterious.',
    sections: [
      { heading: 'Four steps', body: ['Someone sees an ad or post. They land on a page with one offer. They fill in a short form. They get a reply and book a time.'] },
      { heading: 'Where funnels leak', body: ['Most leaks happen between steps: a slow page, a long form or a slow reply. Fix the slowest step first.'] },
    ],
  },
  {
    slug: 'missed-call-text-back',
    title: 'Missed-call text back, explained',
    category: 'Playbook',
    date: '2026-12-08',
    read: '6 min',
    photo: PHOTOS.owner,
    excerpt: 'The simplest automation with the biggest payoff for busy owners.',
    tryThis: ['Keep the first text under 160 characters', 'Ask one question they can answer in a word', 'Sign it with your name, not your company'],
    sections: [
      { heading: 'What it does', body: ['When you miss a call, the caller gets a text from your business number within seconds, asking how you can help.'] },
      { heading: 'Why it works', body: ['People who call are ready to buy. A text keeps the conversation going until you can call back.'] },
    ],
  },
  {
    slug: 'landing-page-vs-website',
    title: 'Landing page vs website',
    category: 'Teardown',
    date: '2026-12-02',
    read: '5 min',
    photo: PHOTOS.web,
    excerpt: 'Why your ads should never point at your home page.',
    sections: [
      { heading: 'Different jobs', body: ['A website explains everything you do. A landing page sells one thing to one kind of visitor.'] },
      { heading: 'What to do', body: ['Send each ad to its own page with one offer and one button. Keep your website for people who already know you.'] },
    ],
  },
  {
    slug: 'the-follow-up-owners-skip',
    title: 'The follow-up most owners skip',
    category: 'Guide',
    date: '2026-11-24',
    read: '4 min',
    photo: PHOTOS.automation,
    excerpt: 'Quotes that go quiet are not lost. They just need a nudge.',
    sections: [
      { heading: 'The quiet quote', body: ['Most quotes are not rejected. People get busy and forget. A friendly check-in two days later wins many of them back.'] },
      { heading: 'Make it automatic', body: ['Set a sequence of three short messages over a week. Stop it the moment they reply.'] },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
