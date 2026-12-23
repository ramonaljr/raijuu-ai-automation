'use client';

import { useSyncExternalStore } from 'react';

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

export const SPRINGS = {
  cinematic: { type: 'spring' as const, stiffness: 100, damping: 28, mass: 1.15 },
  snappy: { type: 'spring' as const, stiffness: 260, damping: 26 },
  card: { type: 'spring' as const, stiffness: 180, damping: 24 },
  scroll: { stiffness: 120, damping: 24, mass: 0.35 },
};

const RM_QUERY = '(prefers-reduced-motion: reduce)';

const subscribeRM = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

const getRM = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(RM_QUERY).matches;
};

const getServerRM = () => false;

/**
 * Hydration-safe reduced-motion hook.
 * Always returns false during SSR and initial client hydration so markup
 * matches identically (zero React #418), then syncs with matchMedia.
 */
export function useHydratedReducedMotion(): boolean {
  return useSyncExternalStore(subscribeRM, getRM, getServerRM);
}

/**
 * Smoothly scrolls to a vertical offset via Lenis (when mounted) using the
 * shared 'raijuu:scrollTo' event, falling back to native smooth scrolling.
 * `immediate` jumps there, and stops any glide still under way.
 */
export function scrollToPosition(top: number, { immediate = false }: { immediate?: boolean } = {}): void {
  if (typeof window === 'undefined') return;
  const target = Math.max(0, Math.round(top));
  const event = new CustomEvent('raijuu:scrollTo', {
    detail: { top: target, immediate },
    cancelable: true,
  });
  const unhandled = window.dispatchEvent(event);
  if (unhandled) {
    window.scrollTo({
      top: target,
      behavior: immediate ? 'instant' : getRM() ? 'auto' : 'smooth',
    });
  }
}
