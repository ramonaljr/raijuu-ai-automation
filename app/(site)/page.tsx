import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AgentSystemShowcase } from '@/components/site/AgentSystemShowcase';
import { AutomationShowcase } from '@/components/site/AutomationShowcase';
import { FounderSection } from '@/components/site/FounderSection';
import { AutomationPreview } from '@/components/site/AutomationPreview';
import { BusyworkCalculator } from '@/components/site/BusyworkCalculator';
import { DemoShowcase } from '@/components/site/DemoShowcase';
import { HeroCompare } from '@/components/site/HeroCompare';
import { HeroHeadline } from '@/components/site/HeroHeadline';
import {
  BookTeaser,
  Faq,
  LiveLog,
  ServicesRows,
  Testimonials,
} from '@/components/site/Interactive';
import { IndustryPanels } from '@/components/site/IndustryPanels';
import {
  ExpandScene,
  MagneticWrap,
  ParallaxFrame,
  SectionCurtain,
  StaggerGrid,
  StaggerItem,
} from '@/components/site/MotionPrimitives';
import { PricingCards } from '@/components/site/PricingCards';
import { Reveal } from '@/components/site/Reveal';
import { ProcessScroll, ScrollWords } from '@/components/site/ScrollScenes';
import { SectionEdge } from '@/components/site/SectionEdge';
import { StackMap } from '@/components/site/StackMap';
import { WhyBento } from '@/components/site/WhyBento';
import { Btn, Chip, Container, Heading, Label } from '@/components/site/ui';
import { ARTICLES, FAQ, PHOTOS, SITE, TESTIMONIALS, TOOLS, formatDate } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { AUTOMATION_LEVELS, PACKAGES, peso } from '@/lib/site/pricing';
import { JsonLd, faqSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  absoluteTitle: true,
  title: 'Raijuu AI | AI Automation, Web Development and Funnels',
  description: SITE.description,
  path: '/',
});

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ)} />

      {/* 1. Before/after hero */}
      <Hero />

      {/* 2. Proof */}
      <Why />

      {/* 3. Tools Marquee */}
      <ToolsMarquee />

      {/* 4. Services */}
      <SectionEdge variant="diagonal" from="night" to="surface" />
      <section className="bg-panel pt-24" aria-labelledby="services-h">
        <Container>
          <div className="grid items-end gap-8 pb-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Label>What we build</Label>
              <Heading id="services-h" lines={['The system behind', 'every booked call.']} className="mt-5" />
            </div>
            <Reveal delay={150}>
              <p className="max-w-md text-dim">
                Your website, your paid funnel, and the AI automations that reply, book, and follow up while you stay with customers.
              </p>
              <Btn href="/services" variant="outline" className="mt-6">
                All services
              </Btn>
            </Reveal>
          </div>
        </Container>
        <ServicesRows />
      </section>

      {/* 5. Process */}
      <ProcessStrip />

      {/* 6. Hub-and-Spoke Stack Map (engineered peak) */}
      <StackMap showCta />

      {/* 7. Industries */}
      <SectionEdge variant="diagonal" from="night" to="surface" />
      <Industries />

      {/* 7b. Live sample websites */}
      <SectionEdge variant="diagonal" from="surface" to="night" />
      <SampleWebsites />

      {/* 8. Automation builds */}
      <Automations />

      {/* 8b. Multi-AI Agentic Workflow System */}
      <AgentSystemShowcase variant="home" />

      {/* 9. Night Log */}
      <LiveLogSection />

      {/* Busywork calculator, right before the price */}
      <BusyworkCalculator />

      {/* 10. Pricing Preview */}
      <PricingPreview />

      {/* 11. Client Reviews (SINGLE deliberate #f2f3ee bone contrast band) */}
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

      {/* 12. Insights Preview */}
      <InsightsPreview />

      {/* 13. Solo-Founder Leadership */}
      <FounderSection />

      {/* 14. FAQ */}
      <section className="border-t border-fg/14 bg-canvas py-24" aria-labelledby="faq-h">
        <Container>
          <div className="mb-12 lg:ml-[396px]">
            <Label>FAQ</Label>
            <Heading id="faq-h" lines={['Asked before', 'every first build.']} tone="text" enter="focus" className="mt-5" />
          </div>
          <Faq items={FAQ} photo={PHOTOS.window} />
        </Container>
      </section>

      {/* 15. Full-bleed Glass BookTeaser */}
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
            Websites and AI automation for small businesses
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
            text="Most leads go cold in the first hour. Yours hear back in seconds, get booked on your calendar, and"
            highlight="never wait for a callback."
            className="font-display mt-5 text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-fg"
          />
        </div>
        <WhyBento />
      </Container>
    </section>
  );
}

/** 3. WORKS WITH edge-faded marquee with hover pause and volt dots. */
function ToolsMarquee() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <section
      aria-label="Tools we connect"
      className="site-marquee-wrap group relative overflow-hidden border-y border-fg/14 bg-panel py-5"
    >
      <p className="sr-only">We connect the tools you already use: {TOOLS.join(', ')}.</p>
      <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-5 sm:px-8">
        <span className="font-label shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
          Works with
        </span>
        <div
          aria-hidden
          className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="site-marquee flex w-max items-center gap-10 group-hover:[animation-play-state:paused]">
            {row.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="font-label flex items-center gap-10 whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-fg/80"
              >
                {t}
                <span className="size-1.5 rounded-full bg-volt shadow-[0_0_8px_rgba(255,214,10,0.6)]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 5. Process pinned horizontal track. */
function ProcessStrip() {
  return (
    <section className="bg-canvas pt-24" aria-labelledby="process-h">
      <Container className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Label>Our process</Label>
          <Heading id="process-h" lines={['How we fix', 'leaky funnels.']} tone="text" enter="wipe" className="mt-5" />
        </div>
        <Reveal delay={150}>
          <p className="max-w-md text-dim">
            Five steps from discovery call to a system that runs on its own. Most builds go live in two weeks.
          </p>
          <Btn href="/process" variant="outline" className="mt-6">
            See the full process
          </Btn>
        </Reveal>
      </Container>
      <ProcessScroll />
    </section>
  );
}

/** 7. Industries giant display index with velocity-tilted preview. */
function Industries() {
  return (
    <section className="bg-panel py-24" aria-labelledby="who-h">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Label>Who we build for</Label>
            <Heading id="who-h" lines={['Local businesses,', 'the same lost leads.']} tone="text" className="mt-5" />
          </div>
          <p className="max-w-md text-dim">
            Pick your trade to see what we would set up first across your website, ads, and follow-up.
          </p>
        </div>
        <IndustryPanels />
        <Btn href="/industries" variant="outline" className="mt-10">
          All industries
        </Btn>
      </Container>
    </section>
  );
}

/** 7b. Live sample websites: clickable multi-zone demos with tier switcher. */
function SampleWebsites() {
  return (
    <section className="bg-canvas py-24" aria-labelledby="demos-h">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Label>Live sample websites</Label>
            <Heading id="demos-h" lines={['Ten industries,', 'clickable today.']} className="mt-5" />
          </div>
          <Reveal delay={150}>
            <p className="max-w-md text-dim">
              Explore real interactive builds across ten local and B2B industries. Switch tiers to compare Basic, Premium, Funnel, and CRM views before we build yours.
            </p>
            <Btn href="/demos" variant="outline" className="mt-6">
              Open full demo gallery
            </Btn>
          </Reveal>
        </div>
        <DemoShowcase variant="home" />
      </Container>
    </section>
  );
}

/** 8. The n8n, Make and Zapier builds, by platform. */
function Automations() {
  return (
    <section id="automations" className="border-t border-fg/14 bg-canvas py-24" aria-labelledby="automations-h">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Label>Automation builds</Label>
            <Heading
              id="automations-h"
              lines={['Built on n8n,', 'Make, and Zapier.']}
              tone="text"
              enter="wipe"
              className="mt-5"
            />
          </div>
          <Reveal delay={150}>
            <p className="max-w-md text-dim">
              Explore eleven working automations across three platforms. Open one to see what goes wrong by hand, how the workflow fixes it, and every step it takes.
            </p>
            <Btn href="/work" variant="outline" className="mt-6">
              Open all work
            </Btn>
          </Reveal>
        </div>
        <AutomationShowcase />
      </Container>
    </section>
  );
}

/** 9. Night log: rolling feed of automated tasks running overnight with ParallaxFrame backdrop. */
function LiveLogSection() {
  return (
    <section className="theme-dark relative isolate overflow-clip border-t border-fg/14 bg-canvas" aria-label="Night log">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <ParallaxFrame distance={32} className="size-full">
          <div className="relative size-full">
            <Image src={PHOTOS.couch.src} alt={PHOTOS.couch.alt} fill sizes="100vw" className="object-cover opacity-38" />
          </div>
        </ParallaxFrame>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/95 via-canvas/72 to-canvas/50" />
      <Container className="grid items-center gap-12 py-24 lg:grid-cols-[1fr_540px] lg:py-32">
        <div>
          <Label dark>The night log</Label>
          <h2
            data-reveal="lines"
            className="font-display mt-5 text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-fg"
          >
            <span className="mask">
              <span>While you&rsquo;re busy,</span>
            </span>
            <span className="mask">
              <span className="text-accent">the work gets done.</span>
            </span>
          </h2>
          <Reveal delay={150}>
            <p className="mt-6 max-w-[520px] text-[17.5px] leading-relaxed text-fg/82">
              Every system we build writes what it did into one log. Leads answered, quotes chased, documents filed, and alerts routed while nobody sits at a desk.
            </p>
            <div className="mt-8">
              <Btn href="/work" variant="light">
                See the work
              </Btn>
            </div>
          </Reveal>
        </div>
        <div data-reveal="">
          <LiveLog />
        </div>
      </Container>
    </section>
  );
}

/** 10. Pricing preview: the three packages, then the AI Automation levels. */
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

/** 12. Insights: one lead story with the next three beside it. */
function InsightsPreview() {
  const [lead, ...rest] = ARTICLES.slice(0, 4);
  return (
    <section className="bg-canvas py-24" aria-labelledby="insights-h">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Label>Insights</Label>
            <Heading id="insights-h" lines={['Notes from', 'the night shift.']} tone="text" enter="focus" className="mt-5" />
          </div>
          <Btn href="/insights" variant="outline">
            All insights
          </Btn>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <Reveal>
            <Link href={`/insights/${lead.slug}`} className="group block rounded-2xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-fg/14 bg-panel">
                <Image
                  src={lead.photo.src}
                  alt={lead.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 660px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <Chip className="absolute left-4 top-4 border-fg/20 bg-canvas/82 text-fg backdrop-blur-md">
                  {lead.category}
                </Chip>
              </div>
              <h3 className="font-display mt-6 max-w-xl text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-fg transition-colors group-hover:text-accent">
                {lead.title}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-dim">{lead.excerpt}</p>
              <p className="mt-4 text-[13px] text-dim">
                <time dateTime={lead.date}>{formatDate(lead.date)}</time> · {lead.read}
              </p>
            </Link>
          </Reveal>

          <StaggerGrid as="ul" stagger={0.1} className="flex flex-col divide-y divide-fg/14 border-y border-fg/14">
            {rest.map((article) => (
              <StaggerItem as="li" key={article.slug} className="flex flex-1">
                <Link
                  href={`/insights/${article.slug}`}
                  className="group grid w-full grid-cols-[1fr_104px] items-center gap-5 py-6 sm:grid-cols-[1fr_150px]"
                >
                  <div>
                    <h3 className="font-display text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 flex items-center gap-1.5 text-[13px] text-dim">
                      <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.read}
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </p>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-panel">
                    <Image
                      src={article.photo.src}
                      alt=""
                      fill
                      sizes="150px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}

/** 15. Closing scene: the city photo opens to full bleed around the brief. */
function BookSection() {
  return (
    <ExpandScene>
    <section
      className="theme-dark relative isolate overflow-clip bg-panel py-28 lg:py-40"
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
            <Heading id="book-h" dark lines={['Tell us where your leads', 'go quiet.']} className="mt-5 !text-[clamp(2.4rem,5vw,4.4rem)]" />
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-fg/82">
              Pick your team size and focus. In 20 minutes we map the exact website, funnel, or automation build to launch first.
            </p>
          </div>
          <BookTeaser />
        </div>
      </Container>
    </section>
    </ExpandScene>
  );
}
