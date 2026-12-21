import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { MediaReveal } from '@/components/site/MediaReveal';
import { ScrollSpyNav, StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { Chip, Container, Label, Toast } from '@/components/site/ui';
import { PHOTOS, SERVICES } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Services',
  description: 'Web development, funnels, and AI automation built by one remote team so every lead gets captured, qualified, booked, and followed up.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Raijuu AI Services',
          description: 'Three connected services: Next.js web development, conversion funnels, and AI automation workflows with human-in-the-loop failsafes.',
          path: '/services',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <PageIntro
        label="Services"
        lines={['Three core builds.', 'One connected system.']}
        intro="We skip bloated service menus and focus on the three layers that turn searchers and ad clicks into booked revenue."
        photo={PHOTOS.hero}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        specs={[
          { value: '03', label: 'Core pillars' },
          { value: '14 days', label: 'Typical launch' },
          { value: '24/7', label: 'Automated capture' },
        ]}
        ctas={[
          { label: 'Book a call', href: '/book', variant: 'volt' },
          { label: 'Explore tools', href: '/tools', variant: 'ghost' },
        ]}
      />

      <section className="bg-[#0b0d10] py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-white/14 bg-[#13161b] p-5">
              <p className="font-label mb-3 text-[10.5px] uppercase tracking-[0.12em] text-[#FFD60A]">Core pillars</p>
              <ScrollSpyNav
                variant="list"
                items={SERVICES.map((s, i) => ({ id: s.slug, num: `0${i + 1}`, label: s.name }))}
              />
              <Link
                href="/pricing"
                className="mt-5 block border-t border-white/12 pt-4 font-label text-[11px] uppercase tracking-[0.1em] text-[#f2f3ee] transition-colors hover:text-[#FFD60A]"
              >
                See pricing →
              </Link>
            </div>
          </aside>

          <div className="space-y-8">
            <div className="no-scrollbar sticky top-[80px] z-20 -mx-5 overflow-x-auto border-b border-white/14 bg-[#0b0d10]/92 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:hidden">
              <ScrollSpyNav
                variant="pills"
                className="flex-nowrap"
                items={SERVICES.map((s, i) => ({ id: s.slug, num: `0${i + 1}`, label: s.name }))}
              />
            </div>

            {SERVICES.map((s, i) => (
              <article
                key={s.slug}
                id={s.slug}
                className="scroll-mt-32 overflow-hidden rounded-3xl border border-white/14 bg-[#13161b] lg:grid lg:grid-cols-2"
              >
                <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                  <div className="flex items-center justify-between gap-3">
                    <Label>Service 0{i + 1} / 03</Label>
                    <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#FFD60A]">
                      {s.stats[0].value} {s.stats[0].label}
                    </span>
                  </div>
                  <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#f2f3ee]">
                    {s.name}
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#9ea39e]">{s.intro}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>

                  <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/12 pt-6">
                    {s.stats.map((st) => (
                      <div key={st.label}>
                        <dt className="font-label text-[10px] uppercase tracking-[0.1em] text-[#9ea39e]">{st.label}</dt>
                        <dd className="font-display mt-1 text-xl font-semibold text-[#f2f3ee] sm:text-2xl">{st.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href={`/services/${s.slug}`}
                    className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#FFD60A] py-2 pl-5 pr-2 text-sm font-semibold text-[#0b0d10] transition-colors hover:bg-[#f2f3ee]"
                  >
                    Explore {s.name}
                    <span className="grid size-8 place-items-center rounded-full bg-[#0b0d10] text-[#FFD60A]">
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                </div>

                <MediaReveal img={s.photo} variant={i % 2 === 0 ? 'up' : 'center'} className="min-h-[300px] lg:min-h-full">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent" />
                  <Toast time={s.toast.time} label={s.toast.label} className="absolute bottom-5 left-5" />
                </MediaReveal>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/14 bg-[#13161b] py-20">
        <Container>
          <Label>What each layer fixes</Label>
          <StaggerGrid className="mt-8 grid gap-8 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <StaggerItem key={s.slug} className="rounded-2xl border border-white/12 bg-[#0b0d10] p-6">
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A]">0{i + 1}</p>
                <p className="font-display mt-3 text-xl font-semibold text-[#f2f3ee]">{s.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#9ea39e]">
                  Fixes {s.fixes}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
