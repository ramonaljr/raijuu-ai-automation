import type { Metadata } from 'next';
import { Check, Minus } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { Faq } from '@/components/site/Interactive';
import { PricingCards } from '@/components/site/PricingCards';
import { Container, Heading, Label, cn } from '@/components/site/ui';
import { ADDONS, COMPARE, FAQ, PRICING_NOTE, TIERS } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Three plans: Launch from $299 a month, Grow at $499, Automate from $1,999.',
};

export default function PricingPage() {
  return (
    <>
      <Container className="pt-16 text-center sm:pt-24">
        <Label>Pricing plans</Label>
        <Heading as="h1" lines={['Three ways in.', 'One price each.']} className="mx-auto mt-5 max-w-3xl" />
        <p className="mx-auto mt-6 max-w-lg text-graphite">{PRICING_NOTE}</p>
        <PricingCards />
      </Container>

      <Container className="py-24">
        <Label>In detail</Label>
        <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">
          What each plan <span className="hl">covers.</span>
        </h2>
        <div data-reveal="" className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead>
              <tr>
                <th scope="col" className="py-3 font-normal text-graphite"><span className="sr-only">Feature</span></th>
                {TIERS.map((t) => (
                  <th key={t.id} scope="col" className={cn('w-32 py-3 text-center font-semibold', t.featured && 'rounded-t-xl bg-volt-soft')}>{t.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.row} className="border-t border-line">
                  <th scope="row" className="py-3.5 font-normal">{r.row}</th>
                  {r.tiers.map((on, i) => (
                    <td key={i} className={cn('text-center', TIERS[i].featured && 'bg-volt-soft')}>
                      {on ? <Check className="mx-auto size-4" aria-label="Included" /> : <Minus className="mx-auto size-4 text-line" aria-label="Not included" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <Container className="border-t border-line py-20">
        <Label>Add-ons</Label>
        <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">Power up your plan.</h2>
        <div data-reveal="stagger" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADDONS.map((a) => (
            <div key={a} className="rounded-xl border border-line bg-mist p-5">
              <p className="font-medium">{a}</p>
              <p className="font-label mt-2 text-[11px] uppercase tracking-[0.1em] text-graphite">Quoted on the call</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="grid gap-10 border-t border-line py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <Label>FAQ</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">Frequently asked <span className="hl">questions.</span></h2>
        </div>
        <Faq items={FAQ} />
      </Container>
      <CtaBand lines={['Ready to build?', 'Book a call today.']} />
    </>
  );
}
