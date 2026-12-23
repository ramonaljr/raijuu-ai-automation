import Link from 'next/link';
import { Check } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { DemoLink } from '@/components/site/DemoLink';
import { Faq } from '@/components/site/Interactive';
import { PageIntro } from '@/components/site/PageIntro';
import { PricingCards } from '@/components/site/PricingCards';
import { Btn, Container, Label, cn } from '@/components/site/ui';
import { FAQ, PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import {
  ADDONS,
  BUNDLES,
  CARE_NOTES,
  CARE_PLANS,
  MONITORING_PLANS,
  PAYMENT_NOTE,
  PRICING_NOTE,
  SERVICE_PRICES,
  STARTER_OFFER,
  peso,
  priceLabel,
  priceNow,
  type Price,
} from '@/lib/site/pricing';
import { JsonLd, breadcrumbSchema, faqSchema, pricingSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Pricing',
  description:
    'Websites from ₱4,999, paid once. See peso prices for maintenance, funnels, CRM, AI chatbots, ads, and workflow automation from Raijuu AI.',
  path: '/pricing',
});

const H2 = 'font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg';

/** Today's one-time price, with the regular one struck through while the starter offer runs. */
function SetupPrice({ item, className }: { item: Price; className?: string }) {
  const now = priceNow(item);
  return (
    <span className={cn('whitespace-nowrap tabular-nums', className)}>
      <span className="font-semibold text-fg">{priceLabel(item, now)}</span>
      {now < item.price ? (
        <span className="ml-2 text-sm font-normal text-dim">
          <span className="sr-only">Regular price </span>
          <s>{peso(item.price)}</s>
        </span>
      ) : null}
    </span>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingSchema()} />
      <JsonLd data={faqSchema(FAQ)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ])}
      />

      <PageIntro
        label="Pricing"
        lines={['Clear prices,', 'in pesos.']}
        intro={PRICING_NOTE}
        photo={PHOTOS.city}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Pricing' },
        ]}
        specs={[
          { value: '₱4,999', label: 'Basic Website, one time' },
          { value: '₱999', label: 'Maintenance from, monthly' },
          { value: '14 days', label: 'Typical build time' },
        ]}
      />

      <section id="websites" className="scroll-mt-20 bg-canvas py-14 sm:py-20">
        <Container>
          <Label>Websites</Label>
          <h2 data-reveal="" className={H2}>Start with a website.</h2>
          <PricingCards />
          <div data-reveal="" className="mt-8 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-[15px] text-dim">See the difference on a sample dental clinic:</p>
            <DemoLink demo={{ id: 'dental', tier: 'basic' }}>Basic site</DemoLink>
            <DemoLink demo={{ id: 'dental' }}>Premium site</DemoLink>
            <Link href="/demos" className="ml-2 text-[14px] text-accent hover:underline">
              All live demos →
            </Link>
          </div>
        </Container>
      </section>

      <section id="maintenance" className="scroll-mt-20 border-t border-fg/14 bg-panel py-20">
        <Container>
          <Label>Monthly maintenance</Label>
          <h2 data-reveal="" className={H2}>Keep it running. Optional.</h2>
          <div data-reveal="stagger" className="mt-8 grid gap-4 md:grid-cols-3">
            {CARE_PLANS.map((plan) => (
              <div key={plan.id} className="rounded-2xl border border-fg/14 bg-canvas p-6">
                <h3 className="font-display text-lg font-semibold text-fg">{plan.name}</h3>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-fg">{peso(plan.monthly)}</span>
                  <span className="text-sm text-dim">a month</span>
                </p>
                <ul className="mt-5 space-y-2.5 text-[15px] text-fg/90">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-dim" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ul data-reveal="" className="mt-6 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-dim">
            {CARE_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="services" className="scroll-mt-20 border-t border-fg/14 bg-canvas py-20">
        <Container>
          <Label>Funnels, chat, ads, and automation</Label>
          <h2 data-reveal="" className={H2}>Add what you need next.</h2>
          {STARTER_OFFER.active ? (
            <p className="mt-3 text-[15px] text-dim">
              Setup shows the rate for our first {STARTER_OFFER.spots} clients, with the regular price crossed out.
            </p>
          ) : null}
          <ul data-reveal="stagger" className="mt-8 divide-y divide-fg/12 border-y border-fg/12">
            {SERVICE_PRICES.map((item) => (
              <li
                key={item.id}
                className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[1.5fr_1fr_1fr] md:items-baseline"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-fg">{item.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-dim">{item.text}</p>
                </div>
                <p className="text-[15px] text-dim">
                  Setup <SetupPrice item={item} className="ml-1 text-base" />
                </p>
                <p className="text-[15px] text-dim">
                  {item.monthly ? (
                    <>
                      Monthly <span className="ml-1 text-base font-semibold tabular-nums text-fg">{peso(item.monthly)}</span>
                      {item.monthlyNote ? <span className="block text-sm">{item.monthlyNote}</span> : null}
                    </>
                  ) : item.id.startsWith('workflow') ? (
                    'Monitoring is optional'
                  ) : (
                    'Maintenance is optional'
                  )}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-relaxed text-dim">
            Workflow monitoring:{' '}
            {MONITORING_PLANS.map((plan, i) => (
              <span key={plan.id}>
                {i > 0 ? ', or ' : ''}
                <span className="font-semibold text-fg">{peso(plan.monthly)} a month</span> for {plan.name.toLowerCase()}
              </span>
            ))}
            . It covers fixes and small changes.
          </p>
        </Container>
      </section>

      <section id="bundles" className="scroll-mt-20 border-t border-fg/14 bg-panel py-20">
        <Container>
          <Label>Bundles</Label>
          <h2 data-reveal="" className={H2}>Or take it as one system.</h2>
          <div data-reveal="stagger" className="mt-8 grid gap-4 lg:grid-cols-3">
            {BUNDLES.map((bundle) => (
              <div key={bundle.id} className="flex flex-col rounded-2xl border border-fg/14 bg-canvas p-6">
                <h3 className="font-display text-xl font-semibold text-fg">{bundle.name}</h3>
                <p className="mt-1 text-[15px] text-dim">{bundle.text}</p>
                <p className="mt-5 text-[15px] text-dim">
                  <SetupPrice item={bundle} className="font-display text-2xl tracking-[-0.03em]" /> one time
                </p>
                <p className="mt-1 text-[15px] text-dim">
                  <span className="font-semibold tabular-nums text-fg">{peso(bundle.monthly)}</span> a month
                  {bundle.monthlyOptional ? ', optional' : ''}
                </p>
                <ul className="mt-5 space-y-2.5 text-[15px] text-fg/90">
                  {bundle.includes.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-dim" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Btn href={`/book?plan=${bundle.id}`} variant="outline" className="w-full justify-between">
                    {`Ask about ${bundle.name}`}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[15px] text-dim">Ads management is separate from every bundle.</p>
        </Container>
      </section>

      <section id="add-ons" className="scroll-mt-20 border-t border-fg/14 bg-canvas py-20">
        <Container>
          <Label>Add-ons</Label>
          <h2 data-reveal="" className={H2}>Small extras, priced up front.</h2>
          <dl data-reveal="stagger" className="mt-8 grid gap-x-12 border-t border-fg/12 md:grid-cols-2">
            {ADDONS.map((addon) => (
              <div key={addon.title} className="flex items-baseline justify-between gap-6 border-b border-fg/12 py-4">
                <dt className="text-[15px] text-fg">{addon.title}</dt>
                <dd className="whitespace-nowrap font-semibold tabular-nums text-fg">{addon.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-dim">{PAYMENT_NOTE}</p>
        </Container>
      </section>

      <section className="border-t border-fg/14 bg-canvas py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
          <div>
            <Label>FAQ</Label>
            <h2 data-reveal="" className={H2}>Pricing questions.</h2>
            <Link href="/faq" className="mt-4 inline-block font-label text-[11px] uppercase tracking-[0.12em] text-accent hover:underline">
              Browse all 15 FAQs →
            </Link>
          </div>
          <Faq items={FAQ} />
        </Container>
      </section>

      <CtaBand
        lines={['Not sure where to start?', 'Book a short call.']}
        body="Tell us what you need and your budget. We will tell you if the Basic Website is enough."
      />
    </>
  );
}
