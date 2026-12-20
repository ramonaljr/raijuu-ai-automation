import type { Metadata } from 'next';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { Btn, Chip, Container, Heading, Label } from '@/components/site/ui';
import { DELIVERABLES, PROCESS, WE_DO, YOU_DO } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Process',
  description: 'From first call to live in 14 days: audit, map, build, launch, then ongoing care.',
};

export default function ProcessPage() {
  return (
    <>
      <Container className="pb-12 pt-16 sm:pt-24">
        <Label>The process</Label>
        <Heading as="h1" lines={['From first call', 'to live in 14 days.']} className="mt-5 max-w-3xl" />
        <p className="mt-6 max-w-xl text-[17px] text-graphite">Five steps, two weeks, and a clear list of who does what. You spend about two hours of your time in total.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn href="/book">Book a discovery call</Btn>
          <Btn href="#timeline" variant="outline">See the timeline</Btn>
        </div>
      </Container>

      <section id="timeline" className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-5" aria-label="Steps">
        {PROCESS.map((p, i) => (
          <article key={p.title} className="on-dark relative isolate flex aspect-[3/4] flex-col justify-end bg-ink p-5">
            <Image src={p.photo.src} alt="" fill sizes="20vw" className="-z-10 object-cover opacity-60" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <p aria-hidden className="font-display absolute left-4 top-2 text-7xl font-semibold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_#FFD60A]">
              {String(i + 1).padStart(2, '0')}
            </p>
            <Chip active className="w-fit">{p.week}</Chip>
            <p className="font-label mt-2 text-[10.5px] uppercase tracking-[0.1em] text-white/60">Step {String(i + 1).padStart(2, '0')} / 05</p>
            <h2 className="text-2xl font-semibold text-white">{p.title}</h2>
            <p className="mt-1 text-sm text-white/75">{p.text}</p>
          </article>
        ))}
      </section>

      <Container className="py-20">
        <Label>Collaboration</Label>
        <h2 className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">What you do vs. what we do.</h2>
        <div className="mt-8 grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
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
        <h2 className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">What you get at handover.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
