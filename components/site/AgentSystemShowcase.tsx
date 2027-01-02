'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  ExternalLink,
  FileSpreadsheet,
  HeartPulse,
  Kanban,
  Landmark,
  LayoutDashboard,
  Loader2,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Monitor,
  Package,
  PenLine,
  Play,
  Receipt,
  ShieldCheck,
  Stethoscope,
  Sun,
  UserCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { Reveal } from './Reveal';
import { Btn, Container, Heading, Label, cn } from './ui';

type BuildId = 'solar' | 'accounting' | 'clinic';
type ShowcaseTabId = 'overview' | 'swarms' | 'canvas' | 'kanban' | 'conversations' | 'analytics';

type ShowcaseTab = {
  id: ShowcaseTabId;
  label: string;
  shortLabel: string;
  hash: string;
  image?: string;
  alt?: string;
  title: string;
  caption: string;
  icon: LucideIcon;
};

type ScopeStat = {
  value: string;
  label: string;
  note: string;
};

type DepartmentLink = {
  slug: string;
  name: string;
  roles: string;
  icon: LucideIcon;
};

type BuildConfig = {
  id: BuildId;
  shortName: string;
  brand: string;
  industryTag: string;
  eyebrow: string;
  intro: string;
  baseUrl: string;
  displayPath: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHash: string;
  frameLabel: string;
  previewBadge: string;
  iframeTitlePrefix: string;
  stats: readonly ScopeStat[];
  tabs: readonly ShowcaseTab[];
  departments: readonly DepartmentLink[];
  honestyTitle: string;
  honestyBody: string;
};

const DASHBOARD_ORIGIN = 'https://ramonvallejera.com';

const SOLAR_BUILD: BuildConfig = {
  id: 'solar',
  shortName: 'Brightfold Solar',
  brand: 'Brightfold Solar',
  industryTag: 'Residential solar · 20 roles',
  eyebrow: 'Featured build · Brightfold Solar · Sample data',
  intro:
    'Explore the Brightfold Solar dashboard: 5 departments, 20 built roles (10 AI agents, 10 automations), and 15 pages connecting a 5-layer Brain & Memory and agent swarms to per-task n8n canvases. Preview six views below or click Try live to interact inside the frame.',
  baseUrl: `${DASHBOARD_ORIGIN}/agent-demo`,
  displayPath: 'ramonvallejera.com/agent-demo',
  primaryCtaLabel: 'Open full dashboard',
  secondaryCtaLabel: "Watch Dana\u2019s quote get fixed",
  secondaryCtaHash: 'task:sales-dana',
  frameLabel: '6 preview views · 15 pages live',
  previewBadge: 'Try live inside frame',
  iframeTitlePrefix: 'Interactive Brightfold Solar Agent Dashboard',
  stats: [
    { value: '20', label: 'Built roles', note: 'All 5 solar departments' },
    { value: '10', label: 'AI agents', note: 'Read, research, draft, and check' },
    { value: '10', label: 'Automations', note: 'Prices, parts, permits, and dates' },
    { value: '15', label: 'Dashboard pages', note: 'Brain, schedules, governance, RA 10173' },
  ],
  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      shortLabel: 'Overview',
      hash: 'home',
      image: '/media/agent-dashboard/home.webp?v=2',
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
      image: '/media/agent-dashboard/workflows.webp?v=2',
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
      image: '/media/agent-dashboard/canvas.webp?v=2',
      alt: 'Brightfold Solar per-task n8n workflow canvas paused at Step 5 where Price check catches the $8,200 vs $9,800 battery price mismatch before correcting BF-1042 to $17,700',
      title: 'The $8,200 vs $9,800 battery price catch',
      caption:
        "Replay Dana Whitlock\u2019s solar quote (BF-1042) step by step. When Sales drafts an $8,200 battery instead of the $9,800 list price, Price check sends it back and corrects the quote to $17,700 before you ever see the email.",
      icon: Play,
    },
    {
      id: 'kanban',
      label: 'Task Board',
      shortLabel: 'Tasks',
      hash: 'kanban',
      image: '/media/agent-dashboard/kanban.webp?v=2',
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
      image: '/media/agent-dashboard/conversations.webp?v=2',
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
      image: '/media/agent-dashboard/analytics.webp?v=2',
      alt: 'Brightfold Solar analytics view with weekly hand-offs comparison, average step times, department share donut chart, and message channels',
      title: 'Weekly analytics',
      caption:
        'Compare hand-offs against the prior period, inspect average step time by department, and track how many mistakes checks caught before you.',
      icon: BarChart3,
    },
  ],
  departments: [
    { slug: 'sales', name: 'Sales', roles: '4 AI · 1 auto', icon: PenLine },
    { slug: 'operations', name: 'Operations', roles: '1 AI · 3 auto', icon: CalendarCheck },
    { slug: 'finance', name: 'Finance', roles: '1 AI · 3 auto', icon: Receipt },
    { slug: 'marketing', name: 'Marketing', roles: '2 AI · 1 auto', icon: Megaphone },
    { slug: 'customer-care', name: 'Customer care', roles: '2 AI · 2 auto', icon: MessageCircle },
  ],
  honestyTitle: 'Sample data:',
  honestyBody:
    'Brightfold Solar is a made-up residential solar company with sample customer Dana Whitlock (quote BF-1042). All 5 departments are built as interactive sample workflows covering 20 roles total (10 AI agents and 10 automations across Sales, Operations, Finance, Marketing, and Customer care), backed by a 5-layer Brain & Memory model. Nothing runs against real customer data or sends without owner approval.',
};

const ACCOUNTING_BUILD: BuildConfig = {
  id: 'accounting',
  shortName: 'Alder & Finch Accounting',
  brand: 'Alder & Finch Accounting',
  industryTag: 'PH PFRS & BIR · 25 roles',
  eyebrow: 'Featured build · Alder & Finch Accounting · Sample data',
  intro:
    'Explore the Alder & Finch Accounting build (Makati, Metro Manila): 6 departments, 25 built roles (10 AI agents, 15 automations), 15 pages, Hybrid Google Sheets templates or read-only QuickBooks Online, and dedicated n8n App Nodes covering Period-End Close multi-form BIR filings (WTax 1601-C/0619-E/1601-EQ/1601-FQ, VAT 2550Q, 3% Percentage Tax 2551Q, ITR 1701Q/1702Q, 1604-C/2316), Q3 Interim FS & Selected Notes (with Annual AFS, Notes 1-11, SMR & Draft Audit Report on the Year-End workflow), RR 10-2002 EAR caps, and AI Tax Consultant advisory.',
  baseUrl: `${DASHBOARD_ORIGIN}/accounting-demo`,
  displayPath: 'ramonvallejera.com/accounting-demo',
  primaryCtaLabel: 'Open accounting demo',
  secondaryCtaLabel: 'Watch the RR 10-2002 EAR catch',
  secondaryCtaHash: 'task:tax-marco',
  frameLabel: '6 preview views · 15 pages live',
  previewBadge: 'Try live inside frame',
  iframeTitlePrefix: 'Interactive Alder & Finch Accounting Dashboard',
  stats: [
    { value: '25', label: 'Built roles', note: 'All 6 accounting departments' },
    { value: '10', label: 'AI agents', note: 'Read, research, draft, and check' },
    { value: '15', label: 'Automations', note: 'WTax, VAT, % Tax, ITR, FS tie-outs' },
    { value: '15', label: 'Dashboard pages', note: 'Brain, schedules, governance, BIR' },
  ],
  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      shortLabel: 'Overview',
      hash: 'home',
      image: '/media/accounting-dashboard/home.webp?v=2',
      alt: 'Alder and Finch Accounting dashboard overview showing 25 roles across 6 Philippine PFRS and BIR departments, weekly hand-offs, and Partner approvals',
      title: 'Philippine firm command overview',
      caption:
        'Tracks all 25 built roles (10 AI agents, 15 automations) across Hybrid Google Sheets and read-only QuickBooks Online workflows, highlighting WTax (1601-C, 0619-E/1601-EQ, 1601-FQ), VAT (2550Q), 3% Percentage Tax (2551Q), ITR (1701Q/1702Q), Q3 Interim FS & Selected Notes (plus Year-End Annual AFS, Notes 1-11, SMR & Draft Audit Report readiness), and pending Managing Partner approvals.',
      icon: LayoutDashboard,
    },
    {
      id: 'swarms',
      label: 'Swarms',
      shortLabel: 'Swarms',
      hash: 'flows',
      image: '/media/accounting-dashboard/workflows.webp?v=2',
      alt: 'Alder and Finch Accounting department swarm diagram across 6 departments including Period-End Close & BIR',
      title: '6-department swarm & Period-End Close',
      caption:
        'Switch across all 6 departments including the dedicated Period-End Close & BIR swarm (Period completeness gate, WTax engine, VAT & % Tax engine, ITR engine, and Cross-form BIR-to-FS tie-out) alongside PFRS FS & Notes builder, FS, Notes & Audit drafter, and AI Tax Consultant.',
      icon: Workflow,
    },
    {
      id: 'canvas',
      label: 'n8n Canvas',
      shortLabel: 'Canvas',
      hash: 'task:tax-marco',
      image: '/media/accounting-dashboard/canvas.webp?v=2',
      alt: 'Alder and Finch Accounting per-task n8n workflow canvas showing the RR 10-2002 EAR cap send-back loop and disallowed input VAT check',
      title: 'The RR 10-2002 EAR cap catch',
      caption:
        'Replay Harbourline Roasters Inc. Q3 tax review step by step. When ₱85,000 in entertainment, amusement, and recreation is claimed against ₱3,200,000 goods sales, the 0.50% cap enforces ₱16,000 max and sends back ₱69,000 disallowed.',
      icon: Play,
    },
    {
      id: 'kanban',
      label: 'Task Board',
      shortLabel: 'Tasks',
      hash: 'kanban',
      image: '/media/accounting-dashboard/kanban.webp?v=2',
      alt: 'Alder and Finch Accounting task board showing active roles and a five-column engagement and BIR filing queue ending with Partner approval',
      title: 'Month-end close & filing queue',
      caption:
        'Follows engagements across Client Onboarding, Bookkeeping & AP/AR, Financial Statements (Q3 Interim FS & Selected Notes, plus Year-End Annual AFS, Notes 1-11, SMR & Draft Audit Report), Taxation & BIR, Period-End Close & BIR (WTax, 2550Q/2551Q, ITR), and AI Tax Consultant advisory.',
      icon: Kanban,
    },
    {
      id: 'conversations',
      label: 'Conversations',
      shortLabel: 'Inbox',
      hash: 'chat',
      image: '/media/accounting-dashboard/conversations.webp?v=2',
      alt: 'Alder and Finch Accounting AI Tax Consultant and client conversations inbox showing Harbourline Roasters, Manila Bean, and Bayview Trading threads',
      title: 'AI Tax Consultant & client inbox',
      caption:
        'Drafts grounded replies for Marco Santos (marco@example.com), Elena Reyes (elena@example.com), and Bayview Trading Corp. covering BIR filing dates (1601-C, 2550Q, 2551Q, 1601-EQ, 1701Q/1702Q) and 8% flat vs 3% Percentage Tax comparisons with zero invented rates or audit guarantees.',
      icon: MessagesSquare,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      shortLabel: 'Analytics',
      hash: 'numbers',
      image: '/media/accounting-dashboard/analytics.webp?v=2',
      alt: 'Alder and Finch Accounting analytics view with weekly hand-offs, average step times, department share donut chart, and compliance metrics',
      title: 'Compliance & tie-out analytics',
      caption:
        'Summarizes sample computations across all 6 departments including 2550Q VAT (₱156,000), 1702Q CREATE Act reconciled net payable of ₱52,600 (Book NI ₱284,000 + ₱69,000 EAR disallowance = ₱353,000 taxable -> 20% RCIT ₱70,600 vs 2% MCIT ₱25,600 - ₱18,000 received 2307 CWT = ₱52,600 net 1702Q), EWT (₱19,000), balance sheet tie-outs (A = L + E = ₱4,478,000), and cross-form BIR-to-FS tie-out accuracy.',
      icon: BarChart3,
    },
  ],
  departments: [
    { slug: 'onboarding', name: 'Client Onboarding', roles: '2 AI · 2 auto', icon: UserCheck },
    { slug: 'bookkeeping', name: 'Bookkeeping & AP/AR', roles: '1 AI · 3 auto', icon: Receipt },
    {
      slug: 'financial-statements',
      name: 'Financial Statements (FS)',
      roles: '1 AI · 3 auto',
      icon: FileSpreadsheet,
    },
    { slug: 'taxation', name: 'Taxation & BIR Compliance', roles: '4 AI · 1 auto', icon: BookOpen },
    { slug: 'period-close', name: 'Period-End Close & BIR', roles: '0 AI · 5 auto', icon: CalendarCheck },
    { slug: 'advisory', name: 'Advisory & Client Care', roles: '2 AI · 1 auto', icon: MessageCircle },
  ],
  honestyTitle: 'Sample data:',
  honestyBody:
    'Alder & Finch Accounting is a made-up Makati, Metro Manila accounting firm with sample clients Harbourline Roasters Inc. (Marco Santos, marco@example.com), Manila Bean Coffee Studio (Elena Reyes, elena@example.com), and Bayview Trading Corp. All 6 departments cover 25 roles total (10 AI agents and 15 automations) built with Hybrid Google Sheets templates or read-only QuickBooks Online and dedicated n8n App Nodes. Figures follow Philippine PFRS and BIR rules for demonstration only; Draft Audit Reports require licensed External Auditor CPA signature before BIR or SEC filing, and nothing runs against live client books or sends without Managing Partner approval.',
};

const CLINIC_BUILD: BuildConfig = {
  id: 'clinic',
  shortName: 'Kalinaw Clinic',
  brand: 'Kalinaw Dental & Aesthetics',
  industryTag: 'Dental & aesthetics · 20 roles',
  eyebrow: 'Featured build · Kalinaw Dental & Aesthetics · Sample data',
  intro:
    'Explore the Kalinaw Dental & Aesthetics dashboard (BGC, Taguig, Metro Manila): 5 departments, 20 built roles (10 AI agents, 10 automations), and 15 pages connecting clinical safety guardrails, Chair 1-2 scheduling, Maxicare HMO billing (+12% VAT), post-visit care, and lot expiry audits. Preview six views below or click Try live to interact inside the frame.',
  baseUrl: `${DASHBOARD_ORIGIN}/clinic-demo`,
  displayPath: 'ramonvallejera.com/clinic-demo',
  primaryCtaLabel: 'Open clinic dashboard',
  secondaryCtaLabel: 'Watch the clinical guardrail catch',
  secondaryCtaHash: 'task:intake-camille',
  frameLabel: '6 preview views · 15 pages live',
  previewBadge: 'Try live inside frame',
  iframeTitlePrefix: 'Interactive Kalinaw Dental & Aesthetics Dashboard',
  stats: [
    { value: '20', label: 'Built roles', note: 'All 5 clinic departments' },
    { value: '10', label: 'AI agents', note: 'Triage, draft, summarize, check' },
    { value: '10', label: 'Automations', note: 'Safety, slots, HMO, lot expiry' },
    { value: '15', label: 'Dashboard pages', note: 'Brain, schedules, governance, RA 10173' },
  ],
  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      shortLabel: 'Overview',
      hash: 'home',
      image: '/media/clinic-dashboard/home.webp?v=2',
      alt: 'Kalinaw Dental & Aesthetics dashboard overview showing 20 roles, 235 weekly hand-offs, top-scoring Clinical guard roles, and 5 pending approvals',
      title: 'Clinic command overview',
      caption:
        'Tracks all 20 built roles (10 AI agents, 10 automations) for Kalinaw Dental & Aesthetics with 235 weekly hand-offs, 96% right first time, top-scoring Clinical guard checks, and pending Medical Director approvals.',
      icon: LayoutDashboard,
    },
    {
      id: 'swarms',
      label: 'Swarms',
      shortLabel: 'Swarms',
      hash: 'flows',
      image: '/media/clinic-dashboard/workflows.webp?v=2',
      alt: 'Kalinaw Clinic Patient Intake & Triage swarm diagram with 4 AI agents, Clinical guard n8n automation with send-back loop, Dr. Bianca Santos approval gate, and WhatsApp draft output',
      title: 'Clinical department swarms',
      caption:
        'Switch across Patient Intake & Triage, Appointment & Recall, Billing & HMO, Post-Visit Care, and Inventory & Expiry to see how AI agents pair with fixed n8n rule checks before Dr. Bianca Santos approves anything.',
      icon: Workflow,
    },
    {
      id: 'canvas',
      label: 'n8n Canvas',
      shortLabel: 'Canvas',
      hash: 'task:intake-camille',
      image: '/media/clinic-dashboard/canvas.webp?v=2',
      alt: 'Kalinaw Clinic per-task n8n workflow canvas paused at Step 5 of 9 where Clinical guard sends Camille Reyes draft 1 back for diagnosis, antibiotic dosage, outcome guarantee, and fee errors',
      title: 'The clinical guardrail catch',
      caption:
        "Replay Camille Reyes's molar sensitivity and veneer inquiry step by step. At Step 5 of 9, Clinical guard blocks impacted pericoronitis, 500mg amoxicillin, a permanent guarantee, and a misquoted ₱15,000 veneer fee before sending Draft 1 back.",
      icon: Play,
    },
    {
      id: 'kanban',
      label: 'Task Board',
      shortLabel: 'Tasks',
      hash: 'kanban',
      image: '/media/clinic-dashboard/kanban.webp?v=2',
      alt: 'Kalinaw Clinic task board showing role utilization and a five-column task pipeline with 16 tasks today and 5 waiting for Dr. Bianca Santos',
      title: 'Clinic task pipeline & approval queue',
      caption:
        'Follow 16 daily clinic tasks from Queued to Done, including Camille Draft 2, Chair 2 Thursday 10:00-11:00 AM hold with 15 min sterilization turnover, Maxicare LOA statements, and 6-month recall notes.',
      icon: Kanban,
    },
    {
      id: 'conversations',
      label: 'Conversations',
      shortLabel: 'Inbox',
      hash: 'chat',
      image: '/media/clinic-dashboard/conversations.webp?v=2',
      alt: 'Kalinaw Clinic conversations inbox with WhatsApp, Gmail, and Slack threads showing Camille Reyes triage inquiry and Draft 2 awaiting Dr. Bianca Santos',
      title: 'Patient & team conversations',
      caption:
        'Review sample WhatsApp, Gmail, and Slack threads across all 5 clinic departments alongside the RA 10173-checked draft prepared for Dr. Bianca Santos, or take over any thread directly.',
      icon: MessagesSquare,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      shortLabel: 'Analytics',
      hash: 'numbers',
      image: '/media/clinic-dashboard/analytics.webp?v=2',
      alt: 'Kalinaw Clinic analytics view comparing 235 weekly hand-offs against 212 last week, 5 mistakes caught before review, average step times, department share donut, and channel counts',
      title: 'Clinic weekly analytics',
      caption:
        'Compare 235 hand-offs against 212 last week (+11%), inspect 5 mistakes caught before doctor review, check average step times across all 5 departments, and view channel volume across WhatsApp, Gmail, Slack, and Airtable.',
      icon: BarChart3,
    },
  ],
  departments: [
    { slug: 'intake', name: 'Patient Intake & Triage', roles: '4 AI · 1 auto', icon: Stethoscope },
    { slug: 'scheduling', name: 'Appointment & Recall', roles: '1 AI · 2 auto', icon: CalendarCheck },
    { slug: 'billing-hmo', name: 'Billing & HMO', roles: '1 AI · 3 auto', icon: Receipt },
    { slug: 'post-care', name: 'Post-Visit Care', roles: '2 AI · 2 auto', icon: MessageCircle },
    { slug: 'inventory', name: 'Inventory & Expiry', roles: '2 AI · 2 auto', icon: Package },
  ],
  honestyTitle: 'Sample data:',
  honestyBody:
    'Kalinaw Dental & Aesthetics is a made-up BGC, Taguig clinic led by Medical Director Dr. Bianca Santos with sample patient Camille Reyes (camille@example.com). All 5 departments cover 20 roles total (10 AI agents and 10 automations across Patient Intake & Triage, Appointment & Recall, Billing & HMO, Post-Visit Care, and Inventory & Expiry). No real patient records, medical advice, or messages are sent without doctor approval.',
};

/** The two Philippine firms come first. */
const BUILDS: readonly BuildConfig[] = [CLINIC_BUILD, ACCOUNTING_BUILD, SOLAR_BUILD];

/** Plain words for the homepage. /work keeps each build's detailed intro. */
const HOME_INTRO: Record<BuildId, string> = {
  clinic:
    'A sample dental and skin clinic in BGC, Taguig. AI drafts patient replies, sets appointments, and prepares HMO bills. The doctor approves before anything is sent.',
  accounting:
    'A sample accounting firm in Makati. AI sorts client files, prepares BIR forms, and drafts replies. A partner approves before anything is sent.',
  solar:
    'A sample solar company. AI answers new inquiries, drafts quotes, and follows up. The owner approves before anything is sent.',
};
const IMAGE_BUILDS: readonly BuildConfig[] = BUILDS;
const BUILD_ICONS: Record<BuildId, LucideIcon> = {
  solar: Sun,
  accounting: Landmark,
  clinic: HeartPulse,
};

function imageKey(buildId: BuildId, tabId: ShowcaseTabId): string {
  return `${buildId}:${tabId}`;
}

const LOGICAL_W = 1440;
const LOGICAL_H = 900;

function DashboardSkeletonUnderlay({ tone = 'solar' }: { tone?: 'solar' | 'clinic' }) {
  const isClinic = tone === 'clinic';
  return (
    <div
      aria-hidden
      className={cn(
        'absolute inset-0 z-0 grid grid-cols-[18%_1fr] gap-3 p-3 sm:gap-4 sm:p-4',
        isClinic ? 'bg-[#f3f5f8]' : 'bg-[#f1f0eb]',
      )}
    >
      <div
        className={cn(
          'flex flex-col gap-2 rounded-xl p-2.5 sm:p-3',
          isClinic ? 'bg-[#e6edf0]' : 'bg-[#e7e5de]',
        )}
      >
        <div className={cn('h-4 w-3/4 rounded', isClinic ? 'bg-[#c6ece5]' : 'bg-[#d9d6ce]')} />
        <div className={cn('mt-2 h-2.5 w-full rounded', isClinic ? 'bg-[#d8e3e7]' : 'bg-[#dfdcd5]')} />
        <div className={cn('h-2.5 w-5/6 rounded', isClinic ? 'bg-[#d8e3e7]' : 'bg-[#dfdcd5]')} />
        <div className={cn('h-2.5 w-4/5 rounded', isClinic ? 'bg-[#d8e3e7]' : 'bg-[#dfdcd5]')} />
        <div className={cn('h-2.5 w-2/3 rounded', isClinic ? 'bg-[#d8e3e7]' : 'bg-[#dfdcd5]')} />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className={cn('h-5 w-1/3 rounded', isClinic ? 'bg-[#dce5e9]' : 'bg-[#e2dfd7]')} />
          <div className={cn('h-5 w-1/5 rounded-full', isClinic ? 'bg-[#c6ece5]' : 'bg-[#e2dfd7]')} />
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className={cn('h-16 rounded-xl sm:h-20', isClinic ? 'bg-white' : 'bg-[#e9e7e1]')} />
          <div className={cn('h-16 rounded-xl sm:h-20', isClinic ? 'bg-white' : 'bg-[#e9e7e1]')} />
          <div className={cn('h-16 rounded-xl sm:h-20', isClinic ? 'bg-white' : 'bg-[#e9e7e1]')} />
        </div>
        <div className={cn('min-h-0 flex-1 rounded-xl', isClinic ? 'bg-white' : 'bg-[#e9e7e1]')} />
      </div>
    </div>
  );
}

function ScaledDashboardFrame({
  baseUrl,
  hash,
  title,
  bgClass = 'bg-[#f1f0eb]',
  onHashChange,
}: {
  baseUrl: string;
  hash: string;
  title: string;
  bgClass?: string;
  onHashChange?: (hash: string) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const bridgeReadyRef = useRef(false);
  const latestHashRef = useRef(hash);
  const onHashChangeRef = useRef(onHashChange);
  const [initialSrc] = useState(() => `${baseUrl}#${hash}`);
  const [iframeSrc, setIframeSrc] = useState(initialSrc);
  const [scale, setScale] = useState(1);
  const [measured, setMeasured] = useState(false);
  const [frameReady, setFrameReady] = useState(false);

  useEffect(() => {
    latestHashRef.current = hash;
  }, [hash]);

  useEffect(() => {
    onHashChangeRef.current = onHashChange;
  }, [onHashChange]);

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
      if (typeof data !== 'object' || data === null) return;
      const msg = data as { type?: unknown; hash?: unknown };
      if (msg.type === 'bfs:ready') {
        bridgeReadyRef.current = true;
        setFrameReady(true);
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'bfs:navigate', hash: latestHashRef.current },
          DASHBOARD_ORIGIN,
        );
      } else if (msg.type === 'bfs:hash' && typeof msg.hash === 'string') {
        onHashChangeRef.current?.(msg.hash);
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
          'border-0 transition-opacity duration-200',
          bgClass,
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
 * Browser-framed dashboard showcase featuring Brightfold Solar, Alder & Finch Accounting, and
 * Kalinaw Dental & Aesthetics 5-department, 20-role sample systems. Matches Raijuu's semantic
 * tokens across light and dark scopes.
 */
export function AgentSystemShowcase({ variant = 'home' }: { variant?: 'home' | 'work' }) {
  const [buildId, setBuildId] = useState<BuildId>('clinic');
  const [activeTabId, setActiveTabId] = useState<ShowcaseTabId>('overview');
  const [liveMode, setLiveMode] = useState(false);
  const [liveHash, setLiveHash] = useState<string | null>(null);
  const [preloadAll, setPreloadAll] = useState(false);
  const [loadedKeys, setLoadedKeys] = useState<Partial<Record<string, boolean>>>({});
  const [lastLoadedByBuild, setLastLoadedByBuild] = useState<Partial<Record<BuildId, ShowcaseTabId>>>({});
  const [underlayByBuild, setUnderlayByBuild] = useState<Partial<Record<BuildId, ShowcaseTabId>>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<Partial<Record<string, HTMLImageElement | null>>>({});
  const buildTabRefs = useRef<Partial<Record<BuildId, HTMLButtonElement | null>>>({});
  const viewTabRefs = useRef<Partial<Record<ShowcaseTabId, HTMLButtonElement | null>>>({});
  const activeTabIdRef = useRef<ShowcaseTabId>('overview');
  const reduced = useHydratedReducedMotion();
  const uid = useId();
  const headingId = variant === 'work' ? 'work-multi-agent-h' : 'multi-agent-system-h';

  const activeBuild = BUILDS.find((build) => build.id === buildId) ?? CLINIC_BUILD;
  const usesImagePreview = true;
  const viewportBgClass = activeBuild.id === 'solar' ? 'bg-[#f1f0eb]' : 'bg-[#f3f5f8]';

  useEffect(() => {
    activeTabIdRef.current = activeTabId;
  }, [activeTabId]);

  const markLoaded = useCallback((bId: BuildId, tId: ShowcaseTabId) => {
    const key = imageKey(bId, tId);
    setLoadedKeys((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    if (tId === activeTabIdRef.current) {
      setLastLoadedByBuild((prev) => (prev[bId] === tId ? prev : { ...prev, [bId]: tId }));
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
    if (!usesImagePreview) return;
    const alreadyComplete: { bId: BuildId; tId: ShowcaseTabId }[] = [];
    for (const build of IMAGE_BUILDS) {
      for (const tab of build.tabs) {
        const el = imgRefs.current[imageKey(build.id, tab.id)];
        if (el && el.complete && el.naturalWidth > 0) {
          alreadyComplete.push({ bId: build.id, tId: tab.id });
        }
      }
    }
    if (alreadyComplete.length === 0) return;

    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      for (const item of alreadyComplete) {
        markLoaded(item.bId, item.tId);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [markLoaded, preloadAll, usesImagePreview]);

  const handleSelectBuild = (next: BuildId) => {
    if (next === buildId) return;
    setBuildId(next);
    setLiveMode(false);
    setLiveHash(null);
    if (next !== 'accounting') {
      setPreloadAll(true);
    }
  };

  const handleExitLiveMode = () => {
    setLiveMode(false);
    setLiveHash(null);
  };

  const handleSelectTab = (id: ShowcaseTabId) => {
    if (usesImagePreview) {
      setPreloadAll(true);
      const currentBuildId = activeBuild.id;
      const currentLoaded = Boolean(loadedKeys[imageKey(currentBuildId, activeTabId)]);
      const nextLoaded = Boolean(loadedKeys[imageKey(currentBuildId, id)]);
      const prevLast = lastLoadedByBuild[currentBuildId];

      if (id !== activeTabId) {
        if (currentLoaded) {
          setUnderlayByBuild((prev) => ({ ...prev, [currentBuildId]: activeTabId }));
        } else if (prevLast) {
          setUnderlayByBuild((prev) => ({ ...prev, [currentBuildId]: prevLast }));
        }
      }
      if (nextLoaded) {
        setLastLoadedByBuild((prev) => ({ ...prev, [currentBuildId]: id }));
      }
    }

    setLiveHash(null);
    if (id === activeTabId) return;
    activeTabIdRef.current = id;
    setActiveTabId(id);
  };

  const handleBuildKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % BUILDS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + BUILDS.length) % BUILDS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = BUILDS.length - 1;
    if (nextIndex === -1) return;

    event.preventDefault();
    const target = BUILDS[nextIndex];
    handleSelectBuild(target.id);
    buildTabRefs.current[target.id]?.focus();
  };

  const handleViewKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const tabs = activeBuild.tabs;
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === -1) return;

    event.preventDefault();
    const target = tabs[nextIndex];
    handleSelectTab(target.id);
    viewTabRefs.current[target.id]?.focus();
  };

  const activeTab = activeBuild.tabs.find((item) => item.id === activeTabId) ?? activeBuild.tabs[0];
  const displayHash = liveMode && liveHash ? liveHash : activeTab.hash;
  const activeUrl = `${activeBuild.baseUrl}#${displayHash}`;
  const secondaryUrl = `${activeBuild.baseUrl}#${activeBuild.secondaryCtaHash}`;
  const activeLoaded = Boolean(loadedKeys[imageKey(activeBuild.id, activeTab.id)]);
  const lastLoadedId = lastLoadedByBuild[activeBuild.id] ?? null;
  const underlayId = underlayByBuild[activeBuild.id] ?? null;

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
            <Label>{activeBuild.eyebrow}</Label>
            <Heading
              id={headingId}
              lines={variant === 'home' ? ['See an AI team', 'at work.'] : ['Multi-AI Agentic', 'Workflow System']}
              tone="band"
              enter="lines"
              className="mt-5"
            />
          </div>
          <Reveal delay={120}>
            <p className="max-w-lg text-[15.5px] leading-relaxed text-dim">{variant === 'home' ? HOME_INTRO[activeBuild.id] : activeBuild.intro}</p>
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

        {/* Industry / build switcher */}
        <div className="mt-9 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Choose agent system build"
            className="flex w-full flex-col gap-1 rounded-2xl border border-fg/14 bg-canvas p-1 sm:inline-flex sm:w-auto sm:max-w-full sm:flex-row sm:flex-nowrap sm:items-center sm:self-start sm:rounded-full"
          >
            {BUILDS.map((build, index) => {
              const selected = build.id === activeBuild.id;
              const Icon = BUILD_ICONS[build.id];
              return (
                <button
                  key={build.id}
                  ref={(el) => {
                    buildTabRefs.current[build.id] = el;
                  }}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  onPointerEnter={() => build.id !== 'accounting' && setPreloadAll(true)}
                  onFocus={() => build.id !== 'accounting' && setPreloadAll(true)}
                  onKeyDown={(e) => handleBuildKeyDown(e, index)}
                  onClick={() => handleSelectBuild(build.id)}
                  className={cn(
                    'relative inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:shrink-0 sm:rounded-full',
                    selected ? 'text-[#0b0d10]' : 'text-dim hover:text-fg',
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId={`agent-build-pill-${uid}`}
                      transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                      className="absolute inset-0 rounded-xl bg-[#FFD60A] sm:rounded-full"
                    />
                  ) : null}
                  <Icon aria-hidden className="relative z-10 size-3.5 shrink-0" />
                  <span className="relative z-10 whitespace-nowrap">{build.shortName}</span>
                </button>
              );
            })}
          </div>

          <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-dim">
            {BUILDS.length} industry builds · {activeBuild.industryTag}
          </p>
        </div>

        {/* Honest 5-department, 20-role scope strip */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/14 bg-fg/14 lg:grid-cols-4">
          {activeBuild.stats.map((item) => (
            <div key={`${activeBuild.id}-${item.label}`} className="bg-raised px-5 py-4 sm:py-5">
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
            {activeBuild.tabs.map((item, index) => {
              const Icon = item.icon;
              const selected = item.id === activeTab.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    viewTabRefs.current[item.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  onPointerEnter={() => usesImagePreview && setPreloadAll(true)}
                  onFocus={() => usesImagePreview && setPreloadAll(true)}
                  onKeyDown={(e) => handleViewKeyDown(e, index)}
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
            {liveMode ? 'Interactive mode active' : activeBuild.frameLabel}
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
                  {activeBuild.displayPath}#{displayHash}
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
                  onClick={handleExitLiveMode}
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
            className={cn(
              'relative w-full overflow-hidden',
              usesImagePreview
                ? cn('aspect-[16/10]', viewportBgClass)
                : 'min-h-[380px] bg-[#f3f5f8] sm:aspect-[16/10] sm:min-h-0',
            )}
          >
            {usesImagePreview ? (
              <>
                {lastLoadedId === null && !activeLoaded ? (
                  <DashboardSkeletonUnderlay tone={activeBuild.id === 'clinic' ? 'clinic' : 'solar'} />
                ) : null}

                {IMAGE_BUILDS.map((build) =>
                  build.tabs.map((item) => {
                    const key = imageKey(build.id, item.id);
                    const isBuildActive = build.id === activeBuild.id;
                    const isItemLoaded = Boolean(loadedKeys[key]);
                    const shouldMount =
                      isBuildActive &&
                      (preloadAll || item.id === 'overview' || item.id === activeTab.id || isItemLoaded);
                    const keepWarm = !isBuildActive && (preloadAll || isItemLoaded);
                    if ((!shouldMount && !keepWarm) || !item.image) return null;

                    const isActive = isBuildActive && item.id === activeTab.id;
                    const isHoldover =
                      isBuildActive &&
                      !isActive &&
                      (item.id === underlayId || (!activeLoaded && item.id === lastLoadedId));
                    const isVisible = isActive ? activeLoaded || lastLoadedId === null : isHoldover;
                    const zClass = isActive ? 'z-10' : isHoldover ? 'z-[5]' : 'z-0 pointer-events-none';

                    return (
                      <img
                        key={key}
                        ref={(el) => {
                          imgRefs.current[key] = el;
                        }}
                        src={item.image}
                        alt={isActive ? (item.alt ?? '') : ''}
                        aria-hidden={!isActive || undefined}
                        width={1600}
                        height={1000}
                        loading="eager"
                        decoding="async"
                        fetchPriority={isActive ? 'high' : 'low'}
                        onLoad={() => markLoaded(build.id, item.id)}
                        className={cn(
                          'absolute inset-0 h-full w-full object-cover object-top',
                          isActive && !reduced && 'transition-opacity duration-200 ease-out',
                          zClass,
                          isVisible ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    );
                  }),
                )}
              </>
            ) : null}

            {liveMode ? (
              <ScaledDashboardFrame
                key={activeBuild.id}
                baseUrl={activeBuild.baseUrl}
                hash={activeTab.hash}
                title={`${activeBuild.iframeTitlePrefix}: ${activeTab.label}`}
                bgClass={viewportBgClass}
                onHashChange={setLiveHash}
              />
            ) : (
              <>
                {usesImagePreview && !activeLoaded && lastLoadedId !== null ? (
                  <div className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#0b0d10]/90 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm sm:top-4 sm:right-4">
                    <Loader2 aria-hidden className="size-3 animate-spin text-[#FFD60A]" />
                    Loading {activeTab.shortLabel}...
                  </div>
                ) : null}

                {usesImagePreview ? (
                  <button
                    type="button"
                    onClick={() => setLiveMode(true)}
                    className="z-20 hidden cursor-pointer items-center gap-2 rounded-full bg-[#0b0d10] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75)] transition-transform hover:scale-[1.02] hover:bg-[#1a1d22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A] sm:absolute sm:right-4 sm:bottom-4 sm:inline-flex"
                  >
                    <Play aria-hidden className="size-3.5 text-[#FFD60A]" />
                    {activeBuild.previewBadge}
                  </button>
                ) : null}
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
                  onClick={handleExitLiveMode}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border border-fg/20 bg-canvas px-4 text-[13px] font-medium text-fg transition-colors hover:border-fg/40"
                >
                  Exit live view
                </button>
              ) : null}
              <Btn
                href={activeBuild.baseUrl}
                variant="volt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                {activeBuild.primaryCtaLabel}
              </Btn>
              <Btn
                href={secondaryUrl}
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                {activeBuild.secondaryCtaLabel}
              </Btn>
            </div>
          </div>
        </div>

        {/* Department Quick-Jump Row */}
        <div
          className={cn(
            'mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2',
            activeBuild.departments.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-5',
          )}
        >
          {activeBuild.departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <a
                key={`${activeBuild.id}-${dept.slug}`}
                href={`${activeBuild.baseUrl}#${dept.slug}`}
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
            <strong className="text-fg">{activeBuild.honestyTitle}</strong> {activeBuild.honestyBody}
          </span>
        </p>
      </Container>
    </section>
  );
}
