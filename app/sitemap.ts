import type { MetadataRoute } from 'next';
import { ARTICLES, SERVICES, SITE, WORK, type Article } from '@/lib/site/content';

const EVERGREEN_LAST_MODIFIED = '2026-12-21';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, '');

  const entries: Array<{
    path: string;
    lastModified: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'weekly', priority: 1.0 },
    { path: '/services', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICES.map((service) => ({
      path: `/services/${service.slug}`,
      lastModified: EVERGREEN_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { path: '/pricing', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.9 },
    { path: '/book', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.9 },
    { path: '/work', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/demos', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
    ...WORK.map((item) => ({
      path: `/work/${item.slug}`,
      lastModified: EVERGREEN_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    { path: '/tools', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/process', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/insights', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
    ...ARTICLES.map((article) => {
      const extended = article as Article & { updatedDate?: string };
      return {
        path: `/insights/${article.slug}`,
        lastModified: extended.updatedDate ?? article.date,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      };
    }),
    { path: '/faq', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/about', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
    { path: '/demo', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
    { path: '/privacy', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.4 },
    { path: '/terms', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.4 },
    { path: '/cookies', lastModified: EVERGREEN_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.4 },
  ];

  return entries.map((entry) => ({
    url: `${base}${entry.path === '/' ? '' : entry.path}`,
    lastModified: new Date(`${entry.lastModified}T00:00:00Z`),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
