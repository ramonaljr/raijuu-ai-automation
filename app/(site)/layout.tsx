import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { Nav } from '@/components/site/Nav';
import { Footer } from '@/components/site/Footer';
import { MotionObserver } from '@/components/site/Motion';

const display = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' });
const label = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap', weight: ['400', '500'] });

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${label.variable} site font-display antialiased`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <MotionObserver />
    </div>
  );
}
