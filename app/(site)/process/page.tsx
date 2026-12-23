import { Check, ShieldCheck } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { ProcessScroll } from '@/components/site/ScrollScenes';
import { SpotlightCard } from '@/components/site/SubpageMotion';
import { Container, Label } from '@/components/site/ui';
import { DELIVERABLES, PHOTOS, SLA_GUARANTEES, WE_DO, YOU_DO } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, howToProcessSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Process',
  description: 'From discovery call to live in 14 days: audit, map, build, launch, and ongoing monitoring with full ownership and failsafes.',
  path: '/process',
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={howToProcessSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Process', path: '/process' },
        ])}
      />

      <PageIntro
        label="The Process"
        lines={['From first call', 'to live in 14 days.']}
        intro="Five steps, two focused weeks, and a clear split of who handles what. Most owners spend about two hours in total."
        photo={PHOTOS.team}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Process' },
        ]}
        specs={[
          { value: '14 days', label: 'Build timeline' },
          { value: '~2 hrs', label: 'Owner time needed' },
          { value: '05', label: 'Clear milestones' },
        ]}
        ctas={[
          { label: 'Book a discovery call', href: '/book', variant: 'volt' },
          { label: 'Jump to timeline', href: '#timeline', variant: 'ghost' },
        ]}
      />

      <section id="timeline" aria-label="14-day build timeline" className="scroll-mt-20 bg-canvas">
        <ProcessScroll />
      </section>

      <section className="border-t border-fg/14 bg-canvas py-20">
        <Container>
          <Label>Collaboration</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
            What you do vs what we do.
          </h2>
          <StaggerGrid className="mt-8 grid overflow-hidden rounded-2xl border border-fg/14 bg-panel md:grid-cols-2">
            <StaggerItem className="p-7 sm:p-8">
              <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-dim">
                <span aria-hidden className="size-1.5 rounded-full bg-dim" /> You do
              </p>
              <ol className="mt-5 space-y-4">
                {YOU_DO.map((item, i) => (
                  <li key={item} className="flex gap-3.5 text-[15.5px] text-fg">
                    <span className="font-label pt-0.5 text-xs text-dim">0{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </StaggerItem>
            <StaggerItem className="border-t border-fg/14 bg-canvas/55 p-7 sm:p-8 md:border-l md:border-t-0">
              <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-accent">
                <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" /> We do
              </p>
              <ul className="mt-5 space-y-4">
                {WE_DO.map((item) => (
                  <li key={item} className="flex gap-3.5 text-[15.5px] text-fg">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </StaggerGrid>
        </Container>
      </section>

      <section className="border-t border-fg/14 bg-panel py-20">
        <Container>
          <Label>At handover</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
            What ships in week two.
          </h2>
          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((d) => (
              <StaggerItem key={d.title}>
                <SpotlightCard className="h-full rounded-2xl border border-fg/14 bg-canvas p-6">
                  <p className="font-label text-[11px] uppercase tracking-[0.12em] text-accent">{d.kind}</p>
                  <p className="font-display mt-3 text-xl font-semibold text-fg">{d.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{d.text}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      <section className="border-t border-fg/14 bg-canvas py-20">
        <Container>
          <Label>Commitments</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
            How we protect every build.
          </h2>
          <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-3">
            {SLA_GUARANTEES.map((g) => (
              <StaggerItem as="article" key={g.num}>
                <SpotlightCard className="h-full rounded-2xl border border-fg/14 bg-panel p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs text-accent">{g.num}</span>
                    <ShieldCheck className="size-4 text-accent" aria-hidden />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold tracking-[-0.025em] text-fg">{g.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-dim">{g.text}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      <CtaBand
        label="Kickoff"
        lines={['Start with a 20-minute call.', 'No pitch deck.']}
        body="Tell us where leads stall or which admin task repeats every week. We reply with a clear two-week build plan."
      />
    </>
  );
}
