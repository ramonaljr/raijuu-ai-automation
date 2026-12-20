import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { CtaBand } from '@/components/site/CtaBand';
import { Btn, Container, Heading, Label, Photo, Toast } from '@/components/site/ui';
import { PHOTOS, TEAM, VALUES } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'About',
  description: 'A small, remote team that builds websites, funnels and automations for local businesses.',
};

export default function AboutPage() {
  return (
    <>
      <Container className="grid items-center gap-12 pb-20 pt-16 sm:pt-24 lg:grid-cols-2">
        <div>
          <Label intro>Remote · Since 2025</Label>
          <Heading as="h1" lines={['A small team', 'that answers fast.']} intro className="mt-5" style={{ '--step': 1 } as CSSProperties} />
          <div className="intro-up mt-6 max-w-md space-y-4 text-[17px] leading-relaxed text-graphite" style={{ '--step': 3 } as CSSProperties}>
            <p>We are a small team of designers and builders. No layers of account managers. You talk to the people who build your system.</p>
            <p>We build fast because slow replies lose leads. We ship in two weeks and keep you in the loop the whole way.</p>
          </div>
        </div>
        <Photo img={PHOTOS.web} className="intro-photo aspect-[4/3] rounded-2xl" preload>
          <Toast time="21:42" label="First build live" className="absolute bottom-5 left-5" />
        </Photo>
      </Container>

      <section className="on-dark relative overflow-hidden bg-ink py-20 text-white" aria-label="Why the name">
        <svg aria-hidden viewBox="0 0 1200 200" className="absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2 opacity-60" preserveAspectRatio="none">
          <path d="M0 120 L380 120 L430 60 L470 150 L520 40 L560 110 L1200 110" fill="none" stroke="#FFD60A" strokeWidth="1.5" />
        </svg>
        <Container className="relative">
          <Label dark>Why the name</Label>
          <p className="font-display mt-5 max-w-3xl text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            Raijuu is the thunder beast of Japanese folklore. We move at the speed of the strike.
          </p>
        </Container>
      </section>

      <Container className="py-20">
        <Label>The team</Label>
        <Heading lines={['The people', 'behind the replies.']} className="mt-5" />
        <ul data-reveal="stagger" className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TEAM.map((m) => (
            <li key={m.name} className="rounded-2xl border border-line bg-mist p-5">
              <div className="mx-auto aspect-square w-full max-w-[180px] overflow-hidden rounded-full bg-volt">
                {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG avatar, placeholder until team photos */}
                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(m.name)}`} alt="" className="size-full" loading="lazy" />
              </div>
              <p className="mt-4 font-semibold">{m.name}</p>
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-graphite">
                <span className="text-volt">●</span> {m.role}
              </p>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="border-t border-line py-20">
        <Label>Values</Label>
        <ul className="mt-6">
          {VALUES.map((v, i) => (
            <li key={v.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[60px_1fr_1fr]">
              <span className="font-label text-[11px] text-graphite">{String(i + 1).padStart(2, '0')}</span>
              <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">{v.title}</p>
              <p className="self-center text-graphite">{v.text}</p>
            </li>
          ))}
        </ul>
        <Btn href="/contact" variant="outline" className="mt-10">Talk to the team</Btn>
      </Container>
      <CtaBand />
    </>
  );
}
