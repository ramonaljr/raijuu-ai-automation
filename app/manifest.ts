import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site/content';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Raijuu AI',
    short_name: 'Raijuu',
    description: SITE.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0d10',
    theme_color: '#0b0d10',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
