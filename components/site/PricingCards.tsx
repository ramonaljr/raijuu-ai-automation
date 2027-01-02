import { Check } from 'lucide-react';
import { PACKAGES, STARTER_OFFER, peso } from '@/lib/site/pricing';
import { SpotlightCard } from './SubpageMotion';
import { Btn, Chip, cn } from './ui';

/** Says who the starter rates are for. Renders nothing once the offer ends. */
export function StarterOffer({ className }: { className?: string }) {
  if (!STARTER_OFFER.active) return null;
  return (
    <p
      className={cn(
        'rounded-2xl border border-volt/40 bg-volt/10 px-5 py-4 text-[15px] leading-relaxed text-fg',
        className,
      )}
    >
      <strong className="font-semibold">{STARTER_OFFER.label}:</strong> {STARTER_OFFER.text}
    </p>
  );
}

/** The three packages: one-time setup plus a monthly fee. */
export function PricingCards() {
  return (
    <div className="mt-10">
      <StarterOffer className="mx-auto max-w-3xl text-center" />

      <div data-reveal="stagger" className="mt-12 grid gap-5 lg:grid-cols-3">
        {PACKAGES.map((site) => {
          return (
            <SpotlightCard
              key={site.id}
              className={cn(
                'relative flex flex-col rounded-2xl border p-7 transition-colors duration-300',
                site.featured
                  ? 'border-beam border-volt/25 bg-panel text-fg shadow-[0_28px_72px_-24px_rgba(255,214,10,0.22)]'
                  : 'border-fg/14 bg-panel/85 text-fg hover:border-fg/28',
              )}
            >
              {site.featured ? (
                <Chip active className="absolute -top-3 left-7 z-10 shadow-[0_8px_24px_-6px_rgba(255,214,10,0.45)]">
                  Recommended
                </Chip>
              ) : null}

              <h3 className="font-label relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-fg">
                <span aria-hidden className="size-1.5 rounded-full bg-volt" />
                {site.name}
              </h3>

              <div className="relative z-10 mt-5 flex items-baseline gap-2">
                <span className="font-display whitespace-nowrap text-5xl font-semibold tabular-nums tracking-[-0.04em] text-fg lg:text-[2.6rem] xl:text-5xl">
                  {peso(site.price)}
                </span>
                <span className="whitespace-nowrap text-sm text-dim">setup</span>
              </div>

              <p className="relative z-10 mt-1.5 text-sm font-medium text-fg">
                {site.monthlyOptional ? 'Care plan ' : 'Plus '}
                {peso(site.monthly)} a month{site.monthlyOptional ? ', optional' : ''}
              </p>
              {STARTER_OFFER.active ? (
                <p className="relative z-10 mt-1 text-sm text-dim">
                  First {STARTER_OFFER.spots} clients: {peso(site.starterPrice)} setup
                </p>
              ) : null}

              <p className="relative z-10 mt-4 text-[15px] font-medium text-fg">{site.sub}</p>

              <ul className="relative z-10 mt-5 space-y-3 text-[15px] text-fg/90">
                {site.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check
                      aria-hidden
                      className={cn('mt-0.5 size-4 shrink-0', site.featured ? 'text-accent' : 'text-dim')}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-auto pt-8">
                <Btn
                  href={`/book?plan=${site.id}`}
                  variant={site.featured ? 'volt' : 'outline'}
                  className="w-full justify-between"
                >
                  {site.cta}
                </Btn>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
