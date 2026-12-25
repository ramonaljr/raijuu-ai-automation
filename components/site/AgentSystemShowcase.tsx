'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  CalendarCheck,
  ExternalLink,
  Kanban,
  LayoutDashboard,
  Loader2,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Monitor,
  PenLine,
  Play,
  Receipt,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { Reveal } from './Reveal';
import { Btn, Container, Heading, Label, cn } from './ui';

type ShowcaseTabId = 'overview' | 'swarms' | 'canvas' | 'kanban' | 'conversations' | 'analytics';

type ShowcaseTab = {
  id: ShowcaseTabId;
  label: string;
  shortLabel: string;
  hash: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
  icon: LucideIcon;
};

const DASHBOARD_ORIGIN = 'https://ramonvallejera.com';
const DASHBOARD_BASE_URL = `${DASHBOARD_ORIGIN}/agent-demo`;
const DANA_TASK_URL = `${DASHBOARD_BASE_URL}#task:sales-dana`;

const SHOWCASE_TABS: readonly ShowcaseTab[] = [
  {
    id: 'overview',
    label: 'Overview',
    shortLabel: 'Overview',
    hash: 'home',
    image: '/media/agent-dashboard/home.webp',
    alt: 'Brightfold Solar agent dashboard overview showing 20 roles, weekly hand-offs chart, conversations, and owner approvals',
    title: 'Command overview',
    caption:
      'One calm home screen tracking all 20 sample roles (10 AI agents, 10 automations), weekly hand-offs, top-scoring roles, and pending owner approvals.',
    icon: LayoutDashboard,
  },
  {
    id: 'swarms',
    label: 'Swarms',
    shortLabel: 'Swarms',
    hash: 'flows',
    image: '/media/agent-dashboard/workflows.webp',
    alt: 'Brightfold Solar Sales department agent swarm diagram showing AI agents, fixed Price check automation, owner approval gate, and Gmail draft output',
    title: 'Department swarms',
    caption:
      'Switch between Sales, Operations, Finance, Marketing, and Customer care to inspect how AI agents pair with fixed n8n rule checks before every approval gate.',
    icon: Workflow,
  },
  {
    id: 'canvas',
    label: 'n8n Canvas',
    shortLabel: 'Canvas',
    hash: 'task:sales-dana',
    image: '/media/agent-dashboard/canvas.webp',
    alt: 'Brightfold Solar per-task n8n workflow canvas paused at Step 5 where Price check catches the $8,200 vs $9,800 battery price mismatch',
    title: 'The $8,200 vs $9,800 battery price catch',
    caption:
      'Replay Dana Whitlock\u2019s solar quote step by step. When Sales drafts an $8,200 battery instead of the $9,800 list price, Price check sends it back before you ever see the email.',
    icon: Play,
  },
  {
    id: 'kanban',
    label: 'Task Board',
    shortLabel: 'Tasks',
    hash: 'kanban',
    image: '/media/agent-dashboard/kanban.webp',
    alt: 'Brightfold Solar task board showing who is busy and a five-column task pipeline ending with owner approvals',
    title: 'Task pipeline & approval queue',
    caption:
      'See who is busy right now and follow every solar quote, site visit, deposit invoice, spotlight post, and warranty reply from Queued to Needs you.',
    icon: Kanban,
  },
  {
    id: 'conversations',
    label: 'Conversations',
    shortLabel: 'Inbox',
    hash: 'chat',
    image: '/media/agent-dashboard/conversations.webp',
    alt: 'Brightfold Solar customer conversations inbox showing sample homeowner threads and agent hand-offs',
    title: 'Customer conversations',
    caption:
      'Read incoming homeowner threads alongside the draft prepared by each department role, add a note, or take over any conversation yourself.',
    icon: MessagesSquare,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    shortLabel: 'Analytics',
    hash: 'numbers',
    image: '/media/agent-dashboard/analytics.webp',
    alt: 'Brightfold Solar analytics view with weekly hand-offs comparison, average step times, department share donut chart, and message channels',
    title: 'Weekly analytics',
    caption:
      'Compare hand-offs against the prior period, inspect average step time by department, and track how many mistakes checks caught before you.',
    icon: BarChart3,
  },
];

const SCOPE_STATS = [
  { value: '20', label: 'Built roles', note: 'All 5 solar departments' },
  { value: '10', label: 'AI agents', note: 'Read, research, draft, and check' },
  { value: '10', label: 'Automations', note: 'Prices, parts, permits, and dates' },
  { value: '14', label: 'Dashboard pages', note: 'Swarms, n8n canvases, tasks, inbox' },
] as const;

type DepartmentLink = {
  slug: string;
  name: string;
  roles: string;
  icon: LucideIcon;
};

const DEPARTMENT_LINKS: readonly DepartmentLink[] = [
  { slug: 'sales', name: 'Sales', roles: '4 AI · 1 auto', icon: PenLine },
  { slug: 'operations', name: 'Operations', roles: '1 AI · 3 auto', icon: CalendarCheck },
  { slug: 'finance', name: 'Finance', roles: '1 AI · 3 auto', icon: Receipt },
  { slug: 'marketing', name: 'Marketing', roles: '2 AI · 1 auto', icon: Megaphone },
  { slug: 'customer-care', name: 'Customer care', roles: '2 AI · 2 auto', icon: MessageCircle },
];

const LOGICAL_W = 1440;
const LOGICAL_H = 900;

function DashboardSkeletonUnderlay() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 z-0 grid grid-cols-[18%_1fr] gap-3 bg-[#f1f0eb] p-3 sm:gap-4 sm:p-4"
    >
      <div className="flex flex-col gap-2 rounded-xl bg-[#e7e5de] p-2.5 sm:p-3">
        <div className="h-4 w-3/4 rounded bg-[#d9d6ce]" />
        <div className="mt-2 h-2.5 w-full rounded bg-[#dfdcd5]" />
        <div className="h-2.5 w-5/6 rounded bg-[#dfdcd5]" />
        <div className="h-2.5 w-4/5 rounded bg-[#dfdcd5]" />
        <div className="h-2.5 w-2/3 rounded bg-[#dfdcd5]" />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="h-5 w-1/3 rounded bg-[#e2dfd7]" />
          <div className="h-5 w-1/5 rounded-full bg-[#e2dfd7]" />
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="h-16 rounded-xl bg-[#e9e7e1] sm:h-20" />
          <div className="h-16 rounded-xl bg-[#e9e7e1] sm:h-20" />
          <div className="h-16 rounded-xl bg-[#e9e7e1] sm:h-20" />
        </div>
        <div className="min-h-0 flex-1 rounded-xl bg-[#e9e7e1]" />
      </div>
    </div>
  );
}

function ScaledDashboardFrame({
  baseUrl,
  hash,
  title,
}: {
  baseUrl: string;
  hash: string;
  title: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const bridgeReadyRef = useRef(false);
  const latestHashRef = useRef(hash);
  const [initialSrc] = useState(() => `${baseUrl}#${hash}`);
  const [iframeSrc, setIframeSrc] = useState(initialSrc);
  const [scale, setScale] = useState(1);
  const [measured, setMeasured] = useState(false);
  const [frameReady, setFrameReady] = useState(false);

  useEffect(() => {
    latestHashRef.current = hash;
  }, [hash]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / LOGICAL_W);
        setMeasured(true);
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== DASHBOARD_ORIGIN) return;
      if (event.source !== iframeRef.current?.contentWindow) return;

      const data = event.data;
      if (typeof data === 'object' && data !== null && (data as { type?: unknown }).type === 'bfs:ready') {
        bridgeReadyRef.current = true;
        setFrameReady(true);
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'bfs:navigate', hash: latestHashRef.current },
          DASHBOARD_ORIGIN,
        );
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (bridgeReadyRef.current) {
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'bfs:navigate', hash },
        DASHBOARD_ORIGIN,
      );
      return;
    }

    if (frameReady) {
      Promise.resolve().then(() => {
        setIframeSrc(`${baseUrl}#${hash}`);
      });
    }
  }, [baseUrl, frameReady, hash]);

  const handleLoad = () => {
    setFrameReady(true);
    if (bridgeReadyRef.current) {
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'bfs:navigate', hash: latestHashRef.current },
        DASHBOARD_ORIGIN,
      );
    }
  };

  const visible = frameReady && measured;

  return (
    <div ref={hostRef} className="pointer-events-auto absolute inset-0 z-20 overflow-hidden">
      <iframe
        ref={iframeRef}
        src={iframeSrc}
        title={title}
        onLoad={handleLoad}
        className={cn(
          'border-0 bg-[#f1f0eb] transition-opacity duration-200',
          visible ? 'opacity-100' : 'opacity-0',
        )}
        style={{
          width: `${LOGICAL_W}px`,
          height: `${LOGICAL_H}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      />

      {!visible ? (
        <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#0b0d10]/92 px-3.5 py-2 text-[12px] font-medium text-white shadow-[0_12px_26px_-12px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:right-4 sm:bottom-4">
          <Loader2 aria-hidden className="size-3.5 animate-spin text-[#FFD60A]" />
          Loading live dashboard...
        </div>
      ) : null}
    </div>
  );
}

/**
 * Browser-framed dashboard showcase for the Brightfold Solar 5-department, 20-role sample system.
 * Matches Raijuu's semantic tokens across light and dark scopes.
 */
export function AgentSystemShowcase({ variant = 'home' }: { variant?: 'home' | 'work' }) {
  const [activeTabId, setActiveTabId] = useState<ShowcaseTabId>('overview');
  const [liveMode, setLiveMode] = useState(false);
  const [preloadAll, setPreloadAll] = useState(false);
  const [loadedIds, setLoadedIds] = useState<Partial<Record<ShowcaseTabId, boolean>>>({});
  const [lastLoadedId, setLastLoadedId] = useState<ShowcaseTabId | null>(null);
  const [underlayId, setUnderlayId] = useState<ShowcaseTabId | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<Partial<Record<ShowcaseTabId, HTMLImageElement | null>>>({});
  const activeTabIdRef = useRef<ShowcaseTabId>('overview');
  const reduced = useHydratedReducedMotion();
  const uid = useId();
  const headingId = variant === 'work' ? 'work-multi-agent-h' : 'multi-agent-system-h';

  useEffect(() => {
    activeTabIdRef.current = activeTabId;
  }, [activeTabId]);

  const markLoaded = useCallback((id: ShowcaseTabId) => {
    setLoadedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    if (id === activeTabIdRef.current) {
      setLastLoadedId((prev) => (prev === id ? prev : id));
    }
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPreloadAll(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const alreadyComplete: ShowcaseTabId[] = [];
    for (const tab of SHOWCASE_TABS) {
      const el = imgRefs.current[tab.id];
      if (el && el.complete && el.naturalWidth > 0) {
        alreadyComplete.push(tab.id);
      }
    }
    if (alreadyComplete.length === 0) return;

    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      for (const id of alreadyComplete) {
        markLoaded(id);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [markLoaded, preloadAll]);

  const handleSelectTab = (id: ShowcaseTabId) => {
    setPreloadAll(true);
    if (id === activeTabId) return;

    if (loadedIds[activeTabId]) {
      setUnderlayId(activeTabId);
    } else if (lastLoadedId) {
      setUnderlayId(lastLoadedId);
    }

    activeTabIdRef.current = id;
    setActiveTabId(id);
    if (loadedIds[id]) {
      setLastLoadedId(id);
    }
  };

  const activeTab = SHOWCASE_TABS.find((item) => item.id === activeTabId) ?? SHOWCASE_TABS[0];
  const activeUrl = `${DASHBOARD_BASE_URL}#${activeTab.hash}`;
  const activeLoaded = Boolean(loadedIds[activeTab.id]);

  return (
    <section
      ref={sectionRef}
      id="multi-agent-system"
      aria-labelledby={headingId}
      className={cn(
        'border-t border-fg/14 bg-panel py-20 sm:py-24',
        variant === 'work' && 'border-b',
      )}
    >
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Label>Featured build · Brightfold Solar · Sample data</Label>
            <Heading
              id={headingId}
              lines={['Multi-AI Agentic', 'Workflow System']}
              tone="band"
              enter="lines"
              className="mt-5"
            />
          </div>
          <Reveal delay={120}>
            <p className="max-w-lg text-[15.5px] leading-relaxed text-dim">
              Explore the Brightfold Solar dashboard: 5 departments, 20 built roles (10 AI agents, 10 automations), and 14 pages connecting agent swarms to per-task n8n canvases. Preview six views below or click Try live to interact inside the frame.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="font-label inline-flex items-center gap-2 rounded-full border border-fg/18 bg-raised px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-fg">
                <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
                Sample data
              </span>
              <span className="font-label inline-flex items-center gap-2 rounded-full border border-fg/14 bg-canvas px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-dim">
                <ShieldCheck aria-hidden className="size-3.5 text-accent" />
                Nothing sends without your yes
              </span>
            </div>
          </Reveal>
        </div>

        {/* Honest 5-department, 20-role scope strip */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/14 bg-fg/14 lg:grid-cols-4">
          {SCOPE_STATS.map((item) => (
            <div key={item.label} className="bg-raised px-5 py-4 sm:py-5">
              <p className="font-display text-[32px] font-semibold leading-none tracking-[-0.04em] text-accent tabular-nums sm:text-[34px]">
                {item.value}
              </p>
              <p className="mt-2 text-[14px] font-semibold text-fg">{item.label}</p>
              <p className="mt-1 text-[12.5px] leading-snug text-dim">{item.note}</p>
            </div>
          ))}
        </div>

        {/* 6-screen view switcher */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Dashboard screens"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-fg/14 bg-canvas p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SHOWCASE_TABS.map((item) => {
              const Icon = item.icon;
              const selected = item.id === activeTab.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${uid}-${item.id}`}
                  aria-selected={selected}
                  onPointerEnter={() => setPreloadAll(true)}
                  onFocus={() => setPreloadAll(true)}
                  onClick={() => handleSelectTab(item.id)}
                  className={cn(
                    'relative inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[12.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    selected ? 'text-[#0b0d10]' : 'text-dim hover:text-fg',
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId={`dashboard-showcase-pill-${uid}`}
                      transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                      className="absolute inset-0 rounded-full bg-[#FFD60A]"
                    />
                  ) : null}
                  <Icon aria-hidden className="relative z-10 size-3.5 shrink-0" />
                  <span className="relative z-10 sm:hidden">{item.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <p className="font-label hidden text-[10.5px] uppercase tracking-[0.12em] text-dim sm:block">
            {liveMode ? 'Interactive mode active' : '6 preview views · 14 pages live'}
          </p>
        </div>

        {/* Full-width Obsidian Browser Window Frame */}
        <div className="mt-4 overflow-hidden rounded-3xl border border-fg/14 bg-raised shadow-[0_32px_70px_-38px_rgba(0,0,0,0.55)]">
          {/* Dark window chrome matching Raijuu ShowcaseGallery */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#111318] px-3.5 py-2.5 sm:px-4">
            <div aria-hidden className="flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-[#FFD60A]/90" />
            </div>

            <div className="flex min-w-0 flex-1 items-center justify-center">
              <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-md border border-white/10 bg-black/35 px-2.5 py-1">
                <Monitor aria-hidden className="size-3 shrink-0 text-[#FFD60A]" />
                <span className="font-label truncate text-[10.5px] tracking-[0.04em] text-white/75">
                  ramonvallejera.com/agent-demo#{activeTab.hash}
                </span>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div
                role="group"
                aria-label="Dashboard showcase mode"
                className="hidden items-center gap-0.5 rounded-full border border-white/14 bg-black/40 p-0.5 sm:inline-flex"
              >
                <button
                  type="button"
                  aria-pressed={!liveMode}
                  onClick={() => setLiveMode(false)}
                  className={cn(
                    'cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]',
                    !liveMode ? 'bg-white text-[#0b0d10]' : 'text-white/65 hover:text-white',
                  )}
                >
                  Preview
                </button>
                <button
                  type="button"
                  aria-pressed={liveMode}
                  onClick={() => setLiveMode(true)}
                  className={cn(
                    'cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]',
                    liveMode ? 'bg-[#FFD60A] text-[#0b0d10]' : 'text-white/65 hover:text-white',
                  )}
                >
                  Try live
                </button>
              </div>

              <a
                href={activeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[28px] items-center gap-1 rounded-full border border-white/18 bg-white/8 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]"
              >
                <span className="hidden md:inline">Full screen</span>
                <ExternalLink aria-hidden className="size-3 shrink-0" />
              </a>
            </div>
          </div>

          {/* 16:10 Viewport */}
          <div
            role="tabpanel"
            aria-labelledby={`${uid}-${activeTab.id}`}
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1f0eb]"
          >
            {lastLoadedId === null && !activeLoaded ? <DashboardSkeletonUnderlay /> : null}

            {SHOWCASE_TABS.map((item) => {
              const shouldMount =
                preloadAll ||
                item.id === 'overview' ||
                item.id === activeTab.id ||
                Boolean(loadedIds[item.id]);
              if (!shouldMount) return null;

              const isActive = item.id === activeTab.id;
              const isHoldover = !isActive && (item.id === underlayId || (!activeLoaded && item.id === lastLoadedId));
              const isVisible = isActive ? activeLoaded || lastLoadedId === null : isHoldover;
              const zClass = isActive ? 'z-10' : isHoldover ? 'z-[5]' : 'z-0 pointer-events-none';

              return (
                <img
                  key={item.id}
                  ref={(el) => {
                    imgRefs.current[item.id] = el;
                  }}
                  src={item.image}
                  alt={isActive ? item.alt : ''}
                  aria-hidden={!isActive || undefined}
                  width={1600}
                  height={1000}
                  loading="eager"
                  decoding="async"
                  fetchPriority={isActive ? 'high' : 'low'}
                  onLoad={() => markLoaded(item.id)}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover object-top',
                    isActive && !reduced && 'transition-opacity duration-200 ease-out',
                    zClass,
                    isVisible ? 'opacity-100' : 'opacity-0',
                  )}
                />
              );
            })}

            {liveMode ? (
              <ScaledDashboardFrame
                baseUrl={DASHBOARD_BASE_URL}
                hash={activeTab.hash}
                title={`Interactive Brightfold Solar Agent Dashboard: ${activeTab.label}`}
              />
            ) : (
              <>
                {!activeLoaded && lastLoadedId !== null ? (
                  <div className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#0b0d10]/90 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm sm:top-4 sm:right-4">
                    <Loader2 aria-hidden className="size-3 animate-spin text-[#FFD60A]" />
                    Loading {activeTab.shortLabel}...
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => setLiveMode(true)}
                  className="z-20 hidden cursor-pointer items-center gap-2 rounded-full bg-[#0b0d10] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75)] transition-transform hover:scale-[1.02] hover:bg-[#1a1d22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A] sm:absolute sm:right-4 sm:bottom-4 sm:inline-flex"
                >
                  <Play aria-hidden className="size-3.5 text-[#FFD60A]" />
                  Try live inside frame
                </button>
              </>
            )}
          </div>

          {/* Caption + CTAs */}
          <div className="flex flex-col gap-4 border-t border-fg/14 bg-raised px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-fg">
                {activeTab.title}
              </p>
              <p className="mt-1 max-w-[66ch] text-[13.5px] leading-relaxed text-dim">
                {activeTab.caption}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              {liveMode ? (
                <button
                  type="button"
                  onClick={() => setLiveMode(false)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border border-fg/20 bg-canvas px-4 text-[13px] font-medium text-fg transition-colors hover:border-fg/40"
                >
                  Exit live view
                </button>
              ) : null}
              <Btn
                href={DASHBOARD_BASE_URL}
                variant="volt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                Open full dashboard
              </Btn>
              <Btn
                href={DANA_TASK_URL}
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                Watch Dana&rsquo;s quote get fixed
              </Btn>
            </div>
          </div>
        </div>

        {/* 5-Department Quick-Jump Row */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {DEPARTMENT_LINKS.map((dept) => {
            const Icon = dept.icon;
            return (
              <a
                key={dept.slug}
                href={`${DASHBOARD_BASE_URL}#${dept.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-fg/14 bg-canvas px-3.5 py-3 transition-colors hover:border-fg/35"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-fg/14 bg-panel text-accent">
                  <Icon aria-hidden className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-semibold text-fg">
                    {dept.name}
                  </span>
                  <span className="font-label block truncate text-[10.5px] uppercase tracking-[0.06em] text-dim">
                    {dept.roles}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            );
          })}
        </div>

        {/* Plain honesty note */}
        <p className="mt-5 flex items-start gap-3 rounded-xl border border-fg/14 bg-canvas px-5 py-3.5 text-[13.5px] leading-relaxed text-dim">
          <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-[#FFD60A]" />
          <span>
            <strong className="text-fg">Sample data:</strong> Brightfold Solar is a made-up residential solar company with sample customer Dana Whitlock. All 5 departments are built as interactive sample workflows covering 20 roles total (10 AI agents and 10 automations across Sales, Operations, Finance, Marketing, and Customer care). Nothing runs against real customer data or sends without owner approval.
          </span>
        </p>
      </Container>
    </section>
  );
}
