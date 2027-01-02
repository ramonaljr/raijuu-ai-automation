import Link from 'next/link';
import { CtaBand } from '@/components/site/CtaBand';
import { DemoLink } from '@/components/site/DemoLink';
import { Faq } from '@/components/site/Interactive';
import { PageIntro } from '@/components/site/PageIntro';
import { LevelCompare, PlanCompare } from '@/components/site/PlanCompare';
import { PricingCards } from '@/components/site/PricingCards';
import { AutomationLevels } from '@/components/site/AutomationLevels';
import { Container, Label } from '@/components/site/ui';
import { FAQ, PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import {
  AI_AUTOMATION,
  AUTOMATION_NOTES,
  CARE_NOTES,
  CRM_NOTE,
  CRM_OPTIONS,
  EXTRA_WORKFLOW_NOTE,
  GOOD_TO_KNOW,
  LEVEL_TEST,
  OTHER_PRICE_NOTE,
  PACKAGES,
  PAYMENT_NOTE,
  PRICING_NOTE,
  QUOTE_SERVICES,
  peso,
} from '@/lib/site/pricing';
import { JsonLd, breadcrumbSchema, faqSchema, pricingSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Pricing',
  description:
    'Three packages in pesos, from ₱12,000 setup: website, website plus CRM, and automation with an AI chatbot and booking. Ask for a quote on other work.',
  path: '/pricing',
});

const H2 = 'font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg';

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
          { value: '₱12,000', label: 'Website setup from' },
          { value: '3', label: 'Clear packages' },
          { value: '14 days', label: 'Typical build time' },
        ]}
      />

      <section id="websites" className="scroll-mt-20 bg-canvas py-14 sm:py-20">
        <Container>
          <Label>Packages</Label>
          <h2 data-reveal="" className={H2}>Pick the package that fits.</h2>
          <PricingCards />
          <ul data-reveal="" className="mt-8 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-dim">
            {GOOD_TO_KNOW.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <div data-reveal="" className="mt-8 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-[15px] text-dim">See a sample dental clinic:</p>
            <DemoLink demo={{ id: 'dental' }}>Sample site</DemoLink>
            <Link href="/demos" className="ml-2 text-[14px] text-accent hover:underline">
              All live demos →
            </Link>
          </div>
        </Container>
      </section>

      <section id="compare" className="scroll-mt-20 bg-canvas pb-14 sm:pb-20">
        <Container>
          <Label>Side by side</Label>
          <h2 data-reveal="" className={H2}>Compare the three packages.</h2>
          <PlanCompare />
        </Container>
      </section>

      <section id="automation" className="scroll-mt-20 bg-canvas pb-14 sm:pb-20">
        <Container>
          <Label>{AI_AUTOMATION.name}</Label>
          <h2 data-reveal="" className={H2}>Automation pricing by level.</h2>
          <p data-reveal="" className="mt-4 max-w-2xl text-[15px] leading-relaxed text-dim">{AI_AUTOMATION.text}</p>
          <p data-reveal="" className="mt-3 max-w-2xl text-[15px] font-medium leading-relaxed text-fg">{EXTRA_WORKFLOW_NOTE}</p>
          <AutomationLevels />
          <h3 data-reveal="" className="font-display mt-14 text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold tracking-[-0.03em] text-fg">
            Compare the three levels.
          </h3>
          <p data-reveal="" className="mt-3 max-w-3xl text-[15px] leading-relaxed text-dim">{LEVEL_TEST}</p>
          <LevelCompare />
          <ul data-reveal="" className="mt-8 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-dim">
            {AUTOMATION_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="maintenance" className="scroll-mt-20 border-t border-fg/14 bg-panel py-20">
        <Container>
          <Label>Monthly fees</Label>
          <h2 data-reveal="" className={H2}>What the monthly fee covers.</h2>
          <div data-reveal="stagger" className="mt-8 grid gap-4 md:grid-cols-3">
            {PACKAGES.map((item) => (
              <div key={item.id} className="rounded-2xl border border-fg/14 bg-canvas p-6">
                <h3 className="font-display text-lg font-semibold text-fg">{item.name}</h3>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-fg">{peso(item.monthly)}</span>
                  <span className="text-sm text-dim">a month{item.monthlyOptional ? ', optional' : ''}</span>
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-fg/90">{item.monthlyCovers}</p>
              </div>
            ))}
          </div>
          <ul data-reveal="" className="mt-6 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-dim">
            {CARE_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-dim">{PAYMENT_NOTE}</p>
        </Container>
      </section>

      <section id="crm-cost" className="scroll-mt-20 border-t border-fg/14 bg-canvas py-20">
        <Container>
          <Label>CRM subscription</Label>
          <h2 data-reveal="" className={H2}>What the CRM software costs.</h2>
          <div data-reveal="stagger" className="mt-8 grid gap-4 md:grid-cols-3">
            {CRM_OPTIONS.map((option) => (
              <div key={option.name} className="rounded-2xl border border-fg/14 bg-panel p-6">
                <h3 className="font-display text-lg font-semibold text-fg">{option.name}</h3>
                <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-fg">{option.price}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-dim">{option.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-dim">{CRM_NOTE}</p>
        </Container>
      </section>

      <section id="services" className="scroll-mt-20 border-t border-fg/14 bg-canvas py-20">
        <Container>
          <Label>Other work</Label>
          <h2 data-reveal="" className={H2}>Other pricing.</h2>
          <p data-reveal="" className="mt-4 max-w-2xl text-[15px] leading-relaxed text-dim">{OTHER_PRICE_NOTE}</p>
          <ul data-reveal="stagger" className="mt-8 divide-y divide-fg/12 border-y border-fg/12">
            {QUOTE_SERVICES.map((item) => (
              <li key={item.id} className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[3fr_2fr] md:items-center">
                <div>
                  <h3 className="font-display text-lg font-semibold text-fg">{item.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-dim">{item.text}</p>
                </div>
                <div className="md:text-right">
                  <p className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">{item.price}</p>
                  <Link
                    href={`/book?plan=${item.id}`}
                    aria-label={`Ask for a quote: ${item.name}`}
                    className="mt-1 inline-block text-[15px] font-medium text-accent hover:underline"
                  >
                    Ask for a quote →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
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
        body="Tell us what you need and your budget. We will tell you which package fits."
      />
    </>
  );
}
