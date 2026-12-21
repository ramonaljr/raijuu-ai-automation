import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { MediaReveal } from '@/components/site/MediaReveal';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { ScrollTimeline } from '@/components/site/SubpageMotion';
import { Chip, Container, Heading, Label, Odometer, Toast } from '@/components/site/ui';
import { WORK, getWork } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, caseStudySchema } from '@/lib/site/schema';

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: PageProps<'/work/[slug]'>) {
  const { slug } = await props.params;
  const w = getWork(slug);
  if (!w) return {};
  return createPageMetadata({
    title: w.title,
    description: w.summary,
    path: `/work/${w.slug}`,
    type: 'article',
    image: w.photo.src,
  });
}

export default async function CaseStudy(props: PageProps<'/work/[slug]'>) {
  const { slug } = await props.params;
  const w = getWork(slug);
  if (!w) notFound();

  const next = WORK[(WORK.indexOf(w) + 1) % WORK.length];
  const facts = [
    ['Build name', w.name],
    ['Status', w.statusLabel],
    ['Sector', w.industry],
    ['Services', w.services],
    ['Target launch', w.liveIn],
    ['Year', w.year],
  ];

  return (
    <>
      <JsonLd data={caseStudySchema(w)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: w.name, path: `/work/${w.slug}` },
        ])}
      />

      <section className="relative overflow-hidden border-b border-white/14 bg-[#0b0d10] pb-14 pt-32 sm:pb-16 sm:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(255,214,10,0.09),transparent_52%)]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="font-label flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
              <li><Link href="/" className="hover:text-[#FFD60A]">Home</Link></li>
              <li aria-hidden className="text-white/25">/</li>
              <li><Link href="/work" className="hover:text-[#FFD60A]">Work</Link></li>
              <li aria-hidden className="text-white/25">/</li>
              <li className="text-[#f2f3ee]">{w.name}</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.45fr_0.85fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Chip active={w.statusLabel === 'Working build'}>{w.statusLabel}</Chip>
                <Chip>{w.industry}</Chip>
                <Chip>{w.services}</Chip>
              </div>
              <h1 className="font-display mt-5 max-w-3xl text-[clamp(2.3rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[#f2f3ee]">
                {w.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#9ea39e]">{w.summary}</p>
            </div>

            <div className="rounded-2xl border border-[#FFD60A]/40 bg-[#13161b] p-6 sm:p-7">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">Key metric</p>
              <p className="font-display mt-2 text-[clamp(3rem,5.5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] text-[#FFD60A]">
                <Odometer value={w.metric} />
              </p>
              <p className="mt-2 text-sm font-medium text-[#f2f3ee]">{w.metricLabel}</p>
              {w.repoUrl ? (
                <a
                  href={w.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-[#f2f3ee] underline decoration-[#FFD60A]/70 underline-offset-4 transition-colors hover:text-[#FFD60A]"
                >
                  Inspect workflow repo <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#0b0d10] py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.55fr_1fr]">
          <div>
            <Label>Architecture story</Label>
            <Heading lines={w.headline} className="mt-4" />
            <div className="mt-6 max-w-2xl space-y-5 text-[16.5px] leading-[1.75] text-[#9ea39e]">
              {w.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {w.integrations.map((tool) => (
                <span key={tool} className="rounded-full border border-white/14 bg-[#13161b] px-3.5 py-1.5 font-label text-[11px] uppercase tracking-[0.08em] text-[#f2f3ee]">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <aside className="space-y-5">
            <dl className="rounded-2xl border border-white/14 bg-[#13161b] px-6">
              <StaggerGrid className="divide-y divide-white/12">
                {facts.map(([k, v]) => (
                  <StaggerItem key={k} className="flex items-center justify-between gap-4 py-4 text-sm">
                    <dt className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">{k}</dt>
                    <dd className="text-right font-medium text-[#f2f3ee]">{v}</dd>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </dl>

            {w.failsafe ? (
              <div className="rounded-2xl border border-[#FFD60A]/40 bg-[#13161b] p-6">
                <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#FFD60A]">
                  <ShieldCheck className="size-4" aria-hidden /> Built-in failsafe
                </p>
                <p className="font-display mt-3 text-xl font-semibold text-[#f2f3ee]">{w.failsafe.headline}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#9ea39e]">{w.failsafe.desc}</p>
              </div>
            ) : null}
          </aside>
        </Container>
      </section>

      <section className="border-t border-white/14 bg-[#13161b] py-16 sm:py-20">
        <Container>
          <Label>Execution flow</Label>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <MediaReveal img={w.photo} variant="center" className="aspect-[16/11] rounded-2xl border border-white/14">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent" />
              <Toast time={w.timeline[0].time} label={w.timeline[0].label} className="absolute bottom-5 left-5" />
            </MediaReveal>

            <ScrollTimeline>
              <ol className="space-y-7">
                {w.timeline.map((step) => (
                  <li key={step.time + step.label} className="relative">
                    <span aria-hidden className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-[#FFD60A] ring-4 ring-[#13161b]" />
                    <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#FFD60A]">{step.time}</p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#f2f3ee]">{step.label}</p>
                  </li>
                ))}
              </ol>
            </ScrollTimeline>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/14 bg-[#0b0d10] py-16 sm:py-20">
        <Container>
          <Label>Before & After</Label>
          <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
            What changes once live.
          </h2>
          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2">
            <StaggerItem className="rounded-2xl border border-white/14 bg-[#13161b] p-7 sm:p-8">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">Before</p>
              <p className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#f2f3ee] sm:text-5xl">{w.before.value}</p>
              <p className="mt-2 text-[#9ea39e]">{w.before.label}</p>
            </StaggerItem>
            <StaggerItem className="rounded-2xl border border-[#FFD60A]/50 bg-[#13161b] p-7 sm:p-8 shadow-[0_0_40px_rgba(255,214,10,0.06)]">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A]">After</p>
              <p className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#FFD60A] sm:text-5xl">{w.after.value}</p>
              <p className="mt-2 text-[#f2f3ee]">{w.after.label}</p>
            </StaggerItem>
          </StaggerGrid>

          <figure className="mt-14 max-w-3xl rounded-2xl border border-white/12 bg-[#13161b] p-7 sm:p-9">
            <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A]">Builder note</p>
            <blockquote className="font-display mt-4 text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold leading-snug tracking-[-0.02em] text-[#f2f3ee]">
              “{w.quote.text}”
            </blockquote>
            <figcaption className="mt-5">
              <p className="font-semibold text-[#f2f3ee]">{w.quote.name}</p>
              <p className="text-sm text-[#9ea39e]">{w.quote.role}</p>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="bg-[#0b0d10] pb-6">
        <Container>
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-wrap items-center gap-5 overflow-hidden rounded-2xl border border-white/14 bg-[#13161b] pr-6 transition-colors hover:border-[#FFD60A]/65"
          >
            <div className="relative h-28 w-44 shrink-0 overflow-hidden bg-[#0b0d10]">
              <Image src={next.photo.src} alt="" fill sizes="176px" className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex-1 py-4 pl-4 sm:pl-0">
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">Next build · {next.statusLabel}</p>
              <p className="font-display mt-1 text-xl font-semibold text-[#f2f3ee]">{next.title}</p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FFD60A] text-[#0b0d10] transition-transform group-hover:translate-x-1">
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        </Container>
      </section>

      <CtaBand
        lines={['Want this architecture', 'wired into your stack?']}
        body="We customize the rules, approvals, and integrations to fit your real team and launch in 14 days."
      />
    </>
  );
}
