import { useEffect, useRef } from "react";
import type React from "react";
import type { RefObject } from "react";
import styles from "./LogCanvas.module.css";

const BRUSH_RADIUS_U = 240;
const MASK_SCALE = 0.5;
const STAMP_STEP_RATIO = 0.12;
const STAMP_STRENGTH_MOVE = 0.5;
const STAMP_STRENGTH_REST = 0.25;
const REST_DELAY_S = 0.05;
const REST_INTERVAL_S = 0.05;
const FADE_TAU_S = 1.1;
const MIN_STAMP_ALPHA = 0.004;
const MAX_DPR = 2;
const PIXEL_EPSILON = 0.001;

export interface IntroMotion {
  zoom: number;
  pixel: number;
}

export interface LogImages {
  bare: ImageBitmap;
  reveal: ImageBitmap;
}

export interface LogCanvasProps {
  heroRef: RefObject<HTMLElement | null>;
  images: LogImages | null;
  introRef: RefObject<IntroMotion>;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Stamp {
  x: number;
  y: number;
  strength: number;
  born: number;
}

export function LogCanvas({ heroRef, images, introRef }: LogCanvasProps): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const probeRef = useRef<HTMLDivElement | null>(null);
  const imagesRef = useRef<LogImages | null>(images);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    const clipEl = clipRef.current;
    const imageEl = imageRef.current;
    const probeEl = probeRef.current;
    if (!hero || !canvas || !clipEl || !imageEl || !probeEl) {
      return;
    }

    const ctx = canvas.getContext("2d");
    const layerCanvas = document.createElement("canvas");
    const layerCtx = layerCanvas.getContext("2d");
    const sceneCanvas = document.createElement("canvas");
    const sceneCtx = sceneCanvas.getContext("2d");
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    const brushCanvas = document.createElement("canvas");
    const brushCtx = brushCanvas.getContext("2d");
    const pixelCanvas = document.createElement("canvas");
    const pixelCtx = pixelCanvas.getContext("2d");

    if (!ctx || !layerCtx || !sceneCtx || !maskCtx || !brushCtx || !pixelCtx) {
      return;
    }

    let heroW = 0;
    let heroH = 0;
    let unit = 0;
    let dpr = 1;
    let brushRadiusMask = 1;
    let clip: Rect = { x: 0, y: 0, w: 0, h: 0 };
    let img: Rect = { x: 0, y: 0, w: 0, h: 0 };

    let stamps: Stamp[] = [];
    let pointerInside = false;
    let hasLast = false;
    let lastX = 0;
    let lastY = 0;
    let curX = 0;
    let curY = 0;
    let travel = 0;
    let lastMoveTime = 0;
    let lastRestStampTime = 0;

    const touchMq = window.matchMedia("(hover: none)");
    let isTouch = touchMq.matches;

    const onTouchChange = (e: MediaQueryListEvent) => {
      isTouch = e.matches;
      if (isTouch) {
        stamps = [];
        pointerInside = false;
        hasLast = false;
        travel = 0;
      }
    };
    touchMq.addEventListener("change", onTouchChange);

    const measure = () => {
      const heroRect = hero.getBoundingClientRect();
      heroW = heroRect.width;
      heroH = heroRect.height;
      if (heroW <= 0 || heroH <= 0) {
        return;
      }

      const clipRect = clipEl.getBoundingClientRect();
      const imgRect = imageEl.getBoundingClientRect();
      const probeRect = probeEl.getBoundingClientRect();

      clip = {
        x: clipRect.left - heroRect.left,
        y: clipRect.top - heroRect.top,
        w: clipRect.width,
        h: clipRect.height,
      };
      img = {
        x: imgRect.left - heroRect.left,
        y: imgRect.top - heroRect.top,
        w: imgRect.width,
        h: imgRect.height,
      };
      unit = probeRect.width / 100;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

      const backingW = Math.round(heroW * dpr);
      const backingH = Math.round(heroH * dpr);
      if (canvas.width !== backingW || canvas.height !== backingH) {
        canvas.width = backingW;
        canvas.height = backingH;
      }
      if (layerCanvas.width !== backingW || layerCanvas.height !== backingH) {
        layerCanvas.width = backingW;
        layerCanvas.height = backingH;
      }
      if (sceneCanvas.width !== backingW || sceneCanvas.height !== backingH) {
        sceneCanvas.width = backingW;
        sceneCanvas.height = backingH;
      }

      const maskW = Math.max(1, Math.round(heroW * MASK_SCALE));
      const maskH = Math.max(1, Math.round(heroH * MASK_SCALE));
      if (maskCanvas.width !== maskW || maskCanvas.height !== maskH) {
        maskCanvas.width = maskW;
        maskCanvas.height = maskH;
      }

      const r = Math.max(1, Math.round(BRUSH_RADIUS_U * unit * MASK_SCALE));
      brushRadiusMask = r;
      const brushSize = r * 2;
      if (brushCanvas.width !== brushSize || brushCanvas.height !== brushSize) {
        brushCanvas.width = brushSize;
        brushCanvas.height = brushSize;
      }
      brushCtx.clearRect(0, 0, brushSize, brushSize);
      const grad = brushCtx.createRadialGradient(r, r, 0, r, r, r);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(0.45, "rgba(0,0,0,0.85)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      brushCtx.fillStyle = grad;
      brushCtx.fillRect(0, 0, brushSize, brushSize);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hero);

    const onMouseMove = (e: MouseEvent) => {
      if (isTouch) return;
      const rect = hero.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const now = performance.now() * 0.001;
      if (!hasLast) {
        lastX = curX = px;
        lastY = curY = py;
        hasLast = true;
        pointerInside = true;
        travel = 0;
        lastMoveTime = now;
        lastRestStampTime = now;
      } else {
        curX = px;
        curY = py;
        pointerInside = true;
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        pointerInside = false;
        hasLast = false;
        travel = 0;
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseout", onMouseOut);

    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      if (
        heroW <= 0 ||
        heroH <= 0 ||
        canvas.width === 0 ||
        canvas.height === 0 ||
        maskCanvas.width === 0 ||
        maskCanvas.height === 0 ||
        brushCanvas.width === 0
      ) {
        return;
      }

      const now = performance.now() * 0.001;

      if (!isTouch) {
        if (pointerInside && hasLast) {
          const dx = curX - lastX;
          const dy = curY - lastY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && unit > 0) {
            const step = BRUSH_RADIUS_U * unit * STAMP_STEP_RATIO;
            for (let d = step - travel; d <= dist; d += step) {
              stamps.push({
                x: lastX + (dx * d) / dist,
                y: lastY + (dy * d) / dist,
                strength: STAMP_STRENGTH_MOVE,
                born: now,
              });
            }
            travel = (travel + dist) % step;
            lastX = curX;
            lastY = curY;
            lastMoveTime = now;
            lastRestStampTime = now;
          } else if (now - lastMoveTime >= REST_DELAY_S) {
            const elapsed = now - lastRestStampTime;
            if (elapsed >= REST_INTERVAL_S) {
              const steps = Math.floor(elapsed / REST_INTERVAL_S);
              if (steps > 4) {
                for (let i = 0; i < 4; i++) {
                  stamps.push({
                    x: curX,
                    y: curY,
                    strength: STAMP_STRENGTH_REST,
                    born: now,
                  });
                }
                lastRestStampTime = now;
              } else {
                for (let i = 0; i < steps; i++) {
                  lastRestStampTime += REST_INTERVAL_S;
                  stamps.push({
                    x: curX,
                    y: curY,
                    strength: STAMP_STRENGTH_REST,
                    born: now,
                  });
                }
              }
            }
          }
        }

        maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        const alive: Stamp[] = [];
        for (let i = 0; i < stamps.length; i++) {
          const s = stamps[i];
          const a = s.strength * Math.exp(-(now - s.born) / FADE_TAU_S);
          if (a < MIN_STAMP_ALPHA) continue;
          alive.push(s);
          maskCtx.globalAlpha = a;
          maskCtx.drawImage(
            brushCanvas,
            s.x * MASK_SCALE - brushRadiusMask,
            s.y * MASK_SCALE - brushRadiusMask,
          );
        }
        maskCtx.globalAlpha = 1;
        stamps = alive;
      }

      const currentImages = imagesRef.current;
      if (!currentImages) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, heroW, heroH);
        return;
      }

      const { zoom, pixel } = introRef.current;
      const blockSize = Math.pow(2, pixel);
      const cx = img.x + img.w * 0.5;
      const cy = img.y + img.h * 0.5;
      const w = img.w * zoom;
      const h = img.h * zoom;
      const x0 = cx - w * 0.5;
      const y0 = cy - h * 0.5;

      const drawComposed = (targetCtx: CanvasRenderingContext2D) => {
        targetCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        targetCtx.clearRect(0, 0, heroW, heroH);
        targetCtx.save();
        targetCtx.beginPath();
        targetCtx.rect(clip.x, clip.y, clip.w, clip.h);
        targetCtx.clip();
        targetCtx.drawImage(currentImages.bare, x0, y0, w, h);
        if (isTouch) {
          targetCtx.drawImage(currentImages.reveal, x0, y0, w, h);
        } else if (stamps.length > 0) {
          layerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          layerCtx.clearRect(0, 0, heroW, heroH);
          layerCtx.drawImage(currentImages.reveal, x0, y0, w, h);
          layerCtx.globalCompositeOperation = "destination-in";
          layerCtx.drawImage(maskCanvas, 0, 0, heroW, heroH);
          layerCtx.globalCompositeOperation = "source-over";
          targetCtx.setTransform(1, 0, 0, 1, 0, 0);
          targetCtx.drawImage(layerCanvas, 0, 0);
        }
        targetCtx.restore();
      };

      if (blockSize <= 1 + PIXEL_EPSILON) {
        drawComposed(ctx);
      } else {
        drawComposed(sceneCtx);
        const smallW = Math.max(1, Math.ceil(heroW / blockSize));
        const smallH = Math.max(1, Math.ceil(heroH / blockSize));
        if (pixelCanvas.width !== smallW || pixelCanvas.height !== smallH) {
          pixelCanvas.width = smallW;
          pixelCanvas.height = smallH;
        }
        pixelCtx.clearRect(0, 0, smallW, smallH);
        pixelCtx.imageSmoothingEnabled = true;
        pixelCtx.drawImage(
          sceneCanvas,
          0,
          0,
          sceneCanvas.width,
          sceneCanvas.height,
          0,
          0,
          heroW / blockSize,
          heroH / blockSize,
        );
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, heroW, heroH);
        ctx.save();
        ctx.beginPath();
        ctx.rect(clip.x, clip.y, clip.w, clip.h);
        ctx.clip();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          pixelCanvas,
          0,
          0,
          smallW,
          smallH,
          0,
          0,
          smallW * blockSize,
          smallH * blockSize,
        );
        ctx.imageSmoothingEnabled = true;
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseout", onMouseOut);
      touchMq.removeEventListener("change", onTouchChange);
    };
  }, [heroRef, introRef]);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div ref={clipRef} className={styles.clipBox} aria-hidden="true">
        <div ref={imageRef} className={styles.imageBox} />
      </div>
      <div ref={probeRef} className={styles.unitProbe} aria-hidden="true" />
    </>
  );
}
