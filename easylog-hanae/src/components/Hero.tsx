import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { CONTENT } from "../content";
import { loadImages } from "../lib/loadImages";
import { LogCanvas, type IntroMotion, type LogImages } from "./LogCanvas";
import { Nav } from "./Nav";
import styles from "./Hero.module.css";

const INTRO_ZOOM_START = 2.6;
const INTRO_ZOOM_END = 1;
const INTRO_PIXEL_START = 6;
const INTRO_PIXEL_END = 0;
const PRELOAD_PROGRESS_CAP = 0.9;
const PRELOAD_FOLLOW_DURATION = 0.4;
const COUNTER_FINISH_DURATION = 0.8;
const ZOOM_DURATION = 0.9;
const PIXEL_DURATION = 1.0;
const COUNTER_FADE_AT = 0.85;
const COUNTER_FADE_DURATION = 0.4;
const NAV_REVEAL_AT = 1.0;
const NAV_REVEAL_DURATION = 0.5;
const NAV_BLUR_PX = 8;
const HEADLINE_REVEAL_AT = 1.3;
const HEADLINE_CHAR_DURATION = 0.8;
const HEADLINE_CHAR_STAGGER = 0.035;
const HEADLINE_CHAR_X_PERCENT = -30;
const HEADLINE_BLUR_PX = 18;
const LEAD_REVEAL_AT = 2.1;
const BOTTOM_BAR_REVEAL_AT = 2.5;
const ACTION_TEXT_REVEAL_AT = 2.7;
const CTA_REVEAL_AT = 2.85;
const ELEMENT_REVEAL_DURATION = 0.6;
const ELEMENT_BLUR_PX = 10;
const REDUCED_MOTION_FADE_DURATION = 0.4;

function splitChars(text: string) {
  return Array.from(text).map((char, index) => (
    <span key={`${index}-${char}`} className={styles.char}>
      {char}
    </span>
  ));
}

/** Full-viewport Hanae hero with preloader counter, GSAP entrance timeline, and interactive log canvas. */
export function Hero() {
  const [images, setImages] = useState<LogImages | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const actionTextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const counterValueRef = useRef<HTMLSpanElement>(null);
  const introRef = useRef<IntroMotion>({
    zoom: INTRO_ZOOM_START,
    pixel: INTRO_PIXEL_START,
  });

  useEffect(() => {
    const heroEl = heroRef.current;
    const navEl = navRef.current;
    const headlineEl = headlineRef.current;
    const line1El = line1Ref.current;
    const line2El = line2Ref.current;
    const leadEl = leadRef.current;
    const actionTextEl = actionTextRef.current;
    const ctaEl = ctaRef.current;
    const bottomBarEl = bottomBarRef.current;
    const counterEl = counterRef.current;
    const counterValueEl = counterValueRef.current;

    if (
      !heroEl ||
      !navEl ||
      !headlineEl ||
      !line1El ||
      !line2El ||
      !leadEl ||
      !actionTextEl ||
      !ctaEl ||
      !bottomBarEl ||
      !counterEl ||
      !counterValueEl
    ) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    introRef.current.zoom = reducedMotion ? INTRO_ZOOM_END : INTRO_ZOOM_START;
    introRef.current.pixel = reducedMotion ? INTRO_PIXEL_END : INTRO_PIXEL_START;

    const counterState = { value: 0 };
    const renderCounter = () => {
      counterValueEl.textContent = String(Math.round(counterState.value * 100)).padStart(2, "0");
    };
    renderCounter();

    const controller = new AbortController();
    let cancelled = false;
    let ownedImages: LogImages | null = null;
    const ctx = gsap.context(() => {}, heroRef);

    let followCounter: ReturnType<typeof gsap.quickTo> | null = null;
    if (!reducedMotion) {
      ctx.add(() => {
        followCounter = gsap.quickTo(counterState, "value", {
          duration: PRELOAD_FOLLOW_DURATION,
          ease: "power1.out",
          onUpdate: renderCounter,
        });
      });
    }

    const fontsPromise = Promise.all([
      document.fonts.load('italic 500 1em "Cormorant Garamond"'),
      document.fonts.load('400 1em "Instrument Sans"'),
      document.fonts.load('500 1em "Instrument Sans"'),
    ]).catch((err) => {
      console.error(err);
    });

    const imagesPromise = loadImages(
      [CONTENT.logAssets.bare, CONTENT.logAssets.reveal],
      (p) => {
        if (!cancelled && followCounter) {
          followCounter(p * PRELOAD_PROGRESS_CAP);
        }
      },
      controller.signal,
    ).then(
      ([bare, reveal]): LogImages => ({ bare, reveal }),
      (err) => {
        if (!controller.signal.aborted) {
          console.error(err);
        }
        return null;
      },
    );

    void Promise.all([fontsPromise, imagesPromise]).then(([, loadedImages]) => {
      if (cancelled) {
        loadedImages?.bare.close();
        loadedImages?.reveal.close();
        return;
      }

      if (loadedImages) {
        ownedImages = loadedImages;
        setImages(loadedImages);
      }

      ctx.add(() => {
        if (reducedMotion) {
          gsap.to([navEl, headlineEl, leadEl, bottomBarEl, actionTextEl, ctaEl], {
            opacity: 1,
            duration: REDUCED_MOTION_FADE_DURATION,
            ease: "power1.out",
          });
          return;
        }

        const line1Chars = Array.from(line1El.children);
        const line2Chars = Array.from(line2El.children);

        gsap.killTweensOf(counterState);
        const tl = gsap.timeline();

        tl.to(
          counterState,
          {
            value: 1,
            duration: COUNTER_FINISH_DURATION,
            ease: "power1.out",
            onUpdate: renderCounter,
          },
          0,
        );
        tl.to(
          introRef.current,
          { zoom: INTRO_ZOOM_END, duration: ZOOM_DURATION, ease: "expo.out" },
          0,
        );
        tl.to(
          introRef.current,
          { pixel: INTRO_PIXEL_END, duration: PIXEL_DURATION, ease: "none" },
          0,
        );
        tl.to(
          counterEl,
          { opacity: 0, duration: COUNTER_FADE_DURATION, ease: "power1.in" },
          COUNTER_FADE_AT,
        );
        tl.fromTo(
          navEl,
          { opacity: 0, filter: `blur(${NAV_BLUR_PX}px)` },
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: NAV_REVEAL_DURATION,
            ease: "power2.out",
            clearProps: "filter",
          },
          NAV_REVEAL_AT,
        );
        tl.set(headlineEl, { opacity: 1 }, HEADLINE_REVEAL_AT);

        for (const chars of [line1Chars, line2Chars]) {
          tl.fromTo(
            chars,
            {
              opacity: 0,
              filter: `blur(${HEADLINE_BLUR_PX}px)`,
              xPercent: HEADLINE_CHAR_X_PERCENT,
            },
            {
              opacity: 1,
              filter: "blur(0px)",
              xPercent: 0,
              duration: HEADLINE_CHAR_DURATION,
              ease: "power2.out",
              stagger: HEADLINE_CHAR_STAGGER,
              clearProps: "filter,transform",
            },
            HEADLINE_REVEAL_AT,
          );
        }

        const revealFadeBlur = (target: Element, at: number) => {
          tl.fromTo(
            target,
            { opacity: 0, filter: `blur(${ELEMENT_BLUR_PX}px)` },
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: ELEMENT_REVEAL_DURATION,
              ease: "power2.out",
              clearProps: "filter",
            },
            at,
          );
        };

        revealFadeBlur(leadEl, LEAD_REVEAL_AT);
        revealFadeBlur(bottomBarEl, BOTTOM_BAR_REVEAL_AT);
        revealFadeBlur(actionTextEl, ACTION_TEXT_REVEAL_AT);
        revealFadeBlur(ctaEl, CTA_REVEAL_AT);
      });
    });

    return () => {
      cancelled = true;
      controller.abort();
      ctx.revert();
      setImages(null);
      ownedImages?.bare.close();
      ownedImages?.reveal.close();
    };
  }, []);

  return (
    <main ref={heroRef} className={styles.hero}>
      <LogCanvas heroRef={heroRef} images={images} introRef={introRef} />
      <Nav ref={navRef} />

      <div className={styles.headerGroup}>
        <h1 ref={headlineRef} className={styles.headline} aria-label={CONTENT.headlineAria}>
          <span ref={line1Ref} className={styles.lineSerif} aria-hidden="true">
            {splitChars(CONTENT.headlineLine1)}
          </span>
          <span ref={line2Ref} className={styles.lineSans} aria-hidden="true">
            {splitChars(CONTENT.headlineLine2)}
          </span>
        </h1>
        <p ref={leadRef} className={`${styles.lead} ${styles.body}`}>
          {CONTENT.lead}
        </p>
      </div>

      <div className={styles.action}>
        <p ref={actionTextRef} className={`${styles.actionText} ${styles.body}`}>
          {CONTENT.actionCopy}
        </p>
        <a ref={ctaRef} href="#" className={styles.cta}>
          {CONTENT.ctaLabel}
        </a>
      </div>

      <div ref={bottomBarRef} className={styles.bottomBar}>
        <div className={styles.scrollHint}>
          <span className={styles.arrowCircle} aria-hidden="true">
            {CONTENT.scrollArrow}
          </span>
          <span className={styles.smallText}>{CONTENT.scrollHint}</span>
        </div>
        <span className={styles.smallText}>{CONTENT.edition}</span>
      </div>

      <p ref={counterRef} className={styles.counter} aria-hidden="true">
        <span ref={counterValueRef}>00</span>
        <span className={styles.counterPercent}>%</span>
      </p>
    </main>
  );
}
