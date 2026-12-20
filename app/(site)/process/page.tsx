import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Check } from 'lucide-react';
import { ProcessScroll } from '@/components/site/ScrollScenes';
import { Btn, Container, Heading, Label } from '@/components/site/ui';
import { DELIVERABLES, WE_DO, YOU_DO } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Process',
  description: 'From first call to live in 14 days: audit, map, build, launch, then ongoing care.',
};

export default function ProcessPage() {
  return (
    <>
      <Container className="pb-12 pt-16 sm:pt-24">
        <Label intro>The process</Label>
        <Heading as="h1" lines={['From first call', 'to live in 14 days.']} intro className="mt-5 max-w-3xl" style={{ '--step': 1 } as CSSProperties} />
        <p className="intro-up mt-6 max-w-xl text-[17px] text-graphite" style={{ '--step': 3 } as CSSProperties}>
          Five steps, two weeks, and a clear list of who does what. You spend about two hours of your time in total.</p>
        <div className="intro-up mt-8 flex flex-wrap gap-3" style={{ '--step': 4 } as CSSProperties}>
          <Btn href="/book">Book a discovery call</Btn>
          <Btn href="#timeline" variant="outline">See the timeline</Btn>
        </div>
      </Container>

      <section id="timeline" aria-label="Steps" className="scroll-mt-16">
        <ProcessScroll />
      </section>

      <Container className="py-20">
        <Label>Collaboration</Label>
        <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">What you do vs. what we do.</h2>
        <div data-reveal="" className="mt-8 grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
          <div className="p-6">
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">You do</p>
            <ol className="mt-4 space-y-3">
              {YOU_DO.map((y, i) => (
                <li key={y} className="flex gap-3"><span className="font-label text-xs text-graphite">{i + 1}.</span>{y}</li>
              ))}
            </ol>
          </div>
          <div className="border-t border-line bg-mist p-6 md:border-l md:border-t-0">
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">We do</p>
            <ul className="mt-4 space-y-3">
              {WE_DO.map((w) => (
                <li key={w} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0" />{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <Container className="border-t border-line py-20">
        <Label>The deliverables</Label>
        <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">What you get at handover.</h2>
        <div data-reveal="stagger" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERABLES.map((d) => (
            <div key={d.title} className="rounded-2xl border border-line bg-mist p-6">
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">{d.kind}</p>
              <p className="mt-3 text-lg font-semibold">{d.title}</p>
              <p className="mt-1 text-sm text-graphite">{d.text}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="pb-20">
        <div className="rounded-3xl bg-mist px-6 py-14 text-center">
          <p className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em]">
            Start with a <span className="hl">20-minute call.</span>
          </p>
          <p className="mt-3 text-graphite">No sales pitch. Just a plan for your business.</p>
          <Btn href="/book" className="mt-6">Book a call</Btn>
        </div>
      </Container>
    </>
  );
}
