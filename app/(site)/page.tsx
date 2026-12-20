import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BookTeaser, Faq, LiveLog, ResultsDeck, ServicesRows, Testimonials } from '@/components/site/Interactive';
import { Reveal } from '@/components/site/Reveal';
import { HeroFlow } from '@/components/site/HeroFlow';
import { HeroHeadline } from '@/components/site/HeroHeadline';
import { ProcessScroll, ScrollWords } from '@/components/site/ScrollScenes';
import { Btn, Container, Heading, Label, Odometer, Photo, Toast, cn } from '@/components/site/ui';
import { FAQ, INDUSTRIES, PHOTOS, SITE, TOOLS } from '@/lib/site/content';
import { PricingCards } from '@/components/site/PricingCards';

export const metadata: Metadata = {
  title: { absolute: 'Raijuu | Websites, funnels and automation for local businesses' },
  description: SITE.description,
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.legalName,
  url: SITE.url,
  email: SITE.email,
  description: SITE.description,
  priceRange: '$299 - $1,999+/mo',
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Hero />
      <Why />
      <ToolsMarquee />
      <section className="pt-24" aria-labelledby="services-h">
        <Container>
          <div className="grid items-end gap-8 pb-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Label>What we build</Label>
              <Heading lines={['The system behind', 'every booked call.']} className="mt-5" />
              <span id="services-h" className="sr-only">Services</span>
            </div>
            <Reveal delay={150}>
              <p className="max-w-md text-graphite">
                The website, the funnel and the automations that reply, book and follow up while you are with customers.
              </p>
              <Btn href="/services" variant="outline" className="mt-5">
                All services
              </Btn>
            </Reveal>
          </div>
        </Container>
        <Container className="px-0 sm:px-0">
          <ServicesRows />
        </Container>
      </section>
      <ProcessStrip />
      <Industries />
      <Results />
      <LiveLogSection />
      <PricingPreview />
      <section className="bg-volt py-20" aria-label="Testimonials">
        <Container>
          <Testimonials />
        </Container>
      </section>
      <section className="py-24" aria-labelledby="faq-h">
        <Container>
          <div className="mb-10 lg:ml-[380px]">
            <Label>FAQ</Label>
            <Heading lines={['Asked before', 'every first build.']} className="mt-5" />
            <span id="faq-h" className="sr-only">Frequently asked questions</span>
          </div>
          <Reveal>
            <Faq items={FAQ} photo={PHOTOS.window} />
          </Reveal>
        </Container>
      </section>
      <section className="border-t border-line py-24" aria-label="Book a call">
        <Container>
          <Label>Book a call</Label>
          <Heading lines={['Tell us where your leads', 'go quiet.']} className="mt-5" />
          <div data-reveal="stagger" className="mt-10 grid gap-6 lg:grid-cols-2">
            <BookTeaser />
            <Photo img={PHOTOS.city} className="min-h-[260px] rounded-2xl" sizes="(min-width:1024px) 600px, 100vw" />
          </div>
        </Container>
      </section>
    </>
  );
}

/** Opening scene, full height under a see-through nav. Plays once on load: the photo
 *  lifts, the copy rises in order, the stats roll, then the workflow nodes start cycling. */
function Hero() {
  const step = (n: number) => ({ '--step': n }) as CSSProperties;
  return (
    <section className="on-dark relative isolate -mt-16 overflow-hidden bg-ink">
      <Image src={PHOTOS.hero.src} alt={PHOTOS.hero.alt} fill preload sizes="100vw" className="intro-photo -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
      <HeroFlow />
      <Container className="relative flex min-h-[max(640px,100svh)] flex-col justify-end pb-10 pt-32 xl:min-h-[max(800px,100svh)]">
        <p
          className="intro-up font-label inline-flex w-fit items-center gap-2.5 rounded bg-ink/65 px-2 py-1 text-[12px] font-medium uppercase tracking-[0.1em] text-white"
          style={step(0)}
        >
          <span aria-hidden className="size-2 rounded-full bg-volt" />
          Websites · Funnels · Automation
        </p>
        <HeroHeadline
          className="font-display mt-5 text-[clamp(3.2rem,8.5vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white"
          style={step(1)}
        />
        <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="intro-up max-w-[470px] text-lg leading-normal text-white/85" style={step(3)}>
              {SITE.description}
            </p>
            <div className="intro-up mt-10 flex flex-wrap gap-2.5" style={step(4)}>
              <Btn href="/book" variant="white" className="py-2 pl-6 pr-2 text-[15px] font-semibold">
                Book a call
              </Btn>
              <Link
                href="/work"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-ink/45 px-6 py-4 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
              >
                <span aria-hidden className="grid size-4 place-items-center rounded-full border border-volt/60">
                  <span className="size-2 rounded-full bg-volt" />
                </span>
                See the work
              </Link>
            </div>
          </div>
          <div className="intro-up flex gap-14 lg:mr-[18%]" style={step(5)}>
            {[
              ['5 sec', 'First reply'],
              ['14 days', 'To launch'],
            ].map(([v, l]) => (
              <div key={l} data-reveal="fade" className="lg:text-right" style={{ '--delay': '900ms' } as CSSProperties}>
                <Odometer value={v} className="font-display block text-[38px] font-semibold leading-none tracking-[-0.04em] text-white" />
                <p className="font-label mt-2 text-[12px] font-medium uppercase tracking-[0.1em] text-white/80">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The statement lights up word by word as you read down; the stats roll in after. */
function Why() {
  return (
    <section className="py-24" aria-label="Why Raijuu">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Label>Why Raijuu</Label>
            <ScrollWords
              text="Most leads go cold in the first hour. Yours hear back in seconds, get booked on your calendar, and"
              highlight="never wait for a callback."
              className="font-display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink"
            />
          </div>
          <Reveal delay={120}>
            <Photo img={PHOTOS.owner} className="aspect-[4/3] rounded-2xl">
              <Toast time="21:42" label="Missed call → Text sent" className="absolute bottom-5 left-5" />
            </Photo>
          </Reveal>
        </div>
        <div data-reveal="stagger" className="mt-16 grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {[
            ['5 sec', 'First reply'],
            ['24/7', 'Always on'],
            ['3', 'Services, one team'],
            ['14 days', 'To launch'],
          ].map(([v, l], i) => (
            <div key={l} className={cn('pt-6 pr-6 pb-2', i > 0 && 'lg:border-l lg:border-line lg:pl-6', i % 2 === 1 && 'border-l border-line pl-6')}>
              <p className="font-label text-[11px] text-graphite">{String(i + 1).padStart(2, '0')}</p>
              <div data-reveal="fade" style={{ '--delay': `${i * 90}ms` } as CSSProperties}>
                <Odometer value={v} className="font-display mt-3 block text-4xl font-semibold tracking-[-0.04em]" />
              </div>
              <p className="mt-1 text-graphite">{l}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ToolsMarquee() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <section aria-label="Tools we connect" className="overflow-hidden border-y border-line bg-mist py-5">
      <p className="sr-only">We connect the tools you already use: {TOOLS.join(', ')}.</p>
      <div aria-hidden className="site-marquee flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} className="font-label flex items-center gap-10 whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-graphite">
            {t} <span className="size-1 rounded-full bg-volt" />
          </span>
        ))}
      </div>
    </section>
  );
}

function ProcessStrip() {
  return (
    <section className="pt-24" aria-labelledby="process-h">
      <Container className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Label>Our process</Label>
          <Heading id="process-h" lines={['How we fix', 'leaky funnels.']} className="mt-5" />
        </div>
        <Reveal delay={150}>
          <p className="max-w-md text-graphite">Five steps from first call to a system that runs on its own. Most builds go live in two weeks.</p>
          <Btn href="/process" variant="outline" className="mt-5">
            See the full process
          </Btn>
        </Reveal>
      </Container>
      <ProcessScroll />
    </section>
  );
}

function Industries() {
  return (
    <section className="border-t border-line py-24" aria-labelledby="who-h">
      <Container>
        <Label>Who we build for</Label>
        <Heading lines={['Local businesses,', 'the same lost leads.']} className="mt-5" />
        <span id="who-h" className="sr-only">Industries</span>
        <ul data-reveal="stagger" className="mt-12 border-t border-line">
          {INDUSTRIES.slice(0, 5).map((ind, i) => (
            <li key={ind.slug} className="group relative border-b border-line">
              <Link
                href={`/industries#${ind.slug}`}
                className="relative z-10 flex items-center gap-6 px-1 py-5 transition-colors group-hover:bg-volt-soft focus-visible:bg-volt-soft"
              >
                <span className="font-label w-8 text-[11px] text-graphite">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display flex-1 text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold tracking-[-0.035em]">{ind.name}</span>
                <span className="font-label hidden text-[11px] uppercase tracking-[0.1em] sm:block">
                  {ind.tags[0]} · {ind.tags[1]}
                </span>
              </Link>
              <div
                aria-hidden
                className="pointer-events-none absolute right-[30%] top-1/2 z-20 hidden aspect-[4/3] w-48 -translate-y-1/2 rotate-[-4deg] scale-90 overflow-hidden rounded-xl opacity-0 shadow-2xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 lg:block"
              >
                <Image src={ind.photo.src} alt="" fill sizes="192px" className="object-cover" />
              </div>
            </li>
          ))}
        </ul>
        <Btn href="/industries" variant="outline" className="mt-8">
          All industries
        </Btn>
      </Container>
    </section>
  );
}

function Results() {
  return (
    <section aria-labelledby="results-h">
      <ResultsDeck
        intro={
          <>
            <Label>Results</Label>
            <Heading lines={['Numbers the owner', 'actually checks.']} className="mt-5" />
            <span id="results-h" className="sr-only">Results</span>
            <p className="mt-6 hidden max-w-md text-graphite sm:block">Every result here is a sample until our first case studies ship.</p>
            <Btn href="/work" variant="outline" className="mt-6 hidden sm:inline-flex">
              See all work
            </Btn>
          </>
        }
      />
    </section>
  );
}

/** The night log: a rolling feed of what the systems did while nobody was at a desk. */
function LiveLogSection() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink" aria-label="Night log">
      <Image src={PHOTOS.couch.src} alt={PHOTOS.couch.alt} fill sizes="100vw" className="-z-10 object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/35" />
      <Container className="grid items-center gap-12 py-24 lg:grid-cols-[1fr_530px] lg:py-32">
        <div>
          <Label dark>The night log</Label>
          <h2
            data-reveal="lines"
            className="font-display mt-5 text-[clamp(2.4rem,4.4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white"
          >
            <span className="mask">
              <span>While you&rsquo;re busy,</span>
            </span>
            <span className="mask">
              <span className="text-volt">the work gets done.</span>
            </span>
          </h2>
          <Reveal delay={150}>
            <p className="mt-6 max-w-[525px] text-[17.5px] leading-relaxed text-white/85">
              Every system we build writes what it did into one log. This is a normal night: leads answered, quotes chased, documents
              collected, nobody at a desk.
            </p>
            <div className="mt-8">
              <Btn href="/work" variant="white">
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

function PricingPreview() {
  return (
    <section className="py-24" aria-labelledby="pricing-h">
      <Container>
        <div className="text-center">
          <Label>Pricing</Label>
          <Heading lines={['Three ways in.', 'One team.']} className="mx-auto mt-5 max-w-xl" />
          <span id="pricing-h" className="sr-only">Pricing</span>
        </div>
        <PricingCards />
        <p data-reveal="fade" className="mt-8 text-center text-sm text-graphite">
          No long-term contract.{' '}
          <Link href="/pricing" className="font-medium text-ink underline decoration-volt decoration-2 underline-offset-4">
            Compare plans
          </Link>
        </p>
      </Container>
    </section>
  );
}
