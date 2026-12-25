'use client';

import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Cog,
  FileSearch,
  MessageSquareText,
  Package,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { Reveal } from './Reveal';
import { Btn, Container, Heading, Label, cn } from './ui';

type DeptId = 'sales' | 'operations' | 'next';

type RoleNode = {
  name: string;
  kind: 'AI agent' | 'Automation';
  detail: string;
  icon: LucideIcon;
  highlight?: string;
};

const SALES_ROLES: readonly RoleNode[] = [
  {
    name: 'Lead',
    kind: 'AI agent',
    detail: 'Reads incoming solar inquiry and tags roof, city, and power bill.',
    icon: MessageSquareText,
  },
  {
    name: 'Research',
    kind: 'AI agent',
    detail: 'Checks roof shading, parcel notes, and utility rate tier.',
    icon: FileSearch,
  },
  {
    name: 'Sales',
    kind: 'AI agent',
    detail: 'Drafts Dana Whitlock solar and battery quote inside n8n.',
    icon: Sparkles,
  },
  {
    name: 'Price check',
    kind: 'Automation',
    detail: 'Flags $8,200 draft vs $9,800 catalog battery price and loops back to Sales.',
    icon: AlertTriangle,
    highlight: '$8,200 vs $9,800',
  },
  {
    name: 'Checking',
    kind: 'AI agent',
    detail: 'Verifies the rebuilt solar quote against research facts and battery specs.',
    icon: UserCheck,
  },
];

const OPERATIONS_ROLES: readonly RoleNode[] = [
  {
    name: 'Crew notes',
    kind: 'AI agent',
    detail: 'Turns accepted solar scope into a roof install brief for the crew.',
    icon: ClipboardList,
  },
  {
    name: 'Parts ordering',
    kind: 'Automation',
    detail: 'Prepares panels, mounting rails, and battery order once approved.',
    icon: Package,
  },
  {
    name: 'Permit reminders',
    kind: 'Automation',
    detail: 'Queues solar and electrical permit filings plus inspection dates.',
    icon: Cog,
  },
  {
    name: 'Site visit booking',
    kind: 'Automation',
    detail: 'Holds an open slot for the roof and main-panel site visit.',
    icon: CalendarCheck,
  },
];

const NEXT_DEPARTMENTS = [
  {
    name: 'Finance',
    detail: 'Solar invoice checks, deposit tracking, and balance follow-ups.',
    planned: 'Planned next',
  },
  {
    name: 'Marketing',
    detail: 'Local solar campaign briefs, review requests, and referral notes.',
    planned: 'Planned next',
  },
  {
    name: 'Customer care',
    detail: 'Post-install solar check-ins, battery warranty reminders, and support routing.',
    planned: 'Planned next',
  },
] as const;

const DANA_STEPS = [
  {
    step: '01',
    actor: 'Sales agent',
    kind: 'AI agent',
    tone: 'neutral' as const,
    text: 'Drafted Dana Whitlock solar quote with a 10 kWh battery listed at $8,200.',
  },
  {
    step: '02',
    actor: 'Price check',
    kind: 'Automation',
    tone: 'alert' as const,
    text: 'Flagged $8,200 vs the $9,800 solar price list and sent it back to Sales to rebuild.',
  },
  {
    step: '03',
    actor: 'Checking agent',
    kind: 'AI agent',
    tone: 'loop' as const,
    text: 'Verified the rebuilt $9,800 battery draft against research facts and solar specs.',
  },
  {
    step: '04',
    actor: 'Owner approval gate',
    kind: 'Human yes',
    tone: 'safe' as const,
    text: 'Held before email send. Nothing sends without your yes.',
  },
] as const;

const DEPT_TABS: readonly { id: DeptId; label: string; shortCount: string; countSuffix: string }[] = [
  { id: 'sales', label: 'Sales', shortCount: '5', countSuffix: ' built' },
  { id: 'operations', label: 'Operations', shortCount: '4', countSuffix: ' built' },
  { id: 'next', label: 'Next', shortCount: '3', countSuffix: ' depts' },
];

const SCOPE_STATS = [
  { value: '09', label: 'Built roles (Stage 1)', note: 'Sales & Operations' },
  { value: '05', label: 'AI agents', note: 'Lead, Research, Sales, Checking, Crew notes' },
  { value: '04', label: 'Automations', note: 'Price check, Parts ordering, Permit reminders, Site visit booking' },
  { value: '20', label: 'When complete', note: '10 AI agents, 10 automations' },
] as const;

const DASHBOARD_URL = 'https://ramonvallejera.com/agent-demo';
const DANA_TASK_URL = 'https://ramonvallejera.com/agent-demo#task:sales-dana';

function RoleCard({ role }: { role: RoleNode }) {
  const Icon = role.icon;
  const isAgent = role.kind === 'AI agent';
  const hasAlert = Boolean(role.highlight);

  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border p-3.5 transition-colors',
        hasAlert
          ? 'border-[#FFD60A]/70 bg-[#FFD60A]/10'
          : 'border-fg/14 bg-panel/90 hover:border-fg/28',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            'grid size-8 shrink-0 place-items-center rounded-lg border',
            hasAlert
              ? 'border-[#FFD60A]/60 bg-[#FFD60A] text-[#0b0d10]'
              : isAgent
                ? 'border-fg/16 bg-raised text-accent'
                : 'border-fg/16 bg-raised text-fg/85',
          )}
        >
          <Icon aria-hidden className="size-4" strokeWidth={2} />
        </span>
        <span
          className={cn(
            'font-label rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em]',
            isAgent
              ? 'border-accent/40 bg-accent/12 text-accent'
              : hasAlert
                ? 'border-[#FFD60A] bg-[#FFD60A] text-[#0b0d10]'
                : 'border-fg/16 bg-canvas text-dim',
          )}
        >
          {role.kind}
        </span>
      </div>

      <p className="font-display mt-3 text-[15.5px] font-semibold leading-tight text-fg">
        {role.name}
      </p>
      <p className="mt-1.5 text-[13px] leading-snug text-dim">{role.detail}</p>

      {role.highlight ? (
        <p className="font-label mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-md bg-[#0b0d10] px-2 py-1 text-[10.5px] font-medium text-[#FFD60A]">
          <RotateCcw aria-hidden className="size-3" />
          {role.highlight}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Interactive showcase for the Brightfold Solar Stage 1 demo.
 * Matches Raijuu's semantic tokens across light and dark scopes.
 */
export function AgentSystemShowcase({ variant = 'home' }: { variant?: 'home' | 'work' }) {
  const [dept, setDept] = useState<DeptId>('sales');
  const reduced = useHydratedReducedMotion();
  const uid = useId();
  const headingId = variant === 'work' ? 'work-multi-agent-h' : 'multi-agent-system-h';

  const activeRoles = dept === 'sales' ? SALES_ROLES : OPERATIONS_ROLES;
  const triggerLabel = dept === 'sales' ? 'New solar website lead' : 'Accepted solar quote';
  const triggerSub = dept === 'sales' ? 'Dana Whitlock inquiry' : 'Signed roof & battery scope';
  const outputLabel = dept === 'sales' ? 'Corrected solar quote' : 'Install schedule';
  const outputSub = dept === 'sales' ? 'Ready for owner yes' : 'Crew & permits queued';

  return (
    <section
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
              Explore how Brightfold Solar (a made-up solar company) pairs department agent swarms with per-task n8n canvases. Every draft passes checks and stops at your approval gate before anything leaves your business.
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

        {/* Honest Stage 1 scope strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-fg/14 bg-fg/14 sm:grid-cols-2 lg:grid-cols-4">
          {SCOPE_STATS.map((item) => (
            <div key={item.label} className="bg-raised px-5 py-4 sm:py-5">
              <p className="font-display text-[34px] font-semibold leading-none tracking-[-0.04em] text-accent tabular-nums">
                {item.value}
              </p>
              <p className="mt-2 text-[14px] font-semibold text-fg">{item.label}</p>
              <p className="mt-1 text-[12.5px] leading-snug text-dim">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Main interactive showcase split */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)]">
          {/* Left: Obsidian Department Agent Swarm board */}
          <div className="theme-dark flex min-w-0 flex-col rounded-3xl border border-fg/14 bg-canvas p-5 text-fg sm:p-7">
            <div className="flex flex-col gap-4 border-b border-fg/14 pb-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <div className="min-w-0">
                <p className="font-label flex items-center gap-2 whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.12em] text-accent">
                  <Workflow aria-hidden className="size-3.5 shrink-0" />
                  Department agent swarms
                </p>
                <p className="font-display mt-1 text-[20px] font-semibold tracking-[-0.025em] text-fg">
                  Brightfold Solar · Stage 1 map
                </p>
              </div>

              <div
                role="group"
                aria-label="Choose department swarm view"
                className="inline-flex w-fit max-w-full flex-nowrap items-center gap-0.5 rounded-full border border-fg/14 bg-panel p-1 sm:gap-1"
              >
                {DEPT_TABS.map((tab) => {
                  const active = dept === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDept(tab.id)}
                      className={cn(
                        'relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:gap-1.5 sm:px-3 sm:text-[12.5px]',
                        active ? 'text-[#0b0d10]' : 'text-dim hover:text-fg',
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId={`agent-dept-pill-${uid}`}
                          transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                          className="absolute inset-0 rounded-full bg-[#FFD60A]"
                        />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                      <span
                        className={cn(
                          'font-label relative z-10 text-[10px] tabular-nums',
                          active ? 'text-[#0b0d10]/75' : 'text-dim/80',
                        )}
                      >
                        {tab.shortCount}
                        <span className="hidden sm:inline">{tab.countSuffix}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {dept === 'next' ? (
              <div className="mt-6 flex flex-1 flex-col justify-between gap-6">
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">
                    Roadmap after Stage 1 · Not built yet
                  </p>
                  <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-fg/85">
                    Finance, Marketing, and Customer care are next. When all five departments are complete, the full system covers 20 roles total: 10 AI agents and 10 automations.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {NEXT_DEPARTMENTS.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-dashed border-fg/22 bg-panel/60 p-4"
                      >
                        <span className="font-label inline-flex rounded-full border border-fg/14 bg-canvas px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-dim">
                          {item.planned}
                        </span>
                        <p className="font-display mt-3 text-[16px] font-semibold text-fg">
                          {item.name}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-snug text-dim">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-fg/14 bg-panel px-4 py-3 text-[13px] text-dim">
                  <span className="flex items-center gap-2 text-fg">
                    <Bot aria-hidden className="size-4 text-accent" />
                    Today: 9 built roles (5 AI agents, 4 automations)
                  </span>
                  <span className="font-label text-[11px] uppercase tracking-[0.08em] text-accent">
                    Complete: 20 roles (10 + 10)
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex flex-1 flex-col gap-5">
                {/* Trigger strip */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="flex min-w-0 items-center gap-3 rounded-xl border border-fg/14 bg-panel px-3.5 py-2.5">
                    <span className="font-label rounded bg-raised px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-accent">
                      Trigger
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-fg">{triggerLabel}</p>
                      <p className="text-[12px] text-dim">{triggerSub}</p>
                    </div>
                  </div>

                  <span aria-hidden className="hidden text-dim sm:inline-flex">
                    <ArrowRight className="size-4" />
                  </span>
                  <span aria-hidden className="inline-flex pl-4 text-dim sm:hidden">
                    <ArrowDown className="size-4" />
                  </span>

                  <p className="font-label text-[11px] uppercase tracking-[0.1em] text-dim">
                    Runs inside {dept === 'sales' ? 'Sales' : 'Operations'} swarm ({activeRoles.length} roles)
                  </p>
                </div>

                {/* Role cards grid */}
                <div
                  className={cn(
                    'grid gap-3',
                    dept === 'sales'
                      ? 'sm:grid-cols-2 sm:[&>*:last-child]:col-span-2 xl:grid-cols-3 xl:[&>*:last-child]:col-span-1'
                      : 'sm:grid-cols-2',
                  )}
                >
                  {activeRoles.map((role) => (
                    <RoleCard key={role.name} role={role} />
                  ))}
                </div>

                {/* Owner Approval Gate -> Output */}
                <div className="mt-auto grid gap-3 pt-1 sm:grid-cols-[1.25fr_auto_1fr] sm:items-center">
                  <div className="flex items-center gap-3 rounded-xl border border-[#FFD60A]/45 bg-[#FFD60A]/10 px-4 py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#FFD60A] text-[#0b0d10]">
                      <ShieldCheck aria-hidden className="size-4.5" strokeWidth={2.2} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
                        Owner approval gate
                      </p>
                      <p className="text-[13.5px] font-semibold text-fg">
                        Nothing sends without your yes
                      </p>
                    </div>
                  </div>

                  <span aria-hidden className="hidden justify-center text-dim sm:inline-flex">
                    <ArrowRight className="size-4" />
                  </span>
                  <span aria-hidden className="inline-flex pl-4 text-dim sm:hidden">
                    <ArrowDown className="size-4" />
                  </span>

                  <div className="flex items-center gap-3 rounded-xl border border-fg/14 bg-panel px-4 py-3">
                    <CheckCircle2 aria-hidden className="size-5 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-fg">{outputLabel}</p>
                      <p className="text-[12px] text-dim">{outputSub}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <p className="mt-5 border-t border-fg/12 pt-4 text-[12.5px] leading-relaxed text-dim">
              Department swarms route each job into its own n8n task canvas. Sample run data only; Finance, Marketing, and Customer care are next.
            </p>
          </div>

          {/* Right: Dana Whitlock battery price catch + CTAs */}
          <div className="flex min-w-0 flex-col rounded-3xl border border-fg/14 bg-raised p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-label text-[10.5px] font-medium uppercase tracking-[0.12em] text-accent">
                Per-task n8n canvas · Dana Whitlock
              </p>
              <span className="font-label rounded-full border border-fg/14 bg-canvas px-2.5 py-0.5 text-[10px] uppercase tracking-[0.08em] text-dim">
                Sample run
              </span>
            </div>

            <h3 className="font-display mt-3 text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-fg">
              The $8,200 vs $9,800 battery price catch.
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-dim">
              When the Sales agent underpriced a 10 kWh battery on Dana Whitlock&rsquo;s draft quote, the Price check automation caught it and sent it back before the owner even saw the email.
            </p>

            {/* Compact before/after diff bar */}
            <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl border border-fg/14 bg-canvas p-2 sm:gap-2 sm:p-3">
              <div className="min-w-0 rounded-xl border border-danger/25 bg-danger/8 px-2 py-2.5 sm:px-3">
                <p className="font-label text-[9.5px] uppercase tracking-[0.06em] text-danger sm:text-[10px] sm:tracking-[0.08em]">
                  Draft
                </p>
                <p className="font-display mt-1 text-[15px] font-semibold leading-none tracking-[-0.03em] text-fg line-through decoration-danger/70 tabular-nums sm:text-[20px]">
                  $8,200
                </p>
              </div>
              <div className="min-w-0 rounded-xl border border-[#FFD60A] bg-[#FFD60A]/18 px-2 py-2.5 sm:px-3">
                <p className="font-label text-[9.5px] uppercase tracking-[0.06em] text-fg/80 sm:text-[10px] sm:tracking-[0.08em]">
                  Catalog
                </p>
                <p className="font-display mt-1 text-[15px] font-semibold leading-none tracking-[-0.03em] text-fg tabular-nums sm:text-[20px]">
                  $9,800
                </p>
              </div>
              <div className="min-w-0 rounded-xl border border-fg/12 bg-panel px-2 py-2.5 sm:px-3">
                <p className="font-label text-[9.5px] uppercase tracking-[0.06em] text-dim sm:text-[10px] sm:tracking-[0.08em]">
                  Gap
                </p>
                <p className="font-display mt-1 text-[15px] font-semibold leading-none tracking-[-0.03em] text-accent tabular-nums sm:text-[20px]">
                  +$1,600
                </p>
              </div>
            </div>

            {/* 4-step n8n trace */}
            <ol className="mt-5 space-y-2.5">
              {DANA_STEPS.map((s) => (
                <li
                  key={s.step}
                  className={cn(
                    'flex items-start gap-3 rounded-xl border px-3.5 py-2.5',
                    s.tone === 'alert'
                      ? 'border-[#FFD60A]/65 bg-[#FFD60A]/10'
                      : s.tone === 'safe'
                        ? 'border-fg/20 bg-panel'
                        : 'border-fg/12 bg-canvas',
                  )}
                >
                  <span className="font-label mt-0.5 shrink-0 text-[11px] font-medium text-accent tabular-nums">
                    {s.step}
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] font-semibold text-fg">
                      <span>{s.actor}</span>
                      <span className="font-label text-[10px] font-medium uppercase tracking-[0.08em] text-dim">
                        {s.kind}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[13px] leading-snug text-dim">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Primary & Secondary CTAs */}
            <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap">
              <Btn
                href={DASHBOARD_URL}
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

        {/* Plain honesty note */}
        <p className="mt-6 flex items-start gap-3 rounded-xl border border-fg/14 bg-canvas px-5 py-3.5 text-[13.5px] leading-relaxed text-dim">
          <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-[#FFD60A]" />
          <span>
            <strong className="text-fg">Sample data:</strong> Brightfold Solar is a made-up solar company with sample customer Dana Whitlock. Stage 1 includes 9 built roles across Sales and Operations (5 AI agents and 4 automations). Finance, Marketing, and Customer care are next to reach 20 roles when complete (10 AI agents and 10 automations). Nothing runs against real customer data or sends without owner approval.
          </span>
        </p>
      </Container>
    </section>
  );
}
