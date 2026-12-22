import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { Faq } from '@/components/site/Interactive';
import { MediaReveal } from '@/components/site/MediaReveal';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { Chip, Container, Label, Toast } from '@/components/site/ui';
import { SERVICES, TOOL_GROUPS, WORK, getService } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/site/schema';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<'/services/[slug]'>) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) return {};
  return createPageMetadata({
    title: s.name,
    description: s.answerCapsule,
    path: `/services/${s.slug}`,
    image: s.photo.src,
  });
}

export default async function ServicePage(props: PageProps<'/services/[slug]'>) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) notFound();

  const index = SERVICES.indexOf(s);
  const nextService = SERVICES[(index + 1) % SERVICES.length];
  const toolGroups = TOOL_GROUPS.filter((g) => s.toolIds.includes(g.id));
  const hasDemos = s.slug !== 'automation';
  const relatedWork = WORK.filter((w) => s.relatedWorkSlugs.includes(w.slug));

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={faqSchema(s.faq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: s.name, path: `/services/${s.slug}` },
        ])}
      />

      <PageIntro
        label={`Service 0${index + 1} / 03`}
        lines={s.headline}
        intro={s.intro}
        photo={s.photo}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: s.name },
        ]}
        specs={s.stats}
        ctas={[
          { label: 'Book a call', href: '/book', variant: 'volt' },
          hasDemos
            ? { label: 'See live demos', href: '/demos', variant: 'ghost' }
            : { label: 'See working builds', href: '/work', variant: 'ghost' },
        ]}
      />

      {/* AEO Answer Capsule */}
      <section className="bg-canvas py-14 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
          <div className="rounded-2xl border border-[#FFD60A]/35 bg-panel p-6 sm:p-8">
            <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-accent">
              <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
              Summary · {s.name}
            </p>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-fg">{s.answerCapsule}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          </div>

          <MediaReveal img={s.photo} variant="side" className="aspect-[16/10] rounded-2xl border border-fg/14">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent" />
            <Toast time={s.toast.time} label={s.toast.label} className="absolute bottom-4 left-4" />
          </MediaReveal>
        </Container>
      </section>

      {/* Chapter 01: What it does */}
      <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
          <div>
            <Label>Chapter 01</Label>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
              What it does.
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-dim">Fixes {s.fixes}</p>
          </div>
          <StaggerGrid as="ul" className="grid gap-3.5 sm:grid-cols-2">
            {s.included.map((item) => (
              <StaggerItem as="li" key={item.title} className="flex gap-3.5 rounded-xl border border-fg/12 bg-panel p-5">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                <span>
                  <span className="block font-semibold text-fg">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-dim">{item.text}</span>
                </span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* Chapter 02: How it runs */}
      <section className="border-t border-fg/14 bg-panel py-16 sm:py-20">
        <Container>
          <Label>Chapter 02</Label>
          <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
            How it runs: {s.flowTitle}
          </h2>
          <StaggerGrid as="ol" className="mt-10 grid gap-4 md:grid-cols-5">
            {s.flow.map((step, i) => (
              <StaggerItem as="li" key={step.title} className="relative flex flex-col rounded-2xl border border-fg/14 bg-canvas p-5">
                <Chip active className="w-fit">
                  {step.time} · {step.event}
                </Chip>
                <p className="font-display mt-4 text-lg font-semibold text-fg">{step.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-dim">{step.text}</p>
                {i < s.flow.length - 1 ? (
                  <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-base text-accent md:block">
                    →
                  </span>
                ) : null}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* Chapter 03: Tools */}
      <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Label>Chapter 03</Label>
              <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
                Connected tools.
              </h2>
            </div>
            <Link href="/tools" className="font-label text-[11px] uppercase tracking-[0.12em] text-accent hover:underline">
              Browse full stack →
            </Link>
          </div>
          <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-2">
            {toolGroups.map((group) => (
              <StaggerItem key={group.id}>
                <Link
                  href={`/tools#t-${group.id}`}
                  className="group block h-full rounded-2xl border border-fg/14 bg-panel p-6 transition-colors hover:border-[#FFD60A]/65"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Chip active>{group.category}</Chip>
                    <ArrowUpRight className="size-4 text-dim transition-colors group-hover:text-accent" aria-hidden />
                  </div>
                  <p className="font-display mt-4 text-2xl font-semibold text-fg">{group.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{group.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {group.tools.map((tool) => (
                      <span key={tool.name} className="rounded-full border border-fg/12 bg-canvas px-3 py-1 text-xs text-fg">
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* Chapter 04: Working builds & blueprints */}
      <section className="border-t border-fg/14 bg-panel py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Label>Chapter 04</Label>
              <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-fg">
                Working builds and blueprints.
              </h2>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {hasDemos ? (
                <Link href="/demos" className="font-label text-xs uppercase tracking-[0.12em] text-accent hover:underline">
                  Live demos →
                </Link>
              ) : null}
              <Link href="/work" className="font-label text-xs uppercase tracking-[0.12em] text-accent hover:underline">
                All work →
              </Link>
            </div>
          </div>
          <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-2">
            {relatedWork.map((w) => (
              <StaggerItem key={w.slug}>
                <Link
                  href={`/work/${w.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-fg/14 bg-canvas p-6 transition-colors hover:border-[#FFD60A]/65"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Chip active={w.statusLabel === 'Working build'}>{w.statusLabel}</Chip>
                    <span className="font-label text-[11px] uppercase tracking-[0.1em] text-dim">{w.industry}</span>
                  </div>
                  <p className="font-display mt-4 text-xl font-semibold text-fg">{w.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{w.summary}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-fg/10 pt-5 text-sm">
                    <span className="font-semibold text-accent">
                      {w.metric} <span className="font-normal text-dim">{w.metricLabel}</span>
                    </span>
                    <ArrowRight className="size-4 text-fg transition-transform group-hover:translate-x-1" aria-hidden />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-fg/14 bg-canvas py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
          <div>
            <Label>Questions</Label>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-fg">
              About {s.name}.
            </h2>
            <Link href="/faq" className="mt-4 inline-block font-label text-[11px] uppercase tracking-[0.12em] text-accent hover:underline">
              Read full FAQ →
            </Link>
          </div>
          <Faq items={s.faq} />
        </Container>
      </section>

      {/* Next service */}
      <section className="bg-canvas pb-6">
        <Container>
          <Link
            href={`/services/${nextService.slug}`}
            className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-fg/14 bg-panel px-7 py-6 transition-colors hover:border-[#FFD60A]/65"
          >
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">Next service</p>
              <p className="font-display mt-1 text-2xl font-semibold text-fg">{nextService.name}</p>
            </div>
            <span className="grid size-11 place-items-center rounded-full bg-[#FFD60A] text-[#0b0d10] transition-transform group-hover:translate-x-1">
              <ArrowRight className="size-5" aria-hidden />
            </span>
          </Link>
        </Container>
      </section>

      <CtaBand
        lines={['Ready when your next lead is.', `Let us build your ${s.slug === 'web-development' ? 'site' : s.name.toLowerCase()}.`]}
      />
    </>
  );
}
