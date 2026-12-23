'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV } from '@/lib/site/content';
import { useHydratedReducedMotion } from '@/lib/site/motion';
import { Btn, cn } from './ui';

export function Wordmark({ className, hoverSwell = false }: { className?: string; hoverSwell?: boolean }) {
  return (
    <span
      className={cn(
        'font-display inline-flex items-baseline gap-1 text-[1.4rem] font-semibold tracking-[-0.04em] text-fg',
        className,
      )}
    >
      <span>Raijuu</span>
      <span
        aria-hidden
        className={cn(
          'inline-block size-2.5 -translate-y-[1px] rounded-full bg-[#FFD60A] shadow-[0_0_12px_rgba(255,214,10,0.75)] transition-transform duration-300',
          hoverSwell && 'group-hover:scale-[1.35]',
        )}
      />
    </span>
  );
}

const MOBILE_EXTRA = [
  { label: 'Insights', href: '/insights' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export function Nav() {
  const pathname = usePathname();
  const reduced = useHydratedReducedMotion();
  const { scrollY } = useScroll();
  const lastY = useRef(0);

  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hiddenState, setHiddenState] = useState<{ hidden: boolean; path: string }>({
    hidden: false,
    path: pathname,
  });
  const [focusWithin, setFocusWithin] = useState(false);

  const open = openPath === pathname;
  const hidden = hiddenState.path === pathname ? hiddenState.hidden : false;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    setOpenPath((cur) => {
      const isOpen = cur === pathname;
      const value = typeof next === 'function' ? next(isOpen) : next;
      return value ? pathname : null;
    });
  };
  const setHidden = (value: boolean) => {
    setHiddenState((cur) =>
      cur.path === pathname && cur.hidden === value ? cur : { hidden: value, path: pathname },
    );
  };

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = lastY.current;
    lastY.current = latest;
    const isScrolled = latest > 32;
    setScrolled((cur) => (cur === isScrolled ? cur : isScrolled));

    if (open || focusWithin || reduced) {
      setHidden(false);
      return;
    }

    if (latest <= 140) {
      setHidden(false);
    } else if (latest > prev + 6) {
      setHidden(true);
    } else if (latest < prev - 6) {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const showBar = open || focusWithin || !hidden;
  const mobileLinks = [
    ...NAV,
    ...MOBILE_EXTRA.filter((extra) => !NAV.some((item) => item.href === extra.href)),
  ];

  return (
    <>
      <header
        // Keeps the menu still while pages change (site-nav in globals.css).
        style={{ viewTransitionName: 'site-nav' }}
        onFocusCapture={() => {
          setFocusWithin(true);
          setHidden(false);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-20 transition-[transform,background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          showBar ? 'translate-y-0' : '-translate-y-[104%]',
          scrolled || open
            ? 'border-b border-fg/14 bg-panel/82 backdrop-blur-md'
            : 'bg-gradient-to-b from-canvas/85 via-canvas/45 to-transparent',
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            aria-label="Raijuu home"
            className="group relative z-50 inline-flex shrink-0 items-center py-2"
          >
            <Wordmark hoverSwell />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href} className="relative flex flex-col items-center">
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 hover:bg-fg hover:text-canvas',
                        active ? 'text-fg' : 'text-fg/76',
                      )}
                    >
                      {item.label}
                    </Link>
                    {active ? (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -bottom-1 size-[5px] rounded-full bg-[#FFD60A] shadow-[0_0_9px_rgba(255,214,10,0.9)]"
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden lg:block">
              <Btn href="/book" variant="light">
                Book a call
              </Btn>
            </div>
            <button
              type="button"
              className="relative z-50 grid size-11 place-items-center rounded-full border border-fg/20 bg-panel/75 text-fg backdrop-blur-md transition-colors hover:border-[#FFD60A] hover:text-accent lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas/96 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="divide-y divide-fg/12 border-y border-fg/12">
              {mobileLinks.map((item, idx) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <motion.li
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: reduced ? 0 : idx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className="font-display flex items-center justify-between py-4 text-[clamp(1.7rem,6vw,2.3rem)] font-semibold tracking-[-0.03em] text-fg transition-colors hover:text-accent"
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span
                          aria-hidden
                          className="size-2.5 rounded-full bg-[#FFD60A] shadow-[0_0_10px_rgba(255,214,10,0.8)]"
                        />
                      ) : null}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-4">
              <Btn href="/book" variant="volt" className="w-full justify-between" onClick={() => setOpen(false)}>
                Book a call
              </Btn>
              <p className="font-label text-center text-[11px] uppercase tracking-[0.14em] text-dim">
                AI Automation · Web Development · Funnels
              </p>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
