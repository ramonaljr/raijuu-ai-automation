import { ARTICLES, SERVICES, SITE, WORK } from '@/lib/site/content';

export const dynamic = 'force-static';

export function GET() {
  const base = SITE.url.replace(/\/$/, '');

  const lines = [
    '# Raijuu AI',
    '',
    `> Raijuu AI (${SITE.legalName}) designs and builds websites, lead funnels, and AI automations for service businesses. Websites start at ₱12,000 (Philippine pesos) setup, with an optional ₱999 monthly care plan for websites.`,
    '',
    'For complete structured details across services, tools, builds, process, pricing, industries, FAQ, and guides, read the full reference file:',
    '',
    `- [Full context](${base}/llms-full.txt): Complete plain-text reference of Raijuu AI services, pricing, builds, process, tools, FAQ, and articles.`,
    '',
    '## Core Pages',
    '',
    `- [Home](${base}/): Overview of Raijuu AI, how leads get answered, stack map, results, and booking.`,
    `- [Services](${base}/services): Overview of Web Development, Funnels, and AI Automation.`,
    `- [Tools & Stack](${base}/tools): Categorized list of tools Raijuu AI connects across web, funnels, CRM, chat, operations, and reporting.`,
    `- [Process](${base}/process): Step-by-step 14-day build schedule, responsibilities, deliverables, and commitments.`,
    `- [Pricing](${base}/pricing): Three packages: Website (₱12,000), Website plus CRM (₱29,999 and ₱2,499 a month), and Automate (₱59,999 and ₱4,999 a month). AI Automation setup starts at ₱5,000 per workflow, plus from ₱1,000 a month per workflow. The workflow with the highest monthly fee pays in full, and each extra one pays half its monthly fee. Other work has starting prices on the pricing page.`,
    `- [Industries](${base}/industries): Business sectors we build for, including home services, clinics, salons, contractors, consultants, CPAs, e-commerce, and retail.`,
    `- [Work](${base}/work): Working builds and architecture blueprints showing workflows before and after.`,
    `- [About](${base}/about): Founder profile (Ramon A. Vallejera, Jr.), studio story, timeline, and values.`,
    `- [FAQ](${base}/faq): Answers on scope, timelines, ownership, pricing, and ongoing support.`,
    `- [Book a call](${base}/book): Schedule a short discovery call.`,
    `- [Contact](${base}/contact): Send an inquiry to ${SITE.email}.`,
    `- [Demo](${base}/demo): Interactive product preview.`,
    '',
    '## Services',
    '',
    ...SERVICES.map(
      (service) => `- [${service.name}](${base}/services/${service.slug}): ${service.short}`,
    ),
    '',
    '## Working Builds',
    '',
    ...WORK.map(
      (item) => `- [${item.name}](${base}/work/${item.slug}): ${item.summary}`,
    ),
    '',
    '## Insights',
    '',
    ...ARTICLES.map(
      (article) => `- [${article.title}](${base}/insights/${article.slug}): ${article.excerpt}`,
    ),
    '',
    '## Legal',
    '',
    `- [Privacy Policy](${base}/privacy): How Raijuu AI Automation collects, isolates, protects, and deletes personal data.`,
    `- [Terms of Service](${base}/terms): Service scope, client ownership, billing, cancellation, and lawful messaging rules.`,
    `- [Cookie Policy](${base}/cookies): Strictly necessary and preference cookies, and how page views are counted without cookies.`,
    '',
    '## Contact',
    '',
    `- General: ${SITE.email}`,
    '- Privacy: privacy@raijuu.ai',
    `- Website: ${base}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
