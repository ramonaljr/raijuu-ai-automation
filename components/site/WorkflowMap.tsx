'use client';

import { useEffect, useRef } from 'react';

const requests = new Map<string, Promise<string>>();

/** One request per file, however many cards show it. */
function loadMap(src: string) {
  let request = requests.get(src);
  if (!request) {
    request = fetch(src).then((res) => {
      if (!res.ok) throw new Error(`${res.status} for ${src}`);
      return res.text();
    });
    request.catch(() => requests.delete(src));
    requests.set(src, request);
  }
  return request;
}

/** Every map uses the same ids for its shadow and dots, so each one gets its own set. */
const scopeIds = (svg: string, scope: string) =>
  svg.replace(/\sid="([^"]+)"/g, ` id="$1-${scope}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${scope})`);

/** Marks the connectors and numbered stages, with each one's place in the run from 0 to 1. */
function markParts(svg: SVGSVGElement) {
  const parts = ([...svg.children] as SVGGraphicsElement[]).filter((el) => el.tagName !== 'defs').slice(2);
  const lefts = parts.map((el) => el.getBBox().x);
  const first = Math.min(...lefts);
  const range = Math.max(1, Math.max(...lefts) - first);

  parts.forEach((el, i) => {
    el.style.setProperty('--t', el.getAttribute('data-t') ?? ((lefts[i] - first) / range).toFixed(3));

    if (el.tagName === 'path' && el.getAttribute('fill') === 'none' && el.hasAttribute('stroke')) {
      // One dash rule can then draw every connector, whatever its length.
      el.setAttribute('pathLength', '1');
      el.setAttribute('data-part', 'line');
      return;
    }
    const badge = [...el.querySelectorAll('circle')].find((c) =>
      /^#(?!f{3}\b|f{6}\b)[0-9a-f]{3,6}$/i.test(c.getAttribute('fill') ?? ''),
    );
    if (badge) {
      el.style.setProperty('--stage', badge.getAttribute('fill'));
      el.setAttribute('data-part', 'stage');
    }
  });
}

/**
 * A build's process map. It is always complete, so it is never blank: its lines draw
 * and its stages light up in order when it is first seen, and again for each new `run`.
 */
export function WorkflowMap({ slug, run }: { slug: string; run: number }) {
  const host = useRef<HTMLDivElement>(null);
  const src = `/media/maps/${slug}.svg`;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let live = true;

    // Loaded a little before it is needed, then played once most of it is on screen.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        loadMap(src)
          .then((svg) => {
            if (!live) return;
            // A file from this site's own public folder.
            el.innerHTML = scopeIds(svg, slug);
            const drawing = el.querySelector('svg');
            if (drawing) markParts(drawing);
            seen.observe(el);
          })
          // The plain picture stays in place.
          .catch(() => {});
      },
      { rootMargin: '300px' },
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        el.dataset.play = '';
      },
      { threshold: 0.6 },
    );
    near.observe(el);

    return () => {
      live = false;
      near.disconnect();
      seen.disconnect();
    };
  }, [slug, src]);

  useEffect(() => {
    const el = host.current;
    if (!el || run === 0) return;
    delete el.dataset.play;
    // The browser has to see the map at rest before the animation can start again.
    void el.offsetWidth;
    el.dataset.play = '';
  }, [run]);

  return (
    <div ref={host} aria-hidden className="workflow-map aspect-[8/5] w-full">
      {/* eslint-disable-next-line @next/next/no-img-element -- an SVG, which next/image does not optimize */}
      <img src={src} alt="" width={800} height={500} loading="lazy" />
    </div>
  );
}
