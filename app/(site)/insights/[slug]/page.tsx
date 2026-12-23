import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Faq } from '@/components/site/Interactive';
import { MediaReveal } from '@/components/site/MediaReveal';
import { ScrollSpyNav, StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { Btn, Chip, Container, Label } from '@/components/site/ui';
import { ARTICLES, formatDate, getArticle } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema } from '@/lib/site/schema';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<'/insights/[slug]'>) {
  const { slug } = await props.params;
  const a = getArticle(slug);
  if (!a) return {};
  return createPageMetadata({
    title: a.title,
    description: a.tldr,
    path: `/insights/${a.slug}`,
    type: 'article',
    image: a.photo.src,
    publishedTime: a.date,
    modifiedTime: a.updatedDate,
  });
}

const anchorId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function ArticlePage(props: PageProps<'/insights/[slug]'>) {
  const { slug } = await props.params;
  const a = getArticle(slug);
  if (!a) notFound();

  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <article className="bg-canvas">
      <JsonLd data={articleSchema(a)} />
      {a.faqs && a.faqs.length > 0 ? <JsonLd data={faqSchema(a.faqs)} /> : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: a.title, path: `/insights/${a.slug}` },
        ])}
      />

      <header className="relative overflow-clip border-b border-fg/14 pb-12 pt-32 sm:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(255,214,10,0.08),transparent_52%)]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="font-label flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-dim">
              <li><Link href="/" className="hover:text-accent">Home</Link></li>
              <li aria-hidden className="text-fg/40">/</li>
              <li><Link href="/insights" className="hover:text-accent">Insights</Link></li>
              <li aria-hidden className="text-fg/40">/</li>
              <li className="text-fg">{a.category}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <Chip active>{a.category}</Chip>
            <span className="font-label text-[11px] uppercase tracking-[0.1em] text-dim">
              Published <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.read} read
            </span>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-fg">
            {a.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-dim">{a.excerpt}</p>

          {/* Named author card */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-fg/12 pt-6">
            <div className="flex items-center gap-3.5">
              <div className="relative size-11 overflow-hidden rounded-full border border-[#FFD60A]/45">
                <Image src={a.author.photo} alt={a.author.name} fill sizes="44px" className="object-cover object-top" />
              </div>
              <div>
                <p className="font-medium text-fg">{a.author.name}</p>
                <p className="text-xs text-dim">{a.author.role}</p>
              </div>
            </div>
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-dim">
              Updated <time dateTime={a.updatedDate}>{formatDate(a.updatedDate)}</time>
            </p>
          </div>

          <MediaReveal img={a.photo} variant="up" className="mt-10 aspect-[21/9] rounded-2xl border border-fg/14" sizes="100vw" preload />
        </Container>
      </header>

      <Container className="grid gap-12 py-16 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit min-w-0 rounded-2xl border border-fg/12 bg-panel p-5 lg:sticky lg:top-28">
          <p className="font-label mb-3 text-[10.5px] uppercase tracking-[0.12em] text-accent">Contents</p>
          <ScrollSpyNav
            variant="list"
            items={[
              { id: 'tldr', num: '00', label: 'TL;DR Summary' },
              ...a.sections.map((s, i) => ({ id: anchorId(s.heading), num: `0${i + 1}`, label: s.heading })),
              ...(a.faqs && a.faqs.length > 0 ? [{ id: 'article-faq', num: '?', label: 'Questions' }] : []),
            ]}
          />
        </aside>

        <div className="min-w-0 max-w-2xl text-[16.5px] leading-[1.78] text-dim">
          {/* TL;DR Answer Capsule */}
          <aside id="tldr" className="scroll-mt-28 rounded-2xl border border-[#FFD60A]/40 bg-panel p-6 sm:p-7">
            <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-accent">
              <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
              TL;DR · Quick Answer
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-fg">{a.tldr}</p>
          </aside>

          {a.sections.map((s, i) => (
            <section key={s.heading} id={anchorId(s.heading)} className="scroll-mt-28">
              <h2 data-reveal="" className="font-display mb-3 mt-12 text-[clamp(1.45rem,2.6vw,2rem)] font-semibold tracking-[-0.025em] text-fg">
                {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mb-4">
                  {p}
                </p>
              ))}

              {i === 0 && a.quote ? (
                <blockquote className="font-display my-8 border-l-4 border-[#FFD60A] pl-6 text-2xl font-semibold leading-snug tracking-[-0.02em] text-fg">
                  “{a.quote}”
                </blockquote>
              ) : null}

              {i === 0 && a.comparisonTable ? (
                <div className="my-9 overflow-x-auto rounded-2xl border border-fg/14 bg-panel">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <caption className="px-5 pt-4 text-left font-label text-[11px] uppercase tracking-[0.12em] text-accent">
                      {a.comparisonTable.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-fg/12">
                        {a.comparisonTable.headers.map((h) => (
                          <th key={h} scope="col" className="px-5 py-3 font-medium text-fg">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {a.comparisonTable.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-fg/8 last:border-b-0">
                          {row.map((cell, ci) => (
                            <td key={cell} className={ci === 0 ? 'px-5 py-3.5 font-medium text-fg' : 'px-5 py-3.5 text-dim'}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}

              {i === a.sections.length - 1 && a.tryThis ? (
                <div className="my-9 rounded-2xl border border-fg/14 bg-panel p-6 sm:p-7">
                  <Chip active>Try this checklist</Chip>
                  <StaggerGrid as="ul" className="mt-4 space-y-3">
                    {a.tryThis.map((item) => (
                      <StaggerItem as="li" key={item} className="flex gap-3 text-fg">
                        <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                        <span>{item}</span>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              ) : null}
            </section>
          ))}

          {a.faqs && a.faqs.length > 0 ? (
            <section id="article-faq" className="mt-12 scroll-mt-28 border-t border-fg/14 pt-10">
              <Label>Quick FAQ</Label>
              <div className="mt-5">
                <Faq items={a.faqs} />
              </div>
            </section>
          ) : null}
        </div>
      </Container>

      <Container className="pb-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#FFD60A]/35 bg-panel px-7 py-9 sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-fg">
              Want this set up <span className="hl text-[#0b0d10]">for you?</span>
            </p>
            <p className="mt-2 text-dim">We build and launch the full system in 14 days.</p>
          </div>
          <Btn href="/book" variant="volt">Book a call</Btn>
        </div>
      </Container>

      <section className="border-t border-fg/14 py-16">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <h2 data-reveal="" className="font-display text-2xl font-semibold text-fg">Keep reading</h2>
            <Link href="/insights" className="font-label text-[11px] uppercase tracking-[0.12em] text-accent hover:underline">
              All guides →
            </Link>
          </div>
          <StaggerGrid className="mt-7 grid gap-5 sm:grid-cols-2">
            {more.map((m) => (
              <StaggerItem key={m.slug}>
                <Link
                  href={`/insights/${m.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-fg/14 bg-panel transition-colors hover:border-[#FFD60A]/65"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-canvas">
                    <Image src={m.photo.src} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <Chip active>{m.category}</Chip>
                    <p className="font-display mt-3 text-xl font-semibold text-fg">{m.title}</p>
                    <p className="mt-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-dim">
                      <time dateTime={m.date}>{formatDate(m.date)}</time> · {m.read} read
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>
    </article>
  );
}
