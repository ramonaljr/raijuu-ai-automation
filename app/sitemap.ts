import type { MetadataRoute } from 'next';
import { ARTICLES, SERVICES, SITE, WORK } from '@/lib/site/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, '');
  const now = new Date();
  const paths = [
    '',
    '/services',
    ...SERVICES.map((s) => `/services/${s.slug}`),
    '/work',
    ...WORK.map((w) => `/work/${w.slug}`),
    '/process',
    '/pricing',
    '/about',
    '/industries',
    '/insights',
    ...ARTICLES.map((a) => `/insights/${a.slug}`),
    '/book',
    '/contact',
    '/demo',
  ];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: now, priority: p === '' ? 1 : 0.7 }));
}
