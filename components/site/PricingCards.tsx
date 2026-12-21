'use client';

import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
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
          className="inline-flex items-center rounded-full border border-fg/16 bg-panel p-1"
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
                  'relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                  active ? 'text-[#0b0d10]' : 'text-dim hover:text-fg',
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
                  ? 'border-beam border-volt/25 bg-panel text-fg shadow-[0_28px_72px_-24px_rgba(255,214,10,0.22)]'
                  : 'border-fg/14 bg-panel/85 text-fg hover:border-fg/28',
              )}
            >
              {t.featured ? (
                <Chip active className="absolute -top-3 left-7 z-10 shadow-[0_8px_24px_-6px_rgba(255,214,10,0.45)]">
                  Recommended
                </Chip>
              ) : null}

              <p className="font-label relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-fg">
                <span aria-hidden className="size-1.5 rounded-full bg-volt" />
                {t.name}
              </p>

              <div className="relative z-10 mt-5 flex items-baseline gap-1.5 overflow-hidden">
                {/* Stays mounted across cadences so the digits roll to the new price. */}
                <Odometer
                  value={displayPrice}
                  className="odo-live font-display block text-5xl font-semibold tracking-[-0.04em] text-fg"
                />
                <span className="text-sm text-dim">{t.period}</span>
              </div>

              <p className="font-label relative z-10 mt-1.5 text-[11px] uppercase tracking-[0.1em] text-dim">
                {t.sub}
                {cadence === 'annual' ? ' · billed annually' : ''}
              </p>

              <ul className="relative z-10 mt-7 space-y-3 text-[15px] text-fg/90">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check
                      aria-hidden
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        t.featured ? 'text-accent' : 'text-dim',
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
