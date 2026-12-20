import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CtaBand } from '@/components/site/CtaBand';
import { Faq } from '@/components/site/Interactive';
import { Btn, Chip, Container, Heading, Label, Odometer, Toast } from '@/components/site/ui';
import { SERVICES, getService } from '@/lib/site/content';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<'/services/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const s = getService(slug);
  return s ? { title: s.name, description: s.intro } : {};
}

export default async function ServicePage(props: PageProps<'/services/[slug]'>) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) notFound();
  const index = SERVICES.indexOf(s);
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  return (
    <>
      <section className="grid lg:grid-cols-2">
        <Container className="flex flex-col justify-center py-16 lg:mr-0 lg:max-w-[620px] lg:py-24">
          <Label intro>
            Service {String(index + 1).padStart(2, '0')} / 03
          </Label>
          <Heading as="h1" lines={s.headline} intro className="mt-5" style={{ '--step': 1 } as CSSProperties} />
          <p className="intro-up mt-6 max-w-md text-[17px] leading-relaxed text-graphite" style={{ '--step': 3 } as CSSProperties}>
            {s.intro}
          </p>
          <div className="intro-up mt-8 flex flex-wrap gap-3" style={{ '--step': 4 } as CSSProperties}>
            <Btn href="/book">Book a call</Btn>
            <Btn href="/work" variant="outline">
              See our results
            </Btn>
          </div>
        </Container>
        <div className="on-dark relative isolate min-h-[420px] overflow-hidden bg-ink">
          <Image src={s.photo.src} alt={s.photo.alt} fill preload sizes="50vw" className="intro-photo -z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 to-transparent" />
          <Toast time={s.toast.time} label={s.toast.label} className="absolute right-6 top-6" />
          <div className="absolute bottom-6 left-6 flex gap-8">
            {s.stats.slice(0, 2).map((st) => (
              <div key={st.label} data-reveal="fade" style={{ '--delay': '700ms' } as CSSProperties}>
                <Odometer value={st.value} className="font-display block text-4xl font-semibold tracking-[-0.04em] text-white" />
                <p className="font-label text-[11px] uppercase tracking-[0.1em] text-white/60">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Container className="py-20">
        <Label>How a lead moves</Label>
        <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">{s.flowTitle}</h2>
        <ol data-reveal="stagger" className="mt-10 grid gap-3 md:grid-cols-5">
          {s.flow.map((f, i) => (
            <li key={f.title} className="relative h-full rounded-2xl border border-line bg-mist p-5">
                <Chip active>
                  {f.time} · {f.event}
                </Chip>
                <p className="mt-4 font-semibold">{f.title}</p>
                <p className="mt-1 text-sm text-graphite">{f.text}</p>
                {i < s.flow.length - 1 ? (
                  <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-lg md:block">→</span>
                ) : null}
            </li>
          ))}
        </ol>
      </Container>

      <Container className="grid gap-10 border-t border-line py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <Label>What is included</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">The complete setup.</h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.included.map((it) => (
            <li key={it.title} className="flex gap-3 rounded-xl border border-line p-4">
              <Check className="mt-0.5 size-4 shrink-0" />
              <span>
                <span className="block font-medium">{it.title}</span>
                <span className="text-sm text-graphite">{it.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="grid gap-10 border-t border-line py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <Label>Pairs well with</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">Better together.</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group rounded-2xl border border-line p-6 transition-colors hover:bg-mist">
              <p className="flex items-center justify-between text-lg font-semibold">
                {o.name}
                <span className="grid size-8 place-items-center rounded-full bg-ink text-volt transition-transform group-hover:translate-x-1">→</span>
              </p>
              <p className="mt-2 text-sm text-graphite">{o.short}</p>
            </Link>
          ))}
        </div>
      </Container>

      <Container className="grid gap-10 border-t border-line py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <Label>Questions</Label>
          <h2 data-reveal="" className="font-display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">About {s.name.toLowerCase()}.</h2>
        </div>
        <Faq items={s.faq} />
      </Container>
      <CtaBand lines={['Ready when your next lead is.', `Let us build your ${s.slug === 'web-development' ? 'site' : s.name.toLowerCase()}.`]} />
    </>
  );
}
