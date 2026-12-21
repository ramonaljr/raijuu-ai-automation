'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView } from 'framer-motion';
import { PHOTOS, STACK_NODES, type StackNode } from '@/lib/site/content';
import { SectionEdge } from './SectionEdge';
import { Btn, Container, Heading, Label, cn } from './ui';

type MeasuredPath = {
  id: string;
  d: string;
  side: 'left' | 'right';
};

const CYCLE_MS = 3800;

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const useHydratedReducedMotion = () =>
  useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);

function computeBezier(
  sx: number,
  sy: number,
  ex: number,
  ey: number,
): string {
  const dx = ex - sx;
  const cx1 = sx + dx * 0.48;
  const cy1 = sy;
  const cx2 = ex - dx * 0.48;
  const cy2 = ey;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

function StackCard({
  node,
  active,
  dimmed,
  locked,
  onEnter,
  onLeave,
  onToggleLock,
  portRef,
}: {
  node: StackNode;
  active: boolean;
  dimmed: boolean;
  locked: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onToggleLock: () => void;
  portRef: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={locked}
      onClick={onToggleLock}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className={cn(
        'group relative w-full cursor-pointer rounded-xl border p-5 text-left transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
        active
          ? '-translate-y-1.5 border-volt bg-[#13161b]/95 shadow-[0_0_0_1px_rgba(255,214,10,0.35),0_24px_48px_-16px_rgba(0,0,0,0.75)]'
          : dimmed
            ? 'border-[#f2f3ee]/10 bg-[#13161b]/70 opacity-75 brightness-90'
            : 'border-[#f2f3ee]/14 bg-[#13161b]/82 hover:border-[#f2f3ee]/32',
      )}
    >
      {/* Port dot connecting to center hub (desktop lg+) */}
      <span
        ref={portRef}
        aria-hidden
        className={cn(
          'pointer-events-none absolute top-1/2 hidden size-2.5 -translate-y-1/2 rounded-full border transition-all duration-300 lg:block',
          node.side === 'left' ? '-right-[5px]' : '-left-[5px]',
          active
            ? 'border-volt bg-volt shadow-[0_0_0_5px_rgba(255,214,10,0.22),0_0_14px_rgba(255,214,10,0.75)]'
            : 'border-[#f2f3ee]/35 bg-[#0b0d10]',
        )}
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            'font-label rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-300',
            active
              ? 'border-volt bg-volt text-[#0b0d10]'
              : 'border-[#f2f3ee]/16 bg-[#0b0d10]/65 text-[#9ea39e]',
          )}
        >
          {node.category}
        </span>
        <span
          className={cn(
            'font-label text-[11px] uppercase tracking-[0.1em] transition-colors',
            active ? 'text-volt' : 'text-[#9ea39e]',
          )}
        >
          {node.num}
        </span>
      </div>

      <h3 className="font-display mt-3.5 text-[19px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#f2f3ee]">
        {node.title}
      </h3>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#9ea39e]">
        {node.description}
      </p>

      <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#f2f3ee]/10 pt-3">
        <div className="min-w-0">
          <p className="font-label text-[9.5px] uppercase tracking-[0.12em] text-[#9ea39e]/75">
            Connects to
          </p>
          <p className="mt-0.5 truncate font-label text-[10.5px] tracking-[0.04em] text-[#f2f3ee]/85">
            {node.connectsTo}
          </p>
        </div>
        <span className={cn('shrink-0 font-label text-[10px] uppercase tracking-[0.1em] text-[#9ea39e]', active && 'text-volt')}>
          {node.workflowsCount} flows
        </span>
      </div>
    </button>
  );
}

/**
 * Runbook Hub-and-Spoke Stack Map.
 * Dynamically measures card port dots and center hub anchors via ResizeObserver
 * so cubic bezier SVG connectors stay pixel-aligned at every desktop viewport width.
 */
export function StackMap({ showCta = true }: { showCta?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const portRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const reduced = useHydratedReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lockedId, setLockedId] = useState<string | null>(null);
  const [cycleIdx, setCycleIdx] = useState(0);
  const [svgSize, setSvgSize] = useState<[number, number] | null>(null);
  const [paths, setPaths] = useState<MeasuredPath[]>([]);

  const leftNodes = STACK_NODES.filter((n) => n.side === 'left');
  const rightNodes = STACK_NODES.filter((n) => n.side === 'right');

  const isIdle = hoveredId === null && lockedId === null;
  const activeId = hoveredId ?? lockedId ?? STACK_NODES[cycleIdx]?.id ?? null;

  useEffect(() => {
    if (reduced || !isIdle) return;
    const t = window.setTimeout(() => {
      setCycleIdx((prev) => (prev + 1) % STACK_NODES.length);
    }, CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [reduced, isIdle, cycleIdx]);

  useEffect(() => {
    const grid = gridRef.current;
    const hub = hubRef.current;
    if (!grid || !hub) return;

    const measure = () => {
      const gridRect = grid.getBoundingClientRect();
      const hubRect = hub.getBoundingClientRect();
      setSvgSize([gridRect.width, gridRect.height]);

      const nextPaths: MeasuredPath[] = [];

      const connectSide = (nodes: StackNode[], side: 'left' | 'right') => {
        const count = nodes.length;
        nodes.forEach((node, idx) => {
          const port = portRefs.current[node.id];
          if (!port) return;
          const pRect = port.getBoundingClientRect();
          const sx = pRect.left + pRect.width / 2 - gridRect.left;
          const sy = pRect.top + pRect.height / 2 - gridRect.top;

          const anchorRatio = count === 1 ? 0.5 : 0.24 + (idx / (count - 1)) * 0.52;
          const ex =
            side === 'left'
              ? hubRect.left - gridRect.left
              : hubRect.right - gridRect.left;
          const ey = hubRect.top - gridRect.top + hubRect.height * anchorRatio;

          nextPaths.push({
            id: node.id,
            d: computeBezier(sx, sy, ex, ey),
            side,
          });
        });
      };

      connectSide(leftNodes, 'left');
      connectSide(rightNodes, 'right');
      setPaths(nextPaths);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    ro.observe(hub);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleLock = (id: string) => {
    setLockedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative bg-[#0b0d10]">
      {showCta ? <SectionEdge variant="wedge" from="night" to="night" /> : null}

      <section
        ref={sectionRef}
        className="on-dark relative isolate overflow-hidden bg-[#0b0d10] py-24 lg:py-32"
        aria-labelledby="stack-map-h"
      >
        {/* Dimmed dusk background photo with center-out clip-path reveal + radial dark scrim */}
        <motion.div
          aria-hidden
          initial={
            reduced
              ? { opacity: 0.22 }
              : { clipPath: 'inset(0% 50% 0% 50%)', opacity: 0.28, scale: 1.04 }
          }
          animate={
            inView || reduced
              ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.22, scale: 1 }
              : undefined
          }
          transition={{ duration: reduced ? 0 : 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 -z-20"
        >
          <Image
            src={PHOTOS.hero.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(11,13,16,0.55)_0%,rgba(11,13,16,0.9)_65%,#0b0d10_100%)]"
        />

        <Container>
          <div className="grid items-end gap-8 pb-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Label dark>Your stack</Label>
              <Heading id="stack-map-h" dark lines={['Your stack,', 'wired.']} className="mt-5" />
            </div>
            <p className="max-w-md text-[16.5px] leading-relaxed text-[#9ea39e]">
              One automation layer connecting your website, ad funnels, CRM, inbox, and reporting so nothing sits in a silo or waits on a manual copy-paste.
            </p>
          </div>

          {/* Hub-and-Spoke Grid */}
          <div
            ref={gridRef}
            className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(230px,0.72fr)_minmax(0,1fr)] lg:items-center lg:gap-10 xl:gap-14"
          >
            {/* Dynamic SVG bezier connectors (desktop lg+) */}
            {svgSize && paths.length > 0 ? (
              <svg
                aria-hidden
                viewBox={`0 0 ${svgSize[0]} ${svgSize[1]}`}
                className="pointer-events-none absolute inset-0 hidden size-full lg:block"
              >
                {paths.map((p, idx) => {
                  const isActive = activeId === p.id;
                  const pathOpacity = activeId === null ? 1 : isActive ? 1 : 0.2;
                  return (
                    <g
                      key={p.id}
                      style={{
                        opacity: pathOpacity,
                        transition: 'opacity 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      {/* 1. Subtle dashed base line */}
                      <path
                        d={p.d}
                        fill="none"
                        stroke="rgba(242,243,238,0.16)"
                        strokeWidth={1.25}
                        strokeDasharray="4 7"
                      />
                      {/* 2. Solid volt bezier curve with staggered draw-in */}
                      <motion.path
                        d={p.d}
                        fill="none"
                        stroke="#FFD60A"
                        strokeWidth={isActive ? 2.2 : 1.4}
                        strokeLinecap="round"
                        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={inView || reduced ? { pathLength: 1 } : { pathLength: 0 }}
                        transition={
                          reduced
                            ? { duration: 0 }
                            : {
                                duration: 0.9,
                                delay: idx * 0.1,
                                ease: [0.16, 1, 0.3, 1],
                              }
                        }
                      />
                      {/* 3. Glowing volt pulse orb traveling smoothly along the curve */}
                      {!reduced ? (
                        <circle
                          r={isActive ? 4 : 3}
                          fill="#FFD60A"
                          className="drop-shadow-[0_0_6px_rgba(255,214,10,0.9)]"
                        >
                          <animateMotion
                            dur={isActive ? '1.8s' : '4.2s'}
                            begin={`${idx * 0.4}s`}
                            repeatCount="indefinite"
                            path={p.d}
                          />
                        </circle>
                      ) : null}
                    </g>
                  );
                })}
              </svg>
            ) : null}

            {/* Left Column (01, 03, 05) */}
            <div className="relative z-10 order-2 grid gap-4 md:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-5">
              {leftNodes.map((node) => {
                const active = activeId === node.id;
                return (
                  <StackCard
                    key={node.id}
                    node={node}
                    active={active}
                    dimmed={activeId !== null && !active}
                    locked={lockedId === node.id}
                    onEnter={() => setHoveredId(node.id)}
                    onLeave={() => setHoveredId(null)}
                    onToggleLock={() => toggleLock(node.id)}
                    portRef={(el) => {
                      portRefs.current[node.id] = el;
                    }}
                  />
                );
              })}
            </div>

            {/* Center Hub Card */}
            <div className="relative z-20 order-1 flex justify-center lg:order-2">
              <div
                ref={hubRef}
                className="relative flex w-full max-w-[300px] flex-col items-center rounded-xl border border-volt/60 bg-[#13161b]/90 px-6 py-7 text-center shadow-[0_0_0_6px_rgba(255,214,10,0.08),0_30px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md"
              >
                <span aria-hidden className="relative flex size-3.5 items-center justify-center">
                  {!reduced ? (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt/60 motion-reduce:hidden" />
                  ) : null}
                  <span className="relative inline-flex size-3.5 rounded-full bg-volt shadow-[0_0_18px_rgba(255,214,10,0.8)]" />
                </span>

                <p className="font-display mt-5 text-[28px] font-semibold leading-none tracking-[-0.04em] text-[#f2f3ee]">
                  Raijuu AI
                </p>
                <p className="font-label mt-3 max-w-[200px] text-[10.5px] font-medium uppercase leading-relaxed tracking-[0.14em] text-volt">
                  Runs the systems between them
                </p>
              </div>
            </div>

            {/* Right Column (02, 04, 06) */}
            <div className="relative z-10 order-3 grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
              {rightNodes.map((node) => {
                const active = activeId === node.id;
                return (
                  <StackCard
                    key={node.id}
                    node={node}
                    active={active}
                    dimmed={activeId !== null && !active}
                    locked={lockedId === node.id}
                    onEnter={() => setHoveredId(node.id)}
                    onLeave={() => setHoveredId(null)}
                    onToggleLock={() => toggleLock(node.id)}
                    portRef={(el) => {
                      portRefs.current[node.id] = el;
                    }}
                  />
                );
              })}
            </div>
          </div>

          {showCta ? (
            <div className="mt-12 flex justify-center">
              <Btn href="/tools" variant="ghost">
                Explore all tools
              </Btn>
            </div>
          ) : null}
        </Container>
      </section>
    </div>
  );
}
