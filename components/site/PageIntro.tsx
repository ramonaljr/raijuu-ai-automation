import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { Img } from '@/lib/site/content';
import { Btn, Container, Heading, Label, type BtnVariant } from './ui';

export type PageIntroBreadcrumb = { label: string; href?: string };
export type PageIntroSpec = { value: string; label: string };
export type PageIntroCta = { label: string; href: string; variant?: Extract<BtnVariant, 'white' | 'ghost' | 'outline' | 'volt' | 'light'> };

/**
 * Full-bleed dark obsidian subpage hero matching the Runbook architecture:
 * optional ambient background photo, breadcrumbs, mono label, masked display
 * H1, concise intro, optional CTAs, and optional specs strip.
 */
export function PageIntro({
  label,
  lines,
  intro,
  photo,
  breadcrumbs,
  specs,
  ctas,
  children,
}: {
  label: string;
  lines: readonly string[];
  intro?: string;
  photo?: Img;
  breadcrumbs?: readonly PageIntroBreadcrumb[];
  specs?: readonly PageIntroSpec[];
  ctas?: readonly PageIntroCta[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#f2f3ee]/14 bg-[#0b0d10] pb-14 pt-32 text-[#f2f3ee] sm:pb-16 sm:pt-36">
      {photo ? (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src={photo.src}
            alt=""
            fill
            preload
            sizes="100vw"
            className="intro-photo object-cover opacity-32"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d10]/85 via-[#0b0d10]/74 to-[#0b0d10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,214,10,0.12),transparent_55%)]" />
        </div>
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(255,214,10,0.09),transparent_52%)]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #f2f3ee 1px, transparent 1px), linear-gradient(to bottom, #f2f3ee 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0d10] to-transparent" />
        </div>
      )}

      <Container className="relative">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="intro-up mb-8" style={{ '--step': 0 } as CSSProperties}>
            <ol className="font-label flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                    {idx > 0 ? <span aria-hidden className="text-[#f2f3ee]/28">/</span> : null}
                    {crumb.href && !isLast ? (
                      <Link href={crumb.href} className="transition-colors hover:text-[#FFD60A]">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? 'text-[#f2f3ee]' : undefined}>{crumb.label}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Label intro>{label}</Label>
            <Heading
              as="h1"
              lines={lines}
              intro
              className="mt-5"
              style={{ '--step': 1 } as CSSProperties}
            />
            {ctas && ctas.length > 0 ? (
              <div
                className="intro-up mt-8 flex flex-wrap items-center gap-3"
                style={{ '--step': 3 } as CSSProperties}
              >
                {ctas.map((cta) => (
                  <Btn key={`${cta.href}-${cta.label}`} href={cta.href} variant={cta.variant ?? 'light'}>
                    {cta.label}
                  </Btn>
                ))}
              </div>
            ) : null}
          </div>

          {intro ? (
            <p
              className="intro-up max-w-md text-[17px] leading-[1.6] text-[#9ea39e]"
              style={{ '--step': 2 } as CSSProperties}
            >
              {intro}
            </p>
          ) : null}
        </div>

        {specs && specs.length > 0 ? (
          <dl
            className="intro-up mt-12 grid grid-cols-2 gap-6 border-t border-[#f2f3ee]/14 pt-8 sm:grid-cols-3 lg:grid-cols-4"
            style={{ '--step': 3 } as CSSProperties}
          >
            {specs.map((spec) => (
              <div key={`${spec.label}-${spec.value}`}>
                <dt className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
                  {spec.label}
                </dt>
                <dd className="font-display mt-1.5 text-[clamp(1.4rem,2.4vw,1.95rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee] tabular-nums">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div aria-hidden className="intro-rule mt-12 h-px bg-[#f2f3ee]/14" />
        )}

        {children}
      </Container>
    </section>
  );
}
