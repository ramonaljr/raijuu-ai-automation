import Link from 'next/link';
import type { Metadata } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { ArrowUpRight } from 'lucide-react';
import { Nav } from '@/components/site/Nav';
import { Footer } from '@/components/site/Footer';
import { Btn, Container } from '@/components/site/ui';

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

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'That URL is not on Raijuu AI. Jump back to Services, Work, Tools, Pricing, or Contact.',
  robots: { index: false, follow: true },
};

const QUICK_LINKS = [
  { label: 'Services', href: '/services', note: 'AI automation, web, funnels' },
  { label: 'Work', href: '/work', note: 'Working builds and blueprints' },
  { label: 'Tools', href: '/tools', note: 'Connected stack and apps' },
  { label: 'Pricing', href: '/pricing', note: 'Monthly retainers from $299' },
  { label: 'Contact', href: '/contact', note: 'Send us a note directly' },
];

export default function NotFound() {
  return (
    <div
      className={`${display.variable} ${body.variable} ${label.variable} site font-body min-h-screen bg-[#0b0d10] text-[#f2f3ee] antialiased selection:bg-[#FFD60A] selection:text-[#0b0d10]`}
    >
      <Nav />
      <main className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#0b0d10] pb-20 pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <div className="absolute size-[520px] rounded-full bg-[#FFD60A]/[0.07] blur-[140px]" />
          <span className="font-display text-stroke-cloud select-none text-[clamp(11rem,34vw,29rem)] font-bold leading-none tracking-[-0.07em]">
            404
          </span>
        </div>

        <Container className="relative">
          <div className="max-w-2xl">
            <p className="font-label inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9ea39e]">
              <span
                aria-hidden
                className="pulse-dot size-1.5 rounded-full bg-[#FFD60A] shadow-[0_0_10px_rgba(255,214,10,0.8)]"
              />
              Status 404
            </p>
            <h1 className="font-display mt-5 text-[clamp(2.5rem,5.8vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#f2f3ee]">
              This page ran off the <span className="hl text-[#0b0d10]">log.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-[#9ea39e]">
              The link you opened may have moved or no longer exists. Pick a path below or head back to the homepage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Btn href="/" variant="volt">
                Back to home
              </Btn>
              <Btn href="/book" variant="ghost">
                Book a call
              </Btn>
            </div>
          </div>

          <div className="mt-14 grid gap-3 border-t border-[#f2f3ee]/14 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b]/82 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFD60A]/65"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#f2f3ee]">
                    {item.label}
                  </span>
                  <ArrowUpRight className="size-4 text-[#9ea39e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFD60A]" />
                </div>
                <span className="mt-2 text-[13px] text-[#9ea39e]">{item.note}</span>
              </Link>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
