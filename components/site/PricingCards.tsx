'use client';

import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { TIERS } from '@/lib/site/content';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { Btn, Chip, Odometer, cn } from './ui';

type Cadence = 'monthly' | 'annual';

function getAnnualFallback(monthly: string): string {
  const numeric = Number(monthly.replace(/[^0-9]/g, ''));
  if (!Number.isFinite(numeric) || numeric <= 0) return monthly;
  const discounted = Math.round((numeric * 0.85) / 10) * 10 - 1;
  const suffix = monthly.includes('+') ? '+' : '';
  return `$${discounted.toLocaleString('en-US')}${suffix}`;
}

/** Zero-rerender pointer sheen writing --mx/--my straight to the DOM node. */
function handleSpotlightMove(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function PricingCards() {
  const [cadence, setCadence] = useState<Cadence>('monthly');
  const reduced = useHydratedReducedMotion();

  return (
    <div className="mt-10">
      {/* Interactive billing cadence toggle */}
      <div className="flex justify-center">
        <div
          role="group"
          aria-label="Billing cadence"
          className="inline-flex items-center rounded-full border border-[#f2f3ee]/16 bg-[#13161b] p-1"
        >
          {(
            [
              { id: 'monthly', label: 'Monthly' },
              { id: 'annual', label: 'Annual - Save 15%' },
            ] as const
          ).map((option) => {
            const active = cadence === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCadence(option.id)}
                className={cn(
                  'relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
                  active ? 'text-[#0b0d10]' : 'text-[#9ea39e] hover:text-[#f2f3ee]',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="pricing-cadence-pill"
                    transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                    className="absolute inset-0 rounded-full bg-volt"
                  />
                ) : null}
                <span className="relative z-10 whitespace-nowrap">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div data-reveal="stagger" className="mt-12 grid gap-5 lg:grid-cols-3">
        {TIERS.map((t) => {
          const annualPrice =
            (t as typeof t & { annualPrice?: string }).annualPrice ??
            getAnnualFallback(t.price);
          const displayPrice = cadence === 'annual' ? annualPrice : t.price;

          return (
            <article
              key={t.id}
              onPointerMove={handleSpotlightMove}
              className={cn(
                'spotlight-card relative flex flex-col rounded-2xl border p-7 transition-colors duration-300',
                t.featured
                  ? 'border-volt/80 bg-[#13161b] text-[#f2f3ee] shadow-[0_0_0_1px_rgba(255,214,10,0.3),0_28px_72px_-24px_rgba(255,214,10,0.2)] lg:-translate-y-3'
                  : 'border-[#f2f3ee]/14 bg-[#13161b]/85 text-[#f2f3ee] hover:border-[#f2f3ee]/28',
              )}
            >
              {t.featured ? (
                <Chip active className="absolute -top-3 left-7 z-10 shadow-[0_8px_24px_-6px_rgba(255,214,10,0.45)]">
                  Most chosen
                </Chip>
              ) : null}

              <p className="font-label relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#f2f3ee]">
                <span aria-hidden className="size-1.5 rounded-full bg-volt" />
                {t.name}
              </p>

              <div className="relative z-10 mt-5 flex items-baseline gap-1.5 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${t.id}-${cadence}`}
                    data-in=""
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
                    transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                    className="inline-block"
                  >
                    <Odometer
                      value={displayPrice}
                      className="font-display block text-5xl font-semibold tracking-[-0.04em] text-[#f2f3ee]"
                    />
                  </motion.span>
                </AnimatePresence>
                <span className="text-sm text-[#9ea39e]">{t.period}</span>
              </div>

              <p className="font-label relative z-10 mt-1.5 text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">
                {t.sub}
                {cadence === 'annual' ? ' · billed annually' : ''}
              </p>

              <ul className="relative z-10 mt-7 space-y-3 text-[15px] text-[#f2f3ee]/90">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check
                      aria-hidden
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        t.featured ? 'text-volt' : 'text-[#9ea39e]',
                      )}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-8">
                <Btn
                  href={`/book?plan=${t.id}&billing=${cadence}`}
                  variant={t.featured ? 'volt' : 'outline'}
                  className="w-full justify-between"
                >
                  {t.cta}
                </Btn>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
