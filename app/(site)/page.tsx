import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookTeaser, Faq, LiveLog, ResultsStack, ServicesRows, Testimonials } from '@/components/site/Interactive';
import { Reveal } from '@/components/site/Reveal';
import { Btn, Chip, Container, Heading, Label, Photo, Toast, cn } from '@/components/site/ui';
import { FAQ, INDUSTRIES, PHOTOS, PROCESS, SITE, TOOLS } from '@/lib/site/content';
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
            <div>
              <p className="max-w-md text-graphite">
                The website, the funnel and the automations that reply, book and follow up while you are with customers.
              </p>
              <Btn href="/services" variant="outline" className="mt-5">
                All services
              </Btn>
            </div>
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
          <Faq items={FAQ} photo={PHOTOS.window} />
        </Container>
      </section>
      <section className="border-t border-line py-24" aria-label="Book a call">
        <Container>
          <Label>Book a call</Label>
          <Heading lines={['Tell us where your leads', 'go quiet.']} className="mt-5" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <BookTeaser />
            <Photo img={PHOTOS.city} className="min-h-[260px] rounded-2xl" sizes="(min-width:1024px) 600px, 100vw" />
          </div>
        </Container>
      </section>
    </>
  );
}

function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink">
      <Image src={PHOTOS.hero.src} alt={PHOTOS.hero.alt} fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />
      <Container className="relative flex min-h-[min(88vh,760px)] flex-col justify-end pb-14 pt-40">
        <Toast time="21:42" label="New lead captured" className="absolute left-[38%] top-16 hidden md:block" />
        <Toast time="21:42" label="Text reply sent" className="absolute left-[22%] top-36 hidden md:block" />
        <Toast time="21:47" label="Call booked" className="absolute right-[24%] top-24 hidden md:block" />
        <Toast time="22:03" label="Funnel page published" className="absolute right-[6%] top-48 hidden md:block" />
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Label dark>Automation · Web development · Funnels</Label>
            <h1 className="font-display mt-5 text-[clamp(3rem,7.4vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white">
              Every lead,
              <br />
              <span className="text-volt">answered.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{SITE.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/book" variant="white">
                Book a call
              </Btn>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                See the work <span className="size-1.5 rounded-full bg-volt" />
              </Link>
            </div>
          </div>
          <div className="flex gap-10 lg:justify-end">
            {[
              ['5 sec', 'First reply'],
              ['14 days', 'To launch'],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-white">{v}</p>
                <p className="font-label mt-1 text-[11px] uppercase tracking-[0.12em] text-white/60">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Why() {
  return (
    <section className="py-24" aria-label="Why Raijuu">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Label>Why Raijuu</Label>
            <Heading lines={['Most leads go cold in the first hour.', 'We make sure yours hear back in seconds.']} className="mt-5" />
          </Reveal>
          <Reveal delay={120}>
            <Photo img={PHOTOS.owner} className="aspect-[4/3] rounded-2xl">
              <Toast time="21:42" label="Missed call → Text sent" className="absolute bottom-5 left-5" />
            </Photo>
          </Reveal>
        </div>
        <div className="mt-16 grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {[
            ['5 sec', 'First reply'],
            ['24/7', 'Always on'],
            ['3', 'Services, one team'],
            ['14 days', 'To launch'],
          ].map(([v, l], i) => (
            <div key={l} className={cn('pt-6 pr-6 pb-2', i > 0 && 'lg:border-l lg:border-line lg:pl-6', i % 2 === 1 && 'border-l border-line pl-6')}>
              <p className="font-label text-[11px] text-graphite">{String(i + 1).padStart(2, '0')}</p>
              <p className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em]">{v}</p>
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
    <section className="py-24" aria-labelledby="process-h">
      <Container>
        <Label>Our process</Label>
        <h2 id="process-h" className="font-display mt-5 text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.035em]">
          How we fix leaky funnels
        </h2>
      </Container>
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))]">
        {PROCESS.map((step, i) => (
          <article key={step.title} className="group relative aspect-[4/5] w-[78vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink">
            <Image src={step.photo.src} alt="" fill sizes="300px" className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <p
              aria-hidden
              className="font-display absolute left-5 top-3 text-[5.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_#FFD60A]"
            >
              {String(i + 1).padStart(2, '0')}
            </p>
            <div className="absolute inset-x-5 bottom-5">
              <Chip active>{step.week}</Chip>
              <h3 className="mt-3 text-2xl font-semibold text-white">{step.title}</h3>
              <p className="mt-1 text-sm text-white/75">{step.text}</p>
            </div>
          </article>
        ))}
      </div>
      <Container>
        <ol className="relative mt-8 grid grid-cols-5 border-t border-line">
          <span aria-hidden className="absolute -top-px left-0 h-0.5 w-2/5 bg-volt" />
          {PROCESS.map((s) => (
            <li key={s.title} className="relative pt-4">
              <span aria-hidden className="absolute -top-1 left-0 size-2 rounded-full bg-volt" />
              <p className="font-label text-[10.5px] uppercase tracking-[0.1em] text-graphite">{s.week}</p>
              <p className="text-sm font-medium">{s.title}</p>
            </li>
          ))}
        </ol>
        <Btn href="/process" variant="outline" className="mt-10">
          See the full process
        </Btn>
      </Container>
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
        <ul className="mt-12 border-t border-line">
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
    <section className="overflow-hidden py-24" aria-labelledby="results-h">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <Label>Results</Label>
            <Heading lines={['Numbers the owner', 'actually checks.']} className="mt-5" />
            <span id="results-h" className="sr-only">Results</span>
            <p className="mt-6 max-w-md text-graphite">Every result here is a sample until our first case studies ship.</p>
            <Btn href="/work" variant="outline" className="mt-6">
              See all work
            </Btn>
          </div>
          <ResultsStack />
        </div>
      </Container>
    </section>
  );
}

function LiveLogSection() {
  return (
    <section className="on-dark grid bg-ink lg:grid-cols-2" aria-label="Live log">
      <div className="relative isolate flex min-h-[460px] items-end p-8 sm:p-14">
        <Image src={PHOTOS.couch.src} alt={PHOTOS.couch.alt} fill sizes="50vw" className="-z-10 object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div>
          <Label dark>Live log</Label>
          <p className="font-display mt-4 max-w-md text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
            While you are with customers, <span className="hl text-ink">every lead gets an answer.</span>
          </p>
          <Link href="/work" className="mt-6 inline-flex rounded-full border border-white/30 px-5 py-2.5 text-sm text-white hover:bg-white/10">
            See the work
          </Link>
        </div>
      </div>
      <div className="flex items-center p-6 sm:p-14">
        <div className="w-full">
          <LiveLog />
        </div>
      </div>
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
        <p className="mt-8 text-center text-sm text-graphite">
          No long-term contract.{' '}
          <Link href="/pricing" className="font-medium text-ink underline decoration-volt decoration-2 underline-offset-4">
            Compare plans
          </Link>
        </p>
      </Container>
    </section>
  );
}
