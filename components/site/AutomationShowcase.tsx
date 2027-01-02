'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { Workflow } from 'lucide-react';
import { PLATFORMS, SHOWCASE_BUILDS, type Platform } from '@/lib/site/automations';
import { AutomationCard } from './AutomationCard';
import { GalleryFrame, PillSwitch, ShowcaseControls, type GalleryView } from './ShowcaseGallery';
import { ToolLogo } from './StageMap';

type PlatformFilter = Platform | 'all';

const buildsOn = (platform: Platform) => SHOWCASE_BUILDS.filter((b) => b.platform === platform);

const FILTERS: readonly { id: PlatformFilter; label: string; icon?: ReactNode }[] = [
  { id: 'all', label: `All ${SHOWCASE_BUILDS.length}` },
  ...PLATFORMS.map((p) => ({
    id: p.name,
    label: `${p.name} ${buildsOn(p.name).length}`,
    icon: <ToolLogo name={p.name} className="size-3.5" />,
  })),
];

/**
 * The n8n, Make and Zapier builds. Each card opens its case study. With `slideOnScroll`
 * the page holds still while the row slides through every card, which adds page length.
 */
export function AutomationShowcase({ slideOnScroll = true }: { slideOnScroll?: boolean }) {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [view, setView] = useState<GalleryView>('rail');

  const platform = PLATFORMS.find((p) => p.name === filter);
  const builds = platform ? buildsOn(platform.name) : SHOWCASE_BUILDS;

  return (
    <div className="mt-10">
      <ShowcaseControls
        icon={Workflow}
        eyebrow="Choose a platform"
        description={
          platform?.blurb ?? 'Every build on all three platforms. Open one for the problem, solution, outcome, demo, and film.'
        }
        view={view}
        onViewChange={setView}
      >
        <PillSwitch label="Automation platform" options={FILTERS} value={filter} onChange={setFilter} />
      </ShowcaseControls>

      <GalleryFrame
        view={view}
        filterKey={filter}
        label="Automation builds"
        noun="automation build"
        count={builds.length}
        gridClassName="md:grid-cols-2 xl:grid-cols-3"
        slideOnScroll={slideOnScroll}
      >
        {builds.map((build) => (
          <AutomationCard key={build.slug} build={build} inRail={view === 'rail'} />
        ))}
      </GalleryFrame>

      <p className="mt-8 text-[14px] text-dim">
        All {SHOWCASE_BUILDS.length} are working builds made for sample businesses.{' '}
        <Link
          href="/work"
          className="font-medium text-fg underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          See all work
        </Link>
      </p>
    </div>
  );
}
