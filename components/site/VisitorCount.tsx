'use client';

import { useEffect } from 'react';

const SRC = '/_vercel/insights/script.js';

/**
 * Loads Vercel Web Analytics, which counts page views without cookies. Vercel
 * serves the script only while Web Analytics is on for the project. Skipped for
 * visitors whose browser asks not to be tracked, as the Cookie Policy says.
 */
export function VisitorCount() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return;
    if (document.querySelector(`script[src="${SRC}"]`)) return;
    const script = document.createElement('script');
    script.defer = true;
    script.src = SRC;
    document.head.appendChild(script);
  }, []);

  return null;
}
