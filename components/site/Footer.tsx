'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useSyncExternalStore } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FOOTER_COLUMNS } from '@/lib/site/content';
import { Btn } from './ui';

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const getRM = () => window.matchMedia(RM_QUERY).matches;
const getServerRM = () => false;

/**
 * Shared dark obsidian footer with a subtle scroll-linked curtain reveal,
 * atmospheric night-office status photo beside the giant Raijuu. wordmark,
 * 3 link columns with 2px volt underline wipe, and legal bottom bar.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSyncExternalStore(subscribeRM, getRM, getServerRM);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.75, 1], [0.72, 0.96, 1]);

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden border-t border-[#f2f3ee]/14 bg-[#0b0d10] text-[#f2f3ee]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-1/4 h-[340px] w-[560px] rounded-full bg-[#FFD60A]/[0.06] blur-[120px]"
      />

      <motion.div
        style={reduced ? undefined : { y, opacity }}
        className="relative mx-auto w-full max-w-[1280px] px-5 pt-16 sm:px-8 sm:pt-20"
      >
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#f2f3ee]/14 pb-12">
          <div>
            <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#9ea39e]">
              <span
                aria-hidden
                className="pulse-dot size-1.5 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.75)]"
              />
              Ready when your next lead is
            </p>
            <p className="font-display mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#f2f3ee]">
              Every lead, <span className="hl text-[#0b0d10]">answered.</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Btn href="/book" variant="volt">
              Book a call
            </Btn>
            <Btn href="/contact" variant="ghost">
              Write to us
            </Btn>
          </div>
        </div>

        <div className="grid gap-10 border-b border-[#f2f3ee]/14 py-14 sm:grid-cols-3">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-label mb-5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9ea39e]">
                {col.title}
              </p>
              <ul className="space-y-3 text-[15px] text-[#f2f3ee]/88">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="ft-link transition-colors hover:text-[#FFD60A]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid items-end gap-8 py-12 lg:grid-cols-[1.45fr_0.55fr]">
          <p
            aria-hidden
            className="font-display select-none pb-2 text-[clamp(4.4rem,15.5vw,13.5rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-[#f2f3ee]"
          >
            Raijuu
            <span className="inline-block text-[#FFD60A] drop-shadow-[0_0_24px_rgba(255,214,10,0.4)]">
              .
            </span>
          </p>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b]">
            <Image
              src="/media/site/automation.jpg"
              alt="Operations desk running automations at night"
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover opacity-80"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/85 via-[#0b0d10]/25 to-transparent"
            />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2 rounded-full border border-[#f2f3ee]/16 bg-[#13161b]/82 px-3 py-1.5 backdrop-blur-md">
              <span
                aria-hidden
                className="pulse-dot size-2 shrink-0 rounded-full bg-[#FFD60A] shadow-[0_0_10px_rgba(255,214,10,0.85)]"
              />
              <span className="font-label truncate text-[10.5px] uppercase tracking-[0.11em] text-[#f2f3ee]">
                Remote · Live · Systems running
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#f2f3ee]/14 py-7 text-[13px] text-[#9ea39e] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© 2026 Raijuu AI Automation</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="ft-link text-[#9ea39e] transition-colors hover:text-[#f2f3ee]">
                Privacy
              </Link>
              <Link href="/terms" className="ft-link text-[#9ea39e] transition-colors hover:text-[#f2f3ee]">
                Terms
              </Link>
              <Link href="/cookies" className="ft-link text-[#9ea39e] transition-colors hover:text-[#f2f3ee]">
                Cookies
              </Link>
            </div>
          </div>
          <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
            AI Automation · Web Development · Funnels
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
