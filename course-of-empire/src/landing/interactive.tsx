"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentType, FormEvent } from "react";

const contactEmail = "ramonvallejerajr@gmail.com";
const contactHref = `mailto:${contactEmail}?subject=Raijuu%20workflow%20audit`;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type NavItem = { label: string; href: string };

export function LandingNav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div className="rj-navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && open) closeMenu();
    }}>
      <button className="rj-menu" type="button" ref={button} aria-controls="rj-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <nav className={open ? "rj-nav rj-nav-open" : "rj-nav"} id="rj-nav" aria-label="Main navigation">
        {items.map((item) => <a key={item.href} href={item.href} onClick={() => {
          setOpen(false);
          if (open) {
            const destination = document.querySelector<HTMLElement>(item.href);
            destination?.setAttribute("tabindex", "-1");
            destination?.focus({ preventScroll: true });
          }
        }}>{item.label}</a>)}
      </nav>
    </div>
  );
}

export function ReactorVisual() {
  const [Scene, setScene] = useState<ComponentType | null>(null);

  useEffect(() => {
    let active = true;
    void import("./Reactor").then(({ default: Reactor }) => {
      if (active) setScene(() => Reactor);
    }).catch(() => {
      // The art remains visible if the WebGL module fails to load.
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="rj-reactor">
      <div className="rj-reactor-fallback" />
      {Scene && <Scene />}
    </div>
  );
}

export function LandingMotion() {
  useEffect(() => {
    const page = document.getElementById("agency-top");
    if (!page || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const liveAnimations = new Set<Animation>();
    const diagram = page.querySelector<HTMLElement>("[data-rj-diagram]");

    const reveals = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveals.unobserve(entry.target);
        if (preference.matches || document.hidden || typeof entry.target.animate !== "function") continue;
        const animation = entry.target.animate(
          [{ opacity: 0.3, transform: "translateY(32px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 720, easing: "cubic-bezier(.22, 1, .36, 1)" },
        );
        liveAnimations.add(animation);
        animation.onfinish = animation.oncancel = () => { liveAnimations.delete(animation); };
      }
    }, { threshold: 0.14 });

    const steps = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !diagram) continue;
        const step = (entry.target as HTMLElement).dataset.rjStep;
        if (step !== undefined) diagram.dataset.stage = step;
      }
    }, { rootMargin: "-41% 0px -42% 0px" });

    page.querySelectorAll("[data-rj-reveal]").forEach((element) => reveals.observe(element));
    page.querySelectorAll("[data-rj-step]").forEach((element) => steps.observe(element));

    function stopAnimations() {
      if (document.hidden || preference.matches) {
        liveAnimations.forEach((animation) => animation.cancel());
      }
    }
    document.addEventListener("visibilitychange", stopAnimations);
    preference.addEventListener("change", stopAnimations);

    return () => {
      reveals.disconnect();
      steps.disconnect();
      liveAnimations.forEach((animation) => animation.cancel());
      document.removeEventListener("visibilitychange", stopAnimations);
      preference.removeEventListener("change", stopAnimations);
    };
  }, []);

  return null;
}

export function AuditTools({ demoHref, auditWebhook }: { demoHref?: string; auditWebhook?: string }) {
  const [team, setTeam] = useState(8);
  const [hours, setHours] = useState(5);
  const [cost, setCost] = useState(30);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const savings = Math.round(team * hours * 0.65 * cost * 50);
  const inputs = [
    { label: "People doing the task", value: team, setValue: setTeam, min: 1, max: 50, unit: "" },
    { label: "Hours per person each week", value: hours, setValue: setHours, min: 1, max: 30, unit: "h" },
    { label: "Hourly cost per person", value: cost, setValue: setCost, min: 10, max: 200, unit: " USD" },
  ];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auditWebhook || formState === "sending") return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (values.website) return;
    if (!String(values.name).trim()) {
      setError("Enter your name.");
      return;
    }

    setError("");
    setFormState("sending");
    try {
      const response = await fetch(auditWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: String(values.name).trim(),
          email: String(values.email).trim(),
          estimatedAnnualSavings: savings,
          bottleneck: "Workflow audit",
          source: "raijuu-landing",
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Delivery failed");
      form.reset();
      setFormState("success");
    } catch {
      setError("Your request could not be delivered. Try again or email Ramon directly.");
      setFormState("error");
    }
  }

  return (
    <section className="rj-contact" id="site-book" aria-labelledby="rj-contact-title">
      <div className="rj-wrap rj-contact-inner">
        <div className="rj-contact-copy">
          <h2 id="rj-contact-title">What slows<br />your team down<span className="rj-accent">?</span></h2>
          <p>Tell us about one task you’d like to spend less time on. We’ll use it to scope the first workflow.</p>
          {demoHref ? <a className="rj-button rj-button-primary" href={demoHref}>Start the workflow demo</a> :
            !auditWebhook && <a className="rj-button rj-button-primary" href={contactHref}>Email Ramon</a>}
          {(demoHref || auditWebhook) && <a className="rj-text-link rj-contact-email" href={contactHref}>Email Ramon directly</a>}
        </div>

        {auditWebhook && (formState === "success" ?
          <div className="rj-contact-form" role="status">
            <h3>Request delivered.</h3>
            <p>Ramon will review your workflow and reply by email.</p>
            <button className="rj-button" type="button" onClick={() => setFormState("idle")}>Send another request</button>
          </div> :
          <form className="rj-contact-form" onSubmit={submit}>
            <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Company (optional)<input name="company" autoComplete="organization" maxLength={200} /></label>
            <label>What would you like to simplify?<textarea name="notes" rows={4} required maxLength={3000} /></label>
            <label className="rj-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <p>We use these details to respond to your enquiry. Please leave out passwords, credentials, or sensitive customer information.</p>
            {error && <p role="alert">{error}</p>}
            <button className="rj-button rj-button-primary" type="submit" disabled={formState === "sending"}>
              {formState === "sending" ? "Sending your request…" : "Request a workflow audit"}
            </button>
          </form>
        )}

        <details className="rj-calculator" id="site-roi">
          <summary>Estimate the value of your time <span aria-hidden="true" /></summary>
          <div className="rj-calculator-body">
            {inputs.map(({ label, value, setValue, min, max, unit }) => (
              <label key={label}>
                <span>{label} <strong>{value}{unit}</strong></span>
                <input type="range" min={min} max={max} value={value} onChange={(event) => setValue(event.currentTarget.valueAsNumber)} />
              </label>
            ))}
            <p><output>{currency.format(savings)}</output> per year</p>
            <p>Illustrative estimate using 50 workweeks and 65% of task time reclaimed.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
