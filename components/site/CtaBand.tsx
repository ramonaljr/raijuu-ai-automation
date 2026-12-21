import Image from 'next/image';
import { Btn, Container } from './ui';

/**
 * Atmospheric dark obsidian CTA card used near the close of subpages.
 */
export function CtaBand({
  label = 'Next step',
  lines = ['Ready when your next lead is.', 'Let us build yours.'] as const,
  body = 'One focused 20-minute call. We map the leaks, confirm the build scope, and launch in 14 days.',
  primary = { label: 'Book a call', href: '/book' },
  secondary = { label: 'Write to us', href: '/contact' },
}: {
  label?: string;
  lines?: readonly [string, string] | readonly string[];
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-[#0b0d10] py-16 sm:py-20">
      <Container>
        <div
          data-reveal=""
          className="relative overflow-hidden rounded-3xl border border-[#f2f3ee]/14 bg-[#13161b] px-7 py-10 sm:px-12 sm:py-14"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <Image
              src="/media/site/city.jpg"
              alt=""
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover opacity-[0.18]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d10]/94 via-[#13161b]/88 to-[#13161b]/70" />
            <div className="absolute -right-24 -top-24 size-[340px] rounded-full bg-[#FFD60A]/[0.12] blur-[90px]" />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-label inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9ea39e]">
                <span
                  aria-hidden
                  className="pulse-dot size-1.5 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.8)]"
                />
                {label}
              </p>
              <p className="font-display mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f2f3ee]">
                {lines[0]}{' '}
                {lines[1] ? <span className="hl text-[#0b0d10]">{lines[1]}</span> : null}
              </p>
              {body ? (
                <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-[#9ea39e]">
                  {body}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Btn href={primary.href} variant="volt">
                {primary.label}
              </Btn>
              {secondary ? (
                <Btn href={secondary.href} variant="ghost">
                  {secondary.label}
                </Btn>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
