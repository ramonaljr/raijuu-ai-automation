import Image from 'next/image';
import { Check } from 'lucide-react';
import { PACKAGES, peso } from '@/lib/site/pricing';
import { SpotlightCard } from './SubpageMotion';
import { Btn, cn } from './ui';

/** The three packages: one-time setup plus a monthly fee, as frosted glass over a photo. */
export function PricingCards() {
  return (
    <div className="theme-dark relative mt-10 overflow-clip rounded-[32px] bg-canvas px-3 py-4 sm:px-6 sm:py-10 lg:py-12">
      {/* The photo stays in view while stacked cards scroll over it on small screens. */}
      <div aria-hidden className="absolute inset-0">
        <div className="sticky top-0 h-[min(100svh,100%)] overflow-hidden">
          <Image
            src="/media/site/hero.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="scale-105 object-cover object-[70%_center] blur-[2px]"
          />
          <div className="absolute inset-0 bg-[#0b0d10]/45" />
        </div>
      </div>

      <div data-reveal="stagger" className="relative grid gap-4 lg:grid-cols-3 lg:gap-5">
        {PACKAGES.map((site) => {
          return (
            <SpotlightCard
              key={site.id}
              className={cn(
                'flex flex-col rounded-[28px] border bg-[#0b0d10]/30 bg-linear-to-br from-white/[0.18] via-white/[0.04] to-white/[0.1] px-6 pt-14 pb-4 text-fg backdrop-blur-xl backdrop-saturate-150',
                'shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_0_32px_rgba(255,255,255,0.07),0_28px_60px_-28px_rgba(0,0,0,0.85)]',
                site.featured ? 'border-beam border-white/45 lg:-my-4 lg:pt-[72px]' : 'border-white/25',
              )}
            >
              {site.featured ? (
                <span className="font-label absolute top-4 right-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.09em] text-fg">
                  <span aria-hidden className="size-1.5 rounded-full bg-volt" />
                  Recommended
                </span>
              ) : null}

              <div className="relative z-10 flex flex-col">
                <h3 className="font-label order-2 mt-3 text-[12px] uppercase tracking-[0.12em] text-fg">{site.name}</h3>
                <div className="order-1 flex items-baseline gap-2">
                  <span className="font-display whitespace-nowrap text-5xl font-semibold tabular-nums tracking-[-0.04em] text-fg lg:text-[2.6rem] xl:text-5xl">
                    {peso(site.price)}
                  </span>
                  <span className="whitespace-nowrap text-sm text-fg/75">setup</span>
                </div>
              </div>

              <p className="relative z-10 mt-1.5 text-sm font-medium text-fg">
                {site.monthlyOptional ? 'Care plan ' : 'Plus '}
                {peso(site.monthly)} a month{site.monthlyOptional ? ', optional' : ''}
              </p>

              {site.extraCost ? <p className="relative z-10 mt-1 text-sm text-fg/75">{site.extraCost}</p> : null}

              <p className="relative z-10 mt-5 border-t border-white/20 pt-5 text-[15px] font-medium text-fg">
                {site.sub}
              </p>

              <ul className="relative z-10 mt-5 space-y-3 text-[15px] text-fg/90">
                {site.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span
                      aria-hidden
                      className={cn(
                        'grid size-6 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10',
                        site.featured ? 'text-volt' : 'text-fg',
                      )}
                    >
                      <Check className="size-3.5" />
                    </span>
                    <span className="pt-px">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 -mx-2 mt-auto pt-8">
                <Btn
                  href={`/book?plan=${site.id}`}
                  variant={site.featured ? 'volt' : 'outline'}
                  className={cn('w-full justify-between', !site.featured && 'bg-black/35!')}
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
