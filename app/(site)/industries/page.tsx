import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { DemoLink } from '@/components/site/DemoLink';
import { MediaReveal } from '@/components/site/MediaReveal';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { Chip, Container, Label } from '@/components/site/ui';
import { INDUSTRIES, PHOTOS, SERVICES, WORK } from '@/lib/site/content';
import { getDemoLink } from '@/lib/site/demos';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Industries',
  description: 'See how Raijuu AI builds websites, funnels, and AI automations for home services, clinics, contractors, salons, CPAs, consultants, and e-commerce.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Industries Served by Raijuu AI',
          description: 'Sector breakdown showing common lead leaks and automation workflows across service businesses and online stores.',
          path: '/industries',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
        ])}
      />

      <PageIntro
        label="Who we build for"
        lines={['Different trades,', 'the same lost leads.']}
        intro="Most service teams lose bookings in the same three places: slow replies, disconnected tools, and zero structured follow-up."
        photo={PHOTOS.roofing}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries' },
        ]}
        specs={[
          { value: String(INDUSTRIES.length).padStart(2, '0'), label: 'Core sectors' },
          { value: '14 days', label: 'Build launch target' },
          { value: '24/7', label: 'Coverage' },
        ]}
        ctas={[
          { label: 'Book a call', href: '/book', variant: 'volt' },
          { label: 'See live demos', href: '/demos', variant: 'ghost' },
        ]}
      />

      <section className="bg-canvas py-16 sm:py-24">
        <Container>
          <StaggerGrid as="ul" className="space-y-6">
            {INDUSTRIES.map((ind, i) => {
              const relatedServices = SERVICES.filter((s) => ind.serviceSlugs.includes(s.slug));
              const matchingWork = WORK.filter((w) => w.industry === ind.name);
              return (
                <StaggerItem
                  as="li"
                  key={ind.slug}
                  className="overflow-hidden rounded-2xl border border-fg/14 bg-panel lg:grid lg:grid-cols-[1.35fr_0.9fr]"
                >
                  <div id={ind.slug} className="flex scroll-mt-28 flex-col p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-label text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                        <span className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">{ind.share}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.tags.map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </div>
                    </div>

                    <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.035em] text-fg">
                      {ind.name}
                    </h2>
                    <p className="mt-2.5 max-w-xl text-[15.5px] leading-relaxed text-dim">{ind.text}</p>

                    <div className="mt-6 border-t border-fg/12 pt-5">
                      <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-dim">Typical systems</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {ind.typicalWorkflows.map((wf) => (
                          <li key={wf} className="rounded-full border border-fg/12 bg-canvas px-3 py-1 text-xs text-fg">
                            {wf}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {ind.demos ? (
                      <div className="mt-6 border-t border-fg/12 pt-5">
                        <p className="text-[13px] text-dim">See a live demo</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {ind.demos.map((demo) => {
                            const { brand, industry } = getDemoLink(demo);
                            return (
                              <li key={demo.id}>
                                <DemoLink demo={demo}>
                                  {brand}, {industry}
                                </DemoLink>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : null}

                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                      {relatedServices.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-accent hover:underline"
                        >
                          {s.name} <ArrowRight className="size-3.5" aria-hidden />
                        </Link>
                      ))}
                      {matchingWork[0] ? (
                        <Link
                          href={`/work/${matchingWork[0].slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-fg/15 bg-canvas px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-fg transition-colors hover:border-[#FFD60A] hover:text-accent"
                        >
                          See blueprint: {matchingWork[0].name}
                        </Link>
                      ) : null}
                    </div>
                  </div>

                  <MediaReveal img={ind.photo} variant={i % 2 === 0 ? 'up' : 'side'} className="min-h-[240px] lg:min-h-full" />
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </Container>
      </section>

      <section className="border-t border-fg/14 bg-panel py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Label>Reference builds</Label>
              <h2 data-reveal="" className="font-display mt-3 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-fg">
                Inspect working blueprints.
              </h2>
            </div>
            <Link href="/work" className="font-label text-[11px] uppercase tracking-[0.12em] text-accent hover:underline">
              All {WORK.length} builds →
            </Link>
          </div>
          <StaggerGrid className="mt-8 grid gap-4 md:grid-cols-3">
            {WORK.slice(0, 3).map((w) => (
              <StaggerItem key={w.slug}>
                <Link
                  href={`/work/${w.slug}`}
                  className="group block h-full rounded-2xl border border-fg/14 bg-canvas p-6 transition-colors hover:border-[#FFD60A]/65"
                >
                  <Chip active={w.statusLabel === 'Working build'}>{w.statusLabel}</Chip>
                  <p className="font-display mt-4 text-lg font-semibold text-fg">{w.title}</p>
                  <p className="mt-2 font-label text-[11px] uppercase tracking-[0.1em] text-accent">
                    {w.metric} · {w.metricLabel}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      <CtaBand
        lines={['Do not see your sector?', 'Ask us anyway.']}
        body="If your business receives inquiries, sends quotes, or handles repeat admin, we can map the workflow in 20 minutes."
      />
    </>
  );
}
