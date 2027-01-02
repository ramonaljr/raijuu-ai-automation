import type { Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { Nav } from '@/components/site/Nav';
import { Footer } from '@/components/site/Footer';
import { MotionObserver } from '@/components/site/Motion';
import { SmoothScroll } from '@/components/site/SmoothScroll';
import { IntroPreloader } from '@/components/site/IntroPreloader';
import { VisitorCount } from '@/components/site/VisitorCount';
import { PageTransition } from '@/components/site/MotionPrimitives';
import { JsonLd, organizationGraphSchema } from '@/lib/site/schema';

const display = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const label = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500'],
});

export const viewport: Viewport = { themeColor: '#fcfcf9' };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-theme="light"
      className={`${display.variable} ${body.variable} ${label.variable} site font-body min-h-screen bg-canvas text-fg antialiased selection:bg-[#FFD60A] selection:text-[#0b0d10]`}
    >
      <JsonLd data={organizationGraphSchema()} />
      <SmoothScroll />
      <IntroPreloader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#FFD60A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0b0d10]"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="min-h-screen bg-canvas text-fg">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <MotionObserver />
      <VisitorCount />
    </div>
  );
}
