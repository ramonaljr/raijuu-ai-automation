'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { AutomationBuild } from '@/lib/site/automations';
import { RUN_LOGS, runDate } from '@/lib/site/run-logs';
import { isToolName } from '@/lib/site/tool-icons';
import { handleSpotlightMove } from './ShowcaseGallery';
import { ToolLogo } from './StageMap';
import { cn } from './ui';
import { WorkflowMap } from './WorkflowMap';

/** What one run does. Shows the times where a real test run was recorded. */
function RunLog({ slug }: { slug: string }) {
  const log = RUN_LOGS[slug];
  if (!log) return null;

  return (
    <div data-card="run" className="mt-5 border-t border-fg/14 pt-3.5">
      <p className="font-label flex justify-between gap-3 text-[11px] uppercase tracking-[0.08em] text-dim">
        {log.ranOn ? (
          <>
            <span>
              Test run · {runDate(log.ranOn)}
              {log.scope ? ` · ${log.scope}` : null}
            </span>
            <span className="shrink-0 text-accent">{log.total?.toFixed(1)} s</span>
          </>
        ) : (
          <span>How a run goes</span>
        )}
      </p>
      <ol className="mt-2.5 space-y-1.5">
        {log.steps.map((step) => (
          <li key={step.label} className="flex items-baseline gap-3 text-[14px] leading-snug text-fg/85">
            {step.t === undefined ? (
              <span aria-hidden className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-fg/35" />
            ) : (
              <span className="font-label w-12 shrink-0 text-right text-[12px] tabular-nums text-dim">
                {step.t.toFixed(1)} s
              </span>
            )}
            {step.label}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The platform and up to two tools, as long as their names fit on one line beside the link. */
function cardTools({ platform, integrations }: AutomationBuild) {
  const [first, second] = integrations.filter((tool) => tool !== platform);
  const names = [platform, first, second].filter(Boolean);
  return names.join('').length > 20 ? names.slice(0, 2) : names;
}

/** One automation build, led by its key number. The whole card opens its case study. */
export function AutomationCard({ build, inRail }: { build: AutomationBuild; inRail: boolean }) {
  const [replays, setReplays] = useState(0);
  const tools = cardTools(build);

  return (
    <article
      onPointerMove={handleSpotlightMove}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setReplays((n) => n + 1);
      }}
      className={cn(
        'spotlight-card group/card flex flex-col rounded-2xl border border-fg/14 bg-panel p-5 transition-colors duration-300 hover:border-fg/35 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent',
        inRail && 'w-[min(86vw,420px)] shrink-0 snap-start',
      )}
    >
      <p className="text-[13.5px] text-dim">
        <span className="font-medium text-accent">{build.industry}</span> · Sample client
      </p>

      <div data-card="metric" className="mt-3">
        <p className="font-display text-[46px] font-medium leading-none tracking-[-0.04em] text-accent">
          {build.metric}
        </p>
        <p className="mt-2 text-[15px] text-fg">
          {build.metricLabel} <span className="text-[13.5px] text-dim">· by design</span>
        </p>
      </div>

      <div data-card="map" className="relative mt-4 overflow-hidden rounded-xl border border-fg/10 bg-[#f5f5f8]">
        <WorkflowMap slug={build.slug} run={replays} />
        <p className="font-label flex items-center gap-1.5 border-t border-[#0b0d10]/8 px-3 py-2 text-[11px] uppercase tracking-[0.08em] text-[#3d423d]">
          <Check aria-hidden className="size-3.5 text-[#15803d]" strokeWidth={2.5} />
          {build.automation.size} mapped
        </p>
      </div>

      <h3 className="font-display mt-5 min-h-[2lh] text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-fg">
        <Link href={`/work/${build.slug}`} className="outline-none after:absolute after:inset-0 after:z-10">
          {build.title}
        </Link>
      </h3>
      <p data-card="summary" className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-dim">{build.summary}</p>

      <RunLog slug={build.slug} />

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5 border-t border-fg/14 pt-4 text-[12.5px]">
          <ul className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-dim">
            {tools.map((tool) => (
              <li key={tool} className="inline-flex items-center gap-1">
                {isToolName(tool) ? <ToolLogo name={tool} className="size-3.5" /> : null}
                {tool}
              </li>
            ))}
          </ul>
          <span aria-hidden className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-fg">
            Open case study
            <ArrowRight className="size-3.5 transition-transform group-hover/card:translate-x-1 motion-reduce:transition-none" />
          </span>
        </div>
      </div>
    </article>
  );
}
