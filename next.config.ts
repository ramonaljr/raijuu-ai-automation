import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs';

const SOLAR_DEMO_ORIGIN = 'https://raijuu-solar-demo.vercel.app';
const ACCOUNTING_DEMO_ORIGIN = 'https://raijuu-accounting-demo.vercel.app';
const DENTAL_DEMO_ORIGIN = 'https://raijuu-dental-demo.vercel.app';
const MEDSPA_DEMO_ORIGIN = 'https://raijuu-medspa-demo.vercel.app';
const SALON_DEMO_ORIGIN = 'https://raijuu-salon-demo.vercel.app';
const RETAIL_DEMO_ORIGIN = 'https://raijuu-retail-demo.vercel.app';
const CAFE_DEMO_ORIGIN = 'https://raijuu-cafe-demo.vercel.app';
const HOTEL_DEMO_ORIGIN = 'https://raijuu-hotel-demo.vercel.app';
const RESTAURANT_DEMO_ORIGIN = 'https://raijuu-restaurant-demo.vercel.app';
const REAL_ESTATE_DEMO_ORIGIN = 'https://raijuu-real-estate-demo.vercel.app';

const DEMO_ORIGINS = {
  solar: SOLAR_DEMO_ORIGIN,
  accounting: ACCOUNTING_DEMO_ORIGIN,
  dental: DENTAL_DEMO_ORIGIN,
  medspa: MEDSPA_DEMO_ORIGIN,
  salon: SALON_DEMO_ORIGIN,
  retail: RETAIL_DEMO_ORIGIN,
  cafe: CAFE_DEMO_ORIGIN,
  hotel: HOTEL_DEMO_ORIGIN,
  restaurant: RESTAURANT_DEMO_ORIGIN,
  'real-estate': REAL_ESTATE_DEMO_ORIGIN,
};

/**
 * Next.js preloads a page by asking for the same address with an RSC header.
 * Vercel turns that into "/solar-demo.rsc", but a demo keeps its front page as
 * "/solar-demo/index.rsc" and answered 404. Only preloads take this route.
 */
const demoHomePreloads = Object.entries(DEMO_ORIGINS).map(([id, origin]) => ({
  source: `/${id}-demo`,
  has: [{ type: 'header' as const, key: 'rsc' }],
  destination: `${origin}/${id}-demo/index`,
}));

const nextConfig: NextConfig = {
  // Lets <ViewTransition> animate page changes (components/site/MotionPrimitives.tsx).
  experimental: { viewTransition: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
      },
    ],
  },
  rewrites: async () => [
    // These come before the plain rules below, because the first match wins
    ...demoHomePreloads,
    { source: '/solar-demo', destination: `${SOLAR_DEMO_ORIGIN}/solar-demo` },
    { source: '/solar-demo/:path*', destination: `${SOLAR_DEMO_ORIGIN}/solar-demo/:path*` },
    { source: '/accounting-demo', destination: `${ACCOUNTING_DEMO_ORIGIN}/accounting-demo` },
    { source: '/accounting-demo/:path*', destination: `${ACCOUNTING_DEMO_ORIGIN}/accounting-demo/:path*` },
    { source: '/dental-demo', destination: `${DENTAL_DEMO_ORIGIN}/dental-demo` },
    { source: '/dental-demo/:path*', destination: `${DENTAL_DEMO_ORIGIN}/dental-demo/:path*` },
    { source: '/medspa-demo', destination: `${MEDSPA_DEMO_ORIGIN}/medspa-demo` },
    { source: '/medspa-demo/:path*', destination: `${MEDSPA_DEMO_ORIGIN}/medspa-demo/:path*` },
    { source: '/salon-demo', destination: `${SALON_DEMO_ORIGIN}/salon-demo` },
    { source: '/salon-demo/:path*', destination: `${SALON_DEMO_ORIGIN}/salon-demo/:path*` },
    { source: '/retail-demo', destination: `${RETAIL_DEMO_ORIGIN}/retail-demo` },
    { source: '/retail-demo/:path*', destination: `${RETAIL_DEMO_ORIGIN}/retail-demo/:path*` },
    { source: '/cafe-demo', destination: `${CAFE_DEMO_ORIGIN}/cafe-demo` },
    { source: '/cafe-demo/:path*', destination: `${CAFE_DEMO_ORIGIN}/cafe-demo/:path*` },
    { source: '/hotel-demo', destination: `${HOTEL_DEMO_ORIGIN}/hotel-demo` },
    { source: '/hotel-demo/:path*', destination: `${HOTEL_DEMO_ORIGIN}/hotel-demo/:path*` },
    { source: '/restaurant-demo', destination: `${RESTAURANT_DEMO_ORIGIN}/restaurant-demo` },
    { source: '/restaurant-demo/:path*', destination: `${RESTAURANT_DEMO_ORIGIN}/restaurant-demo/:path*` },
    { source: '/real-estate-demo', destination: `${REAL_ESTATE_DEMO_ORIGIN}/real-estate-demo` },
    { source: '/real-estate-demo/:path*', destination: `${REAL_ESTATE_DEMO_ORIGIN}/real-estate-demo/:path*` },
  ],
  headers: async () => [
    {
      source: '/media/agent-dashboard/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    },
    {
      source: '/media/accounting-dashboard/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    },
    {
      source: '/media/clinic-dashboard/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    },
    { source: '/solar-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/solar-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/accounting-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/accounting-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/dental-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/dental-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/medspa-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/medspa-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/salon-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/salon-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/retail-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/retail-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/cafe-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/cafe-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/hotel-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/hotel-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/restaurant-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/restaurant-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/real-estate-demo', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    { source: '/real-estate-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  ],
};

// Only wrap with Sentry when a DSN is configured. Keeps local builds free of
// any Sentry-owned rewrites (tunnel route, source-map munging) for devs who
// haven't opted into Sentry. Source-map upload then layers on automatically
// when SENTRY_AUTH_TOKEN / SENTRY_ORG / SENTRY_PROJECT are all set.
export default process.env.SENTRY_DSN
  ? withSentryConfig(nextConfig, {
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      authToken: process.env.SENTRY_AUTH_TOKEN,
      silent: !process.env.CI,
      widenClientFileUpload: true,
      reactComponentAnnotation: { enabled: true },
      // Browser-side events go to /monitoring and we proxy to Sentry, which
      // bypasses ad-blockers that would otherwise drop telemetry.
      tunnelRoute: '/monitoring',
      disableLogger: true,
      automaticVercelMonitors: true,
    })
  : nextConfig;
