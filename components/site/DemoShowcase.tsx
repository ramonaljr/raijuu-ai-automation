'use client';

import { useState, useSyncExternalStore } from 'react';
import { Layers } from 'lucide-react';
import {
  BUILD_PACKAGES,
  DEMO_CATEGORIES,
  DEMO_TIERS,
  SAMPLE_WEBSITES,
  getDemoMotion,
  getDemoPreview,
  type DemoCategoryId,
  type DemoTier,
  type DemoTierId,
  type SampleWebsite,
} from '@/lib/site/demos';
import {
  PillSwitch,
  ShowcaseControls,
  ShowcaseGallery,
  type GalleryView,
  type ShowcaseCardData,
} from './ShowcaseGallery';
import { Btn, cn } from './ui';

const WIDE_QUERY = '(min-width: 768px)';
const subscribeWide = (cb: () => void) => {
  const m = window.matchMedia(WIDE_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

/**
 * A few hand-picked samples with no switches: a grid on wide screens, and one row to
 * swipe on phones, where stacked cards would push everything after them far down.
 */
export function DemoPicks({ ids }: { ids: readonly string[] }) {
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false,
  );
  const tiers = DEMO_TIERS.slice(0, 1);
  const samples = ids.flatMap((id) => SAMPLE_WEBSITES.find((site) => site.id === id) ?? []);

  return (
    <ShowcaseGallery
      cards={samples.map((demo, i) => ({
        ...toCard(demo, tiers, tiers[0], false),
        number: String(i + 1).padStart(2, '0'),
        links: [{ href: demo.slug, label: 'Open sample', active: true }],
      }))}
      view={wide ? 'grid' : 'rail'}
      filterKey="picks"
      label="Sample websites"
      noun="sample website"
    />
  );
}

function getCategoryCount(category: DemoCategoryId): string {
  const count =
    category === 'all'
      ? SAMPLE_WEBSITES.length
      : SAMPLE_WEBSITES.filter((site) => site.category === category).length;
  return String(count).padStart(2, '0');
}

function toCard(
  demo: SampleWebsite,
  tiers: readonly DemoTier[],
  activeTier: DemoTier,
  featured: boolean,
): ShowcaseCardData {
  const href = `${demo.slug}${activeTier.suffix}`;

  return {
    id: demo.id,
    path: href,
    href,
    // The demos are separate apps behind rewrites, so they need a full page load.
    newTab: true,
    accentHex: demo.accentHex,
    image: getDemoPreview(demo, activeTier),
    motion: getDemoMotion(demo, activeTier),
    launch: {
      href,
      label: `Launch ${activeTier.shortLabel}`,
      ariaLabel: `Launch ${demo.brand} ${activeTier.label} in a new tab`,
    },
    eyebrow: demo.industry,
    number: demo.number,
    title: demo.brand,
    badge: featured ? 'Featured Build' : undefined,
    summary: demo.summary,
    tags: demo.highlights,
    action: { href, label: `Open ${activeTier.label}` },
    links: tiers.map((tier) => ({
      href: `${demo.slug}${tier.suffix}`,
      label: tier.shortLabel,
      active: tier.id === activeTier.id,
    })),
  };
}

/**
 * The live demos. `home` is the plain gallery, `full` adds the industry filter,
 * and `service` drops the package strip. `tierIds` limits it to what a page sells.
 */
export function DemoShowcase({
  variant = 'home',
  tierIds,
}: {
  variant?: 'home' | 'full' | 'service';
  tierIds?: readonly DemoTierId[];
}) {
  const tiers = tierIds ? DEMO_TIERS.filter((tier) => tierIds.includes(tier.id)) : DEMO_TIERS;
  const [activeTierId, setActiveTierId] = useState<DemoTierId>(tiers[0].id);
  const [activeCategory, setActiveCategory] = useState<DemoCategoryId>('all');
  const [view, setView] = useState<GalleryView>('grid');

  const activeTier = tiers.find((tier) => tier.id === activeTierId) ?? tiers[0];
  const visibleDemos =
    variant === 'full' && activeCategory !== 'all'
      ? SAMPLE_WEBSITES.filter((site) => site.category === activeCategory)
      : SAMPLE_WEBSITES;

  const isAllShown = activeCategory === 'all';

  return (
    <div className="mt-10">
      <ShowcaseControls
        icon={Layers}
        eyebrow="Switch live tier preview"
        description={activeTier.description}
        view={view}
        onViewChange={setView}
        footer={
          variant === 'full' ? (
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
          ) : null
        }
      >
        <PillSwitch label="Sample website tier" options={tiers} value={activeTier.id} onChange={setActiveTierId} />
      </ShowcaseControls>

      <ShowcaseGallery
        cards={visibleDemos.map((demo, i) => toCard(demo, tiers, activeTier, isAllShown && i === 0))}
        view={view}
        filterKey={activeCategory}
        lead={isAllShown}
        label="Sample websites"
        noun="sample website"
      />

      {/* 4-column modular build package strip */}
      {variant !== 'service' ? (
        <div data-reveal="" className="mt-12 rounded-2xl border border-fg/14 bg-panel p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-fg/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-label inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-dim">
                <span
                  aria-hidden
                  className="size-1.5 shrink-0 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.65)]"
                />
                Three packages
              </p>
              <h3 className="font-display mt-2.5 text-[clamp(1.35rem,2.2vw,1.85rem)] font-semibold tracking-[-0.03em] text-fg">
                Start with the site. Add the CRM and automation when ready.
              </h3>
            </div>
            <Btn href="/book" variant="volt">
              Book a build like these
            </Btn>
          </div>

          <div data-reveal="stagger" className="mt-6 grid gap-4 md:grid-cols-3">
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
