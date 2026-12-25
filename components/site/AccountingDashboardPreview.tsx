'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Kanban,
  Landmark,
  LayoutDashboard,
  MessageSquareText,
  MessagesSquare,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  Workflow,
} from 'lucide-react';
import { cn } from './ui';

export type AccountingTabId =
  | 'overview'
  | 'swarms'
  | 'canvas'
  | 'kanban'
  | 'conversations'
  | 'analytics';

const SIDEBAR_ITEMS: readonly { id: AccountingTabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'swarms', label: 'Swarms', icon: Workflow },
  { id: 'canvas', label: 'n8n Canvas', icon: ClipboardCheck },
  { id: 'kanban', label: 'Task Board', icon: Kanban },
  { id: 'conversations', label: 'Inbox', icon: MessagesSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

const DEPT_COUNTS = [
  { name: 'Client Onboarding', total: 4, ai: 2, auto: 2, hue: '#25344b' },
  { name: 'Bookkeeping & AP/AR', total: 4, ai: 1, auto: 3, hue: '#1d6f52' },
  { name: 'Financial Statements', total: 4, ai: 1, auto: 3, hue: '#b8522e' },
  { name: 'Taxation & BIR', total: 5, ai: 4, auto: 1, hue: '#c97b2b' },
  { name: 'Advisory & Care', total: 3, ai: 2, auto: 1, hue: '#475569' },
] as const;

const BIR_DEADLINES = [
  { form: '2550Q VAT', due: '2026-10-26', amount: '₱156,000', status: 'Pending sign-off' },
  { form: '1601-EQ EWT', due: '2026-11-02', amount: '₱19,000', status: '2307 matched' },
  { form: '0619-E EWT', due: '2026-11-10', amount: 'Monthly EWT', status: 'Scheduled' },
  { form: '1702Q Income Tax', due: '2026-11-30', amount: '₱115,800', status: 'RCIT > MCIT' },
] as const;

const KANBAN_COLUMNS = [
  {
    title: 'Queued',
    dot: '#64748b',
    cards: [
      { dept: 'Onboarding', title: 'KYC & conflict check', meta: '12% VAT · 50% retainer' },
    ],
  },
  {
    title: 'Working',
    dot: '#25344b',
    cards: [
      { dept: 'Bookkeeping', title: 'Bill & ATC EWT log', meta: 'Dup check · DR = CR' },
    ],
  },
  {
    title: 'Checked',
    dot: '#1d6f52',
    cards: [
      { dept: 'FS Pack', title: 'Q3 PFRS for SMEs FS', meta: 'TB ₱7,394,000 tied' },
    ],
  },
  {
    title: 'Revising',
    dot: '#9f2d20',
    cards: [
      { dept: 'Taxation', title: 'EAR cap RR 10-2002', meta: '₱69,000 disallowed' },
    ],
  },
  {
    title: 'Needs you',
    dot: '#b8522e',
    cards: [
      { dept: 'Advisory', title: 'Q3 deadline reply', meta: 'Partner sign-off' },
    ],
  },
] as const;

function StatusPill({
  tone,
  children,
}: {
  tone: 'pass' | 'warn' | 'fail' | 'neutral';
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap',
        tone === 'pass' && 'bg-[#e2f5ea] text-[#166534]',
        tone === 'warn' && 'bg-[#fef0cd] text-[#854d0e]',
        tone === 'fail' && 'bg-[#fde2de] text-[#9f2d20]',
        tone === 'neutral' && 'bg-[#e5e9ef] text-[#334155]',
      )}
    >
      {children}
    </span>
  );
}

function OverviewScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#525d6e]">
            Makati, Metro Manila · Sample firm
          </p>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#1c2430] sm:text-[19px]">
            Alder &amp; Finch Accounting Overview
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusPill tone="neutral">QuickBooks Online</StatusPill>
          <StatusPill tone="warn">Sample data</StatusPill>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-xl border border-[#e5e9ef] bg-white p-2.5 sm:p-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#525d6e]">
            Built roles
          </p>
          <p className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#1c2430] tabular-nums">
            20
          </p>
          <p className="mt-1 text-[10.5px] text-[#525d6e]">10 AI · 10 auto</p>
        </div>
        <div className="rounded-xl border border-[#e5e9ef] bg-white p-2.5 sm:p-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#525d6e]">
            2550Q Net VAT
          </p>
          <p className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#1c2430] tabular-nums">
            ₱156k
          </p>
          <p className="mt-1 text-[10.5px] text-[#b8522e]">₱4,800 input VAT cut</p>
        </div>
        <div className="rounded-xl border border-[#e5e9ef] bg-white p-2.5 sm:p-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#525d6e]">
            EAR Disallowed
          </p>
          <p className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#9f2d20] tabular-nums">
            ₱69k
          </p>
          <p className="mt-1 text-[10.5px] text-[#525d6e]">RR 10-2002 cap catch</p>
        </div>
        <div className="rounded-xl border border-[#e5e9ef] bg-white p-2.5 sm:p-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#525d6e]">
            1702Q Payable
          </p>
          <p className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#166534] tabular-nums">
            ₱115.8k
          </p>
          <p className="mt-1 text-[10.5px] text-[#525d6e]">20% RCIT vs 2% MCIT</p>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col rounded-xl border border-[#e5e9ef] bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold text-[#1c2430]">5 departments (20 roles)</p>
            <span className="text-[10px] text-[#525d6e]">Harbourline Roasters Inc.</span>
          </div>
          <div className="mt-2.5 flex flex-col gap-2">
            {DEPT_COUNTS.map((dept) => (
              <div key={dept.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                <div className="min-w-0">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="truncate font-medium text-[#1c2430]">{dept.name}</span>
                    <span className="ml-2 shrink-0 text-[10px] text-[#525d6e] tabular-nums">
                      {dept.ai} AI · {dept.auto} auto
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#e5e9ef]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(dept.total / 5) * 100}%`, backgroundColor: dept.hue }}
                    />
                  </div>
                </div>
                <span className="w-6 text-right text-[11px] font-semibold text-[#1c2430] tabular-nums">
                  {dept.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-[#e5e9ef] bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold text-[#1c2430]">BIR Q3 filing schedule</p>
            <CalendarClock aria-hidden className="size-3.5 text-[#b8522e]" />
          </div>
          <div className="mt-2.5 divide-y divide-[#e5e9ef]">
            {BIR_DEADLINES.map((item) => (
              <div key={item.form} className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold text-[#1c2430]">{item.form}</p>
                  <p className="text-[10px] text-[#525d6e] tabular-nums">Due {item.due}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[11px] font-semibold text-[#1c2430] tabular-nums">{item.amount}</p>
                  <p className="text-[9.5px] text-[#525d6e]">{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SwarmsScreen() {
  const nodes = [
    { label: 'Tax planner', kind: 'AI agent', tone: 'bg-[#25344b] text-white' },
    { label: 'Tax research', kind: 'AI agent', tone: 'bg-[#25344b] text-white' },
    { label: 'Tax memo v1', kind: 'AI agent', tone: 'bg-[#25344b] text-white' },
    { label: 'BIR & EAR check', kind: 'n8n rule', tone: 'bg-[#b8522e] text-white' },
    { label: 'Tax checker', kind: 'AI agent', tone: 'bg-[#25344b] text-white' },
    { label: 'Partner sign-off', kind: 'Approval gate', tone: 'bg-[#166534] text-white' },
  ] as const;

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#525d6e]">
            Taxation &amp; BIR Compliance · 5 roles (4 AI, 1 auto)
          </p>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#1c2430] sm:text-[19px]">
            Department Agent Swarm
          </h3>
        </div>
        <StatusPill tone="pass">Dedicated n8n App Nodes</StatusPill>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-between rounded-xl border border-[#e5e9ef] bg-white p-3.5 sm:p-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {nodes.map((node, idx) => (
            <div
              key={node.label}
              className="relative flex flex-col justify-between rounded-xl border border-[#cbd2dc] bg-[#f8fafc] p-2.5 sm:p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-[#525d6e] tabular-nums">
                  0{idx + 1}
                </span>
                <span className={cn('rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold', node.tone)}>
                  {node.kind}
                </span>
              </div>
              <p className="mt-2.5 text-[12px] font-semibold text-[#1c2430]">{node.label}</p>
              <p className="mt-0.5 text-[10px] text-[#525d6e]">
                {idx === 3
                  ? 'RR 10-2002 EAR, EOPT, 2307'
                  : idx === 5
                    ? 'Gmail draft & ClickUp task'
                    : 'Strict JSON hand-off'}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#f4cbbd] bg-[#fde2de]/65 px-3 py-2">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#9f2d20]">
            <RotateCcw aria-hidden className="size-3.5 shrink-0" />
            Send-back loop: if EAR exceeds 0.50% of goods sales, Step 04 returns draft 1 to Tax memo before review.
          </div>
          <span className="text-[10px] font-semibold text-[#9f2d20]">Active rule</span>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {DEPT_COUNTS.map((d) => (
            <div key={d.name} className="rounded-lg border border-[#e5e9ef] bg-[#f3f5f8] px-2.5 py-1.5">
              <p className="truncate text-[10px] font-semibold text-[#1c2430]">{d.name}</p>
              <p className="text-[9.5px] text-[#525d6e] tabular-nums">
                {d.total} roles ({d.ai} AI, {d.auto} auto)
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CanvasScreen() {
  const [draft, setDraft] = useState<'v1' | 'v2'>('v1');
  const isV1 = draft === 'v1';

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#525d6e]">
            Harbourline Roasters Inc. · Q3 Tax Review
          </p>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#1c2430] sm:text-[19px]">
            RR 10-2002 EAR Cap Catch
          </h3>
        </div>
        <div
          role="group"
          aria-label="Draft version replay"
          className="inline-flex rounded-full border border-[#cbd2dc] bg-white p-0.5"
        >
          <button
            type="button"
            onClick={() => setDraft('v1')}
            className={cn(
              'cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors',
              isV1 ? 'bg-[#9f2d20] text-white' : 'text-[#525d6e] hover:text-[#1c2430]',
            )}
          >
            Draft 1 (Sent back)
          </button>
          <button
            type="button"
            onClick={() => setDraft('v2')}
            className={cn(
              'cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors',
              !isV1 ? 'bg-[#166534] text-white' : 'text-[#525d6e] hover:text-[#1c2430]',
            )}
          >
            Draft 2 (Passed)
          </button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col justify-between rounded-xl border border-[#e5e9ef] bg-white p-3.5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#1c2430]">
                Step 04 · BIR &amp; EAR rule check (n8n)
              </span>
              {isV1 ? (
                <StatusPill tone="fail">
                  <AlertTriangle aria-hidden className="size-3" />
                  Returned to writer
                </StatusPill>
              ) : (
                <StatusPill tone="pass">
                  <CheckCircle2 aria-hidden className="size-3" />
                  Passed to partner
                </StatusPill>
              )}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[#e5e9ef] bg-[#f8fafc] p-2.5">
                <p className="text-[9.5px] font-medium uppercase tracking-[0.05em] text-[#525d6e]">
                  Goods sales
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#1c2430] tabular-nums">
                  ₱3,200,000
                </p>
              </div>
              <div className="rounded-lg border border-[#e5e9ef] bg-[#f8fafc] p-2.5">
                <p className="text-[9.5px] font-medium uppercase tracking-[0.05em] text-[#525d6e]">
                  0.50% EAR cap
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#166534] tabular-nums">
                  ₱16,000 max
                </p>
              </div>
              <div
                className={cn(
                  'rounded-lg border p-2.5',
                  isV1
                    ? 'border-[#f4cbbd] bg-[#fde2de]/65'
                    : 'border-[#bbf7d0] bg-[#e2f5ea]/70',
                )}
              >
                <p className="text-[9.5px] font-medium uppercase tracking-[0.05em] text-[#525d6e]">
                  {isV1 ? 'Claimed in v1' : 'Allowed in v2'}
                </p>
                <p
                  className={cn(
                    'mt-1 text-[13px] font-semibold tabular-nums',
                    isV1 ? 'text-[#9f2d20]' : 'text-[#166534]',
                  )}
                >
                  {isV1 ? '₱85,000' : '₱16,000'}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-lg bg-[#f3f5f8] px-2.5 py-1.5">
                <span className="text-[#525d6e]">EAR adjustment (RR 10-2002)</span>
                <span className={cn('font-semibold tabular-nums', isV1 ? 'text-[#9f2d20]' : 'text-[#166534]')}>
                  {isV1 ? '₱69,000 over limit' : '₱69,000 disallowed'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#f3f5f8] px-2.5 py-1.5">
                <span className="text-[#525d6e]">EOPT RA 11976 input VAT (non-VAT receipts)</span>
                <span className="font-semibold text-[#1c2430] tabular-nums">₱4,800 disallowed</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#f3f5f8] px-2.5 py-1.5">
                <span className="text-[#525d6e]">EWT ATC + Form 2307 support</span>
                <span className="font-semibold text-[#1c2430] tabular-nums">₱19,000 matched</span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[10.5px] font-medium text-[#525d6e]">
            <span>Read QuickBooks report</span>
            <ArrowRight aria-hidden className="size-3" />
            <span>Tax memo</span>
            <ArrowRight aria-hidden className="size-3" />
            <span className={isV1 ? 'font-semibold text-[#9f2d20]' : 'font-semibold text-[#166534]'}>
              {isV1 ? 'Loop back to rewrite' : 'Queue Gmail draft'}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#e5e9ef] bg-white p-3.5">
          <div>
            <p className="text-[12px] font-semibold text-[#1c2430]">Q3 computed tax pack</p>
            <p className="mt-0.5 text-[10px] text-[#525d6e]">Sample figures · Harbourline Roasters Inc.</p>
            <div className="mt-3 space-y-2 text-[11px]">
              <div className="flex items-center justify-between border-b border-[#e5e9ef] pb-1.5">
                <span className="text-[#525d6e]">BIR 2550Q Net VAT payable</span>
                <span className="font-semibold text-[#1c2430] tabular-nums">₱156,000</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#e5e9ef] pb-1.5">
                <span className="text-[#525d6e]">0619-E / 1601-EQ EWT</span>
                <span className="font-semibold text-[#1c2430] tabular-nums">₱19,000</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#e5e9ef] pb-1.5">
                <span className="text-[#525d6e]">1702Q CREATE 20% RCIT</span>
                <span className="font-semibold text-[#1c2430] tabular-nums">₱133,800</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#e5e9ef] pb-1.5">
                <span className="text-[#525d6e]">1702Q 2% MCIT comparison</span>
                <span className="font-semibold text-[#1c2430] tabular-nums">₱28,000</span>
              </div>
              <div className="flex items-center justify-between pt-0.5">
                <span className="font-semibold text-[#1c2430]">1702Q Net payable</span>
                <span className="font-semibold text-[#b8522e] tabular-nums">₱115,800</span>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-[#f3f5f8] px-2.5 py-2 text-[10px] text-[#525d6e]">
            {isV1
              ? 'Draft 1 cannot reach the Managing Partner until EAR and non-VAT input tax rules pass.'
              : 'Draft 2 passed all fixed checks and waits for Managing Partner approval before sending.'}
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#525d6e]">
            5 departments · Harbourline Roasters Inc.
          </p>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#1c2430] sm:text-[19px]">
            Task Pipeline &amp; Approval Queue
          </h3>
        </div>
        <StatusPill tone="neutral">Sample runs</StatusPill>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-5">
        {KANBAN_COLUMNS.map((col) => (
          <div
            key={col.title}
            className="flex flex-col gap-2 rounded-xl border border-[#e5e9ef] bg-[#ebeff5] p-2"
          >
            <div className="flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#1c2430]">
                <span className="size-2 rounded-full" style={{ backgroundColor: col.dot }} />
                {col.title}
              </span>
              <span className="text-[10px] text-[#525d6e] tabular-nums">{col.cards.length}</span>
            </div>
            {col.cards.map((card) => (
              <div
                key={card.title}
                className="flex flex-1 flex-col justify-between rounded-lg border border-[#cbd2dc] bg-white p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
              >
                <div>
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#b8522e]">
                    {card.dept}
                  </span>
                  <p className="mt-1 text-[11.5px] font-semibold leading-snug text-[#1c2430]">
                    {card.title}
                  </p>
                </div>
                <p className="mt-3 text-[10px] text-[#525d6e]">{card.meta}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="grid gap-2 text-[10.5px] sm:grid-cols-3">
        <div className="flex items-center gap-2 rounded-lg border border-[#e5e9ef] bg-white px-2.5 py-1.5 text-[#1c2430]">
          <FileSpreadsheet aria-hidden className="size-3.5 text-[#1d6f52]" />
          BS balanced: A = L + E = ₱4,478,000
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#e5e9ef] bg-white px-2.5 py-1.5 text-[#1c2430]">
          <BookOpen aria-hidden className="size-3.5 text-[#b8522e]" />
          &gt;15% variance flags: 1010, 4010, 6050
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#e5e9ef] bg-white px-2.5 py-1.5 text-[#1c2430]">
          <UserCheck aria-hidden className="size-3.5 text-[#25344b]" />
          Nothing sends without Partner sign-off
        </div>
      </div>
    </div>
  );
}

function ConversationsScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#525d6e]">
            Advisory &amp; Client Care · 3 roles (2 AI, 1 auto)
          </p>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#1c2430] sm:text-[19px]">
            Client Conversations Inbox
          </h3>
        </div>
        <StatusPill tone="pass">
          <ShieldCheck aria-hidden className="size-3" />
          No invented rates
        </StatusPill>
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 md:grid-cols-[0.95fr_1.4fr]">
        <div className="flex flex-col gap-1.5 rounded-xl border border-[#e5e9ef] bg-white p-2.5">
          <div className="rounded-lg border border-[#f4cbbd] bg-[#fde2de]/45 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] font-semibold text-[#1c2430]">Marco Santos</span>
              <span className="text-[9.5px] font-semibold text-[#b8522e]">Draft ready</span>
            </div>
            <p className="mt-0.5 text-[10px] text-[#525d6e]">Harbourline Roasters Inc.</p>
            <p className="mt-1 truncate text-[10.5px] text-[#1c2430]">
              Question on Q3 EAR limit &amp; BIR dates
            </p>
          </div>
          <div className="rounded-lg border border-[#e5e9ef] bg-[#f8fafc] p-2.5">
            <span className="text-[11px] font-medium text-[#1c2430]">marco@example.com</span>
            <p className="mt-0.5 text-[10px] text-[#525d6e]">
              Sample contact only. All drafts stay inside Gmail until approved.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#e5e9ef] bg-white p-3.5">
          <div className="space-y-2.5">
            <div className="rounded-lg bg-[#f3f5f8] p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#525d6e]">
                <MessageSquareText aria-hidden className="size-3" />
                Client email · Marco Santos
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#1c2430]">
                Hi team, why was our full ₱85,000 representation expense not deductible this quarter, and when are our next BIR deadlines?
              </p>
            </div>

            <div className="rounded-lg border border-[#cbd2dc] bg-[#f8fafc] p-2.5">
              <div className="flex items-center justify-between gap-2 text-[10px]">
                <span className="font-semibold text-[#25344b]">Draft reply · Waiting for Partner</span>
                <StatusPill tone="warn">Draft only</StatusPill>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#1c2430]">
                Under RR 10-2002, EAR for sales of goods is capped at 0.50% of ₱3,200,000 (₱16,000 max), so ₱69,000 is disallowed in Q3. Sample filing dates: 2550Q (2026-10-26), 1601-EQ (2026-11-02), 0619-E (2026-11-10), and 1702Q (2026-11-30). No audit outcome is guaranteed.
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e9ef] pt-2 text-[10px] text-[#525d6e]">
            <span>Guardrail passed: zero invented tax rates or BIR audit guarantees</span>
            <span className="font-semibold text-[#166534]">Weekday review offered</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsScreen() {
  const taxBars = [
    { label: '2550Q VAT', value: 156000, display: '₱156,000', color: '#25344b' },
    { label: '1702Q Net', value: 115800, display: '₱115,800', color: '#b8522e' },
    { label: 'EAR cut', value: 69000, display: '₱69,000', color: '#9f2d20' },
    { label: '1601-EQ EWT', value: 19000, display: '₱19,000', color: '#1d6f52' },
    { label: 'Input VAT cut', value: 4800, display: '₱4,800', color: '#c97b2b' },
  ] as const;

  const max = 156000;

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#525d6e]">
            Philippine PFRS &amp; BIR Compliance · Sample period
          </p>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#1c2430] sm:text-[19px]">
            Close &amp; Tax Compliance Analytics
          </h3>
        </div>
        <StatusPill tone="neutral">0 httpRequest nodes</StatusPill>
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col justify-between rounded-xl border border-[#e5e9ef] bg-white p-3.5">
          <p className="text-[12px] font-semibold text-[#1c2430]">Q3 computed tax &amp; adjustments</p>
          <div className="mt-3 space-y-2.5">
            {taxBars.map((bar) => (
              <div key={bar.label}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[#1c2430]">{bar.label}</span>
                  <span className="font-semibold text-[#1c2430] tabular-nums">{bar.display}</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#e5e9ef]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.max(4, (bar.value / max) * 100)}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10px] text-[#525d6e]">
            All figures are sample Harbourline Roasters Inc. Q3 calculations for demonstration only.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#e5e9ef] bg-white p-3.5">
          <p className="text-[12px] font-semibold text-[#1c2430]">Deterministic rule checks</p>
          <div className="mt-2.5 space-y-2 text-[11px]">
            {[
              'Trial balance tie-out (DR = CR = ₱7,394,000)',
              'Balance sheet equation (A = L + E = ₱4,478,000)',
              'RR 10-2002 EAR cap (0.50% goods sales)',
              'EOPT RA 11976 input VAT invoice check',
              'EWT ATC rates & Form 2307 match',
              'CREATE Act 20% RCIT vs 2% MCIT',
            ].map((rule) => (
              <div key={rule} className="flex items-start gap-2">
                <CheckCircle2 aria-hidden className="mt-0.5 size-3.5 shrink-0 text-[#166534]" />
                <span className="text-[#1c2430]">{rule}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-[#f3f5f8] px-2.5 py-2 text-[10px] text-[#525d6e]">
            Role split across 5 departments: 10 AI agents draft and explain, 10 automations enforce math and rules.
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Crisp built-in interactive preview of the Alder & Finch Accounting 5-department, 20-role dashboard.
 * Uses the exact slate and terracotta palette of /accounting-demo with zero external image dependencies.
 */
export function AccountingDashboardPreview({
  tab,
  onSelectTab,
}: {
  tab: AccountingTabId;
  onSelectTab: (tab: AccountingTabId) => void;
}) {
  return (
    <div className="grid h-full w-full grid-cols-1 bg-[#f3f5f8] text-[#1c2430] md:grid-cols-[190px_1fr]">
      {/* Sidebar (desktop) */}
      <aside className="hidden flex-col justify-between border-r border-[#e5e9ef] bg-white p-3.5 md:flex">
        <div>
          <div className="flex items-center gap-2 border-b border-[#e5e9ef] pb-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#25344b] text-white">
              <Landmark aria-hidden className="size-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold leading-tight text-[#1c2430]">
                Alder &amp; Finch
              </p>
              <p className="truncate text-[10px] text-[#525d6e]">Accounting · PH</p>
            </div>
          </div>

          <nav aria-label="Accounting preview views" className="mt-3 flex flex-col gap-0.5">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const selected = item.id === tab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition-colors',
                    selected
                      ? 'bg-[#f4cbbd]/45 text-[#1c2430]'
                      : 'text-[#525d6e] hover:bg-[#f3f5f8] hover:text-[#1c2430]',
                  )}
                >
                  <Icon
                    aria-hidden
                    className={cn('size-3.5 shrink-0', selected ? 'text-[#b8522e]' : 'text-[#525d6e]')}
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rounded-xl border border-[#e5e9ef] bg-[#f3f5f8] p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#525d6e]">
            Built-in preview
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-[#1c2430]">
            20 roles (10 AI, 10 auto). Sample data for Harbourline Roasters Inc.
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3.5 sm:p-5">
        {tab === 'overview' && <OverviewScreen />}
        {tab === 'swarms' && <SwarmsScreen />}
        {tab === 'canvas' && <CanvasScreen />}
        {tab === 'kanban' && <KanbanScreen />}
        {tab === 'conversations' && <ConversationsScreen />}
        {tab === 'analytics' && <AnalyticsScreen />}
      </div>
    </div>
  );
}
