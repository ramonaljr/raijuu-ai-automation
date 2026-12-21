import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site/content';

const DISALLOW_PATHS = [
  '/api/',
  '/app/',
  '/admin/',
  '/onboard/',
  '/pick-engagement/',
  '/no-engagement/',
  '/sign-in/',
  '/sign-up/',
];

const ALLOW_PATHS = ['/', '/demo', '/llms.txt', '/llms-full.txt'];

const AI_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE.url.replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: ALLOW_PATHS,
        disallow: DISALLOW_PATHS,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: ALLOW_PATHS,
        disallow: DISALLOW_PATHS,
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
