import { useEffect, useRef } from "react";
import type React from "react";
import styles from "./Cursor.module.css";

const FOLLOW_REMAINING = 0.7;
const FRAME_MS = 1000 / 60;
const MAX_DT_MS = 100;

export function Cursor(): React.JSX.Element {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) {
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    let active = mq.matches;
    let hasMoved = false;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;
    let lastTime = 0;

    const applyTransform = (px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
    };

    const tick = (now: number) => {
      if (!active) {
        rafId = 0;
        return;
      }
      const dt = lastTime === 0 ? 0 : Math.min(MAX_DT_MS, Math.max(0, now - lastTime));
      lastTime = now;
      if (hasMoved) {
        const k = 1 - Math.pow(FOLLOW_REMAINING, dt / FRAME_MS);
        x += (targetX - x) * k;
        y += (targetY - y) * k;
        applyTransform(x, y);
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === 0) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!active) return;
      if (!hasMoved) {
        x = targetX = e.clientX;
        y = targetY = e.clientY;
        hasMoved = true;
        applyTransform(x, y);
      } else {
        targetX = e.clientX;
        targetY = e.clientY;
      }
      el.classList.add(styles.visible);
      startLoop();
    };

    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        el.classList.remove(styles.visible);
      }
    };

    const onMqChange = (e: MediaQueryListEvent) => {
      active = e.matches;
      if (!active) {
        el.classList.remove(styles.visible);
        hasMoved = false;
        if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    if (active) {
      startLoop();
    }

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseout", onMouseOut);
    mq.addEventListener("change", onMqChange);

    return () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseout", onMouseOut);
      mq.removeEventListener("change", onMqChange);
      el.classList.remove(styles.visible);
      el.style.transform = "";
    };
  }, []);

  return <div ref={cursorRef} className={styles.cursor} aria-hidden="true" />;
}
