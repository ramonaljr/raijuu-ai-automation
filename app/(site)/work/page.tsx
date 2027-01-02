import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { AgentSystemShowcase } from '@/components/site/AgentSystemShowcase';
import { CtaBand } from '@/components/site/CtaBand';
import { WorkGrid } from '@/components/site/Forms';
import { Testimonials } from '@/components/site/Interactive';
import { SectionCurtain } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { SectionEdge } from '@/components/site/SectionEdge';
import { Btn, Container, Label } from '@/components/site/ui';
import { PHOTOS, TESTIMONIALS, WORK } from '@/lib/site/content';
import { SAMPLE_WEBSITES } from '@/lib/site/demos';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Work & Blueprints',
  description: 'Working n8n, Make, and Zapier builds alongside repeatable Next.js website and paid-ads funnel blueprints from Raijuu AI.',
  path: '/work',
});

export default function WorkPage() {
  const workingBuilds = WORK.filter((w) => w.statusLabel === 'Working build').length;
  const blueprints = WORK.filter((w) => w.statusLabel === 'Blueprint').length;

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Raijuu AI Work and Blueprints',
          description: 'Filterable library of working AI automation builds and conversion architecture blueprints.',
          path: '/work',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ])}
      />

      <PageIntro
        label="Work & Blueprints"
        lines={['Working builds,', 'measured honestly.']}
        intro="See eleven real n8n, Make, and Zapier builds alongside our standard website and booking funnel architectures."
        photo={PHOTOS.portfolioInvoice}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
        specs={[
          { value: String(WORK.length).padStart(2, '0'), label: 'Featured builds' },
          { value: String(workingBuilds).padStart(2, '0'), label: 'Live demo repos' },
          { value: String(blueprints).padStart(2, '0'), label: 'Web & funnel blueprints' },
        ]}
        ctas={[
          { label: 'Build yours in 14 days', href: '/book', variant: 'volt' },
          { label: 'Explore tools', href: '/tools', variant: 'ghost' },
        ]}
      />

      <AgentSystemShowcase variant="work" />

      <section className="bg-canvas py-16 sm:py-24">
        <Container>
          <WorkGrid />
          <p className="mt-8 flex items-start gap-3 rounded-xl border border-fg/14 bg-panel px-5 py-4 text-sm leading-relaxed text-dim">
            <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-[#FFD60A]" />
            <span>
              Transparency note: items marked <strong className="text-fg">Working build</strong> link to real automation code and test logic created for demonstration scenarios. Items marked <strong className="text-fg">Blueprint</strong> represent our standard delivery architecture.
            </span>
          </p>
        </Container>
      </section>

      <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20" aria-labelledby="work-demos-h">
        <Container>
          <div className="rounded-3xl border border-fg/14 bg-panel p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Label>Live sample websites</Label>
                <h2 data-reveal=""
                  id="work-demos-h"
                  className="font-display mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-fg"
                >
                  Explore all 10 live sample websites.
                </h2>
                <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-dim">
                  Test real Basic, Premium, Funnel, and CRM dashboard views across solar, dental, real estate, accounting, medspa, hotel, restaurant, salon, retail, and cafe.
                </p>
              </div>
              <Btn href="/demos" variant="volt">
                Open demo gallery
              </Btn>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
              {SAMPLE_WEBSITES.map((demo) => (
                <a
                  key={demo.id}
                  href={demo.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-xl border border-fg/12 bg-canvas transition-colors hover:border-fg/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111318]">
                    <Image
                      src={demo.preview}
                      alt={demo.previewAlt}
                      fill
                      sizes="(min-width: 1024px) 115px, (min-width: 640px) 18vw, 46vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1 px-2.5 py-2">
                    <span className="font-label truncate text-[10px] font-medium uppercase tracking-[0.06em] text-fg/85">
                      {demo.brand.split(' ')[0]}
                    </span>
                    <ArrowUpRight aria-hidden className="hidden size-3 shrink-0 text-dim sm:block transition-colors group-hover:text-accent" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {TESTIMONIALS.length > 0 ? (
        <>
          <SectionEdge variant="diagonal" from="night" to="bone" />

          <SectionCurtain className="reviews-light bg-[#f2f3ee] py-20 text-[#0b0d10] sm:py-24">
            <section aria-label="Client feedback">
              <Container>
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <Label light>Client words</Label>
                    <h2 data-reveal="" className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.035em] text-[#0b0d10]">
                      Built for speed on Monday.
                    </h2>
                  </div>
                </div>
                <Testimonials />
              </Container>
            </section>
          </SectionCurtain>

          <SectionEdge variant="diagonal" from="bone" to="night" />
        </>
      ) : null}

      <CtaBand
        label="Start your build"
        lines={['Want one of these live', 'in your business?']}
        body="Bring your workflow bottleneck or site goals. We adapt the blueprint to your exact tools and launch in 14 days."
      />
    </>
  );
}
