import { CtaBand } from '@/components/site/CtaBand';
import { WorkGrid } from '@/components/site/Forms';
import { Testimonials } from '@/components/site/Interactive';
import { SectionCurtain } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { SectionEdge } from '@/components/site/SectionEdge';
import { Container, Label } from '@/components/site/ui';
import { PHOTOS, WORK } from '@/lib/site/content';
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
        intro="Inspect real n8n, Make, and voice AI demonstrations alongside our standard website and booking funnel architectures."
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

      <section className="bg-[#0b0d10] py-16 sm:py-24">
        <Container>
          <WorkGrid />
          <p className="mt-8 flex items-start gap-3 rounded-xl border border-white/14 bg-[#13161b] px-5 py-4 text-sm leading-relaxed text-[#9ea39e]">
            <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-[#FFD60A]" />
            <span>
              Transparency note: items marked <strong className="text-[#f2f3ee]">Working build</strong> link to real automation code and test logic created for demonstration scenarios. Items marked <strong className="text-[#f2f3ee]">Blueprint</strong> represent our standard delivery architecture.
            </span>
          </p>
        </Container>
      </section>

      <SectionEdge variant="diagonal" from="night" to="bone" />

      <SectionCurtain className="reviews-light bg-[#f2f3ee] py-20 text-[#0b0d10] sm:py-24">
        <section aria-label="Client feedback">
          <Container>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Label light>Client words</Label>
                <h2 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.035em] text-[#0b0d10]">
                  Built for speed on Monday.
                </h2>
              </div>
            </div>
            <Testimonials />
          </Container>
        </section>
      </SectionCurtain>

      <SectionEdge variant="diagonal" from="bone" to="night" />

      <CtaBand
        label="Start your build"
        lines={['Want one of these live', 'in your business?']}
        body="Bring your workflow bottleneck or site goals. We adapt the blueprint to your exact tools and launch in 14 days."
      />
    </>
  );
}
