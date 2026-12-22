'use client';

import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { AutomationBuild } from '@/lib/site/automations';
import { cn } from './ui';

/** Matches the screenshot's own background, so an uncropped image has no visible edges. */
export const canvasTone = (platform: AutomationBuild['platform']) =>
  platform === 'n8n' ? 'bg-[#232323]' : platform === 'Make' ? 'bg-[#f6f6f6]' : 'bg-[#f8f7f3]';

const controlCls =
  'inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-fg/20 bg-panel px-4 text-[13px] font-medium text-fg transition-colors hover:border-[#FFD60A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** The whole workflow screenshot, uncropped. Opens full screen, where it can be zoomed and dragged. */
export function WorkflowCanvas({
  build,
  sizes,
  className,
}: {
  build: AutomationBuild;
  sizes: string;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const { canvas, job, size } = build.automation;

  const show = () => {
    // A phone-width fit is too small to read, so phones start zoomed in.
    setZoomed(window.innerWidth < 768);
    setOpen(true);
    dialog.current?.showModal();
  };

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    const el = pane.current;
    // Touch already scrolls the pane natively.
    if (!zoomed || !el || e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
    el.setPointerCapture(e.pointerId);
  };
  const moveDrag = (e: PointerEvent<HTMLDivElement>) => {
    const from = drag.current;
    if (!from || !pane.current) return;
    pane.current.scrollLeft = from.left - (e.clientX - from.x);
    pane.current.scrollTop = from.top - (e.clientY - from.y);
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={`Enlarge the workflow: ${job}`}
        className={cn(
          'group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-fg/14 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
          canvasTone(build.platform),
          className,
        )}
      >
        <Image
          key={build.slug}
          src={build.photo.src}
          alt={build.photo.alt}
          fill
          sizes={sizes}
          className="object-contain"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-[#FFD60A] px-3.5 py-2 text-[13px] font-medium text-[#0b0d10] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.5)] transition-transform group-hover:-translate-y-0.5">
          <Maximize2 aria-hidden className="size-3.5" />
          Enlarge
        </span>
      </button>

      <dialog
        ref={dialog}
        data-lenis-prevent
        data-lock-scroll
        aria-label={`Workflow: ${job}`}
        onClose={() => setOpen(false)}
        className="theme-dark m-0 h-dvh max-h-none w-screen max-w-none bg-canvas p-0 text-fg backdrop:bg-black/70"
      >
        {open ? (
          <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fg/14 px-4 py-3 sm:px-6">
              <p className="min-w-0 text-[15px] font-semibold">
                {job}
                <span className="ml-3 hidden text-[13px] font-normal text-dim sm:inline">
                  {build.platform}, {size}
                </span>
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => setZoomed((z) => !z)} className={controlCls}>
                  {zoomed ? <ZoomOut aria-hidden className="size-4" /> : <ZoomIn aria-hidden className="size-4" />}
                  {zoomed ? 'Fit to screen' : 'Zoom in'}
                </button>
                <button type="button" onClick={() => dialog.current?.close()} className={controlCls}>
                  <X aria-hidden className="size-4" />
                  Close
                </button>
              </div>
            </div>
            <div
              ref={pane}
              tabIndex={0}
              role="group"
              aria-label="Workflow image. Scroll or drag to move around when zoomed in."
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={cn(
                'min-h-0 flex-1 overscroll-contain',
                canvasTone(build.platform),
                zoomed ? 'cursor-grab overflow-auto active:cursor-grabbing' : 'overflow-hidden',
              )}
            >
              {/* Served as it is: resizing would blur the node labels people opened this to read. */}
              <Image
                src={build.photo.src}
                alt={build.photo.alt}
                width={canvas.width}
                height={canvas.height}
                unoptimized
                draggable={false}
                className={cn('select-none', zoomed ? 'h-auto max-w-none' : 'size-full object-contain')}
                style={zoomed ? { width: Math.max(2000, canvas.width) } : undefined}
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
