'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useInView } from 'framer-motion';
import { Check, Pause, Play, RotateCcw, X } from 'lucide-react';
import type { AutomationBuild, StepIcon } from '@/lib/site/automations';
import { useHydratedReducedMotion } from '@/lib/site/motion';
import { StepMark } from './StageMap';
import { cn } from './ui';

/** The three scenes, and how long each one stays up. */
const SCENES = [
  { label: 'Problem', seconds: 6 },
  { label: 'Solution', seconds: 7 },
  { label: 'Outcome', seconds: 5 },
] as const;

const LAST = SCENES.length - 1;

/** `held` is a scene the visitor picked, or the last one once the run is over. */
type Mode = 'playing' | 'paused' | 'held';

const focusCls = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent';

const at = (seconds: number) => ({ '--at': `${seconds}s` }) as CSSProperties;

/** Every scene stays mounted in the same cell, so the frame never changes height. */
function Scene({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      data-on={on}
      className={cn(
        'explain-scene col-start-1 row-start-1 flex min-w-0 flex-col p-5 @xl:justify-center @xl:p-9',
        on ? 'visible opacity-100' : 'invisible opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="font-display text-[17px] font-semibold leading-snug tracking-[-0.015em] text-fg @xl:max-w-[30ch] @xl:text-[25px]">
      {children}
    </p>
  );
}

function ProblemScene({ build, on }: { build: AutomationBuild; on: boolean }) {
  return (
    <Scene on={on}>
      <Lead>{build.solution.situation}</Lead>
      <ul className="mt-4 grid gap-x-4 gap-y-2.5 @xl:mt-7 @xl:grid-cols-2 @xl:gap-y-3.5">
        {build.solution.fixes.map((fix, i) => (
          <li
            key={fix.name}
            style={at(1 + i * 0.6)}
            className="explain-in flex gap-2 text-[14px] leading-snug text-dim @xl:text-[15.5px]"
          >
            <X aria-hidden className="mt-[2px] size-3.5 shrink-0 text-danger @xl:size-4" strokeWidth={2.75} />
            {fix.name}
          </li>
        ))}
      </ul>
    </Scene>
  );
}

/** One of each icon in a stage, in the order the stage uses them. */
const stageIcons = (steps: readonly (readonly [StepIcon, string])[]) =>
  [...new Set(steps.map(([icon]) => icon))].slice(0, 4);

function SolutionScene({ build, on }: { build: AutomationBuild; on: boolean }) {
  const { stages } = build.automation;
  const beat = 4 / stages.length;

  return (
    <Scene on={on}>
      <Lead>{build.solution.approach}</Lead>
      <ol
        className="relative mt-4 flex flex-col gap-1.5 @xl:mt-6 @xl:gap-3"
        style={{ '--run': `${beat * (stages.length - 1)}s` } as CSSProperties}
      >
        <li aria-hidden className="absolute inset-y-3 left-3 w-px -translate-x-1/2 bg-fg/14 @xl:inset-y-4 @xl:left-4">
          <span className="explain-line absolute inset-0 -inset-x-px bg-[#FFD60A]" />
        </li>
        {stages.map((stage, i) => (
          <li
            key={stage.title}
            style={at(0.5 + i * beat)}
            className="explain-in relative flex items-center gap-3 @xl:gap-4"
          >
            <span className="font-label grid size-6 shrink-0 place-items-center rounded-full bg-[#FFD60A] text-[11px] font-semibold text-[#0b0d10] @xl:size-8 @xl:text-[13px]">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 text-[13.5px] font-medium leading-tight text-fg @xl:text-[16.5px]">
              {stage.title}
            </span>
            <span aria-hidden className="flex shrink-0 items-center gap-1.5 @xl:gap-2.5">
              {stageIcons(stage.steps).map((icon) => (
                <StepMark key={icon} icon={icon} className="size-3.5 @xl:size-5" />
              ))}
            </span>
          </li>
        ))}
      </ol>
    </Scene>
  );
}

function OutcomeScene({ build, on }: { build: AutomationBuild; on: boolean }) {
  return (
    <Scene on={on}>
      <p
        style={at(0.1)}
        className="explain-in font-display text-[46px] font-semibold leading-none tracking-[-0.045em] text-fg @xl:text-[92px]"
      >
        {build.metric}
      </p>
      <p style={at(0.35)} className="explain-in mt-1.5 text-[14px] font-medium text-accent @xl:mt-3 @xl:text-[18px]">
        {build.metricLabel}
      </p>
      <p
        style={at(0.9)}
        className="explain-in mt-4 flex gap-2.5 text-[14px] leading-snug text-fg @xl:mt-7 @xl:max-w-[46ch] @xl:text-[18px]"
      >
        <span
          aria-hidden
          className="grid size-5 shrink-0 place-items-center rounded-full bg-[#FFD60A] text-[#0b0d10] @xl:mt-0.5"
        >
          <Check className="size-3" strokeWidth={3} />
        </span>
        {build.solution.result}
      </p>
    </Scene>
  );
}

/**
 * A build told in three scenes: the problem, the solution, the outcome.
 * It plays once when it comes into view, then rests on the outcome. Picking a
 * scene stops it there. With reduced motion nothing plays and the scenes are picked by hand.
 */
export function WorkflowExplainer({ build, className }: { build: AutomationBuild; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.6 });
  const reduced = useHydratedReducedMotion();
  const [scene, setScene] = useState(0);
  const [mode, setMode] = useState<Mode>('playing');

  const { job } = build.automation;
  const timed = mode !== 'held' && !reduced;
  const frozen = mode === 'paused' || (mode === 'playing' && !inView);
  const over = mode === 'held' && scene === LAST;

  const pick = (index: number) => {
    setScene(index);
    setMode('held');
  };

  // The active scene's progress bar is the clock.
  const next = () => (scene === LAST ? setMode('held') : setScene(scene + 1));

  const toggle = () => {
    if (over) setScene(0);
    setMode(mode === 'playing' ? 'paused' : 'playing');
  };

  const control = mode === 'playing' ? 'Pause' : over ? 'Replay' : 'Play';
  const ControlIcon = mode === 'playing' ? Pause : over ? RotateCcw : Play;

  return (
    <div
      ref={root}
      role="group"
      aria-label={`${job}: problem, solution and outcome`}
      data-frozen={frozen}
      className={cn('explain @container flex flex-col bg-raised', className)}
    >
      <div className="grid min-h-[272px] grow grid-cols-1 @xl:min-h-[408px]">
        <ProblemScene build={build} on={scene === 0} />
        <SolutionScene build={build} on={scene === 1} />
        <OutcomeScene build={build} on={scene === 2} />
      </div>

      <div className="flex border-y border-fg/14">
        {SCENES.map(({ label, seconds }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === scene}
            onClick={() => pick(i)}
            className={cn(
              'relative h-11 flex-1 cursor-pointer text-[13px] font-medium transition-colors @xl:text-[14.5px]',
              focusCls,
              i === scene ? 'text-fg' : 'text-dim hover:text-fg',
            )}
          >
            {label}
            {i === scene ? (
              <span
                aria-hidden
                onAnimationEnd={next}
                style={{ '--dur': `${seconds}s` } as CSSProperties}
                className={cn('absolute inset-x-0 -bottom-px h-[3px] bg-[#FFD60A]', timed && 'timer-fill')}
              />
            ) : null}
          </button>
        ))}
        {reduced ? null : (
          <button
            type="button"
            onClick={toggle}
            aria-label={`${control} the ${job} explainer`}
            className={cn(
              'grid h-11 w-11 shrink-0 cursor-pointer place-items-center border-l border-fg/14 text-dim transition-colors hover:text-fg',
              focusCls,
            )}
          >
            <ControlIcon aria-hidden className="size-3.5" strokeWidth={2.25} />
          </button>
        )}
      </div>
    </div>
  );
}
