import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { PageIntro } from '@/components/site/PageIntro';
import { SectionEdge } from '@/components/site/SectionEdge';
import { StackMap } from '@/components/site/StackMap';
import { Chip, Container, Label } from '@/components/site/ui';
import { PHOTOS, SERVICES, TOOL_GROUPS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Tools & Stack',
  description: 'Explore the 6 software layers Raijuu AI connects across Next.js websites, funnels, CRMs, AI chat and voice agents, workflows, and analytics.',
  path: '/tools',
});

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Raijuu AI Tools & Stack',
          description: 'Categorized breakdown of the web, funnel, CRM, AI, workflow, and analytics stack connected by Raijuu AI.',
          path: '/tools',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools' },
        ])}
      />

      <PageIntro
        label="Tools & Stack"
        lines={['Your existing stack,', 'wired cleanly.']}
        intro="We rarely ask you to rip out working software. We connect the tools you already pay for and add only the missing pieces."
        photo={PHOTOS.automation}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Tools' },
        ]}
        specs={[
          { value: '06', label: 'Connected layers' },
          { value: '28+', label: 'Core integrations' },
          { value: '100%', label: 'Client account ownership' },
        ]}
        ctas={[
          { label: 'Book a stack audit', href: '/book', variant: 'volt' },
          { label: 'View services', href: '/services', variant: 'ghost' },
        ]}
      />

      <div className="sticky top-[80px] z-20 border-b border-white/14 bg-[#0b0d10]/90 backdrop-blur-md">
        <Container className="no-scrollbar flex items-center gap-2 overflow-x-auto py-3.5">
          {TOOL_GROUPS.map((g) => (
            <a
              key={g.id}
              href={`#t-${g.id}`}
              className="font-label inline-flex shrink-0 items-center gap-2 rounded-full border border-white/14 bg-[#13161b] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[#9ea39e] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
            >
              <span className="text-[#FFD60A]">{g.num}</span>
              {g.title}
            </a>
          ))}
        </Container>
      </div>

      <section className="bg-[#0b0d10] py-16 sm:py-24">
        <Container className="space-y-8">
          {TOOL_GROUPS.map((group) => {
            const service = SERVICES.find((s) => s.slug === group.relatedServiceSlug);
            return (
              <article
                key={group.id}
                id={`t-${group.id}`}
                className="scroll-mt-40 rounded-2xl border border-white/14 bg-[#13161b] p-6 sm:p-9"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-6 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-label text-xs font-medium text-[#FFD60A]">{group.num}</span>
                      <Chip active>{group.category}</Chip>
                    </div>
                    <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
                      {group.title}
                    </h2>
                    <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#9ea39e]">{group.summary}</p>
                  </div>
                  {service ? (
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-white/18 px-4 font-label text-[11px] uppercase tracking-[0.1em] text-[#f2f3ee] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A] lg:self-end"
                    >
                      Related: {service.name}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  ) : null}
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.tools.map((tool) => (
                    <li
                      key={tool.name}
                      className="rounded-xl border border-white/10 bg-[#0b0d10] p-4 transition-colors hover:border-[#FFD60A]/45"
                    >
                      <p className="font-semibold text-[#f2f3ee]">{tool.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#9ea39e]">{tool.role}</p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </Container>
      </section>

      <SectionEdge variant="wedge" from="night" to="night" />

      <div className="bg-[#0b0d10]">
        <Container className="pt-8">
          <Label>Interactive map</Label>
        </Container>
        <StackMap showCta={false} />
      </div>

      <CtaBand
        label="Tool audit"
        lines={['Not sure which tools fit?', 'We map it free on the call.']}
        body="Bring your current stack. We will show what to keep, what to cut, and how to connect the rest in 14 days."
      />
    </>
  );
}
