import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Faq } from '@/components/site/Interactive';
import { MediaReveal } from '@/components/site/MediaReveal';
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
    <article className="bg-[#0b0d10]">
      <JsonLd data={articleSchema(a)} />
      {a.faqs && a.faqs.length > 0 ? <JsonLd data={faqSchema(a.faqs)} /> : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: a.title, path: `/insights/${a.slug}` },
        ])}
      />

      <header className="relative overflow-hidden border-b border-white/14 pb-12 pt-32 sm:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(255,214,10,0.08),transparent_52%)]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="font-label flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
              <li><Link href="/" className="hover:text-[#FFD60A]">Home</Link></li>
              <li aria-hidden className="text-white/25">/</li>
              <li><Link href="/insights" className="hover:text-[#FFD60A]">Insights</Link></li>
              <li aria-hidden className="text-white/25">/</li>
              <li className="text-[#f2f3ee]">{a.category}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <Chip active>{a.category}</Chip>
            <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">
              Published <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.read} read
            </span>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[#f2f3ee]">
            {a.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#9ea39e]">{a.excerpt}</p>

          {/* Named author card */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
            <div className="flex items-center gap-3.5">
              <div className="relative size-11 overflow-hidden rounded-full border border-[#FFD60A]/45">
                <Image src={a.author.photo} alt={a.author.name} fill sizes="44px" className="object-cover object-top" />
              </div>
              <div>
                <p className="font-medium text-[#f2f3ee]">{a.author.name}</p>
                <p className="text-xs text-[#9ea39e]">{a.author.role}</p>
              </div>
            </div>
            <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">
              Updated <time dateTime={a.updatedDate}>{formatDate(a.updatedDate)}</time>
            </p>
          </div>

          <MediaReveal img={a.photo} variant="up" className="mt-10 aspect-[21/9] rounded-2xl border border-white/14" sizes="100vw" preload />
        </Container>
      </header>

      <Container className="grid gap-12 py-16 lg:grid-cols-[240px_1fr]">
        <nav aria-label="On this page" className="h-fit rounded-2xl border border-white/12 bg-[#13161b] p-5 lg:sticky lg:top-28">
          <p className="font-label mb-3 text-[10.5px] uppercase tracking-[0.12em] text-[#FFD60A]">Contents</p>
          <ol className="space-y-2.5 text-[13px] leading-snug text-[#9ea39e]">
            <li>
              <a href="#tldr" className="flex gap-2 transition-colors hover:text-[#f2f3ee]">
                <span className="font-label text-[11px] text-[#FFD60A]">00</span>
                TL;DR Summary
              </a>
            </li>
            {a.sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#${anchorId(s.heading)}`} className="flex gap-2 transition-colors hover:text-[#f2f3ee]">
                  <span className="font-label text-[11px] text-[#9ea39e]">0{i + 1}</span>
                  {s.heading}
                </a>
              </li>
            ))}
            {a.faqs && a.faqs.length > 0 ? (
              <li>
                <a href="#article-faq" className="flex gap-2 transition-colors hover:text-[#f2f3ee]">
                  <span className="font-label text-[11px] text-[#9ea39e]">?</span>
                  Questions
                </a>
              </li>
            ) : null}
          </ol>
        </nav>

        <div className="max-w-2xl text-[16.5px] leading-[1.78] text-[#9ea39e]">
          {/* TL;DR Answer Capsule */}
          <aside id="tldr" className="scroll-mt-28 rounded-2xl border border-[#FFD60A]/40 bg-[#13161b] p-6 sm:p-7">
            <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#FFD60A]">
              <span aria-hidden className="size-1.5 rounded-full bg-[#FFD60A]" />
              TL;DR · Quick Answer
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#f2f3ee]">{a.tldr}</p>
          </aside>

          {a.sections.map((s, i) => (
            <section key={s.heading} id={anchorId(s.heading)} className="scroll-mt-28">
              <h2 className="font-display mb-3 mt-12 text-[clamp(1.45rem,2.6vw,2rem)] font-semibold tracking-[-0.025em] text-[#f2f3ee]">
                {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mb-4">
                  {p}
                </p>
              ))}

              {i === 0 && a.quote ? (
                <blockquote className="font-display my-8 border-l-4 border-[#FFD60A] pl-6 text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#f2f3ee]">
                  “{a.quote}”
                </blockquote>
              ) : null}

              {i === 0 && a.comparisonTable ? (
                <div className="my-9 overflow-x-auto rounded-2xl border border-white/14 bg-[#13161b]">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <caption className="px-5 pt-4 text-left font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A]">
                      {a.comparisonTable.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-white/12">
                        {a.comparisonTable.headers.map((h) => (
                          <th key={h} scope="col" className="px-5 py-3 font-medium text-[#f2f3ee]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {a.comparisonTable.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-white/8 last:border-b-0">
                          {row.map((cell, ci) => (
                            <td key={cell} className={ci === 0 ? 'px-5 py-3.5 font-medium text-[#f2f3ee]' : 'px-5 py-3.5 text-[#9ea39e]'}>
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
                <div className="my-9 rounded-2xl border border-white/14 bg-[#13161b] p-6 sm:p-7">
                  <Chip active>Try this checklist</Chip>
                  <ul className="mt-4 space-y-3">
                    {a.tryThis.map((item) => (
                      <li key={item} className="flex gap-3 text-[#f2f3ee]">
                        <Check className="mt-1 size-4 shrink-0 text-[#FFD60A]" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ))}

          {a.faqs && a.faqs.length > 0 ? (
            <section id="article-faq" className="mt-12 scroll-mt-28 border-t border-white/14 pt-10">
              <Label>Quick FAQ</Label>
              <div className="mt-5">
                <Faq items={a.faqs} />
              </div>
            </section>
          ) : null}
        </div>
      </Container>

      <Container className="pb-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#FFD60A]/35 bg-[#13161b] px-7 py-9 sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
              Want this set up <span className="hl text-[#0b0d10]">for you?</span>
            </p>
            <p className="mt-2 text-[#9ea39e]">We build and launch the full system in 14 days.</p>
          </div>
          <Btn href="/book" variant="volt">Book a call</Btn>
        </div>
      </Container>

      <section className="border-t border-white/14 py-16">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#f2f3ee]">Keep reading</h2>
            <Link href="/insights" className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FFD60A] hover:underline">
              All guides →
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {more.map((m) => (
              <Link
                key={m.slug}
                href={`/insights/${m.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/14 bg-[#13161b] transition-colors hover:border-[#FFD60A]/65"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0b0d10]">
                  <Image src={m.photo.src} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <Chip active>{m.category}</Chip>
                  <p className="font-display mt-3 text-xl font-semibold text-[#f2f3ee]">{m.title}</p>
                  <p className="mt-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">
                    <time dateTime={m.date}>{formatDate(m.date)}</time> · {m.read} read
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </article>
  );
}
