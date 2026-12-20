import Link from 'next/link';
import { FOOTER_COLUMNS, SITE } from '@/lib/site/content';
import { Btn } from './ui';

/** The one shared footer. Every page ends here so the slogan and links never drift. */
export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 sm:px-8">
        <div data-reveal="" className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-10">
          <p className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em]">
            {SITE.slogan[0]} <span className="hl text-ink">{SITE.slogan[1]}</span>
          </p>
          <Btn href="/book" variant="white">
            Book a call
          </Btn>
        </div>
        <div data-reveal="stagger" className="grid gap-10 py-12 sm:grid-cols-3">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-label mb-4 text-[11px] uppercase tracking-[0.14em] text-white/50">{col.title}</p>
              <ul className="space-y-2.5 text-[15px] text-white/85">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-volt">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p
          aria-hidden
          data-reveal="lines"
          className="font-display select-none text-[clamp(5rem,20vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
        >
          <span className="mask">
            <span>
              Raijuu<span className="text-volt">.</span>
            </span>
          </span>
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-[13px] text-white/50">
          <p>© 2026 {SITE.name}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
