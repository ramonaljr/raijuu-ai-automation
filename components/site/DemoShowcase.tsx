'use client';

import Image from 'next/image';
import { useId, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import {
  BUILD_PACKAGES,
  DEMO_CATEGORIES,
  DEMO_TIERS,
  SAMPLE_WEBSITES,
  getDemoPreview,
  type DemoCategoryId,
  type DemoTier,
  type DemoTierId,
  type SampleWebsite,
} from '@/lib/site/demos';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { Btn, cn } from './ui';

/** Zero-rerender pointer sheen writing --mx/--my straight to the DOM node. */
function handleSpotlightMove(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function getCategoryCount(category: DemoCategoryId): string {
  const count =
    category === 'all'
      ? SAMPLE_WEBSITES.length
      : SAMPLE_WEBSITES.filter((site) => site.category === category).length;
  return String(count).padStart(2, '0');
}

function BrowserChrome({
  url,
  accentHex,
}: {
  url: string;
  accentHex: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 bg-[#111318] px-3.5 py-2.5">
      <div aria-hidden className="flex shrink-0 items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: accentHex, opacity: 0.9 }}
        />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-black/35 px-2.5 py-1">
        <span className="font-label truncate text-[10.5px] tracking-[0.04em] text-white/72">
          raijuu.ai{url}
        </span>
      </div>
      <ExternalLink
        aria-hidden
        className="size-3.5 shrink-0 text-white/45 transition-colors group-hover/card:text-[#FFD60A]"
      />
    </div>
  );
}

function QuickJumpLinks({
  demo,
  tiers,
  activeTierId,
}: {
  demo: SampleWebsite;
  tiers: readonly DemoTier[];
  activeTierId: DemoTierId;
}) {
  const links = tiers.map((tier) => ({
    label: tier.shortLabel,
    href: `${demo.slug}${tier.suffix}`,
    active: activeTierId === tier.id,
  }));

  return (
    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-fg/12 pt-4">
      {links.map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'font-label inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
            item.active
              ? 'border-[#FFD60A] bg-[#FFD60A] text-[#0b0d10]'
              : 'border-fg/14 bg-raised text-fg/80 hover:border-fg/35 hover:text-fg',
          )}
        >
          <span>{item.label}</span>
          <ArrowUpRight aria-hidden className="size-3 shrink-0" strokeWidth={2.25} />
        </a>
      ))}
    </div>
  );
}

function DemoCard({
  demo,
  tiers,
  activeTier,
  featured,
}: {
  demo: SampleWebsite;
  tiers: readonly DemoTier[];
  activeTier: DemoTier;
  featured: boolean;
}) {
  const activeHref = `${demo.slug}${activeTier.suffix}`;
  const preview = getDemoPreview(demo, activeTier);

  return (
    <article
      onPointerMove={handleSpotlightMove}
      className={cn(
        'spotlight-card group/card relative flex flex-col overflow-hidden rounded-2xl border border-fg/14 bg-panel transition-colors duration-300 hover:border-fg/30',
        featured && 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.28fr_1fr]',
      )}
    >
      {/* Preview browser frame (native <a> for multi-zone rewrite) */}
      <div className={cn('relative z-10 flex flex-col', featured && 'lg:border-r lg:border-fg/14')}>
        <BrowserChrome url={activeHref} accentHex={demo.accentHex} />
        <a
          href={activeHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Launch ${demo.brand} ${activeTier.label} in a new tab`}
          className="group/preview relative block aspect-[16/10] w-full overflow-hidden bg-[#0e1015] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FFD60A]"
        >
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes={
              featured
                ? '(min-width: 1024px) 680px, 100vw'
                : '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw'
            }
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:scale-[1.035]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100"
          />
          <span className="font-label absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0d10]/90 px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.09em] text-white shadow-lg backdrop-blur-md transition-all duration-300 md:translate-y-1 md:opacity-0 md:group-hover/preview:translate-y-0 md:group-hover/preview:border-[#FFD60A] md:group-hover/preview:bg-[#FFD60A] md:group-hover/preview:text-[#0b0d10] md:group-hover/preview:opacity-100 md:group-focus-visible/preview:translate-y-0 md:group-focus-visible/preview:opacity-100">
            <span>Launch {activeTier.shortLabel}</span>
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={2.3} />
          </span>
        </a>
      </div>

      {/* Card copy & quick jumps */}
      <div
        className={cn(
          'relative z-10 flex flex-1 flex-col',
          featured ? 'p-6 sm:p-8 lg:p-9' : 'p-5 sm:p-6',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-label inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.12em] text-dim">
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: demo.accentHex }}
            />
            {demo.industry}
          </p>
          <span className="font-label text-[11px] tabular-nums tracking-[0.1em] text-dim">
            {demo.number}
          </span>
        </div>

        <div className={cn(featured ? 'mt-5' : 'mt-3.5')}>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3
              className={cn(
                'font-display font-semibold tracking-[-0.03em] text-fg',
                featured
                  ? 'text-[clamp(1.65rem,2.7vw,2.35rem)] leading-[1.08]'
                  : 'text-[22px] leading-[1.15]',
              )}
            >
              <a
                href={activeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {demo.brand}
              </a>
            </h3>
            {featured ? (
              <span className="font-label inline-flex items-center rounded-full border border-[#FFD60A]/60 bg-[#FFD60A]/18 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
                Featured Build
              </span>
            ) : null}
          </div>

          <p
            className={cn(
              'leading-relaxed text-dim',
              featured ? 'mt-3 max-w-md text-[15.5px]' : 'mt-2 text-[14.5px]',
            )}
          >
            {demo.summary}
          </p>
        </div>

        <ul className={cn('flex flex-wrap gap-1.5', featured ? 'mt-5 mb-8' : 'mt-4 mb-6')}>
          {demo.highlights.map((tag) => (
            <li
              key={tag}
              className="font-label rounded-full border border-fg/12 bg-raised/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.07em] text-fg/78"
            >
              {tag}
            </li>
          ))}
        </ul>

        {featured ? (
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <a
              href={activeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FFD60A] px-5 text-[13.5px] font-medium text-[#0b0d10] transition-transform duration-200 hover:bg-[#ffe047] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Open {activeTier.label}</span>
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.25} />
            </a>
          </div>
        ) : null}

        <QuickJumpLinks demo={demo} tiers={tiers} activeTierId={activeTier.id} />
      </div>
    </article>
  );
}

/**
 * The 7 live demos. `home` is the plain gallery, `full` adds the industry filter,
 * and `service` drops the package strip. `tierIds` limits it to what a page sells.
 */
export function DemoShowcase({
  variant = 'home',
  tierIds,
}: {
  variant?: 'home' | 'full' | 'service';
  tierIds?: readonly DemoTierId[];
}) {
  const uid = useId();
  const tiers = tierIds ? DEMO_TIERS.filter((tier) => tierIds.includes(tier.id)) : DEMO_TIERS;
  const [activeTierId, setActiveTierId] = useState<DemoTierId>(tiers[0].id);
  const [activeCategory, setActiveCategory] = useState<DemoCategoryId>('all');
  const reduced = useHydratedReducedMotion();

  const activeTier = tiers.find((tier) => tier.id === activeTierId) ?? tiers[0];
  const visibleDemos =
    variant === 'full' && activeCategory !== 'all'
      ? SAMPLE_WEBSITES.filter((site) => site.category === activeCategory)
      : SAMPLE_WEBSITES;

  const isAllShown = activeCategory === 'all';
  const gridClass =
    !isAllShown && visibleDemos.length === 2
      ? 'mt-10 grid gap-5 md:grid-cols-2'
      : 'mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="mt-10">
      {/* Controls bar: Tier switcher + optional category filter chips */}
      <div className="flex flex-col gap-5 rounded-2xl border border-fg/14 bg-panel/75 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Layers aria-hidden className="size-3.5 text-accent" />
              <span className="font-label text-[10.5px] font-medium uppercase tracking-[0.12em] text-dim">
                Switch live tier preview
              </span>
            </div>
            <p className="mt-1.5 text-[14.5px] text-fg/85" aria-live="polite">
              {activeTier.description}
            </p>
          </div>

          <div
            role="group"
            aria-label="Sample website tier"
            className="grid shrink-0 grid-cols-2 gap-1 rounded-2xl border border-fg/14 bg-canvas p-1 sm:inline-flex sm:flex-nowrap sm:items-center sm:rounded-full"
          >
            {tiers.map((tier) => {
              const active = activeTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTierId(tier.id)}
                  className={cn(
                    'relative cursor-pointer rounded-xl px-3 py-2 text-center text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:rounded-full sm:px-4 sm:text-[12.5px]',
                    active ? 'text-[#0b0d10]' : 'text-dim hover:text-fg',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={`${uid}-tier-pill`}
                      transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                      className="absolute inset-0 rounded-xl bg-[#FFD60A] sm:rounded-full"
                    />
                  ) : null}
                  <span className="relative z-10">{tier.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {variant === 'full' ? (
          <div
            role="group"
            aria-label="Filter by industry category"
            className="flex flex-wrap items-center gap-2 border-t border-fg/12 pt-4"
          >
            <span className="font-label w-full text-[10.5px] uppercase tracking-[0.12em] text-dim sm:mr-1 sm:w-auto">
              Industry:
            </span>
            {DEMO_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'font-label cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.09em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    active
                      ? 'border-[#0b0d10] bg-[#0b0d10] text-[#FFD60A]'
                      : 'border-fg/14 bg-raised text-dim hover:border-fg/35 hover:text-fg',
                  )}
                >
                  {category.label} ({getCategoryCount(category.id)})
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* 1 + 3 + 3 Bento grid when showing all, uniform grid when filtered */}
      <motion.div
        key={activeCategory}
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={gridClass}
      >
        {visibleDemos.map((demo, idx) => (
          <DemoCard
            key={demo.id}
            demo={demo}
            tiers={tiers}
            activeTier={activeTier}
            featured={isAllShown && idx === 0}
          />
        ))}
      </motion.div>

      {/* 4-column modular build package strip */}
      {variant !== 'service' ? (
        <div className="mt-12 rounded-2xl border border-fg/14 bg-panel p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-fg/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-label inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-dim">
                <span
                  aria-hidden
                  className="size-1.5 shrink-0 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.65)]"
                />
                Modular architecture
              </p>
              <h3 className="font-display mt-2.5 text-[clamp(1.35rem,2.2vw,1.85rem)] font-semibold tracking-[-0.03em] text-fg">
                Start with the site. Add the funnel and automation when ready.
              </h3>
            </div>
            <Btn href="/book" variant="volt">
              Book a build like these
            </Btn>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUILD_PACKAGES.map((pkg) => (
              <div
                key={pkg.number}
                className={cn(
                  'flex flex-col rounded-xl border p-4 sm:p-5',
                  pkg.featured
                    ? 'border-[#FFD60A]/70 bg-raised shadow-[0_12px_32px_-18px_rgba(122,94,0,0.28)]'
                    : 'border-fg/12 bg-canvas/80',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[10.5px] uppercase tracking-[0.1em] text-dim">
                    {pkg.tag}
                  </span>
                  <span className="font-label text-[10.5px] tabular-nums text-dim">
                    {pkg.number}
                  </span>
                </div>
                <p className="font-display mt-2.5 text-[17px] font-semibold tracking-[-0.02em] text-fg">
                  {pkg.title}
                </p>
                <p className="mt-1 text-[15px] font-semibold tabular-nums text-fg">
                  {pkg.price}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-dim">
                  {pkg.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
