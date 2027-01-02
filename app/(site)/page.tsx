import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AgentSystemShowcase } from '@/components/site/AgentSystemShowcase';
import { AutomationPreview } from '@/components/site/AutomationPreview';
import { AutomationShowcase } from '@/components/site/AutomationShowcase';
import { CalendlyEmbed } from '@/components/site/CalendlyEmbed';
import { DemoShowcase } from '@/components/site/DemoShowcase';
import { FounderSection } from '@/components/site/FounderSection';
import { HeroCompare } from '@/components/site/HeroCompare';
import { HeroHeadline } from '@/components/site/HeroHeadline';
import { Faq, Testimonials } from '@/components/site/Interactive';
import { ExpandScene, MagneticWrap, ParallaxFrame, SectionCurtain } from '@/components/site/MotionPrimitives';
import { PricingCards } from '@/components/site/PricingCards';
import { Reveal } from '@/components/site/Reveal';
import { ProcessScroll, ScrollWords } from '@/components/site/ScrollScenes';
import { WhyBento } from '@/components/site/WhyBento';
import { Btn, Container, Heading, Label } from '@/components/site/ui';
import { FAQ, PHOTOS, SITE, TESTIMONIALS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { AUTOMATION_LEVELS, PACKAGES, peso } from '@/lib/site/pricing';
import { JsonLd, faqSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  absoluteTitle: true,
  title: 'Raijuu AI | Websites and AI Automation for Philippine Businesses',
  description: SITE.description,
  path: '/',
});

/** The closest to everyday Philippine businesses, shown before the rest. */
const FIRST_DEMOS = ['dental', 'restaurant', 'hotel', 'real-estate'];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />

      {/* 1. Before/after hero */}
      <Hero />

      {/* 2. Why: what happens after an inquiry */}
      <Why />

      {/* 3. Sample websites */}
      <SampleWebsites />

      {/* 4. Automations */}
      <Automations />

      {/* 5. Pricing */}
      <PricingPreview />

      {/* 6. AI team samples, Philippine firms first */}
      <AgentSystemShowcase variant="home" />

      {/* 7. Process */}
      <ProcessStrip />

      {/* 8. Client reviews: hidden until there are real ones */}
      {TESTIMONIALS.length > 0 ? (
        <SectionCurtain>
          <section
            className="reviews-light bg-[#f2f3ee] py-24 text-[#0b0d10]"
            aria-label="Client reviews"
          >
            <Container>
              <Testimonials />
            </Container>
          </section>
        </SectionCurtain>
      ) : null}

      {/* 9. Founder */}
      <FounderSection />

      {/* 10. FAQ */}
      <section className="border-t border-fg/14 bg-canvas py-24" aria-labelledby="faq-h">
        <Container>
          <div className="mb-12 lg:ml-[396px]">
            <Label>FAQ</Label>
            <Heading id="faq-h" lines={['Asked before', 'every first build.']} tone="text" enter="focus" className="mt-5" />
          </div>
          <Faq items={FAQ} photo={PHOTOS.window} />
        </Container>
      </section>

      {/* 11. Book on the same Calendly calendar as /book */}
      <BookSection />
    </>
  );
}

/** 1. Draggable before/after desk. The headline sits on the empty wall above it. */
function Hero() {
  const step = (n: number) => ({ '--step': n }) as CSSProperties;
  return (
    <HeroCompare
      before={PHOTOS.deskBefore}
      after={PHOTOS.deskAfter}
      headline={
        <>
          <p className="intro-up text-[15px] font-medium text-dim" style={step(0)}>
            Websites and AI automation for Philippine businesses
          </p>
          <HeroHeadline
            className="font-display mt-3 text-[length:var(--hero-size)] font-semibold leading-[0.94] tracking-[-0.05em] text-fg"
            style={step(1)}
          />
        </>
      }
    >
      <p className="intro-up max-w-[470px] text-[17px] leading-relaxed text-fg/85 lg:max-w-[690px] lg:text-balance" style={step(3)}>
        We build websites and automations that reply to inquiries, book appointments, and follow up while you run your business. Live in 14 days.
      </p>
      <div className="intro-up mt-6 flex flex-wrap gap-3" style={step(4)}>
        <MagneticWrap>
          <Btn href="/book" variant="volt">
            Book a call
          </Btn>
        </MagneticWrap>
        <Btn href="/work" variant="ghost">
          See the work
        </Btn>
      </div>
    </HeroCompare>
  );
}

/** 2. Statement lighting up word by word, then a bento of small live demos. */
function Why() {
  return (
    <section className="bg-canvas py-24" aria-label="Why Raijuu AI">
      <Container>
        <div className="max-w-4xl">
          <Label>Why Raijuu AI</Label>
          <ScrollWords
            text="Customers do not like to wait. Yours hear back in seconds, get booked on your calendar, and"
            highlight="never wait for a callback."
            className="font-display mt-5 text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-fg"
          />
        </div>
        <WhyBento />
      </Container>
    </section>
  );
}

/** 7. Process as a short row of cards. */
function ProcessStrip() {
  return (
    <section className="border-t border-fg/14 bg-canvas py-24" aria-labelledby="process-h">
      <Container className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Label>Our process</Label>
          <Heading id="process-h" lines={['How we work', 'with you.']} tone="text" enter="wipe" className="mt-5" />
        </div>
        <Reveal delay={150}>
          <p className="max-w-md text-dim">
            Five steps from your first call to a system that runs on its own. Most builds go live in two weeks.
          </p>
          <Btn href="/process" variant="outline" className="mt-6">
            See the full process
          </Btn>
        </Reveal>
      </Container>
      <ProcessScroll compact />
    </section>
  );
}

/** 3. All ten sample websites, in one row. */
function SampleWebsites() {
  return (
    <section className="bg-canvas py-24" aria-labelledby="demos-h">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Label>Live sample websites</Label>
            <Heading id="demos-h" lines={['Sample sites', 'you can open now.']} className="mt-5" />
          </div>
          <Reveal delay={150}>
            <p className="max-w-md text-dim">
              Ten sample sites, from a dental clinic to a cafe. The businesses are made up, but the sites work, so you can click around before we build yours.
            </p>
            <Btn href="/demos" variant="outline" className="mt-6">
              Browse by industry
            </Btn>
          </Reveal>
        </div>
        <DemoShowcase variant="service" first={FIRST_DEMOS} defaultView="rail" />
      </Container>
    </section>
  );
}

/** 4. All eleven automation builds, in one row. */
function Automations() {
  return (
    <section id="automations" className="border-t border-fg/14 bg-canvas py-24" aria-labelledby="automations-h">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Label>Automation examples</Label>
            <Heading
              id="automations-h"
              lines={['Automations', 'you can try now.']}
              tone="text"
              enter="wipe"
              className="mt-5"
            />
          </div>
          <Reveal delay={150}>
            <p className="max-w-md text-dim">
              Eleven working automations built for sample businesses. Open one to see the problem, how it is fixed, and a test run.
            </p>
            <Btn href="/work" variant="outline" className="mt-6">
              Open all work
            </Btn>
          </Reveal>
        </div>
        <AutomationShowcase slideOnScroll={false} />
      </Container>
    </section>
  );
}

/** 5. Pricing preview: the three packages, then the AI Automation levels. */
function PricingPreview() {
  return (
    <section className="border-t border-fg/14 bg-canvas py-24" aria-labelledby="pricing-h">
      <Container>
        <div className="text-center">
          <Label>Pricing</Label>
          <Heading
            id="pricing-h"
            lines={[`Websites from ${peso(PACKAGES[0].price)}.`, `Automation from ${peso(AUTOMATION_LEVELS[0].setup)}.`]}
            className="mx-auto mt-5 max-w-3xl max-sm:text-[1.75rem]!"
          />
        </div>
        <PricingCards>
          <AutomationPreview />
        </PricingCards>
        <p data-reveal="fade" className="mt-9 text-center text-sm text-dim">
          Need something else? Ask for a quote.{' '}
          <Link
            href="/pricing"
            className="font-medium text-fg underline decoration-volt decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            See pricing details
          </Link>
        </p>
      </Container>
    </section>
  );
}

/** 11. Closing scene: the city photo opens to full bleed around the calendar. */
function BookSection() {
  return (
    <ExpandScene>
    <section
      className="theme-dark relative isolate overflow-clip bg-panel py-20 lg:py-28"
      aria-labelledby="book-h"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <ParallaxFrame distance={32} className="size-full">
          <div className="relative size-full">
            <Image
              src={PHOTOS.city.src}
              alt={PHOTOS.city.alt}
              fill
              sizes="100vw"
              className="object-cover opacity-75"
            />
          </div>
        </ParallaxFrame>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/90 via-canvas/60 to-canvas/35" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Label dark>Book a call</Label>
            <Heading id="book-h" dark lines={['Book a free', '30-minute call.']} className="mt-5 !text-[clamp(2.4rem,5vw,4.4rem)]" />
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-fg/82">
              Pick a time that suits you. Bring one thing you want fixed, and Ramon will tell you what to build first and what it costs.
            </p>
          </div>
          <CalendlyEmbed />
        </div>
      </Container>
    </section>
    </ExpandScene>
  );
}
