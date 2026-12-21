'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useTransition } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { sendSiteInquiry, type SiteInquiryInput } from '@/app/actions/site-inquiry';
import { ARTICLES, BUSINESS_TYPES, LEAD_VOLUME, NEEDS, WORK, formatDate } from '@/lib/site/content';
import { Btn, Chip, cn } from './ui';

const field =
  'w-full rounded-xl border border-white/15 bg-[#0b0d10] px-4 py-3 text-[15px] text-[#f2f3ee] outline-none transition-colors placeholder:text-[#9ea39e]/60 focus:border-[#FFD60A] focus:ring-2 focus:ring-[#FFD60A]/30';
const labelCls = 'font-label mb-2 block text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]';

function useSubmit() {
  const [pending, start] = useTransition();
  const [state, setState] = useState<{ ok: boolean; message: string } | null>(null);
  const submit = (input: SiteInquiryInput) =>
    start(async () => {
      const res = await sendSiteInquiry(input);
      setState({ ok: res.ok, message: res.ok ? '' : res.message });
    });
  return { pending, state, submit };
}

function DarkChoiceRow({
  label,
  options,
  value,
  set,
}: {
  label: string;
  options: readonly string[];
  value: string | null;
  set: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <span className={labelCls}>{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => set(opt)}
              className={cn(
                'rounded-full border px-3.5 py-2 text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD60A]',
                active
                  ? 'border-[#FFD60A] bg-[#FFD60A] text-[#0b0d10]'
                  : 'border-white/15 bg-[#0b0d10] text-[#f2f3ee] hover:border-[#FFD60A]/60 hover:text-[#FFD60A]',
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Consent({ checked, set }: { checked: boolean; set: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#9ea39e]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => set(e.target.checked)}
        className="mt-1 size-4 shrink-0 rounded border-white/25 bg-[#0b0d10] accent-[#FFD60A] focus-visible:ring-2 focus-visible:ring-[#FFD60A]"
        required
      />
      <span>
        OK to reply by email about this request. See our{' '}
        <Link href="/privacy" className="text-[#f2f3ee] underline decoration-[#FFD60A]/70 underline-offset-4 hover:text-[#FFD60A]">
          privacy policy
        </Link>
        . Quick questions first? Check the{' '}
        <Link href="/faq" className="text-[#f2f3ee] underline decoration-[#FFD60A]/70 underline-offset-4 hover:text-[#FFD60A]">
          FAQ
        </Link>
        .
      </span>
    </label>
  );
}

function Done({ title, text }: { title: string; text: string }) {
  return (
    <div role="status" className="rounded-2xl border border-[#FFD60A]/45 bg-[#13161b] p-8 text-[#f2f3ee]">
      <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#FFD60A]">
        <CheckCircle2 className="size-4" aria-hidden /> Received
      </p>
      <p className="font-display mt-4 text-3xl font-semibold tracking-[-0.03em]">{title}</p>
      <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-[#9ea39e]">{text}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Btn href="/work" variant="ghost">
          Browse working builds
        </Btn>
      </div>
    </div>
  );
}

/* --------- Book a call --------- */

export function BookForm({
  initial,
}: {
  initial: { type?: string; need?: string; plan?: string; billing?: string; team?: string };
}) {
  const teamSizes = ['1-5', '6-20', '21-100', '100+'] as const;
  const [type, setType] = useState<string | null>(initial.type && BUSINESS_TYPES.includes(initial.type) ? initial.type : null);
  const [need, setNeed] = useState<string | null>(initial.need && NEEDS.includes(initial.need) ? initial.need : null);
  const [leads, setLeads] = useState<string | null>(null);
  const [team] = useState<string | null>(
    initial.team && (teamSizes as readonly string[]).includes(initial.team) ? initial.team : null,
  );
  const [consent, setConsent] = useState(false);
  const { pending, state, submit } = useSubmit();

  const billingLabel =
    initial.billing === 'annual' ? 'Annual' : initial.billing === 'monthly' ? 'Monthly' : null;
  const planName = initial.plan ? initial.plan.charAt(0).toUpperCase() + initial.plan.slice(1) : null;
  const planDisplay = planName ? (billingLabel ? `${planName} (${billingLabel})` : planName) : null;
  const brief = [
    ['Business type', type],
    ['What you need', need],
    ...(team ? ([['Team size', team]] as const) : []),
    ['Monthly leads', leads],
    ['Plan', planDisplay],
  ] as const;

  if (state?.ok) {
    return (
      <Done
        title="Thanks. We will reply today."
        text="We will send times for a 20-minute call and review your current site and lead flow before we talk."
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.25fr]">
      <aside className="h-fit rounded-2xl border border-white/15 bg-[#13161b] p-6 sm:p-7 lg:sticky lg:top-28">
        <p className="font-label flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#f2f3ee]">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.8)]" />
            Your brief
          </span>
          <span className="text-[#9ea39e]">
            {brief.filter(([, v]) => v).length} / {brief.length} picked
          </span>
        </p>
        <dl className="mt-5 divide-y divide-white/12">
          {brief.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">{k}</dt>
              <dd className={v ? 'font-medium text-[#FFD60A]' : 'text-[#9ea39e]/70'}>{v ?? 'Not picked'}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 border-t border-white/12 pt-6">
          <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">What happens next</p>
          <ol className="mt-4 space-y-3.5 text-sm text-[#f2f3ee]">
            {[
              'We read your brief and inspect your current website.',
              'We email times for a focused 20-minute call.',
              'You leave with a clear 14-day build plan.',
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="font-label pt-0.5 text-[11px] text-[#FFD60A]">0{i + 1}</span>
                <span className="text-[#9ea39e]">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-7 border-t border-white/12 pt-5 text-xs leading-relaxed text-[#9ea39e]">
          Prefer answers before booking? Read our{' '}
          <Link href="/faq" className="text-[#f2f3ee] underline decoration-[#FFD60A]/70 underline-offset-4 hover:text-[#FFD60A]">
            full FAQ
          </Link>{' '}
          or{' '}
          <Link href="/pricing" className="text-[#f2f3ee] underline decoration-[#FFD60A]/70 underline-offset-4 hover:text-[#FFD60A]">
            compare plans
          </Link>
          .
        </p>
      </aside>

      <form
        className="space-y-6 rounded-2xl border border-white/15 bg-[#13161b] p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const rawMessage = String(f.get('message') ?? '').trim();
          const teamNote = team ? `Team size: ${team}` : '';
          const combinedMessage = [teamNote, rawMessage].filter(Boolean).join(' | ');
          submit({
            kind: 'book',
            name: String(f.get('name') ?? ''),
            email: String(f.get('email') ?? ''),
            business: String(f.get('business') ?? ''),
            message: combinedMessage,
            type: type ?? undefined,
            need: need ?? undefined,
            leads: leads ?? undefined,
            plan: planDisplay ?? initial.plan,
            consent,
          });
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="b-name" className={labelCls}>01 Your name</label>
            <input id="b-name" name="name" required minLength={2} autoComplete="name" placeholder="Full name" className={field} />
          </div>
          <div>
            <label htmlFor="b-email" className={labelCls}>02 Email</label>
            <input id="b-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
          </div>
        </div>
        <div>
          <label htmlFor="b-business" className={labelCls}>03 Business or website</label>
          <input id="b-business" name="business" autoComplete="organization" placeholder="Company name or URL" className={field} />
        </div>
        <fieldset className="space-y-5">
          <legend className="sr-only">Your business and needs</legend>
          <DarkChoiceRow label="04 Business type" options={BUSINESS_TYPES} value={type} set={setType} />
          <DarkChoiceRow label="05 What you need" options={NEEDS} value={need} set={setNeed} />
          <DarkChoiceRow label="06 Monthly leads" options={LEAD_VOLUME} value={leads} set={setLeads} />
        </fieldset>
        <div>
          <label htmlFor="b-msg" className={labelCls}>07 Where do leads go quiet today?</label>
          <textarea
            id="b-msg"
            name="message"
            rows={4}
            placeholder="Missed calls, slow ad follow-up, manual invoice checks, or an outdated site."
            className={field}
          />
        </div>
        <Consent checked={consent} set={setConsent} />
        {state && !state.ok ? (
          <p role="alert" className="rounded-xl border border-[#fca5a5]/30 bg-[#fca5a5]/10 px-4 py-3 text-sm text-[#fca5a5]">
            {state.message}
          </p>
        ) : null}
        <Btn type="submit" variant="volt" disabled={pending} className="w-full justify-between">
          {pending ? 'Sending...' : 'Request a 20-minute call'}
        </Btn>
      </form>
    </div>
  );
}

/* --------- Contact --------- */

const TOPICS = ['A new project', 'A running build', 'An invoice', 'Something else'] as const;

export function ContactForm() {
  const [topic, setTopic] = useState<string | null>(TOPICS[0]);
  const [consent, setConsent] = useState(false);
  const { pending, state, submit } = useSubmit();

  if (state?.ok) {
    return (
      <Done
        title="Message received."
        text="A person on the Raijuu AI team will reply within one working day."
      />
    );
  }

  return (
    <form
      className="space-y-5 rounded-2xl border border-white/15 bg-[#13161b] p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          kind: 'contact',
          name: String(f.get('name') ?? ''),
          email: String(f.get('email') ?? ''),
          message: String(f.get('message') ?? ''),
          topic: topic ?? undefined,
          consent,
        });
      }}
    >
      <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#f2f3ee]">
        <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.8)]" />
        Send a message
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelCls}>01 Name</label>
          <input id="c-name" name="name" required minLength={2} autoComplete="name" placeholder="Full name" className={field} />
        </div>
        <div>
          <label htmlFor="c-email" className={labelCls}>02 Email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
        </div>
      </div>
      <DarkChoiceRow label="03 What is it about?" options={TOPICS} value={topic} set={setTopic} />
      <div>
        <label htmlFor="c-msg" className={labelCls}>04 Message</label>
        <textarea id="c-msg" name="message" rows={5} required minLength={10} placeholder="Share a bit of context so we can give a direct answer." className={field} />
      </div>
      <Consent checked={consent} set={setConsent} />
      {state && !state.ok ? (
        <p role="alert" className="rounded-xl border border-[#fca5a5]/30 bg-[#fca5a5]/10 px-4 py-3 text-sm text-[#fca5a5]">
          {state.message}
        </p>
      ) : null}
      <Btn type="submit" variant="volt" disabled={pending}>
        {pending ? 'Sending...' : 'Send message'}
      </Btn>
    </form>
  );
}

/* --------- Newsletter --------- */

export function NewsletterForm() {
  const { pending, state, submit } = useSubmit();
  if (state?.ok) {
    return (
      <p role="status" className="inline-flex items-center gap-2 rounded-full border border-[#FFD60A]/45 bg-[#FFD60A]/10 px-5 py-2.5 text-sm font-medium text-[#FFD60A]">
        <CheckCircle2 className="size-4" aria-hidden /> You are subscribed. One practical note a month.
      </p>
    );
  }
  return (
    <form
      className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:flex-wrap"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({ kind: 'newsletter', email: String(f.get('email') ?? ''), message: 'Newsletter signup', consent: true });
      }}
    >
      <label htmlFor="n-email" className="sr-only">Email address</label>
      <input
        id="n-email"
        name="email"
        type="email"
        required
        placeholder="you@company.com"
        className={cn(field, 'flex-1 rounded-full bg-[#0b0d10] px-5')}
      />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFD60A] px-6 text-sm font-semibold text-[#0b0d10] transition-transform hover:bg-[#f2f3ee] active:scale-[0.97] disabled:opacity-60"
      >
        {pending ? 'Joining...' : 'Subscribe'} <ArrowRight className="size-4" aria-hidden />
      </button>
      {state && !state.ok ? (
        <p role="alert" className="w-full text-sm text-[#fca5a5]">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

/* --------- Scripted chat replay (not a live bot) --------- */

const SCRIPT = [
  { from: 'bot', text: 'Hi there. Looking to automate replies, build a site, or fix a funnel?' },
  { from: 'you', text: 'Can you text back callers we miss after closing?' },
  { from: 'bot', text: 'Yes. Callers receive a plain SMS in seconds with a booking link. Want to pick a 20-minute walkthrough?' },
  { from: 'you', text: 'Sure, Thursday morning works.' },
  { from: 'bot', text: 'Done. Held for Thursday at 10:00, confirmation emailed.' },
] as const;

export function ChatDemo() {
  const [count, setCount] = useState(1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !timer) {
        timer = setInterval(() => {
          setCount((c) => {
            if (c >= SCRIPT.length) {
              clearInterval(timer);
              return c;
            }
            return c + 1;
          });
        }, 1400);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} className="rounded-2xl border border-white/15 bg-[#13161b] p-6 sm:p-7">
      <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#FFD60A]">
        <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-[#FFD60A]" />
        Site chat replay
      </p>
      <p className="mt-1.5 text-sm text-[#9ea39e]">A scripted example of the booking chat we embed on client sites.</p>
      <ul className="mt-6 space-y-3" aria-live="polite">
        {SCRIPT.slice(0, count).map((m, i) => (
          <li key={i} className={cn('log-row flex', m.from === 'you' ? 'justify-end' : 'justify-start')}>
            <span
              className={cn(
                'max-w-[84%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-snug',
                m.from === 'you'
                  ? 'rounded-br-sm bg-[#FFD60A] font-medium text-[#0b0d10]'
                  : 'rounded-bl-sm border border-white/12 bg-[#0b0d10] text-[#f2f3ee]',
              )}
            >
              {m.text}
            </span>
          </li>
        ))}
      </ul>
      <p className="font-label mt-6 text-[10.5px] uppercase tracking-[0.12em] text-[#9ea39e]">
        Replay demo · Target reply under 10s
      </p>
    </div>
  );
}

/* --------- Filterable Work Grid --------- */

const WORK_FILTERS = ['All', 'Web', 'Funnel', 'Automation'] as const;

export function WorkGrid() {
  const [filter, setFilter] = useState<(typeof WORK_FILTERS)[number]>('All');
  const list = WORK.filter((w) => filter === 'All' || w.services.toLowerCase().includes(filter.toLowerCase()));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/14 pb-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter working builds and blueprints">
          {WORK_FILTERS.map((f) => {
            const n = f === 'All' ? WORK.length : WORK.filter((w) => w.services.toLowerCase().includes(f.toLowerCase())).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD60A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d10] rounded-full"
              >
                <Chip active={active} className="cursor-pointer px-3.5 py-1.5 transition-colors hover:border-[#FFD60A]/60">
                  {f} {String(n).padStart(2, '0')}
                </Chip>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
          Showing <span className="text-[#FFD60A]">{list.length}</span> of {WORK.length} builds
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {list.map((w, i) => (
          <Link
            key={w.slug}
            href={`/work/${w.slug}`}
            className={cn(
              'group relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#13161b] p-6 transition-colors duration-300 hover:border-[#FFD60A]/65 sm:p-8',
              i === 0 && filter === 'All' && 'md:col-span-2 md:min-h-[420px]',
            )}
          >
            <Image
              src={w.photo.src}
              alt={w.photo.alt}
              fill
              sizes={i === 0 && filter === 'All' ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
              className="-z-10 object-cover opacity-35 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-45"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/72 to-[#0b0d10]/25" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Chip active={w.statusLabel === 'Working build'}>{w.statusLabel}</Chip>
                <Chip>{w.industry}</Chip>
              </div>
              <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">{w.year}</span>
            </div>

            <div className="mt-auto flex flex-col justify-between gap-6 pt-16 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <div className="flex flex-wrap items-baseline gap-3">
                  <p className={cn('font-display font-semibold leading-none tracking-[-0.045em] text-[#f2f3ee]', i === 0 && filter === 'All' ? 'text-5xl sm:text-6xl' : 'text-4xl')}>
                    {w.metric}
                  </p>
                  <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A]">{w.metricLabel}</span>
                </div>
                <h2 className="font-display mt-3 text-xl font-semibold tracking-[-0.025em] text-[#f2f3ee] sm:text-2xl">
                  {w.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-[#9ea39e]">{w.summary}</p>
                <p className="font-label mt-3 text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">{w.services}</p>
              </div>

              <span className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-white/18 bg-[#0b0d10]/85 px-4 text-xs font-medium text-[#f2f3ee] transition-colors group-hover:border-[#FFD60A] group-hover:bg-[#FFD60A] group-hover:text-[#0b0d10] sm:self-end">
                Inspect
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

/* --------- Filterable Insights Grid --------- */

const ART_FILTERS = ['All', 'Guide', 'Playbook', 'Teardown'] as const;

export function InsightsGrid() {
  const [filter, setFilter] = useState<(typeof ART_FILTERS)[number]>('All');
  const list = ARTICLES.filter((a) => filter === 'All' || a.category === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/14 pb-6">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles">
          {ART_FILTERS.map((f) => {
            const n = f === 'All' ? ARTICLES.length : ARTICLES.filter((a) => a.category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD60A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d10] rounded-full"
              >
                <Chip active={active} className="cursor-pointer px-3.5 py-1.5 transition-colors hover:border-[#FFD60A]/60">
                  {f} {String(n).padStart(2, '0')}
                </Chip>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
          Showing <span className="text-[#FFD60A]">{list.length}</span> of {ARTICLES.length} guides
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {list.map((a, i) => (
          <Link
            key={a.slug}
            href={`/insights/${a.slug}`}
            className={cn(
              'group relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#13161b] p-6 transition-colors duration-300 hover:border-[#FFD60A]/65 sm:p-8',
              i === 0 && filter === 'All' && 'md:col-span-2 md:min-h-[420px]',
            )}
          >
            <Image
              src={a.photo.src}
              alt=""
              fill
              sizes={i === 0 && filter === 'All' ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
              className="-z-10 object-cover opacity-35 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-45"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/70 to-[#0b0d10]/25" />

            <div className="flex items-center justify-between gap-2">
              <Chip active>{a.category}</Chip>
              <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">
                <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.read} read
              </span>
            </div>

            <div className="mt-auto pt-16">
              <h2 className={cn('font-display max-w-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#f2f3ee]', i === 0 && filter === 'All' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl')}>
                {a.title}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#9ea39e]">{a.excerpt}</p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/12 pt-4">
                <div className="flex items-center gap-2.5">
                  <div className="relative size-7 overflow-hidden rounded-full border border-white/15">
                    <Image src={a.author.photo} alt={a.author.name} fill sizes="28px" className="object-cover" />
                  </div>
                  <span className="text-xs font-medium text-[#f2f3ee]">{a.author.name}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-[#FFD60A]">
                  Read guide <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
