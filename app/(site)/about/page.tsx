import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { Testimonials } from '@/components/site/Interactive';
import { MediaReveal } from '@/components/site/MediaReveal';
import { ParallaxFrame, SectionCurtain, StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { SectionEdge } from '@/components/site/SectionEdge';
import { LightningPath } from '@/components/site/SubpageMotion';
import { Btn, Container, Label, Odometer, Toast } from '@/components/site/ui';
import { FOUNDER, PHOTOS, TIMELINE, VALUES } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, founderPersonSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'About',
  description:
    'Meet Ramon A. Vallejera, Jr., solo founder and lead architect of Raijuu AI, building fast Next.js websites, conversion funnels, and human-safe AI automations worldwide.',
  path: '/about',
});

const KPIS = [
  { value: '14 days', label: 'Target launch window' },
  { value: '11', label: 'Published demo workflows' },
  { value: '100%', label: 'Founder-led delivery' },
  { value: '24/7', label: 'Automated capture systems' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'About Raijuu AI',
          description: 'A small remote studio building AI automations, fast websites, and paid-traffic funnels directly with business owners.',
          path: '/about',
          type: 'AboutPage',
        })}
      />
      <JsonLd data={founderPersonSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <PageIntro
        label="Remote · Worldwide"
        lines={['Founder-led,', 'answers fast.']}
        intro="You work directly with Ramon A. Vallejera, Jr., the architect designing and building your website, funnel, and AI automations. No account-manager relay."
        photo={PHOTOS.team}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        specs={[
          { value: '2025', label: 'Studio founded' },
          { value: 'Remote', label: 'Global delivery' },
          { value: '1 day', label: 'Direct reply target' },
        ]}
        ctas={[
          { label: 'Talk to Ramon', href: '/contact', variant: 'volt' },
          { label: 'See our work', href: '/work', variant: 'ghost' },
        ]}
      />

      {/* Why Raijuu lightning manifesto band */}
      <section className="relative overflow-hidden border-b border-white/14 bg-[#13161b] py-20 sm:py-24" aria-label="Why the name Raijuu">
        <LightningPath className="pointer-events-none absolute inset-x-0 top-1/2 h-48 w-full -translate-y-1/2 opacity-55" />
        <Container className="relative grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div>
            <Label>Why Raijuu</Label>
            <p className="font-display mt-5 text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f2f3ee]">
              Raijuu is the thunder beast of Japanese folklore. We build systems that move at the speed of the strike, with brakes you control.
            </p>
          </div>
          <MediaReveal img={PHOTOS.web} variant="center" className="aspect-[4/3] rounded-2xl border border-white/14">
            <Toast time="21:42" label="First build shipped" className="absolute bottom-4 left-4" />
          </MediaReveal>
        </Container>
      </section>

      {/* 4 Odometer KPIs */}
      <section className="bg-[#0b0d10] py-16">
        <Container>
          <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-white/14 bg-[#13161b] p-7 sm:p-9 lg:grid-cols-4">
            {KPIS.map((kpi) => (
              <div key={kpi.label}>
                <dd className="font-display text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-[#FFD60A]">
                  <Odometer value={kpi.value} />
                </dd>
                <dt className="mt-2 font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">{kpi.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Timeline */}
      <section className="border-t border-white/14 bg-[#0b0d10] py-20">
        <Container>
          <Label>Milestones</Label>
          <h2 className="font-display mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold tracking-[-0.035em] text-[#f2f3ee]">
            Built from real workflows.
          </h2>
          <StaggerGrid as="ol" className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((item, i) => (
              <StaggerItem
                as="li"
                key={item.year}
                className="group relative flex flex-col rounded-2xl border border-white/14 bg-[#13161b] p-6 transition-colors hover:border-[#FFD60A]/65"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label rounded-full border border-[#FFD60A]/50 bg-[#FFD60A]/12 px-3 py-1 text-[11px] font-medium text-[#FFD60A]">
                    {item.year}
                  </span>
                  <span className="font-label text-[11px] text-[#9ea39e]">0{i + 1}</span>
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-[#f2f3ee]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9ea39e]">{item.text}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* Founder Spotlight */}
      <section className="border-t border-white/14 bg-[#13161b] py-20 sm:py-24" aria-labelledby="founder-spotlight-h">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/14 bg-[#0b0d10] lg:mx-0">
              <ParallaxFrame distance={22} className="aspect-[4/4.5] w-full bg-[#13161b]">
                <Image
                  src={FOUNDER.photo.src}
                  alt={FOUNDER.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/82 via-transparent to-transparent" />
              </ParallaxFrame>
              <div className="flex items-center justify-between gap-3 border-t border-white/12 p-5">
                <div>
                  <p className="font-display text-lg font-semibold text-[#f2f3ee]">{FOUNDER.name}</p>
                  <p className="font-label mt-1 inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.11em] text-[#FFD60A]">
                    <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
                    {FOUNDER.role}
                  </p>
                </div>
                <span className="font-label shrink-0 rounded-full border border-white/16 bg-[#13161b] px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-[#9ea39e]">
                  Solo Founder
                </span>
              </div>
            </div>

            <div>
              <Label>Leadership</Label>
              <h2
                id="founder-spotlight-h"
                className="font-display mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#f2f3ee]"
              >
                Who leads Raijuu AI.
              </h2>
              <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-[#f2f3ee]/84">
                {FOUNDER.summary}
              </p>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#9ea39e]">
                {FOUNDER.bio}
              </p>

              <StaggerGrid as="ul" className="mt-8 border-t border-white/14">
                {FOUNDER.highlights.map((item, idx) => (
                  <StaggerItem
                    as="li"
                    key={item.label}
                    className="grid gap-1.5 border-b border-white/14 py-4 sm:grid-cols-[44px_180px_1fr] sm:items-baseline"
                  >
                    <span className="font-label text-[11px] text-[#FFD60A]">0{idx + 1}</span>
                    <span className="font-display text-[17px] font-semibold text-[#f2f3ee]">{item.label}</span>
                    <span className="text-[14.5px] leading-relaxed text-[#9ea39e]">{item.detail}</span>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Btn href="/book" variant="volt">
                  Book a call with {FOUNDER.shortName}
                </Btn>
                <a
                  href={FOUNDER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/18 bg-[#0b0d10]/70 px-5 font-label text-[11px] uppercase tracking-[0.12em] text-[#f2f3ee] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
                >
                  GitHub builds
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="border-t border-white/14 bg-[#0b0d10] py-20">
        <Container>
          <Label>Values</Label>
          <StaggerGrid as="ul" className="mt-6 border-t border-white/14">
            {VALUES.map((v, i) => (
              <StaggerItem as="li" key={v.title} className="grid gap-3 border-b border-white/14 py-7 sm:grid-cols-[72px_1fr_1.2fr] sm:items-center">
                <span className="font-label text-xs text-[#FFD60A]">0{i + 1}</span>
                <p className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">{v.title}</p>
                <p className="text-[15.5px] leading-relaxed text-[#9ea39e]">{v.text}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
          <Btn href="/contact" variant="ghost" className="mt-10">
            Write directly
          </Btn>
        </Container>
      </section>

      <SectionEdge variant="diagonal" from="night" to="bone" />

      <SectionCurtain className="reviews-light bg-[#f2f3ee] py-20 text-[#0b0d10] sm:py-24">
        <section aria-label="Client testimonials">
          <Container>
            <div className="mb-10">
              <Label light>Client words</Label>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.035em] text-[#0b0d10]">
                Trusted by busy owners.
              </h2>
            </div>
            <Testimonials />
          </Container>
        </section>
      </SectionCurtain>

      <SectionEdge variant="diagonal" from="bone" to="night" />

      <CtaBand />
    </>
  );
}
