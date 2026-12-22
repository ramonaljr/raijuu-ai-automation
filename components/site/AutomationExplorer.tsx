'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PLATFORMS, SHOWCASE_BUILDS, type Platform } from '@/lib/site/automations';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { BuildMedia } from './BuildMedia';
import { SolutionList } from './SolutionList';
import { StageMap, ToolLogo } from './StageMap';
import { Btn, cn } from './ui';
import { WorkflowCanvas } from './WorkflowCanvas';

const buildsOn = (platform: Platform) => SHOWCASE_BUILDS.filter((b) => b.platform === platform);

const focusCls = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const mediaSizes = '(min-width: 1280px) 750px, (min-width: 1024px) 60vw, 100vw';

/** Pick a platform, then a build, to see the problems it solves, how, and the real workflow behind it. */
export function AutomationExplorer() {
  const uid = useId();
  const reduced = useHydratedReducedMotion();
  const [slug, setSlug] = useState(SHOWCASE_BUILDS[0].slug);

  const build = SHOWCASE_BUILDS.find((b) => b.slug === slug) ?? SHOWCASE_BUILDS[0];
  const platform = PLATFORMS.find((p) => p.name === build.platform) ?? PLATFORMS[0];
  const builds = buildsOn(platform.name);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a platform">
        {PLATFORMS.map((p) => {
          const active = p.name === platform.name;
          const list = buildsOn(p.name);
          return (
            <button
              key={p.name}
              type="button"
              aria-pressed={active}
              onClick={() => setSlug(list[0].slug)}
              className={cn(
                'relative inline-flex h-12 cursor-pointer items-center rounded-full border px-4 text-[15px] font-semibold transition-colors sm:px-5',
                focusCls,
                active ? 'border-[#FFD60A] text-[#0b0d10]' : 'border-fg/18 text-fg hover:border-fg/45',
              )}
            >
              {active ? (
                <motion.span
                  layoutId={`platform-${uid}`}
                  transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                  className="absolute inset-0 rounded-full bg-[#FFD60A]"
                />
              ) : null}
              <span className="relative flex items-center gap-2.5">
                <ToolLogo name={p.name} className="size-[18px]" />
                {p.name}
                <span className="font-normal opacity-70">{list.length}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="min-w-0">
          <p className="text-[15px] leading-relaxed text-dim">{platform.blurb}</p>

          <ul
            aria-label={`${platform.name} builds`}
            className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 py-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-fg/14 lg:p-0"
          >
            {builds.map((b) => {
              const active = b.slug === build.slug;
              return (
                <li key={b.slug} className="shrink-0 lg:border-b lg:border-fg/12">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSlug(b.slug)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-4 whitespace-nowrap rounded-full border px-4 py-2.5 text-left text-[14.5px] transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-2',
                      focusCls,
                      active
                        ? 'border-fg bg-fg font-semibold text-canvas lg:bg-transparent lg:text-fg'
                        : 'border-fg/18 text-dim hover:text-fg',
                    )}
                  >
                    {b.automation.job}
                    <span
                      aria-hidden
                      className={cn('hidden size-2 rounded-full bg-[#FFD60A]', active && 'lg:block')}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-[14px] text-dim">
            {build.industry}, {build.automation.size}
          </p>
          <h3 className="font-display mt-2 max-w-3xl text-[clamp(1.3rem,2vw,1.65rem)] font-semibold leading-snug tracking-[-0.02em] text-fg">
            {build.solution.situation}
          </h3>
          <SolutionList fixes={build.solution.fixes} className="mt-6" />
        </div>
      </div>

      <div className="mt-10 grid items-center gap-x-12 gap-y-8 lg:mt-14 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <BuildMedia
          build={build}
          sizes={mediaSizes}
          workflow={<WorkflowCanvas build={build} sizes={mediaSizes} className="aspect-video" />}
        />
        <div>
          <p className="text-[14px] text-dim">With it running</p>
          <p className="font-display mt-2 text-[clamp(1.2rem,1.7vw,1.4rem)] font-semibold leading-snug tracking-[-0.015em] text-fg">
            {build.solution.result}
          </p>
          {build.failsafe ? (
            <p className="mt-5 flex gap-3 border-t border-fg/14 pt-5 text-[14.5px] leading-relaxed text-dim">
              <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>
                <strong className="font-semibold text-fg">{build.failsafe.headline}.</strong> {build.failsafe.desc}
              </span>
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Btn href={`/work/${build.slug}#demo`} variant="dark">
              Run the demo
            </Btn>
            <Link
              href={`/work/${build.slug}`}
              className={cn(
                'text-[14px] font-medium text-fg underline decoration-[#FFD60A] decoration-2 underline-offset-4 hover:text-accent',
                focusCls,
              )}
            >
              Open this build
            </Link>
            {build.repoUrl ? (
              <a
                href={build.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-1.5 text-[14px] font-medium text-fg underline decoration-[#FFD60A] decoration-2 underline-offset-4 hover:text-accent',
                  focusCls,
                )}
              >
                View the code
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <StageMap key={build.slug} stages={build.automation.stages} compact className="mt-10 lg:mt-12" />

      <p className="mt-8 text-[14px] text-dim">
        All {SHOWCASE_BUILDS.length} are working builds made for sample businesses.{' '}
        <Link href="/work" className={cn('font-medium text-fg underline underline-offset-4 hover:text-accent', focusCls)}>
          See all work
        </Link>
      </p>
    </div>
  );
}
