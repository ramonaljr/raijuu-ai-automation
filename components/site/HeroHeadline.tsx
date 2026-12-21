'use client';

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from 'react';

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const useHydratedReducedMotion = () =>
  useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);

/**
 * Rotating hero headline anchored on Raijuu AI's core pillars:
 * AI Automation, Web Development, and Funnels.
 * First pair plays the page-load intro mask rise; subsequent pairs slide up
 * through their masks every few seconds unless reduced motion is requested.
 */
export const SLOGANS: [string, string, string][] = [
  ['Every lead,', 'always', 'answered.'],
  ['Sites, funnels,', 'and AI', 'automation.'],
  ['Calls booked,', 'while you', 'sleep.'],
  ['Follow-ups,', 'never', 'forgotten.'],
  ['More reviews,', 'zero', 'chasing.'],
  ['One system,', 'every', 'channel.'],
];

const HOLD_MS = 4800;
const OUT_MS = 520;

export function HeroHeadline({ className, style }: { className?: string; style?: CSSProperties }) {
  const reduced = useHydratedReducedMotion();
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (leaving) {
      const t = window.setTimeout(() => {
        setI((n) => (n + 1) % SLOGANS.length);
        setLeaving(false);
      }, OUT_MS);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setLeaving(true), i === 0 ? HOLD_MS + 1200 : HOLD_MS);
    return () => window.clearTimeout(t);
  }, [i, leaving, reduced]);

  const [a, b, hl] = SLOGANS[i];
  const phase = leaving ? 'headline-out' : i === 0 ? '' : 'headline-in';

  return (
    <h1 className={`${i === 0 && !leaving ? 'intro-lines ' : ''}${className ?? ''}`} style={style}>
      <span className="sr-only">Every lead, always answered. AI Automation, Web Development, and Funnels.</span>
      <span aria-hidden key={i}>
        <span className="mask">
          <span className={phase}>{a}</span>
        </span>
        <span className="mask">
          <span className={phase} style={{ animationDelay: '90ms' }}>
            {b} <span className="text-volt">{hl}</span>
          </span>
        </span>
      </span>
    </h1>
  );
}

/**
 * Footer slogan cycling through the same pairs as the hero.
 * The second half uses the volt highlighter fill with dark ink text.
 */
export function FooterSlogan({ className }: { className?: string }) {
  const reduced = useHydratedReducedMotion();
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(
      () => {
        if (leaving) {
          setI((n) => (n + 1) % SLOGANS.length);
          setLeaving(false);
        } else {
          setLeaving(true);
        }
      },
      leaving ? OUT_MS : HOLD_MS,
    );
    return () => window.clearTimeout(t);
  }, [i, leaving, reduced]);

  const [a, b, hl] = SLOGANS[i];
  const phase = leaving ? 'headline-out' : i === 0 ? '' : 'headline-in';

  return (
    <p className={className}>
      <span className="sr-only">Every lead, always answered.</span>
      <span aria-hidden key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <span className={`inline-block ${phase}`}>
          {a} <span className="hl text-[#0b0d10]">{`${b} ${hl}`}</span>
        </span>
      </span>
    </p>
  );
}
