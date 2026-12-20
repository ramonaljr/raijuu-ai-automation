'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useTransition } from 'react';
import { ArrowRight } from 'lucide-react';
import { sendSiteInquiry, type SiteInquiryInput } from '@/app/actions/site-inquiry';
import { ARTICLES, BUSINESS_TYPES, LEAD_VOLUME, NEEDS, WORK, formatDate } from '@/lib/site/content';
import { ChoiceRow } from './Interactive';
import { Btn, Chip, cn } from './ui';

const field =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-graphite/60 focus:border-ink';
const labelCls = 'font-label mb-2 block text-[11px] uppercase tracking-[0.1em] text-graphite';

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

function Consent({ checked, set }: { checked: boolean; set: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 text-sm text-graphite">
      <input type="checkbox" checked={checked} onChange={(e) => set(e.target.checked)} className="mt-0.5 size-4 accent-ink" required />
      <span>
        OK to reply by email about this request. See our{' '}
        <Link href="/privacy" className="underline">
          privacy note
        </Link>
        .
      </span>
    </label>
  );
}

function Done({ title, text }: { title: string; text: string }) {
  return (
    <div role="status" className="rounded-2xl bg-ink p-8 text-white">
      <p className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-volt">
        <span className="size-1.5 rounded-full bg-volt" /> Received
      </p>
      <p className="font-display mt-4 text-3xl font-semibold tracking-[-0.03em]">{title}</p>
      <p className="mt-3 text-white/75">{text}</p>
    </div>
  );
}

/* ───────── Book a call ───────── */

export function BookForm({ initial }: { initial: { type?: string; need?: string; plan?: string } }) {
  const [type, setType] = useState<string | null>(initial.type && BUSINESS_TYPES.includes(initial.type) ? initial.type : null);
  const [need, setNeed] = useState<string | null>(initial.need && NEEDS.includes(initial.need) ? initial.need : null);
  const [leads, setLeads] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const { pending, state, submit } = useSubmit();
  const brief = [
    ['Business type', type],
    ['What you need', need],
    ['Monthly leads', leads],
    ['Plan', initial.plan ? initial.plan[0].toUpperCase() + initial.plan.slice(1) : null],
  ] as const;

  if (state?.ok) {
    return <Done title="Thanks. We will be in touch today." text="We will email you a few times for a 20-minute call and look at your current setup before we talk." />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
      <aside className="h-fit rounded-2xl border border-line bg-mist p-6 lg:sticky lg:top-24">
        <p className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.12em]">
          <span className="size-1.5 rounded-full bg-volt" /> Your brief
          <span className="text-graphite">{brief.filter(([, v]) => v).length} / {brief.length} picked</span>
        </p>
        <dl className="mt-5 divide-y divide-line">
          {brief.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3 text-sm">
              <dt className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">{k}</dt>
              <dd className={v ? 'font-medium' : 'text-graphite'}>{v ?? 'Not picked yet'}</dd>
            </div>
          ))}
        </dl>
        <p className="font-label mt-8 text-[11px] uppercase tracking-[0.12em] text-graphite">What happens next</p>
        <ol className="mt-3 space-y-3 text-sm">
          {['We read your brief and look at your current site', 'We email you times for a 20-minute call', 'You get a plan for fixing your lead leaks, free'].map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="font-label text-[11px] text-graphite">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </aside>
      <form
        className="space-y-6 rounded-2xl border border-line p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          submit({
            kind: 'book',
            name: String(f.get('name') ?? ''),
            email: String(f.get('email') ?? ''),
            business: String(f.get('business') ?? ''),
            message: String(f.get('message') ?? ''),
            type: type ?? undefined,
            need: need ?? undefined,
            leads: leads ?? undefined,
            plan: initial.plan,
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
          <label htmlFor="b-business" className={labelCls}>03 Business</label>
          <input id="b-business" name="business" autoComplete="organization" placeholder="Business name or website" className={field} />
        </div>
        <fieldset className="space-y-4">
          <legend className="sr-only">Your business and needs</legend>
          <ChoiceRow label="04 Business type" options={BUSINESS_TYPES} value={type} set={setType} />
          <ChoiceRow label="05 What you need" options={NEEDS} value={need} set={setNeed} />
          <ChoiceRow label="06 Monthly leads" options={LEAD_VOLUME} value={leads} set={setLeads} />
        </fieldset>
        <div>
          <label htmlFor="b-msg" className={labelCls}>07 Anything else</label>
          <textarea id="b-msg" name="message" rows={4} placeholder="Where do leads go quiet today?" className={field} />
        </div>
        <Consent checked={consent} set={setConsent} />
        {state && !state.ok ? <p role="alert" className="text-sm text-red-700">{state.message}</p> : null}
        <Btn type="submit" disabled={pending} className="w-full justify-between">
          {pending ? 'Sending…' : 'Book the call'}
        </Btn>
      </form>
    </div>
  );
}

/* ───────── Contact ───────── */

const TOPICS = ['A new project', 'A running build', 'An invoice', 'Something else'];

export function ContactForm() {
  const [topic, setTopic] = useState<string | null>(TOPICS[0]);
  const [consent, setConsent] = useState(false);
  const { pending, state, submit } = useSubmit();
  if (state?.ok) return <Done title="Message received." text="A person on the team will reply within one working day." />;
  return (
    <form
      className="space-y-5 rounded-2xl border border-line bg-mist p-6 sm:p-8"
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
      <p className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.12em]">
        <span className="size-1.5 rounded-full bg-volt" /> Your message
      </p>
      <div>
        <label htmlFor="c-name" className={labelCls}>01 Name</label>
        <input id="c-name" name="name" required minLength={2} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="c-email" className={labelCls}>02 Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <ChoiceRow label="03 What is it about" options={TOPICS} value={topic} set={setTopic} />
      <div>
        <label htmlFor="c-msg" className={labelCls}>04 Message</label>
        <textarea id="c-msg" name="message" rows={5} required minLength={10} className={field} />
      </div>
      <Consent checked={consent} set={setConsent} />
      {state && !state.ok ? <p role="alert" className="text-sm text-red-700">{state.message}</p> : null}
      <Btn type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send the message'}
      </Btn>
    </form>
  );
}

/* ───────── Newsletter ───────── */

export function NewsletterForm() {
  const { pending, state, submit } = useSubmit();
  if (state?.ok) return <p role="status" className="font-medium">You are on the list. One note a month, nothing else.</p>;
  return (
    <form
      className="flex w-full max-w-md flex-wrap gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({ kind: 'newsletter', email: String(f.get('email') ?? ''), message: 'Newsletter signup', consent: true });
      }}
    >
      <label htmlFor="n-email" className="sr-only">Email</label>
      <input id="n-email" name="email" type="email" required placeholder="Enter your email" className={cn(field, 'flex-1 rounded-full')} />
      <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-white disabled:opacity-60">
        {pending ? 'Joining…' : 'Subscribe'} <ArrowRight className="size-4" />
      </button>
      {state && !state.ok ? <p role="alert" className="w-full text-sm text-red-700">{state.message}</p> : null}
    </form>
  );
}

/* ───────── Scripted chat demo (not a live bot) ───────── */

const SCRIPT = [
  { from: 'bot', text: 'Hi there. Interested in what we can build for you?' },
  { from: 'you', text: 'Can you text back people who call when we are closed?' },
  { from: 'bot', text: 'Yes. They get a text within seconds with a link to book. Want to see times for a quick call?' },
  { from: 'you', text: 'Sure, Thursday works.' },
  { from: 'bot', text: 'Done. You are booked for Thursday at 10:00. See you then.' },
] as const;

export function ChatDemo() {
  const [count, setCount] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) {
        timer = setInterval(() => setCount((c) => (c >= SCRIPT.length ? (clearInterval(timer), c) : c + 1)), 1400);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);
  return (
    <div ref={ref} className="on-dark rounded-2xl bg-ink p-6 sm:p-8">
      <p className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-volt">
        <span className="pulse-dot size-1.5 rounded-full bg-volt" /> Chat with Raijuu · Demo
      </p>
      <p className="mt-2 text-sm text-white/60">A replay of the kind of site chat we build.</p>
      <ul className="mt-6 space-y-3" aria-live="polite">
        {SCRIPT.slice(0, count).map((m, i) => (
          <li key={i} className={cn('log-row flex', m.from === 'you' ? 'justify-end' : 'justify-start')}>
            <span
              className={cn(
                'max-w-[80%] rounded-2xl px-4 py-2.5 text-[15px]',
                m.from === 'you' ? 'rounded-br-sm bg-volt text-ink' : 'rounded-bl-sm bg-white text-ink',
              )}
            >
              {m.text}
            </span>
          </li>
        ))}
      </ul>
      <p className="font-label mt-6 text-[10.5px] uppercase tracking-[0.1em] text-white/40">Bot live · average reply 10s</p>
    </div>
  );
}

/* ───────── Filterable grids ───────── */

const WORK_FILTERS = ['All', 'Web', 'Funnel', 'Automation'] as const;

export function WorkGrid() {
  const [filter, setFilter] = useState<(typeof WORK_FILTERS)[number]>('All');
  const list = WORK.filter((w) => filter === 'All' || w.services.includes(filter));
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work">
        {WORK_FILTERS.map((f) => {
          const n = f === 'All' ? WORK.length : WORK.filter((w) => w.services.includes(f)).length;
          return (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              <Chip active={filter === f}>
                {f} {String(n).padStart(2, '0')}
              </Chip>
            </button>
          );
        })}
      </div>
      <div data-reveal="stagger" className="mt-8 grid gap-4 sm:grid-cols-2">
        {list.map((w, i) => (
          <Link
            key={w.slug}
            href={`/work/${w.slug}`}
            className={cn('group relative isolate flex min-h-[280px] overflow-hidden rounded-2xl bg-ink p-6', i === 0 && 'sm:col-span-2 sm:min-h-[420px]')}
          >
            <Image src={w.photo.src} alt={w.photo.alt} fill sizes={i === 0 ? '100vw' : '50vw'} className="-z-10 object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            <Chip className="absolute right-4 top-4">Sample</Chip>
            <div className="mt-auto flex w-full items-end justify-between gap-4">
              <div>
                <p className={cn('font-display font-semibold tracking-[-0.05em] text-white', i === 0 ? 'text-7xl' : 'text-5xl')}>{w.metric}</p>
                <Chip active className="mt-2">{w.metricLabel}</Chip>
                <p className="mt-3 text-xl font-semibold text-white">{w.name}</p>
                <p className="font-label text-[11px] uppercase tracking-[0.1em] text-white/60">{w.services}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm text-ink">
                Open <span className="grid size-5 place-items-center rounded-full bg-volt"><ArrowRight className="size-3" /></span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

const ART_FILTERS = ['All', 'Guide', 'Playbook', 'Teardown'] as const;

export function InsightsGrid() {
  const [filter, setFilter] = useState<(typeof ART_FILTERS)[number]>('All');
  const list = ARTICLES.filter((a) => filter === 'All' || a.category === filter);
  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles">
        {ART_FILTERS.map((f) => {
          const n = f === 'All' ? ARTICLES.length : ARTICLES.filter((a) => a.category === f).length;
          return (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              <Chip active={filter === f}>
                {f} {String(n).padStart(2, '0')}
              </Chip>
            </button>
          );
        })}
      </div>
      <div data-reveal="stagger" className="mt-8 grid gap-4 sm:grid-cols-2">
        {list.map((a, i) => (
          <Link
            key={a.slug}
            href={`/insights/${a.slug}`}
            className={cn('group relative isolate flex min-h-[300px] overflow-hidden rounded-2xl bg-ink p-6', i === 0 && 'sm:col-span-2 sm:min-h-[440px]')}
          >
            <Image src={a.photo.src} alt="" fill sizes={i === 0 ? '100vw' : '50vw'} className="-z-10 object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
            <div className="mt-auto w-full">
              <Chip active>{a.category}</Chip>
              <p className="font-label mt-3 text-[11px] uppercase tracking-[0.1em] text-white/60">
                {formatDate(a.date)} · {a.read} read
              </p>
              <p className={cn('font-display mt-2 max-w-xl font-semibold leading-tight tracking-[-0.03em] text-white', i === 0 ? 'text-4xl' : 'text-2xl')}>
                {a.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
