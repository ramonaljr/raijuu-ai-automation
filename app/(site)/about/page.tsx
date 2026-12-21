import Image from 'next/image';
import { CtaBand } from '@/components/site/CtaBand';
import { Testimonials } from '@/components/site/Interactive';
import { MediaReveal } from '@/components/site/MediaReveal';
import { PageIntro } from '@/components/site/PageIntro';
import { SectionEdge } from '@/components/site/SectionEdge';
import { Btn, Container, Label, Odometer, Toast } from '@/components/site/ui';
import { PHOTOS, TEAM, TIMELINE, VALUES } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'About',
  description: 'Meet the remote Raijuu AI team building fast Next.js websites, conversion funnels, and human-safe AI automations worldwide.',
  path: '/about',
});

const KPIS = [
  { value: '14 days', label: 'Target launch window' },
  { value: '11', label: 'Published demo workflows' },
  { value: '04', label: 'Core builders on the team' },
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
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <PageIntro
        label="Remote · Worldwide"
        lines={['A small team', 'that answers fast.']}
        intro="You work directly with the designers, developers, and automation engineers building your system. No account-manager relay."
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
          { label: 'Talk to the team', href: '/contact', variant: 'volt' },
          { label: 'See our work', href: '/work', variant: 'ghost' },
        ]}
      />

      {/* Why Raijuu lightning manifesto band */}
      <section className="relative overflow-hidden border-b border-white/14 bg-[#13161b] py-20 sm:py-24" aria-label="Why the name Raijuu">
        <svg
          aria-hidden
          viewBox="0 0 1200 220"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-48 w-full -translate-y-1/2 opacity-40"
          preserveAspectRatio="none"
        >
          <path
            d="M0 130 L340 130 L395 55 L445 165 L505 32 L560 122 L1200 122"
            fill="none"
            stroke="#FFD60A"
            strokeWidth="1.75"
          />
        </svg>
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
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((item, i) => (
              <li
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
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Real Team Portraits */}
      <section className="border-t border-white/14 bg-[#13161b] py-20">
        <Container>
          <Label>The team</Label>
          <h2 className="font-display mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold tracking-[-0.035em] text-[#f2f3ee]">
            The people behind the builds.
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <li key={member.name} className="overflow-hidden rounded-2xl border border-white/14 bg-[#0b0d10]">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#13161b]">
                  <Image
                    src={member.photo.src}
                    alt={member.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/80 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg font-semibold text-[#f2f3ee]">{member.name}</p>
                  <p className="font-label mt-1 inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.11em] text-[#FFD60A]">
                    <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9ea39e]">{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Values */}
      <section className="border-t border-white/14 bg-[#0b0d10] py-20">
        <Container>
          <Label>Values</Label>
          <ul className="mt-6 border-t border-white/14">
            {VALUES.map((v, i) => (
              <li key={v.title} className="grid gap-3 border-b border-white/14 py-7 sm:grid-cols-[72px_1fr_1.2fr] sm:items-center">
                <span className="font-label text-xs text-[#FFD60A]">0{i + 1}</span>
                <p className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">{v.title}</p>
                <p className="text-[15.5px] leading-relaxed text-[#9ea39e]">{v.text}</p>
              </li>
            ))}
          </ul>
          <Btn href="/contact" variant="ghost" className="mt-10">
            Write to the team
          </Btn>
        </Container>
      </section>

      <SectionEdge variant="diagonal" from="night" to="bone" />

      <section className="reviews-light bg-[#f2f3ee] py-20 text-[#0b0d10] sm:py-24" aria-label="Client testimonials">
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

      <SectionEdge variant="diagonal" from="bone" to="night" />

      <CtaBand />
    </>
  );
}
