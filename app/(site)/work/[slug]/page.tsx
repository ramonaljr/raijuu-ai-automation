import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { Chip, Container, Heading, Label, Odometer, Photo, Toast } from '@/components/site/ui';
import { WORK, getWork } from '@/lib/site/content';

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const w = getWork(slug);
  return w ? { title: `${w.name} (sample)`, description: w.summary } : {};
}

export default async function CaseStudy(props: PageProps<'/work/[slug]'>) {
  const { slug } = await props.params;
  const w = getWork(slug);
  if (!w) notFound();
  const next = WORK[(WORK.indexOf(w) + 1) % WORK.length];
  const facts = [
    ['Client', w.name],
    ['Sector', w.industry],
    ['Services', w.services],
    ['Live in', w.liveIn],
    ['Status', 'Sample'],
  ];

  return (
    <>
      <Container className="pt-16 sm:pt-24">
        <Label intro>Work / {w.name}</Label>
        <div className="mt-5 flex flex-wrap items-center gap-5 pb-10">
          <h1 className="intro-up font-display text-[clamp(4rem,11vw,9rem)] font-semibold leading-none tracking-[-0.06em]" style={{ '--step': 1 } as CSSProperties}>
            <span data-reveal="fade" style={{ '--delay': '300ms' } as CSSProperties}>
              <Odometer value={w.metric} />
            </span>
          </h1>
          <span className="intro-up" style={{ '--step': 3 } as CSSProperties}>
            <Chip active className="text-xs">
              {w.metricLabel}
            </Chip>
          </span>
        </div>
        <div aria-hidden className="intro-rule h-px bg-line" />
      </Container>

      <Container className="grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Label>The story</Label>
          <Heading lines={w.headline} className="mt-5" />
          <div className="mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed text-graphite">
            {w.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <dl className="h-fit divide-y divide-line rounded-2xl border border-line bg-mist px-6">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-4 text-sm">
              <dt className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="border-t border-line py-16">
        <Label>What we built</Label>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <Photo img={w.photo} className="aspect-[4/3] rounded-2xl">
            <Toast time={w.timeline[0].time} label={`${w.timeline[0].label} → ${w.timeline[1].label}`} className="absolute bottom-5 left-5" />
          </Photo>
          <ol className="relative space-y-8 border-l border-line pl-8">
            {w.timeline.map((t) => (
              <li key={t.time + t.label} className="relative">
                <span aria-hidden className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-volt ring-4 ring-white" />
                <p className="font-label text-[11px] text-graphite">{t.time}</p>
                <p className="text-xl font-semibold">{t.label}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <Container className="border-t border-line py-16">
        <Label>Results</Label>
        <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">The impact in numbers.</h2>
        <div data-reveal="stagger" className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-mist p-7">
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">Before</p>
            <p className="font-display mt-3 text-5xl font-semibold tracking-[-0.04em]">{w.before.value}</p>
            <p className="mt-1 text-graphite">{w.before.label}</p>
          </div>
          <div className="on-dark rounded-2xl bg-ink p-7 text-white">
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-white/60">After</p>
            <p className="font-display mt-3 text-5xl font-semibold tracking-[-0.04em] text-volt">{w.after.value}</p>
            <p className="mt-1 text-white/70">{w.after.label}</p>
          </div>
        </div>
        <figure className="mt-16 max-w-3xl">
          <blockquote className="font-display text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-snug tracking-[-0.02em]">“{w.quote.text}”</blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <span className="font-label grid size-10 place-items-center rounded-full bg-volt text-xs font-medium">{w.quote.name.replace(/[ .]/g, '')}</span>
            <span>
              <span className="block font-medium">{w.quote.name}</span>
              <span className="text-sm text-graphite">{w.quote.role}</span>
            </span>
          </figcaption>
        </figure>
      </Container>

      <Container className="pb-8">
        <Link href={`/work/${next.slug}`} className="group flex items-center gap-5 overflow-hidden rounded-2xl border border-line bg-mist pr-6">
          <div className="relative h-28 w-40 shrink-0">
            <Image src={next.photo.src} alt="" fill sizes="160px" className="object-cover" />
          </div>
          <div className="flex-1">
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">Next project</p>
            <p className="text-xl font-semibold">{next.name}</p>
          </div>
          <span className="grid size-10 place-items-center rounded-full bg-ink text-volt transition-transform group-hover:translate-x-1">
            <ArrowRight className="size-4" />
          </span>
        </Link>
      </Container>
      <CtaBand />
    </>
  );
}
