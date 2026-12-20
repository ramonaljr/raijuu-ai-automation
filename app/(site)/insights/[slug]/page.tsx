import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Btn, Chip, Container, Photo } from '@/components/site/ui';
import { ARTICLES, formatDate, getArticle } from '@/lib/site/content';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<'/insights/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default async function ArticlePage(props: PageProps<'/insights/[slug]'>) {
  const { slug } = await props.params;
  const a = getArticle(slug);
  if (!a) notFound();
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <article>
      <Container className="pt-16 sm:pt-24">
        <p className="intro-up font-label text-[11px] uppercase tracking-[0.12em] text-graphite">
          <Link href="/insights" className="hover:text-ink">Insights</Link> / {a.category}
        </p>
        <h1 style={{ '--step': 1 } as CSSProperties} className="intro-up font-display mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{a.title}</h1>
        <p className="intro-up font-label mt-4 text-[11px] uppercase tracking-[0.1em] text-graphite" style={{ '--step': 2 } as CSSProperties}>
          {formatDate(a.date)} · {a.read} read · By Raijuu
        </p>
        <Photo img={a.photo} className="intro-photo mt-10 aspect-[21/9] rounded-2xl" sizes="100vw" preload />
      </Container>
      <Container className="grid gap-12 py-16 lg:grid-cols-[220px_1fr]">
        <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24">
          <ol className="font-label space-y-2 text-[11px] uppercase tracking-[0.08em] text-graphite">
            {a.sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#${id(s.heading)}`} className="flex gap-2 hover:text-ink">
                  <span>0{i + 1}</span>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-2xl text-[17px] leading-[1.75] text-[#333]">
          {a.sections.map((s, i) => (
            <section key={s.heading} id={id(s.heading)} className="scroll-mt-24">
              <h2 className="font-display mb-3 mt-10 text-2xl font-semibold tracking-[-0.02em] text-ink first:mt-0">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mb-4">{p}</p>
              ))}
              {i === 0 && a.quote ? (
                <blockquote className="font-display my-8 border-l-[6px] border-volt pl-6 text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink">{a.quote}</blockquote>
              ) : null}
              {i === 0 && a.tryThis ? (
                <div className="my-8 rounded-2xl bg-mist p-6">
                  <Chip active>Try this</Chip>
                  <ul className="mt-4 space-y-2">
                    {a.tryThis.map((t) => (
                      <li key={t} className="flex gap-3 text-ink"><Check className="mt-1.5 size-4 shrink-0" />{t}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </Container>
      <Container className="border-t border-line py-16">
        <h2 className="text-xl font-semibold">Keep reading</h2>
        <div data-reveal="stagger" className="mt-6 grid gap-6 sm:grid-cols-2">
          {more.map((m) => (
            <Link key={m.slug} href={`/insights/${m.slug}`} className="group">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={m.photo.src} alt="" fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 text-lg font-semibold">{m.title}</p>
            </Link>
          ))}
        </div>
      </Container>
      <Container className="pb-16">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-mist px-8 py-9">
          <div>
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em]">
              Want this <span className="hl">set up for you?</span>
            </p>
            <p className="mt-1 text-graphite">Every lead answered, without you on your phone.</p>
          </div>
          <Btn href="/book">Book a call</Btn>
        </div>
      </Container>
    </article>
  );
}
