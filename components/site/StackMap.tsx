'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { PHOTOS, STACK_NODES, type StackNode } from '@/lib/site/content';
import { EASE_OUT, SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { SectionEdge } from './SectionEdge';
import { Btn, Container, Heading, Label, cn } from './ui';

type MeasuredPath = {
  id: string;
  d: string;
  side: 'left' | 'right';
};

const CYCLE_MS = 3800;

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
  delayIdx,
  inView,
  reduced,
  onEnter,
  onLeave,
  onToggleLock,
  portRef,
}: {
  node: StackNode;
  active: boolean;
  dimmed: boolean;
  locked: boolean;
  delayIdx: number;
  inView: boolean;
  reduced: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onToggleLock: () => void;
  portRef: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <motion.div
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={
        reduced
          ? { duration: 0 }
          : { ...SPRINGS.card, delay: 0.35 + delayIdx * 0.06 }
      }
    >
      <button
        type="button"
        aria-pressed={locked}
        onClick={onToggleLock}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        className={cn(
          'group relative w-full cursor-pointer rounded-xl border p-5 text-left transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          active
            ? '-translate-y-1.5 border-volt bg-panel/95 shadow-[0_0_0_1px_rgba(255,214,10,0.35),0_24px_48px_-16px_var(--shade)]'
            : dimmed
              ? 'border-fg/10 bg-panel/70 opacity-75 brightness-90'
              : 'border-fg/14 bg-panel/82 hover:border-fg/32',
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
              : 'border-fg/35 bg-canvas',
          )}
        />

        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              'font-label rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-300',
              active
                ? 'border-volt bg-volt text-[#0b0d10]'
                : 'border-fg/16 bg-canvas/65 text-dim',
            )}
          >
            {node.category}
          </span>
          <span
            className={cn(
              'font-label text-[11px] uppercase tracking-[0.1em] transition-colors',
              active ? 'text-accent' : 'text-dim',
            )}
          >
            {node.num}
          </span>
        </div>

        <h3 className="font-display mt-3.5 text-[19px] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
          {node.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-dim">
          {node.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-fg/10 pt-3 font-label text-[10px] uppercase tracking-[0.1em] text-dim">
          <span className="truncate">{node.connectsTo}</span>
          <span className={cn('shrink-0', active && 'text-accent')}>
            {node.workflowsCount} flows
          </span>
        </div>
      </button>
    </motion.div>
  );
}

/**
 * Runbook Hub-and-Spoke Stack Map (engineered peak).
 * Sequenced entrance choreography:
 *   1. Center Raijuu AI Hub powers on (scale 0.92 -> 1, opacity 0 -> 1)
 *   2. Six bezier volt conduits draw outward (delay 0.25 + idx * 0.08)
 *   3. Six cards rise in with spring stagger (delay 0.35 + idx * 0.06)
 * Includes scroll-linked backdrop parallax, live active-node telemetry readout
 * inside the center Hub, and a subtle return signal orb on hovered/locked conduits.
 */
export function StackMap({ showCta = true }: { showCta?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const portRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const reduced = useHydratedReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lockedId, setLockedId] = useState<string | null>(null);
  const [cycleIdx, setCycleIdx] = useState(0);
  const [svgSize, setSvgSize] = useState<[number, number] | null>(null);
  const [paths, setPaths] = useState<MeasuredPath[]>([]);

  const leftNodes = STACK_NODES.filter((n) => n.side === 'left');
  const rightNodes = STACK_NODES.filter((n) => n.side === 'right');

  const isIdle = hoveredId === null && lockedId === null;
  const activeId = hoveredId ?? lockedId ?? STACK_NODES[cycleIdx]?.id ?? null;
  const activeNode = STACK_NODES.find((n) => n.id === activeId) ?? STACK_NODES[0];
  const isUserEngaged = hoveredId !== null || lockedId !== null;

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
    <div className="relative bg-canvas">
      {showCta ? <SectionEdge variant="wedge" from="night" to="night" /> : null}

      <section
        ref={sectionRef}
        className="on-dark relative isolate overflow-hidden bg-canvas py-24 lg:py-32"
        aria-labelledby="stack-map-h"
      >
        {/* Dimmed dusk background photo with vertical scroll parallax + radial dark scrim */}
        <motion.div
          aria-hidden
          style={reduced ? undefined : { y: bgY, scale: 1.08 }}
          className="pointer-events-none absolute inset-0 -z-20 will-change-transform"
        >
          <motion.div
            initial={
              reduced
                ? { opacity: 0.22 }
                : { clipPath: 'inset(0% 50% 0% 50%)', opacity: 0.28 }
            }
            animate={
              inView || reduced
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.22 }
                : undefined
            }
            transition={{ duration: reduced ? 0 : 1.05, ease: EASE_OUT }}
            className="relative size-full"
          >
            <Image
              src={PHOTOS.hero.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-canvas)_55%,transparent)_0%,color-mix(in_srgb,var(--color-canvas)_90%,transparent)_65%,var(--color-canvas)_100%)]"
        />

        <Container>
          <div className="grid items-end gap-8 pb-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Label dark>Your stack</Label>
              <Heading id="stack-map-h" dark lines={['Your stack,', 'wired.']} tone="text" enter="focus" className="mt-5" />
            </div>
            <p className="max-w-md text-[16.5px] leading-relaxed text-dim">
              One automation layer connecting your website, ad funnels, CRM, inbox, and reporting so nothing sits in a silo or waits on a manual copy-paste.
            </p>
          </div>

          {/* Hub-and-Spoke Grid */}
          <div
            ref={gridRef}
            className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(250px,0.78fr)_minmax(0,1fr)] lg:items-center lg:gap-10 xl:gap-14"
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
                        stroke="color-mix(in srgb, var(--color-fg) 16%, transparent)"
                        strokeWidth={1.25}
                        strokeDasharray="4 7"
                      />
                      {/* 2. Solid volt bezier curve with sequenced outward draw-in */}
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
                                duration: 0.85,
                                delay: 0.25 + idx * 0.08,
                                ease: EASE_OUT,
                              }
                        }
                      />
                      {/* 3. Glowing volt forward pulse orb traveling smoothly along the curve */}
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
                      {/* 4. Subtle return signal orb when hovered or locked */}
                      {!reduced && isActive && isUserEngaged ? (
                        <circle
                          r={2.8}
                          fill="#f2f3ee"
                          className="drop-shadow-[0_0_6px_color-mix(in_srgb,var(--color-fg)_85%,transparent)]"
                        >
                          <animateMotion
                            dur="2.2s"
                            keyPoints="1;0"
                            keyTimes="0;1"
                            calcMode="linear"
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
              {leftNodes.map((node, idx) => {
                const active = activeId === node.id;
                return (
                  <StackCard
                    key={node.id}
                    node={node}
                    active={active}
                    dimmed={activeId !== null && !active}
                    locked={lockedId === node.id}
                    delayIdx={idx * 2}
                    inView={inView}
                    reduced={reduced}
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

            {/* Center Hub Card (powers on first!) */}
            <div className="relative z-20 order-1 flex justify-center lg:order-2">
              <motion.div
                ref={hubRef}
                initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                animate={inView || reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                transition={reduced ? { duration: 0 } : SPRINGS.cinematic}
                className="relative flex w-full max-w-[310px] flex-col items-center rounded-xl border border-volt/60 bg-panel/92 px-6 py-7 text-center shadow-[0_0_0_6px_rgba(255,214,10,0.08),0_30px_60px_-20px_var(--shade)] backdrop-blur-md"
              >
                <span aria-hidden className="relative flex size-3.5 items-center justify-center">
                  {!reduced ? (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt/60 motion-reduce:hidden" />
                  ) : null}
                  <span className="relative inline-flex size-3.5 rounded-full bg-volt shadow-[0_0_18px_rgba(255,214,10,0.8)]" />
                </span>

                <p className="font-display mt-5 text-[28px] font-semibold leading-none tracking-[-0.04em] text-fg">
                  Raijuu AI
                </p>
                <p className="font-label mt-3 max-w-[210px] text-[10.5px] font-medium uppercase leading-relaxed tracking-[0.14em] text-accent">
                  Runs the systems between them
                </p>

                {/* Live active-node telemetry readout */}
                <div className="mt-5 w-full overflow-hidden rounded-lg border border-fg/12 bg-canvas/75 px-3 py-2.5">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeNode.id}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
                      className="font-label truncate text-[9.5px] font-medium uppercase tracking-[0.1em] text-fg/85"
                    >
                      <span className="text-accent">ACTIVE</span> · {activeNode.title.toUpperCase()} · {activeNode.workflowsCount} FLOWS
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Right Column (02, 04, 06) */}
            <div className="relative z-10 order-3 grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
              {rightNodes.map((node, idx) => {
                const active = activeId === node.id;
                return (
                  <StackCard
                    key={node.id}
                    node={node}
                    active={active}
                    dimmed={activeId !== null && !active}
                    locked={lockedId === node.id}
                    delayIdx={idx * 2 + 1}
                    inView={inView}
                    reduced={reduced}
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
