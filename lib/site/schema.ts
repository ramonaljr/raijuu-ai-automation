import { createElement } from 'react';
import { FOUNDER, PROCESS, SITE, TIERS, type Article, type Service, type Work } from '@/lib/site/content';

const SITE_NAME = 'Raijuu AI';
const LEGAL_NAME = 'Raijuu AI Automation';
const DEFAULT_OG_IMAGE = '/opengraph-image';

function getBaseUrl(): string {
  return SITE.url.replace(/\/$/, '');
}

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const base = getBaseUrl();
  if (!pathOrUrl || pathOrUrl === '/') {
    return base;
  }
  return `${base}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function getIds() {
  const base = getBaseUrl();
  return {
    organization: `${base}/#organization`,
    service: `${base}/#professional-service`,
    website: `${base}/#website`,
    founder: `${base}/#founder`,
  };
}

export function founderPersonSchema(): Record<string, unknown> {
  const ids = getIds();
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': ids.founder,
    name: FOUNDER.name,
    jobTitle: FOUNDER.role,
    description: FOUNDER.bio,
    email: FOUNDER.email,
    image: absoluteUrl(FOUNDER.photo.src),
    url: absoluteUrl('/about'),
    sameAs: [FOUNDER.githubUrl],
    worksFor: {
      '@id': ids.organization,
    },
    knowsAbout: [
      'AI Automation',
      'Web Development',
      'Sales Funnels',
      'n8n Workflow Automation',
    ],
  };
}

function parsePriceNumber(price: string): string {
  return price.replace(/[^0-9.]/g, '') || '0';
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: json },
  });
}

export function organizationGraphSchema(): Record<string, unknown> {
  const base = getBaseUrl();
  const ids = getIds();
  const logoUrl = absoluteUrl(DEFAULT_OG_IMAGE);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ids.organization,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        url: base,
        email: SITE.email,
        description: SITE.description,
        founder: {
          '@id': ids.founder,
        },
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 1200,
          height: 630,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: SITE.email,
            url: absoluteUrl('/contact'),
            availableLanguage: ['English'],
          },
          {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: SITE.email,
            url: absoluteUrl('/book'),
            availableLanguage: ['English'],
          },
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': ids.service,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        url: base,
        email: SITE.email,
        image: logoUrl,
        description: SITE.description,
        priceRange: '$299 - $1,999+/mo',
        areaServed: 'Worldwide',
        parentOrganization: {
          '@id': ids.organization,
        },
        knowsAbout: [
          'AI Automation',
          'Web Development',
          'Sales Funnels',
          'Workflow Automation',
          'CRM Integration',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Raijuu AI Monthly Plans',
          itemListElement: TIERS.map((tier) => ({
            '@type': 'Offer',
            name: tier.name,
            description: `${tier.sub}. ${tier.features.join(', ')}.`,
            priceCurrency: 'USD',
            price: parsePriceNumber(tier.price),
            url: absoluteUrl('/pricing'),
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': ids.founder,
        name: FOUNDER.name,
        jobTitle: FOUNDER.role,
        image: absoluteUrl(FOUNDER.photo.src),
        url: absoluteUrl('/about'),
        sameAs: [FOUNDER.githubUrl],
        worksFor: {
          '@id': ids.organization,
        },
        knowsAbout: [
          'AI Automation',
          'Web Development',
          'Sales Funnels',
          'n8n Workflow Automation',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': ids.website,
        name: SITE_NAME,
        url: base,
        description: SITE.description,
        inLanguage: 'en-US',
        publisher: {
          '@id': ids.organization,
        },
      },
    ],
  };
}

export function serviceSchema(service: Service): Record<string, unknown> {
  const ids = getIds();
  const extended = service as Service & { answerCapsule?: string };
  const url = absoluteUrl(`/services/${service.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: extended.answerCapsule ?? service.intro ?? service.short,
    url,
    image: absoluteUrl(service.photo.src),
    areaServed: 'Worldwide',
    provider: {
      '@id': ids.organization,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} Deliverables`,
      itemListElement: service.included.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.title,
          description: item.text,
        },
      })),
    },
  };
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function pricingSchema(): Record<string, unknown> {
  const ids = getIds();
  const url = absoluteUrl('/pricing');

  const fallbackDetails = [
    {
      name: 'Launch',
      price: '299',
      description: 'Landing page and site chat that books calls, starting at $299/mo.',
    },
    {
      name: 'Grow',
      price: '499',
      description: 'Managed Meta and Google ads, funnel pages, and follow-up, starting at $499/mo.',
    },
    {
      name: 'Automate',
      price: '1999',
      description: 'Custom workflow automation, onboarding, invoicing, and owner dashboard, starting at $1,999+/mo.',
    },
  ];

  const offers =
    TIERS.length > 0
      ? TIERS.map((tier) => ({
          '@type': 'Offer',
          name: `${tier.name} (${tier.price}${tier.period})`,
          description: `${tier.sub}. ${tier.features.join(', ')}.`,
          price: parsePriceNumber(tier.price),
          priceCurrency: 'USD',
          url,
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: parsePriceNumber(tier.price),
            priceCurrency: 'USD',
            unitText: 'MONTH',
            referenceQuantity: {
              '@type': 'QuantitativeValue',
              value: 1,
              unitCode: 'MON',
            },
          },
          seller: {
            '@id': ids.organization,
          },
        }))
      : fallbackDetails.map((item) => ({
          '@type': 'Offer',
          name: item.name,
          description: item.description,
          price: item.price,
          priceCurrency: 'USD',
          url,
          availability: 'https://schema.org/InStock',
          seller: {
            '@id': ids.organization,
          },
        }));

  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${url}#catalog`,
    name: 'Raijuu AI Monthly Plans',
    url,
    description: 'Month-to-month plans for Launch ($299/mo), Grow ($499/mo), and Automate ($1,999+/mo).',
    provider: {
      '@id': ids.organization,
    },
    itemListElement: offers,
  };
}

export function howToProcessSchema(): Record<string, unknown> {
  const url = absoluteUrl('/process');

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: 'How Raijuu AI builds and launches your system in 14 days',
    description:
      'From initial lead audit to mapped plan, build, launch, and ongoing monitoring across websites, funnels, and AI automations.',
    totalTime: 'P14D',
    step: PROCESS.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: `${step.week}: ${step.title}`,
      text: step.text,
      url: `${url}#timeline`,
      image: absoluteUrl(step.photo.src),
    })),
  };
}

export function articleSchema(article: Article): Record<string, unknown> {
  const ids = getIds();
  const extended = article as Article & {
    updatedDate?: string;
    author?: { name: string; role?: string; photo?: string };
    tldr?: string;
  };
  const url = absoluteUrl(`/insights/${article.slug}`);
  const authorName = extended.author?.name ?? 'Ramon A. Vallejera, Jr.';
  const authorRole = extended.author?.role ?? 'Founder, Raijuu AI';
  const modifiedDate = extended.updatedDate ?? article.date;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: extended.tldr ?? article.excerpt,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    image: [absoluteUrl(article.photo.src)],
    datePublished: article.date,
    dateModified: modifiedDate,
    articleSection: article.category,
    inLanguage: 'en-US',
    author: {
      '@type': 'Person',
      '@id': ids.founder,
      name: authorName,
      jobTitle: authorRole,
      ...(extended.author?.photo ? { image: absoluteUrl(extended.author.photo) } : {}),
    },
    publisher: {
      '@type': 'Organization',
      '@id': ids.organization,
      name: SITE_NAME,
      legalName: LEGAL_NAME,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
      },
    },
  };
}

export function caseStudySchema(work: Work): Record<string, unknown> {
  const ids = getIds();
  const extended = work as Work & {
    title?: string;
    year?: string;
    statusLabel?: string;
  };
  const url = absoluteUrl(`/work/${work.slug}`);
  const headline = extended.title ?? `${work.name}: ${work.headline.join(' ')}`;

  return {
    '@context': 'https://schema.org',
    '@type': ['Article', 'CreativeWork'],
    '@id': `${url}#case-study`,
    name: work.name,
    headline,
    description: work.summary,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    image: [absoluteUrl(work.photo.src)],
    about: {
      '@type': 'Thing',
      name: work.industry,
    },
    keywords: work.services,
    ...(extended.statusLabel ? { genre: extended.statusLabel } : {}),
    ...(extended.year ? { datePublished: `${extended.year}-01-01` } : {}),
    author: {
      '@id': ids.organization,
    },
    publisher: {
      '@type': 'Organization',
      '@id': ids.organization,
      name: SITE_NAME,
      legalName: LEGAL_NAME,
    },
  };
}

export function breadcrumbSchema(
  items: ReadonlyArray<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema(opts: {
  name: string;
  description: string;
  path: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}): Record<string, unknown> {
  const ids = getIds();
  const url = absoluteUrl(opts.path);

  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    name: opts.name,
    description: opts.description,
    url,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': ids.website,
    },
    about: {
      '@id': ids.organization,
    },
  };
}
