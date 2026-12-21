'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const SESSION_KEY = 'raijuu-intro-seen';
const COUNT_START = 1240;
const COUNT_END = 1286;
const COUNT_MS = 1250;
const EXIT_DELAY_MS = 1400;

type Phase = 'idle' | 'playing' | 'leaving' | 'done';

/**
 * Runbook-inspired night-shift intro curtain (.rbld).
 * SSR always returns null (zero hydration mismatch, zero LCP/SEO penalty).
 * Plays once per session on '/' (or when ?replay-intro=1 is set), skips
 * immediately on reduced motion, Escape, or clicking SKIP.
 */
export function IntroPreloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [count, setCount] = useState(COUNT_START);
  const startedRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setCount(COUNT_END);
    setPhase((cur) => (cur === 'playing' ? 'leaving' : cur));
  }, []);

  useEffect(() => {
    if (startedRef.current || pathname !== '/') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const params = new URLSearchParams(window.location.search);
    const replay = params.get('replay-intro') === '1';
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      seen = false;
    }
    if (seen && !replay) return;

    startedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors in private browsing
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const startRaf = requestAnimationFrame(() => {
      setPhase('playing');
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / COUNT_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(COUNT_START + (COUNT_END - COUNT_START) * eased));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    });

    timerRef.current = window.setTimeout(() => {
      setPhase((cur) => (cur === 'playing' ? 'leaving' : cur));
    }, EXIT_DELAY_MS);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(startRaf);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      document.body.style.overflow = prevOverflow;
    };
  }, [pathname, dismiss]);

  useEffect(() => {
    if (phase === 'done') {
      document.body.style.overflow = '';
    }
  }, [phase]);

  if (phase !== 'playing' && phase !== 'leaving') return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Raijuu AI loading intro"
      initial={{ x: '0%' }}
      animate={phase === 'leaving' ? { x: '-102%' } : { x: '0%' }}
      transition={{ duration: 0.85, ease: [0.7, 0, 0.2, 1] }}
      onAnimationComplete={() => {
        if (phase === 'leaving') {
          setPhase('done');
        }
      }}
      className="fixed inset-0 z-[10000] flex flex-col justify-between overflow-hidden border-r-[3px] border-[#FFD60A] bg-[#0b0d10] px-6 py-7 text-[#f2f3ee] shadow-[0_0_24px_rgba(255,214,10,0.85)] sm:px-10 sm:py-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,214,10,0.09),transparent_58%)]"
      />

      {/* Top status bar */}
      <div className="relative flex items-center justify-between gap-4">
        <p className="font-label inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#9ea39e]">
          <span
            aria-hidden
            className="pulse-dot size-2 rounded-full bg-[#FFD60A] shadow-[0_0_12px_rgba(255,214,10,0.85)]"
          />
          THE NIGHT SHIFT STARTS
        </p>

        <button
          type="button"
          onClick={dismiss}
          className="font-label rounded-full border border-[#f2f3ee]/20 bg-[#13161b]/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#f2f3ee] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
        >
          SKIP
        </button>
      </div>

      {/* Center Raijuu wordmark + orb halo */}
      <div className="relative flex flex-col items-center text-center">
        <div className="inline-flex items-baseline gap-2.5">
          <span className="font-display text-[clamp(3.6rem,11vw,7.5rem)] font-semibold leading-none tracking-[-0.055em] text-[#f2f3ee]">
            Raijuu
          </span>
          <motion.span
            aria-hidden
            initial={{ scale: 0.65, opacity: 0.7 }}
            animate={{ scale: [0.9, 1.35, 1.1], opacity: [0.85, 1, 1] }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block size-4 rounded-full bg-[#FFD60A] shadow-[0_0_28px_rgba(255,214,10,0.9),0_0_0_10px_rgba(255,214,10,0.14)] sm:size-6"
          />
        </div>
        <p className="font-label mt-5 text-[11px] uppercase tracking-[0.18em] text-[#9ea39e] sm:text-[12px]">
          AI AUTOMATION · WEB DEVELOPMENT · FUNNELS
        </p>
      </div>

      {/* Bottom counter + progress bar */}
      <div className="relative mx-auto w-full max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
          <div>
            <p className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-none tracking-[-0.04em] text-[#f2f3ee] tabular-nums">
              {count.toLocaleString('en-US')}
            </p>
            <p className="font-label mt-2 text-[11px] uppercase tracking-[0.14em] text-[#9ea39e]">
              TASKS RUN TONIGHT
            </p>
          </div>
          <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#FFD60A]">
            Systems active
          </p>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#f2f3ee]/14">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-full origin-left bg-[#FFD60A] shadow-[0_0_12px_rgba(255,214,10,0.75)]"
          />
        </div>
      </div>
    </motion.div>
  );
}
