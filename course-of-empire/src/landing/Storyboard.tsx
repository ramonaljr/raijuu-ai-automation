"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentType } from "react";

type Link = { label: string; href: string };
type SceneProps = { mode: "showreel" | "cube"; shot?: number; paused?: boolean };

const shots = [
  { title: "Systems in motion", category: "Raijuu studio" },
  { title: "Clear the queue", category: "Finance automation" },
  { title: "Catch the signal", category: "Lead routing" },
  { title: "Keep the thread", category: "Customer support" },
  { title: "Close the loop", category: "Operations" },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function SceneVisual({ mode, shot, paused }: SceneProps) {
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let active = true;
    const load = () => {
      void import("./Reactor").then(({ default: Reactor }) => {
        if (active) setScene(() => Reactor);
      }).catch(() => {
        // The still remains visible when WebGL or the scene module is unavailable.
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        load();
      }
    }, { rootMargin: "400px 0px" });
    observer.observe(element);
    return () => { active = false; observer.disconnect(); };
  }, []);

  return (
    <div className={`rj-scene-visual rj-scene-${mode}`} ref={frame} aria-hidden="true">
      <div className="rj-scene-poster" />
      {Scene && <Scene mode={mode} shot={shot} paused={paused} />}
    </div>
  );
}

export function Dock({ links }: { links: readonly Link[] }) {
  const [opened, setOpened] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useId();

  return (
    <div className="rj-dock" data-dock onKeyDown={(event) => {
      if (event.key === "Escape" && opened) {
        setOpened(false);
        trigger.current?.focus();
      }
    }}>
      <a className="rj-dock-contact" href="#site-book" aria-label="Contact"><span aria-hidden="true">↗</span></a>
      <a className="rj-dock-brand" href="#agency-top" aria-label="Raijuu home">R<span>J</span></a>
      <button ref={trigger} type="button" className="rj-dock-toggle" aria-expanded={opened} aria-controls={panel} onClick={() => setOpened(!opened)}>
        {opened ? "Close" : "Menu"} <span aria-hidden="true">{opened ? "−" : "+"}</span>
      </button>
      {opened && (
        <nav id={panel} className="rj-dock-panel" aria-label="Site navigation">
          {links.map(({ label, href }) => <a key={href} href={href} onClick={() => {
            setOpened(false);
            const target = document.getElementById(href.slice(1));
            if (target) {
              target.tabIndex = -1;
              target.focus({ preventScroll: true });
            }
          }}>{label}</a>)}
        </nav>
      )}
    </div>
  );
}

export function Showreel({ links }: { links: readonly Link[] }) {
  const [selection, setSelection] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducing, setReducing] = useState(false);
  const track = useRef<HTMLElement>(null);
  const scrollShot = useRef(0);
  const timestamp = useRef(0);
  const shot = shots[selection];

  function choose(index: number) {
    const next = (index + shots.length) % shots.length;
    setSelection(next);
    setPlaying(false);
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducing(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const range = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / range);
      element.style.setProperty("--reel-travel", progress.toFixed(3));
      const next = Math.min(shots.length - 1, Math.floor(progress * shots.length));
      if (!reducing && next !== scrollShot.current) {
        scrollShot.current = next;
        setSelection(next);
        timestamp.current = Date.now();
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reducing]);

  useEffect(() => {
    if (!playing || reducing) return;
    timestamp.current = Date.now();
    const playback = window.setInterval(() => {
      const rect = track.current?.getBoundingClientRect();
      if (document.hidden || !rect || rect.top < -40 || rect.bottom < innerHeight * 0.6) {
        timestamp.current = Date.now();
        return;
      }
      if (Date.now() - timestamp.current >= 6400) {
        setSelection((value) => (value + 1) % shots.length);
        timestamp.current = Date.now();
      }
    }, 500);
    return () => window.clearInterval(playback);
  }, [playing, reducing]);

  return (
    <section ref={track} className="rj-reel" id="site-reel" aria-labelledby="rj-hero-title" data-scene-track data-shot={selection}>
      <div className="rj-reel-stage">
        <div className="rj-film" aria-hidden="true">
          {shots.map(({ title }, index) => <div key={title} className={`rj-film-shot rj-shot-${index}`} data-current={index === selection} />)}
        </div>
        <SceneVisual mode="showreel" shot={selection} paused={!playing} />
        <header className="rj-reel-head">
          <p className="rj-reel-kicker">Independent automation studio</p>
          <h1 id="rj-hero-title"><span>RAIJUU</span><span>SYSTEMS</span></h1>
          <p className="rj-reel-note">Workflow design<br />AI integration<br />Human oversight</p>
        </header>
        <nav className="rj-reel-nav" aria-label="Main navigation">
          {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="rj-reel-controls" aria-label="Showreel controls">
          <div className="rj-shot-heading">
            <button type="button" aria-label="Previous shot" onClick={() => choose(selection - 1)}>‹</button>
            <div>
              <p className="rj-shot-count">{String(selection + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}</p>
              <p className="rj-shot-title">{shot.title}</p>
            </div>
            <button type="button" aria-label="Next shot" onClick={() => choose(selection + 1)}>›</button>
          </div>
          <div className="rj-film-ticks" aria-hidden="true" />
          <div className="rj-shot-rail">
            {shots.map(({ title, category }, index) => (
              <button key={title} type="button" aria-label={`Show shot ${index + 1}: ${title}`} aria-pressed={index === selection} className={`rj-reel-thumb rj-shot-${index}`} onClick={() => choose(index)}>
                <span>{category}</span>
              </button>
            ))}
          </div>
          {!reducing && <button className="rj-reel-play" type="button" onClick={() => { setPlaying(!playing); }}>
            {playing ? "Pause reel" : "Play reel"}
          </button>}
        </div>
        <div className="rj-reel-foot">
          <p>AI workflows that connect your tools and take repetitive work off your team’s plate.</p>
          <a href="#site-systems" className="rj-scroll-link">Explore <span aria-hidden="true">↓</span></a>
          <a className="rj-reel-contact" href="#site-book">Request a workflow audit</a>
        </div>
      </div>
    </section>
  );
}

export function StoryboardMotion() {
  useEffect(() => {
    const page = document.getElementById("agency-top");
    const reel = page?.querySelector(".rj-reel");
    if (!page || !reel) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const blocks = [...page.querySelectorAll<HTMLElement>("[data-story-progress]")];
    const cuts = [...page.querySelectorAll<HTMLElement>("[data-story-cut]")];
    const active = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const element = target as HTMLElement;
        if (isIntersecting) active.add(element);
        else active.delete(element);
      });
      schedule();
    }, { rootMargin: "200px 0px" });
    [...blocks, ...cuts].forEach((element) => observer.observe(element));

    let frame = 0;
    function draw() {
      frame = 0;
      if (!page || !reel) return;
      const height = innerHeight;
      const y = scrollY;
      page.dataset.dockShown = String(reel.getBoundingClientRect().bottom < height * 0.8);
      const length = Math.max(1, document.documentElement.scrollHeight - height);
      page.style.setProperty("--site-progress", clamp(y / length).toFixed(4));
      for (const element of active) {
        const rect = element.getBoundingClientRect();
        if (element.hasAttribute("data-story-cut")) {
          const progress = clamp((height - rect.top) / (height + rect.height));
          element.style.setProperty("--cut-progress", reduce.matches ? "0.5" : progress.toFixed(4));
        } else {
          const progress = rect.height > height * 1.3
            ? clamp(-rect.top / Math.max(1, rect.height - height))
            : clamp((height - rect.top) / (height + rect.height));
          element.style.setProperty("--scene-progress", reduce.matches ? "0.5" : progress.toFixed(4));
        }
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    schedule();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return null;
}
