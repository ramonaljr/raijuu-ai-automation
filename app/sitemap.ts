import type { MetadataRoute } from 'next';
import { SITE_META } from '@/lib/landing/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_META.url.replace(/\/$/, '');
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/demo`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];
}
