import {
  ARTICLES,
  DELIVERABLES,
  FAQ_GROUPS,
  FOUNDER,
  INDUSTRIES,
  LEGAL_CONFIG,
  PROCESS,
  SERVICES,
  SITE,
  SLA_GUARANTEES,
  STACK_NODES,
  TOOL_GROUPS,
  VALUES,
  WE_DO,
  WORK,
  YOU_DO,
} from '@/lib/site/content';
import {
  ADDONS,
  BUNDLES,
  CARE_NOTES,
  CARE_PLANS,
  MONITORING_PLANS,
  PAYMENT_NOTE,
  PRICING_NOTE,
  SERVICE_PRICES,
  STARTER_OFFER,
  WEBSITES,
  describePrice,
  peso,
} from '@/lib/site/pricing';

export const dynamic = 'force-static';

function clean(text: string): string {
  return text.replace(/[\u2014\u2013]/g, '-');
}

export function GET() {
  const base = SITE.url.replace(/\/$/, '');
  const lines: string[] = [];

  lines.push(`# ${SITE.name} - Full Reference`);
  lines.push('');
  lines.push(`> ${clean(SITE.description)}`);
  lines.push('');
  lines.push(`- Legal Entity: ${LEGAL_CONFIG.companyLegalName}`);
  lines.push(`- Brand: ${LEGAL_CONFIG.brandName}`);
  lines.push(`- Focus: ${clean(SITE.tagline)}`);
  lines.push(`- Location: ${SITE.location}`);
  lines.push(`- Website: ${base}`);
  lines.push(`- Contact: ${LEGAL_CONFIG.contactEmail}`);
  lines.push(`- Privacy: ${LEGAL_CONFIG.privacyEmail}`);
  lines.push(`- Short index: ${base}/llms.txt`);
  lines.push('');

  // Leadership
  lines.push('## Leadership');
  lines.push('');
  lines.push(`- Founder: ${FOUNDER.name} (${FOUNDER.role})`);
  lines.push(`- Summary: ${clean(FOUNDER.summary)}`);
  lines.push(`- GitHub: ${FOUNDER.githubUrl}`);
  for (const item of FOUNDER.highlights) {
    lines.push(`- ${clean(item.label)}: ${clean(item.detail)}`);
  }
  lines.push('');

  // Services
  lines.push('## Services');
  lines.push('');
  for (const service of SERVICES) {
    lines.push(`### ${clean(service.name)}`);
    lines.push(`URL: ${base}/services/${service.slug}`);
    lines.push(`Summary: ${clean(service.answerCapsule)}`);
    lines.push(`Problem solved: ${clean(service.fixes)}`);
    lines.push('Included:');
    for (const item of service.included) {
      lines.push(`- ${clean(item.title)}: ${clean(item.text)}`);
    }
    lines.push('Key stats:');
    for (const stat of service.stats) {
      lines.push(`- ${clean(stat.value)} ${clean(stat.label)}`);
    }
    if (service.faq.length > 0) {
      lines.push('FAQ:');
      for (const item of service.faq) {
        lines.push(`- Q: ${clean(item.q)}`);
        lines.push(`  A: ${clean(item.a)}`);
      }
    }
    lines.push('');
  }

  // Stack Map & Tools
  lines.push('## Stack Map');
  lines.push('');
  for (const node of STACK_NODES) {
    lines.push(
      `- ${node.num} ${clean(node.title)} (${node.category}): ${clean(node.description)} Connects to: ${clean(node.connectsTo)}. URL: ${base}/tools${node.toolAnchor}`,
    );
  }
  lines.push('');

  lines.push('## Tools by Layer');
  lines.push('');
  for (const group of TOOL_GROUPS) {
    lines.push(`### ${group.num}. ${clean(group.title)} (${group.category})`);
    lines.push(`Summary: ${clean(group.summary)}`);
    lines.push(`Related service: ${base}/services/${group.relatedServiceSlug}`);
    for (const tool of group.tools) {
      lines.push(`- ${clean(tool.name)}: ${clean(tool.role)}`);
    }
    lines.push('');
  }

  // Working Builds
  lines.push('## Working Builds and Blueprints');
  lines.push('');
  for (const item of WORK) {
    lines.push(`### ${clean(item.title)} (${item.statusLabel}, ${item.year})`);
    lines.push(`URL: ${base}/work/${item.slug}`);
    lines.push(`Industry: ${clean(item.industry)} | Services: ${clean(item.services)} | Live in: ${clean(item.liveIn)}`);
    lines.push(`Headline result: ${clean(item.metric)} ${clean(item.metricLabel)}`);
    lines.push(`Before: ${clean(item.before.value)} (${clean(item.before.label)}) | After: ${clean(item.after.value)} (${clean(item.after.label)})`);
    lines.push(`Summary: ${clean(item.summary)}`);
    lines.push(`Integrations: ${item.integrations.map(clean).join(', ')}`);
    if (item.failsafe) {
      lines.push(`Failsafe - ${clean(item.failsafe.headline)}: ${clean(item.failsafe.desc)}`);
    }
    lines.push('');
  }

  // Process & SLA
  lines.push('## Process (14-Day Build)');
  lines.push('');
  for (const step of PROCESS) {
    lines.push(`- ${clean(step.week)} - ${clean(step.title)}: ${clean(step.text)}`);
  }
  lines.push('');
  lines.push(`Client role: ${YOU_DO.map(clean).join('; ')}.`);
  lines.push(`Raijuu AI role: ${WE_DO.map(clean).join('; ')}.`);
  lines.push('');
  lines.push('Deliverables:');
  for (const item of DELIVERABLES) {
    lines.push(`- ${clean(item.title)} (${clean(item.kind)}): ${clean(item.text)}`);
  }
  lines.push('');
  lines.push('Commitments:');
  for (const item of SLA_GUARANTEES) {
    lines.push(`- ${item.num} ${clean(item.title)}: ${clean(item.text)}`);
  }
  lines.push('');

  // Pricing
  lines.push('## Pricing');
  lines.push('');
  lines.push(clean(PRICING_NOTE));
  if (STARTER_OFFER.active) lines.push(`${STARTER_OFFER.label}: ${clean(STARTER_OFFER.text)}`);
  lines.push('');
  lines.push('### Websites');
  for (const item of WEBSITES) {
    lines.push(`- ${clean(item.name)}: ${describePrice(item)}. Includes: ${item.features.map(clean).join('; ')}.`);
  }
  lines.push('');
  lines.push('### Monthly maintenance (optional)');
  for (const plan of CARE_PLANS) {
    lines.push(`- ${clean(plan.name)}: ${peso(plan.monthly)} a month. ${plan.features.map(clean).join('; ')}.`);
  }
  for (const note of CARE_NOTES) lines.push(`- ${clean(note)}`);
  lines.push('');
  lines.push('### Funnels, chat, ads, and automation');
  for (const item of SERVICE_PRICES) {
    lines.push(`- ${clean(item.name)}: ${describePrice(item)}. ${clean(item.text)}`);
  }
  for (const plan of MONITORING_PLANS) {
    lines.push(`- Workflow monitoring, ${plan.name.toLowerCase()}: ${peso(plan.monthly)} a month.`);
  }
  lines.push('');
  lines.push('### Bundles');
  for (const item of BUNDLES) {
    lines.push(`- ${clean(item.name)}: ${describePrice(item)}. Includes: ${item.includes.map(clean).join('; ')}.`);
  }
  lines.push('');
  lines.push('### Add-ons');
  for (const addon of ADDONS) lines.push(`- ${clean(addon.title)}: ${addon.price}`);
  lines.push('');
  lines.push(clean(PAYMENT_NOTE));
  lines.push('');

  // Industries
  lines.push('## Industries');
  lines.push('');
  for (const ind of INDUSTRIES) {
    lines.push(
      `- ${clean(ind.name)} (${clean(ind.share)}): ${clean(ind.text)} Typical workflows: ${ind.typicalWorkflows.map(clean).join(', ')}.`,
    );
  }
  lines.push('');

  // Values
  lines.push('## Company Values');
  lines.push('');
  for (const val of VALUES) {
    lines.push(`- ${clean(val.title)}: ${clean(val.text)}`);
  }
  lines.push('');

  // FAQ
  lines.push('## Frequently Asked Questions');
  lines.push('');
  for (const group of FAQ_GROUPS) {
    lines.push(`### ${group.num}. ${clean(group.title)}`);
    for (const item of group.items) {
      lines.push(`- Q: ${clean(item.q)}`);
      lines.push(`  A: ${clean(item.a)}`);
    }
    lines.push('');
  }

  // Insights
  lines.push('## Insights and Guides');
  lines.push('');
  for (const article of ARTICLES) {
    lines.push(`### ${clean(article.title)}`);
    lines.push(`URL: ${base}/insights/${article.slug}`);
    lines.push(`Category: ${article.category} | Published: ${article.date} | Updated: ${article.updatedDate} | Read: ${article.read}`);
    lines.push(`Author: ${clean(article.author.name)} (${clean(article.author.role)})`);
    lines.push(`Summary: ${clean(article.tldr)}`);
    lines.push('');
  }

  // Contact & Legal
  lines.push('## Contact and Legal');
  lines.push('');
  lines.push(`- Book a call: ${base}/book`);
  lines.push(`- Contact form: ${base}/contact`);
  lines.push(`- General email: ${LEGAL_CONFIG.contactEmail}`);
  lines.push(`- Privacy email: ${LEGAL_CONFIG.privacyEmail}`);
  lines.push(`- Privacy Policy: ${base}/privacy`);
  lines.push(`- Terms of Service: ${base}/terms`);
  lines.push(`- Cookie Policy: ${base}/cookies`);
  lines.push(`- Effective date: ${LEGAL_CONFIG.effectiveDateFormatted}`);
  lines.push(`- Governing jurisdiction: ${clean(LEGAL_CONFIG.governingJurisdiction)}`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
