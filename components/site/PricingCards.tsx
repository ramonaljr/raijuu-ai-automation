import { Check } from 'lucide-react';
import { TIERS } from '@/lib/site/content';
import { Btn, Chip, cn } from './ui';

export function PricingCards() {
  return (
    <div data-reveal="stagger" className="mt-12 grid gap-5 lg:grid-cols-3">
      {TIERS.map((t) => (
        <article
          key={t.id}
          className={cn(
            'relative flex flex-col rounded-2xl p-7',
            t.featured ? 'on-dark bg-ink text-white ring-2 ring-volt lg:-translate-y-3' : 'border border-line bg-mist',
          )}
        >
          {t.featured ? <Chip active className="absolute -top-3 left-7">Most chosen</Chip> : null}
          <p className="font-label text-[11px] uppercase tracking-[0.12em]">
            <span className="text-volt">●</span> {t.name}
          </p>
          <p className="mt-4 flex items-baseline gap-1">
            <span className="font-display text-5xl font-semibold tracking-[-0.04em]">{t.price}</span>
            <span className={t.featured ? 'text-white/60' : 'text-graphite'}>{t.period}</span>
          </p>
          <p className={cn('font-label mt-1 text-[11px] uppercase tracking-[0.1em]', t.featured ? 'text-white/60' : 'text-graphite')}>{t.sub}</p>
          <ul className="mt-6 space-y-2.5 text-[15px]">
            {t.features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <Check className={cn('mt-0.5 size-4 shrink-0', t.featured ? 'text-volt' : 'text-ink')} />
                {f}
              </li>
            ))}
          </ul>
          <Btn href={`/book?plan=${t.id}`} variant={t.featured ? 'white' : 'dark'} className="mt-8 justify-between">
            {t.cta}
          </Btn>
        </article>
      ))}
    </div>
  );
}
