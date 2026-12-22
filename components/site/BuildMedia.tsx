'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { Play } from 'lucide-react';
import type { AutomationBuild } from '@/lib/site/automations';
import { clockTime, getBuildMedia } from '@/lib/site/build-media';
import { cn } from './ui';

type View = 'film' | 'walkthrough' | 'workflow';

const focusCls = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** A poster with a play button. The player, and its download, only start on a press. */
function PressToPlay({
  poster,
  label,
  length,
  sizes,
  children,
}: {
  poster: string;
  label: string;
  length?: string;
  sizes: string;
  children: ReactNode;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-fg/14 bg-panel">
      {playing ? (
        children
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={length ? `${label}, ${length}` : label}
          className={cn('group absolute inset-0 size-full cursor-pointer rounded-2xl', focusCls)}
        >
          <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full bg-[#FFD60A] py-2.5 pl-4 pr-5 text-[14.5px] font-semibold text-[#0b0d10] shadow-[0_6px_24px_rgba(11,13,16,0.28)] transition-transform group-hover:scale-[1.03] motion-reduce:transition-none sm:bottom-5 sm:left-5">
            <Play aria-hidden className="size-4 fill-current" />
            {label}
            {length ? <span className="font-normal tabular-nums">{length}</span> : null}
          </span>
        </button>
      )}
    </div>
  );
}

function Film({ src, title }: { src: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <p role="alert" className="grid size-full place-items-center px-6 text-center text-[15px] text-dim">
        The film did not load. Check your connection, then reload the page to try again.
      </p>
    );
  }

  return (
    <video
      src={src}
      controls
      autoPlay
      playsInline
      onError={() => setFailed(true)}
      aria-label={`Animated explainer for ${title}. The story is told in on-screen text.`}
      className="size-full bg-[#efe8d6]"
    />
  );
}

/**
 * A build's explainer film and, where there is one, its recorded walkthrough.
 * Pass the workflow picture as `workflow` to offer it in the same frame.
 */
export function BuildMedia({
  build,
  sizes,
  workflow,
  className,
}: {
  build: AutomationBuild;
  sizes: string;
  workflow?: ReactNode;
  className?: string;
}) {
  const [picked, setPicked] = useState<View>('film');
  const media = getBuildMedia(build.slug);

  if (!media) return <div className={className}>{workflow}</div>;

  const { film, walkthrough } = media;
  const views: { id: View; label: string }[] = [
    { id: 'film', label: 'Explainer film' },
    ...(walkthrough ? [{ id: 'walkthrough' as const, label: 'Walkthrough' }] : []),
    ...(workflow ? [{ id: 'workflow' as const, label: 'Workflow' }] : []),
  ];
  // The pick outlives a change of build, but not every build has a walkthrough.
  const view = views.some((v) => v.id === picked) ? picked : 'film';

  return (
    <div className={className}>
      {views.length > 1 ? (
        <div role="group" aria-label="Choose a view" className="mb-4 flex flex-wrap gap-x-6 gap-y-1">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === view}
              onClick={() => setPicked(v.id)}
              className={cn(
                'min-h-11 cursor-pointer border-b-2 text-[15px] font-medium transition-colors',
                focusCls,
                v.id === view ? 'border-[#FFD60A] text-fg' : 'border-transparent text-dim hover:text-fg',
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
      ) : null}

      {view === 'film' ? (
        <PressToPlay
          key={film.src}
          poster={film.poster}
          label="Watch the explainer"
          length={clockTime(film.seconds)}
          sizes={sizes}
        >
          <Film src={film.src} title={build.automation.job} />
        </PressToPlay>
      ) : null}

      {view === 'walkthrough' && walkthrough ? (
        <PressToPlay key={walkthrough.embedUrl} poster={build.photo.src} label="Watch the walkthrough" sizes={sizes}>
          <iframe
            src={walkthrough.embedUrl}
            title={`Recorded walkthrough: ${build.automation.job}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="size-full"
          />
        </PressToPlay>
      ) : null}

      {view === 'workflow' ? workflow : null}
    </div>
  );
}
