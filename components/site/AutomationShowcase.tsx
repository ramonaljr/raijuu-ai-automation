'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Workflow } from 'lucide-react';
import { PLATFORMS, SHOWCASE_BUILDS, type AutomationBuild, type Platform } from '@/lib/site/automations';
import { clockTime, getBuildMedia } from '@/lib/site/build-media';
import { TOOL_ICONS } from '@/lib/site/tool-icons';
import {
  PillSwitch,
  ShowcaseControls,
  ShowcaseGallery,
  type GalleryView,
  type ShowcaseCardData,
} from './ShowcaseGallery';
import { ToolLogo } from './StageMap';

type PlatformFilter = Platform | 'all';

const buildsOn = (platform: Platform) => SHOWCASE_BUILDS.filter((b) => b.platform === platform);

const FILTERS: readonly { id: PlatformFilter; label: string }[] = [
  { id: 'all', label: `All ${SHOWCASE_BUILDS.length}` },
  ...PLATFORMS.map((p) => ({ id: p.name, label: `${p.name} ${buildsOn(p.name).length}` })),
];

function toCard(build: AutomationBuild, featured: boolean): ShowcaseCardData {
  const path = `/work/${build.slug}`;
  const { job } = build.automation;
  const film = getBuildMedia(build.slug)?.film;

  return {
    id: build.slug,
    path,
    href: path,
    accentHex: TOOL_ICONS[build.platform].color,
    image: film
      ? { src: film.poster, alt: `Opening frame of the ${job} explainer film` }
      : { src: build.photo.src, alt: build.photo.alt },
    widescreen: Boolean(film),
    launch: film
      ? {
          href: `${path}#film`,
          label: `Watch film ${clockTime(film.seconds)}`,
          ariaLabel: `Watch the ${job} explainer film, ${clockTime(film.seconds)}`,
        }
      : { href: path, label: 'Open build', ariaLabel: `Open the ${job} build` },
    mark: <ToolLogo name={build.platform} className="size-3.5" />,
    eyebrow: `${build.platform}, ${build.industry}`,
    number: String(SHOWCASE_BUILDS.indexOf(build) + 1).padStart(2, '0'),
    title: job,
    badge: featured ? 'Featured Build' : undefined,
    summary: build.summary,
    tags: build.integrations.filter((tool) => tool !== build.platform).slice(0, 3),
    action: { href: `${path}#demo`, label: 'Run the demo' },
    links: [
      { href: `${path}#demo`, label: 'Demo', active: true },
      ...(film ? [{ href: `${path}#film`, label: 'Film' }] : []),
      // Nothing below the demo is linked: it grows as it loads and would push the target away.
      { href: `${path}#solves`, label: 'Fixes' },
      ...(build.repoUrl ? [{ href: build.repoUrl, label: 'Code', newTab: true }] : []),
    ],
  };
}

/** The n8n, Make and Zapier builds, in the same gallery as the sample websites. */
export function AutomationShowcase() {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [view, setView] = useState<GalleryView>('grid');

  const platform = PLATFORMS.find((p) => p.name === filter);
  const builds = platform ? buildsOn(platform.name) : SHOWCASE_BUILDS;

  return (
    <div className="mt-10">
      <ShowcaseControls
        icon={Workflow}
        eyebrow="Choose a platform"
        description={
          platform?.blurb ?? 'Every build on all three platforms. Each one has a short film and a demo you can run.'
        }
        view={view}
        onViewChange={setView}
      >
        <PillSwitch label="Automation platform" options={FILTERS} value={filter} onChange={setFilter} />
      </ShowcaseControls>

      <ShowcaseGallery
        cards={builds.map((build, i) => toCard(build, !platform && i === 0))}
        view={view}
        filterKey={filter}
        lead
        label="Automation builds"
        noun="automation build"
      />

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
