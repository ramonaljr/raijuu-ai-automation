'use client';

import { useEffect, useState } from 'react';
import { BOOKING_URL } from '@/lib/site/content';

const CALENDLY_ORIGIN = 'https://calendly.com';
const INITIAL_HEIGHT = 700;
/** While it loads, Calendly reports its spinner's height. Anything under this is the spinner. */
const MIN_STEP_HEIGHT = 400;

function embedUrl(host: string, plan?: string) {
  const url = new URL(BOOKING_URL);
  url.search = new URLSearchParams({
    embed_domain: host,
    embed_type: 'Inline',
    hide_gdpr_banner: '1',
    hide_landing_page_details: '1',
    utm_source: 'raijuu',
    // Shows up on the booking, so Ramon can see which package was picked.
    ...(plan ? { utm_content: plan } : {}),
  }).toString();
  return url.toString();
}

/**
 * The booking calendar, the same one as on ramonvallejera.com. It is Calendly's own
 * iframe without its widget.js, which survives client-side navigation and keeps a
 * third-party script off the page. The frame follows the height Calendly reports at
 * each step, so there is only one scrollbar.
 */
export function CalendlyEmbed({ plan }: { plan?: string }) {
  // Needs the page's own host, so it is built after mount, not on the server.
  const [src, setSrc] = useState<string | null>(null);
  const [height, setHeight] = useState(INITIAL_HEIGHT);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(embedUrl(window.location.host, plan));

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== CALENDLY_ORIGIN || e.data?.event !== 'calendly.page_height') return;
      const px = Number.parseInt(e.data.payload?.height, 10);
      if (px >= MIN_STEP_HEIGHT) setHeight(px);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [plan]);

  return (
    <div data-booking="">
      <div
        className="overflow-hidden rounded-2xl border border-fg/14 bg-white transition-[height] duration-300 max-sm:-mx-5 max-sm:rounded-none max-sm:border-x-0"
        style={{ height }}
      >
        {src ? (
          <iframe src={src} title="Book a call with Ramon on Calendly" loading="lazy" className="block size-full border-0" />
        ) : null}
      </div>
      <p className="mt-4 text-center text-[13px] text-dim">
        Calendar not showing?{' '}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-fg underline decoration-volt decoration-2 underline-offset-4 hover:text-accent"
        >
          Open it on Calendly
        </a>
      </p>
    </div>
  );
}
