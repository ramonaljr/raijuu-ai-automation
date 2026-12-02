import type { MetadataRoute } from 'next';
import { SITE_META } from '@/lib/landing/content';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_META.url.replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/demo'],
        disallow: [
          '/api/',
          '/app/',
          '/admin/',
          '/onboard/',
          '/pick-engagement/',
          '/no-engagement/',
          '/sign-in/',
          '/sign-up/',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
