import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import { PageIntro } from '@/components/site/PageIntro';
import { Container, cn } from '@/components/site/ui';

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  content: ReactNode;
};

type LegalDocSlug = 'privacy' | 'terms' | 'cookies';

const LEGAL_NAV: Array<{ slug: LegalDocSlug; label: string; href: string; summary: string }> = [
  {
    slug: 'privacy',
    label: 'Privacy Policy',
    href: '/privacy',
    summary: 'Data collection, isolation, sub-processors, and your rights.',
  },
  {
    slug: 'terms',
    label: 'Terms of Service',
    href: '/terms',
    summary: 'Scope, ownership, billing, cancellation, and messaging rules.',
  },
  {
    slug: 'cookies',
    label: 'Cookie Policy',
    href: '/cookies',
    summary: 'Strictly necessary cookies, preferences, and browser controls.',
  },
];

export function LegalLayout({
  active,
  titleLines,
  intro,
  effectiveDateFormatted,
  companyLegalName,
  contactEmail,
  privacyEmail,
  jurisdiction,
  sections,
}: {
  active: LegalDocSlug;
  titleLines: readonly [string, string];
  intro: string;
  effectiveDateFormatted: string;
  companyLegalName: string;
  contactEmail: string;
  privacyEmail: string;
  jurisdiction: string;
  sections: LegalSection[];
}) {
  const otherDocs = LEGAL_NAV.filter((doc) => doc.slug !== active);

  return (
    <div className="bg-[#0b0d10] text-[#f2f3ee]">
      <PageIntro label="The small print" lines={titleLines} intro={intro}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#9ea39e]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f2f3ee]/14 bg-[#13161b] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2f3ee]">
            <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
            Effective {effectiveDateFormatted}
          </span>
          <span>Entity: {companyLegalName}</span>
          <span className="hidden text-[#f2f3ee]/25 sm:inline">/</span>
          <span>{jurisdiction}</span>
        </div>
      </PageIntro>

      <Container className="pb-24 pt-12 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          {/* Sticky left TOC */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFD60A]">
                On this page
              </p>
              <nav aria-label="Document sections" className="mt-4">
                <ol className="space-y-1">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2.5 rounded-lg px-2 py-1.5 text-[13.5px] leading-snug text-[#9ea39e] transition-colors hover:bg-[#f2f3ee]/[0.06] hover:text-[#f2f3ee]"
                      >
                        <span className="font-mono text-[11px] text-[#FFD60A]/80 transition-colors group-hover:text-[#FFD60A]">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-6 border-t border-[#f2f3ee]/12 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9ea39e]">
                  Legal documents
                </p>
                <ul className="mt-3 space-y-1.5">
                  {LEGAL_NAV.map((doc) => {
                    const isCurrent = doc.slug === active;
                    return (
                      <li key={doc.slug}>
                        <Link
                          href={doc.href}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={cn(
                            'flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors',
                            isCurrent
                              ? 'bg-[#FFD60A] font-medium text-[#0b0d10]'
                              : 'text-[#f2f3ee]/80 hover:bg-[#f2f3ee]/[0.06] hover:text-[#f2f3ee]',
                          )}
                        >
                          <span>{doc.label}</span>
                          {!isCurrent ? (
                            <ArrowUpRight className="size-3.5 opacity-60" aria-hidden />
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>

          {/* Main legal body */}
          <article className="min-w-0 max-w-[68ch]">
            <div className="space-y-12">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-[#f2f3ee]/12 pb-12 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFD60A]">
                      {section.number}
                    </span>
                    <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#f2f3ee] sm:text-[1.75rem]">
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-5 space-y-4 text-[16px] leading-[1.72] text-[#f2f3ee]/84 [&_a]:text-[#FFD60A] [&_a]:underline [&_a]:decoration-[#FFD60A]/45 [&_a]:underline-offset-4 hover:[&_a]:decoration-[#FFD60A] [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-[#f2f3ee] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Direct contact box */}
            <div className="mt-16 rounded-2xl border border-[#FFD60A]/30 bg-[#13161b] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FFD60A] text-[#0b0d10]">
                  <ShieldCheck className="size-5" aria-hidden />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFD60A]">
                    Questions or data requests
                  </p>
                  <h3 className="font-display mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#f2f3ee]">
                    Talk directly to {companyLegalName}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#9ea39e]">
                    Email us for privacy rights requests, data deletion, security questions, or terms clarification. We reply within two business days.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${privacyEmail}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FFD60A] px-4 py-2 text-sm font-medium text-[#0b0d10] transition-opacity hover:opacity-90"
                    >
                      <Mail className="size-4" aria-hidden />
                      {privacyEmail}
                    </a>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#f2f3ee]/20 bg-[#0b0d10] px-4 py-2 text-sm font-medium text-[#f2f3ee] transition-colors hover:border-[#f2f3ee]/45"
                    >
                      <Mail className="size-4" aria-hidden />
                      {contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Cross-links to sibling legal docs */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {otherDocs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={doc.href}
                  className="group rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b] p-5 transition-colors hover:border-[#FFD60A]/55"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9ea39e]">
                      Related document
                    </span>
                    <ArrowUpRight
                      className="size-4 text-[#FFD60A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </div>
                  <p className="font-display mt-2 text-lg font-semibold text-[#f2f3ee]">
                    {doc.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#9ea39e]">{doc.summary}</p>
                </Link>
              ))}
            </div>
          </article>
        </div>
      </Container>
    </div>
  );
}
