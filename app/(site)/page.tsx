import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FounderSection } from '@/components/site/FounderSection';
import { HeroFlow } from '@/components/site/HeroFlow';
import { HeroHeadline } from '@/components/site/HeroHeadline';
import { HeroScene } from '@/components/site/HeroScene';
import {
  BookTeaser,
  Faq,
  IndustriesIndex,
  LiveLog,
  ResultsDeck,
  ServicesRows,
  Testimonials,
} from '@/components/site/Interactive';
import { MediaReveal } from '@/components/site/MediaReveal';
import {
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
import { Btn, Chip, Container, Heading, Label, Odometer, Toast, cn } from '@/components/site/ui';
import { ARTICLES, FAQ, PHOTOS, SITE, TOOLS, formatDate } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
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

      {/* 1. Dimensional 4-Plane Hero */}
      <Hero />

      {/* 2. Proof */}
      <Why />

      {/* 3. Tools Marquee */}
      <ToolsMarquee />

      {/* 4. Services */}
      <SectionEdge variant="diagonal" from="night" to="surface" />
      <section className="bg-[#13161b] pt-24" aria-labelledby="services-h">
        <Container>
          <div className="grid items-end gap-8 pb-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Label>What we build</Label>
              <Heading id="services-h" lines={['The system behind', 'every booked call.']} className="mt-5" />
            </div>
            <Reveal delay={150}>
              <p className="max-w-md text-[#9ea39e]">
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

      {/* 8. Results Deck */}
      <SectionEdge variant="diagonal" from="surface" to="night" />
      <Results />

      {/* 9. Night Log */}
      <LiveLogSection />

      {/* 10. Pricing Preview */}
      <PricingPreview />

      {/* 11. Client Reviews (SINGLE deliberate #f2f3ee bone contrast band) */}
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

      {/* 12. Insights Preview */}
      <InsightsPreview />

      {/* 13. Solo-Founder Leadership */}
      <FounderSection />

      {/* 14. FAQ */}
      <section className="border-t border-[#f2f3ee]/14 bg-[#0b0d10] py-24" aria-labelledby="faq-h">
        <Container>
          <div className="mb-12 lg:ml-[396px]">
            <Label>FAQ</Label>
            <Heading id="faq-h" lines={['Asked before', 'every first build.']} className="mt-5" />
          </div>
          <Faq items={FAQ} photo={PHOTOS.window} />
        </Container>
      </section>

      {/* 15. Full-bleed Glass BookTeaser */}
      <BookSection />
    </>
  );
}

/** 1. Dimensional 4-plane scroll-craft hero with 6 interactive SVG-linked workflow pins. */
function Hero() {
  const step = (n: number) => ({ '--step': n }) as CSSProperties;
  return (
    <HeroScene photo={PHOTOS.hero} midground={<HeroFlow />}>
      <Container className="relative flex min-h-[max(680px,100dvh)] flex-col justify-end pb-12 pt-28 xl:min-h-[max(780px,100dvh)]">
        <p
          className="intro-up font-label inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-md border border-[#f2f3ee]/16 bg-[#13161b]/80 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.06em] text-[#f2f3ee] backdrop-blur-md sm:gap-2.5 sm:px-3 sm:text-[11.5px] sm:tracking-[0.1em]"
          style={step(0)}
        >
          <span aria-hidden className="size-2 rounded-full bg-volt shadow-[0_0_10px_rgba(255,214,10,0.7)]" />
          AI Automation · Web Development · Funnels
        </p>

        <HeroHeadline
          className="font-display mt-5 text-[clamp(3rem,8vw,6.6rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-[#f2f3ee]"
          style={step(1)}
        />

        <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="intro-up max-w-[490px] text-[17.5px] leading-relaxed text-[#f2f3ee]/82" style={step(3)}>
              {SITE.description}
            </p>
            <div className="intro-up mt-8 flex flex-wrap gap-3" style={step(4)}>
              <MagneticWrap>
                <Btn href="/book" variant="volt">
                  Book a call
                </Btn>
              </MagneticWrap>
              <Btn href="/work" variant="ghost">
                See the work
              </Btn>
            </div>
          </div>

          <div className="intro-up flex gap-12 sm:gap-16 lg:mr-[10%]" style={step(5)}>
            {[
              ['5 sec', 'First reply'],
              ['14 days', 'To launch'],
            ].map(([v, l]) => (
              <div key={l} data-reveal="fade" className="lg:text-right" style={{ '--delay': '900ms' } as CSSProperties}>
                <Odometer
                  value={v}
                  className="font-display block text-[38px] font-semibold leading-none tracking-[-0.04em] text-[#f2f3ee]"
                />
                <p className="font-label mt-2 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#9ea39e]">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </HeroScene>
  );
}

/** 2. Proof statement lighting up word by word alongside ParallaxFrame portrait + 4 odometers. */
function Why() {
  return (
    <section className="bg-[#0b0d10] py-24" aria-label="Why Raijuu AI">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Label>Why Raijuu AI</Label>
            <ScrollWords
              text="Most leads go cold in the first hour. Yours hear back in seconds, get booked on your calendar, and"
              highlight="never wait for a callback."
              className="font-display mt-5 text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-[#f2f3ee]"
            />
          </div>
          <Reveal delay={120}>
            <div className="relative">
              <ParallaxFrame
                distance={24}
                className="aspect-[4/3] rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b]"
              >
                <MediaReveal img={PHOTOS.owner} variant="up" className="size-full" />
              </ParallaxFrame>
              <Toast
                time="21:42"
                label="Missed call → Text sent"
                className="absolute bottom-5 left-5 z-10"
              />
            </div>
          </Reveal>
        </div>

        <div data-reveal="stagger" className="mt-16 grid grid-cols-2 border-t border-[#f2f3ee]/14 lg:grid-cols-4">
          {[
            ['5 sec', 'First reply'],
            ['24/7', 'Always running'],
            ['3', 'Core pillars, one partner'],
            ['14 days', 'To launch'],
          ].map(([v, l], i) => (
            <div
              key={l}
              className={cn(
                'pb-2 pr-6 pt-7',
                i > 0 && 'lg:border-l lg:border-[#f2f3ee]/14 lg:pl-6',
                i % 2 === 1 && 'border-l border-[#f2f3ee]/14 pl-6',
              )}
            >
              <p className="font-label text-[11px] text-[#9ea39e]">{String(i + 1).padStart(2, '0')}</p>
              <div data-reveal="fade" style={{ '--delay': `${i * 90}ms` } as CSSProperties}>
                <Odometer
                  value={v}
                  className="font-display mt-3 block text-4xl font-semibold tracking-[-0.04em] text-[#f2f3ee]"
                />
              </div>
              <p className="mt-1.5 text-sm text-[#9ea39e]">{l}</p>
            </div>
          ))}
        </div>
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
      className="site-marquee-wrap group relative overflow-hidden border-y border-[#f2f3ee]/14 bg-[#13161b] py-5"
    >
      <p className="sr-only">We connect the tools you already use: {TOOLS.join(', ')}.</p>
      <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-5 sm:px-8">
        <span className="font-label shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-volt">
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
                className="font-label flex items-center gap-10 whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-[#f2f3ee]/80"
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
    <section className="bg-[#0b0d10] pt-24" aria-labelledby="process-h">
      <Container className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Label>Our process</Label>
          <Heading id="process-h" lines={['How we fix', 'leaky funnels.']} className="mt-5" />
        </div>
        <Reveal delay={150}>
          <p className="max-w-md text-[#9ea39e]">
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
    <section className="bg-[#13161b] py-24" aria-labelledby="who-h">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Label>Who we build for</Label>
            <Heading id="who-h" lines={['Local businesses,', 'the same lost leads.']} className="mt-5" />
          </div>
          <p className="max-w-md text-[#9ea39e]">
            Hover any sector to preview typical workflows across websites, paid funnels, and automated follow-ups.
          </p>
        </div>
        <IndustriesIndex />
        <Btn href="/industries" variant="outline" className="mt-10">
          All industries
        </Btn>
      </Container>
    </section>
  );
}

/** 8. Results sticky stacking card deck. */
function Results() {
  return (
    <section className="bg-[#0b0d10]" aria-labelledby="results-h">
      <ResultsDeck
        intro={
          <>
            <Label>Working builds</Label>
            <Heading id="results-h" lines={['Systems the owner', 'actually checks.']} className="mt-5" />
            <p className="mt-6 hidden max-w-md text-[#9ea39e] sm:block">
              Explore live workflow architectures and blueprints built for real response speed, clean handoffs, and measurable bookings.
            </p>
            <div className="mt-6 hidden sm:block">
              <Btn href="/work" variant="outline">
                See all work
              </Btn>
            </div>
          </>
        }
      />
    </section>
  );
}

/** 9. Night log: rolling feed of automated tasks running overnight with ParallaxFrame backdrop. */
function LiveLogSection() {
  return (
    <section className="on-dark relative isolate overflow-hidden border-t border-[#f2f3ee]/14 bg-[#0b0d10]" aria-label="Night log">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <ParallaxFrame distance={32} className="size-full">
          <div className="relative size-full">
            <Image src={PHOTOS.couch.src} alt={PHOTOS.couch.alt} fill sizes="100vw" className="object-cover opacity-38" />
          </div>
        </ParallaxFrame>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0d10]/95 via-[#0b0d10]/72 to-[#0b0d10]/50" />
      <Container className="grid items-center gap-12 py-24 lg:grid-cols-[1fr_540px] lg:py-32">
        <div>
          <Label dark>The night log</Label>
          <h2
            data-reveal="lines"
            className="font-display mt-5 text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#f2f3ee]"
          >
            <span className="mask">
              <span>While you&rsquo;re busy,</span>
            </span>
            <span className="mask">
              <span className="text-volt">the work gets done.</span>
            </span>
          </h2>
          <Reveal delay={150}>
            <p className="mt-6 max-w-[520px] text-[17.5px] leading-relaxed text-[#f2f3ee]/82">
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

/** 10. Pricing preview with interactive cadence toggle & spotlight cards. */
function PricingPreview() {
  return (
    <section className="border-t border-[#f2f3ee]/14 bg-[#0b0d10] py-24" aria-labelledby="pricing-h">
      <Container>
        <div className="text-center">
          <Label>Pricing</Label>
          <Heading id="pricing-h" lines={['Three ways in.', 'Founder-led.']} className="mx-auto mt-5 max-w-xl" />
        </div>
        <PricingCards />
        <p data-reveal="fade" className="mt-9 text-center text-sm text-[#9ea39e]">
          No long-term contract.{' '}
          <Link
            href="/pricing"
            className="font-medium text-[#f2f3ee] underline decoration-volt decoration-2 underline-offset-4 transition-colors hover:text-volt"
          >
            Compare plans
          </Link>
        </p>
      </Container>
    </section>
  );
}

/** 12. Insights Preview: 4 staggered editorial cards linking to /insights/[slug]. */
function InsightsPreview() {
  const featured = ARTICLES.slice(0, 4);
  return (
    <section className="bg-[#0b0d10] py-24" aria-labelledby="insights-h">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Label>Insights</Label>
            <Heading id="insights-h" lines={['Notes from', 'the night shift.']} className="mt-5" />
          </div>
          <Btn href="/insights" variant="outline">
            All insights
          </Btn>
        </div>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((article) => (
            <StaggerItem key={article.slug} className="flex">
              <Link
                href={`/insights/${article.slug}`}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b] transition-all duration-300 hover:-translate-y-1 hover:border-volt/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0d10]">
                  <Image
                    src={article.photo.src}
                    alt={article.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <Chip className="absolute left-3 top-3 border-[#f2f3ee]/20 bg-[#0b0d10]/82 text-[#f2f3ee] backdrop-blur-md">
                    {article.category}
                  </Chip>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-label text-[10.5px] uppercase tracking-[0.1em] text-[#9ea39e]">
                    <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.read}
                  </p>
                  <h3 className="font-display mt-3 text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#f2f3ee] transition-colors group-hover:text-volt">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9ea39e]">
                    {article.excerpt}
                  </p>
                  <span className="font-label mt-auto inline-flex items-center gap-1.5 pt-5 text-[11px] uppercase tracking-[0.1em] text-[#f2f3ee] transition-colors group-hover:text-volt">
                    Read guide
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}

/** 15. Full-bleed dusk background photo with ParallaxFrame + frosted obsidian BookTeaser. */
function BookSection() {
  return (
    <section
      className="on-dark relative isolate overflow-hidden border-t border-[#f2f3ee]/14 bg-[#0b0d10] py-24 lg:py-32"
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
              className="object-cover opacity-52"
            />
          </div>
        </ParallaxFrame>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0d10]/92 via-[#0b0d10]/76 to-[#0b0d10]/65" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Label dark>Book a call</Label>
            <Heading id="book-h" dark lines={['Tell us where your leads', 'go quiet.']} className="mt-5" />
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#f2f3ee]/82">
              Pick your team size and focus. In 20 minutes we map the exact website, funnel, or automation build to launch first.
            </p>
          </div>
          <BookTeaser />
        </div>
      </Container>
    </section>
  );
}
