import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/site/CtaBand';
import { PageIntro } from '@/components/site/PageIntro';
import { Reveal } from '@/components/site/Reveal';
import { Chip, Container, Label, Photo, Toast } from '@/components/site/ui';
import { SERVICES } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Web development, funnels and automation, built by one team so they work as one system.',
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Services"
        lines={['Three things we build.', 'One system.']}
        intro="We do not sell a dozen disconnected things. We build and connect the three systems that turn strangers into booked calls."
      />
      <Container className="space-y-4 px-0 sm:px-8">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug}>
            <Link href={`/services/${s.slug}`} className="group grid overflow-hidden bg-mist sm:rounded-2xl lg:grid-cols-2">
              <div className="flex flex-col p-7 sm:p-10">
                <Label>Service {String(i + 1).padStart(2, '0')} / 03</Label>
                <h2 data-reveal="" className="font-display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em]">{s.name}</h2>
                <p className="mt-3 max-w-sm text-graphite">{s.short}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium">
                  See how it works
                  <span className="grid size-7 place-items-center rounded-full bg-volt transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
              <Photo img={s.photo} className="min-h-[280px]">
                <Toast time={s.toast.time} label={s.toast.label} className="absolute bottom-5 left-5" />
              </Photo>
            </Link>
          </Reveal>
        ))}
      </Container>
      <Container className="py-24">
        <Label>What each one fixes</Label>
        <div data-reveal="stagger" className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div key={s.slug}>
              <p className="text-lg font-semibold">
                <span className="mr-2 text-graphite">{String(i + 1).padStart(2, '0')}</span>
                {s.name}
              </p>
              <p className="mt-2 text-graphite">Fixes {s.fixes.charAt(0).toLowerCase() + s.fixes.slice(1)}</p>
            </div>
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
