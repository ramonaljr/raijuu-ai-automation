import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BuildMedia } from '@/components/site/BuildMedia';
import { CtaBand } from '@/components/site/CtaBand';
import { DemoLink } from '@/components/site/DemoLink';
import { MediaReveal } from '@/components/site/MediaReveal';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { SolutionList } from '@/components/site/SolutionList';
import { ScrollTimeline } from '@/components/site/SubpageMotion';
import { StageMap, ToolLogo } from '@/components/site/StageMap';
import { Chip, Container, Heading, Label, Odometer, Toast } from '@/components/site/ui';
import { WorkflowCanvas } from '@/components/site/WorkflowCanvas';
import { WorkflowDemo } from '@/components/site/WorkflowDemo';
import { SHOWCASE_BUILDS } from '@/lib/site/automations';
import { getBuildMedia } from '@/lib/site/build-media';
import { WORK, getWork } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, caseStudySchema } from '@/lib/site/schema';

/** Order in the page's opening sequence (.intro-up in globals.css). */
const step = (n: number) => ({ '--step': n }) as CSSProperties;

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

  const build = SHOWCASE_BUILDS.find((b) => b.slug === slug);

  const next = WORK[(WORK.indexOf(w) + 1) % WORK.length];
  const facts = [
    ['Build name', w.name],
    ['Status', w.statusLabel],
    ['Sector', w.industry],
    ...(w.platform ? [['Built on', w.platform]] : []),
    ['Services', w.services],
    ['Target launch', w.liveIn],
    ['Year', w.year],
  ];

  const media = build ? getBuildMedia(build.slug) : undefined;
  // Nothing below the demo is linked: it grows as it loads and would push the target away.
  const jumps = [
    ['#problem', 'Problem'],
    ['#solution', 'Solution'],
    ['#outcome', 'Outcome'],
    ...(media ? [['#film', media.walkthrough ? 'Film and walkthrough' : 'Film']] : []),
    ['#demo', 'Interactive demo'],
  ];

  const story = (
    <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[1.55fr_1fr]">
        <div>
          <Label>Architecture story</Label>
          <Heading lines={w.headline} className="mt-4" />
          <div data-reveal="stagger" className="mt-6 max-w-2xl space-y-5 text-[16.5px] leading-[1.75] text-dim">
            {w.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div data-reveal="" className="mt-8 flex flex-wrap gap-2">
            {w.integrations.map((tool) => (
              <span key={tool} className="rounded-full border border-fg/14 bg-panel px-3.5 py-1.5 font-label text-[11px] uppercase tracking-[0.08em] text-fg">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <dl className="rounded-2xl border border-fg/14 bg-panel px-6">
            <StaggerGrid className="divide-y divide-fg/12">
              {facts.map(([k, v]) => (
                <StaggerItem key={k} className="flex items-center justify-between gap-4 py-4 text-sm">
                  <dt className="font-label text-[11px] uppercase tracking-[0.1em] text-dim">{k}</dt>
                  <dd className="text-right font-medium text-fg">{v}</dd>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </dl>

          {w.failsafe ? (
            <div className="rounded-2xl border border-[#FFD60A]/40 bg-panel p-6">
              <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-accent">
                <ShieldCheck className="size-4" aria-hidden /> Built-in failsafe
              </p>
              <p className="font-display mt-3 text-xl font-semibold text-fg">{w.failsafe.headline}</p>
              <p className="mt-2 text-sm leading-relaxed text-dim">{w.failsafe.desc}</p>
            </div>
          ) : null}
        </aside>
      </Container>
    </section>
  );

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

      <section className="relative overflow-clip border-b border-fg/14 bg-canvas pb-14 pt-32 sm:pb-16 sm:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(255,214,10,0.09),transparent_52%)]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="intro-up mb-8">
            <ol className="font-label flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-dim">
              <li><Link href="/" className="hover:text-accent">Home</Link></li>
              <li aria-hidden className="text-fg/40">/</li>
              <li><Link href="/work" className="hover:text-accent">Work</Link></li>
              <li aria-hidden className="text-fg/40">/</li>
              <li className="text-fg">{w.name}</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.45fr_0.85fr] lg:items-end">
            <div>
              <div className="intro-up flex flex-wrap items-center gap-2.5" style={step(1)}>
                <Chip active={w.statusLabel === 'Working build'}>{w.statusLabel}</Chip>
                <Chip>{w.industry}</Chip>
                <Chip>{w.services}</Chip>
              </div>
              <h1 style={step(2)} className="intro-up font-display mt-5 max-w-3xl text-[clamp(2.3rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-fg">
                {w.title}
              </h1>
              <p style={step(3)} className="intro-up mt-5 max-w-2xl text-[17px] leading-relaxed text-dim">{w.summary}</p>
              {build ? (
                <nav aria-label="On this page" style={step(4)} className="intro-up mt-7 flex flex-wrap gap-2">
                  {jumps.map(([href, label]) => (
                    <a
                      key={href}
                      href={href}
                      className="inline-flex min-h-11 items-center rounded-full border border-fg/18 bg-panel px-4 text-[14px] font-medium text-fg transition-colors hover:border-[#FFD60A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
              ) : null}
            </div>

            <div data-reveal="" style={step(4)} className="intro-up rounded-2xl border border-[#FFD60A]/40 bg-panel p-6 sm:p-7">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">Key metric</p>
              <p className="font-display mt-2 text-[clamp(3rem,5.5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] text-accent">
                <Odometer value={w.metric} />
              </p>
              <p className="mt-2 text-sm font-medium text-fg">{w.metricLabel}</p>
              {w.repoUrl ? (
                <a
                  href={w.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-fg underline decoration-[#FFD60A]/70 underline-offset-4 transition-colors hover:text-accent"
                >
                  Inspect workflow repo <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ) : null}
              {w.demo ? (
                <div className="mt-5 border-t border-fg/12 pt-5">
                  <DemoLink demo={w.demo}>{w.demo.label}</DemoLink>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {build ? null : story}

      {build ? (
        <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20">
          <Container>
            <div data-reveal="stagger" className="grid gap-x-10 gap-y-10 lg:grid-cols-3">
              {(
                [
                  ['problem', 'Problem', build.solution.situation],
                  ['solution', 'Solution', build.solution.approach],
                  ['outcome', 'Outcome', build.solution.result],
                ] as const
              ).map(([id, title, text]) => (
                <section key={id} id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t-2 border-[#FFD60A] pt-5">
                  <h2 id={`${id}-h`} className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em] text-fg">
                    {title}
                  </h2>
                  <p className="mt-3 text-[16.5px] leading-relaxed text-dim">{text}</p>
                </section>
              ))}
            </div>
            <SolutionList fixes={build.solution.fixes} className="mt-14" />
            <BuildMedia
              id="film"
              build={build}
              sizes="(min-width: 1280px) 1024px, 100vw"
              reveal
              className="mx-auto mt-14 w-full max-w-5xl scroll-mt-28"
            />
          </Container>
        </section>
      ) : null}

      {build ? (
        <section id="demo" className="scroll-mt-20 border-t border-fg/14 bg-canvas py-16 sm:py-20" aria-labelledby="demo-h">
          <Container>
            <h2 data-reveal="" id="demo-h" className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
              Run it yourself.
            </h2>
            <p className="mb-8 mt-4 max-w-2xl text-[16.5px] leading-relaxed text-dim">
              Pick a sample, press run, and watch each step. Then see what lands in each app. Nothing is sent anywhere.
            </p>
            <WorkflowDemo build={build} />
          </Container>
        </section>
      ) : null}

      {build ? (
        <section className="border-t border-fg/14 bg-panel py-16 sm:py-20" aria-labelledby="workflow-h">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h2 data-reveal="" id="workflow-h" className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
                The workflow, step by step.
              </h2>
              <p className="inline-flex items-center gap-2.5 text-[15px] text-dim">
                <ToolLogo name={build.platform} className="size-5" />
                {build.platform}, {build.automation.size}
              </p>
            </div>
            <WorkflowCanvas
              build={build}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="mt-8 aspect-[4/3] sm:aspect-[2/1]"
            />
            <StageMap stages={build.automation.stages} className="mt-10" />

            <h3 className="mt-14 text-[17px] font-semibold text-fg">One run, start to finish</h3>
            <ol data-reveal="stagger" className="mt-4 grid gap-x-6 gap-y-5 border-t border-fg/18 pt-5 sm:grid-cols-2 lg:grid-cols-4">
              {w.timeline.map((step) => (
                <li key={step.time + step.label}>
                  <p className="font-label text-[12px] text-accent">{step.time}</p>
                  <p className="mt-1 text-[15px] leading-snug text-fg">{step.label}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : (
        <section className="border-t border-fg/14 bg-panel py-16 sm:py-20">
          <Container>
            <Label>Execution flow</Label>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
              <MediaReveal img={w.photo} variant="center" className="aspect-[16/11] rounded-2xl border border-fg/14">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent" />
                <Toast time={w.timeline[0].time} label={w.timeline[0].label} className="absolute bottom-5 left-5" />
              </MediaReveal>

              <ScrollTimeline>
                <ol data-reveal="stagger" className="space-y-7">
                  {w.timeline.map((step) => (
                    <li key={step.time + step.label} className="relative">
                      <span aria-hidden className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-[#FFD60A] ring-4 ring-panel" />
                      <p className="font-label text-[11px] uppercase tracking-[0.1em] text-accent">{step.time}</p>
                      <p className="mt-1 font-display text-xl font-semibold text-fg">{step.label}</p>
                    </li>
                  ))}
                </ol>
              </ScrollTimeline>
            </div>
          </Container>
        </section>
      )}

      {build ? story : null}

      <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20">
        <Container>
          <Label>Before & After</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
            What changes once live.
          </h2>
          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2">
            <StaggerItem className="rounded-2xl border border-fg/14 bg-panel p-7 sm:p-8">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">Before</p>
              <p className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">{w.before.value}</p>
              <p className="mt-2 text-dim">{w.before.label}</p>
            </StaggerItem>
            <StaggerItem className="rounded-2xl border border-[#FFD60A]/50 bg-panel p-7 sm:p-8 shadow-[0_0_40px_rgba(255,214,10,0.06)]">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-accent">After</p>
              <p className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em] text-accent sm:text-5xl">{w.after.value}</p>
              <p className="mt-2 text-fg">{w.after.label}</p>
            </StaggerItem>
          </StaggerGrid>

          {w.quote ? (
            <figure data-reveal="" className="mt-14 max-w-3xl rounded-2xl border border-fg/12 bg-panel p-7 sm:p-9">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-accent">Builder note</p>
              <blockquote className="font-display mt-4 text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold leading-snug tracking-[-0.02em] text-fg">
                “{w.quote.text}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="font-semibold text-fg">{w.quote.name}</p>
                <p className="text-sm text-dim">{w.quote.role}</p>
              </figcaption>
            </figure>
          ) : null}
        </Container>
      </section>

      <section className="bg-canvas pb-6">
        <Container>
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-wrap items-center gap-5 overflow-hidden rounded-2xl border border-fg/14 bg-panel pr-6 transition-colors hover:border-[#FFD60A]/65"
          >
            <div className="relative h-28 w-44 shrink-0 overflow-hidden bg-canvas">
              <Image src={next.photo.src} alt="" fill sizes="176px" className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex-1 py-4 pl-4 sm:pl-0">
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-dim">Next build · {next.statusLabel}</p>
              <p className="font-display mt-1 text-xl font-semibold text-fg">{next.title}</p>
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
