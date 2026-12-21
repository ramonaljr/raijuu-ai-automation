import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { Faq } from '@/components/site/Interactive';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { PricingCards } from '@/components/site/PricingCards';
import { SpotlightCard } from '@/components/site/SubpageMotion';
import { Container, Label, cn } from '@/components/site/ui';
import { ADDONS, COMPARE, FAQ, PHOTOS, PRICING_NOTE, TIERS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, faqSchema, pricingSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Pricing',
  description: 'Simple monthly plans from Raijuu AI: Launch at $299/mo, Grow at $499/mo, and Automate from $1,999+/mo. Save 15% annually.',
  path: '/pricing',
});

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
        label="Pricing plans"
        lines={['Three clear plans.', 'Zero lock-in.']}
        intro={PRICING_NOTE}
        photo={PHOTOS.city}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Pricing' },
        ]}
        specs={[
          { value: '$299', label: 'Launch starts /mo' },
          { value: '15%', label: 'Annual billing discount' },
          { value: '14 days', label: 'Initial build target' },
        ]}
      />

      <section className="bg-[#0b0d10] py-14 sm:py-20">
        <Container>
          <PricingCards />
        </Container>
      </section>

      <section className="border-t border-white/14 bg-[#13161b] py-20">
        <Container>
          <Label>Comparison matrix</Label>
          <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
            What each plan covers.
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/14 bg-[#0b0d10]">
            <table className="w-full min-w-[600px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-white/14">
                  <th scope="col" className="px-6 py-4 font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
                    Capability
                  </th>
                  {TIERS.map((t) => (
                    <th
                      key={t.id}
                      scope="col"
                      className={cn(
                        'w-36 px-4 py-4 text-center font-display text-base font-semibold',
                        t.featured ? 'bg-[#FFD60A]/12 text-[#FFD60A]' : 'text-[#f2f3ee]',
                      )}
                    >
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.row} className="border-b border-white/10 last:border-b-0">
                    <th scope="row" className="px-6 py-4 font-normal text-[#f2f3ee]">
                      {r.row}
                    </th>
                    {r.tiers.map((on, i) => (
                      <td
                        key={i}
                        className={cn('px-4 py-4 text-center', TIERS[i].featured && 'bg-[#FFD60A]/8')}
                      >
                        {on ? (
                          <Check className={cn('mx-auto size-4', TIERS[i].featured ? 'text-[#FFD60A]' : 'text-[#f2f3ee]')} aria-label="Included" />
                        ) : (
                          <Minus className="mx-auto size-4 text-white/25" aria-label="Not included" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/14 bg-[#0b0d10] py-20">
        <Container>
          <Label>Add-ons</Label>
          <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
            Scope extras when you need them.
          </h2>
          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADDONS.map((addon) => (
              <StaggerItem key={addon.title}>
                <SpotlightCard className="h-full rounded-2xl border border-white/14 bg-[#13161b] p-6">
                  <p className="font-display text-lg font-semibold text-[#f2f3ee]">{addon.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#9ea39e]">{addon.text}</p>
                  <p className="font-label mt-4 text-[10.5px] uppercase tracking-[0.12em] text-[#FFD60A]">Quoted on the call</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      <section className="border-t border-white/14 bg-[#0b0d10] py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
          <div>
            <Label>FAQ</Label>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
              Pricing questions.
            </h2>
            <Link href="/faq" className="mt-4 inline-block font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A] hover:underline">
              Browse all 15 FAQs →
            </Link>
          </div>
          <Faq items={FAQ} />
        </Container>
      </section>

      <CtaBand
        lines={['Pick your starting plan,', 'book a quick scope call.']}
        body="Not sure whether Launch, Grow, or Automate fits? We tell you straight on the call and avoid overselling."
      />
    </>
  );
}
