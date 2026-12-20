"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const contactEmail = "ramonvallejerajr@gmail.com";
const emailSubject = "Raijuu workflow audit";
const emailBody = "Hi Ramon,\n\nThe task I want to simplify:\n\nThe tools my team uses for it:\n\nHow often we do it:\n";
const contactHref = `mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function AuditTools({ demoHref, auditWebhook }: { demoHref?: string; auditWebhook?: string }) {
  const [team, setTeam] = useState(8);
  const [hours, setHours] = useState(5);
  const [cost, setCost] = useState(30);
  const [reclaimed, setReclaimed] = useState(50);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const hoursPerYear = Math.round(team * hours * (reclaimed / 100) * 50);
  const savings = Math.round(team * hours * (reclaimed / 100) * cost * 50);
  const inputs = [
    { label: "People doing the task", value: team, setValue: setTeam, min: 1, max: 50, unit: "" },
    { label: "Hours per person each week", value: hours, setValue: setHours, min: 1, max: 30, unit: "h" },
    { label: "Hourly cost per person", value: cost, setValue: setCost, min: 10, max: 200, unit: " USD" },
    { label: "Share of task time reclaimed", value: reclaimed, setValue: setReclaimed, min: 0, max: 100, unit: "%" },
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
          <h2 id="rj-contact-title">Start with<br />one workflow.</h2>
          <p>Tell Ramon which task repeats, which tools are involved, and how often it happens. He’ll reply by email with a suggested first step.</p>
          <a className={auditWebhook ? "rj-text-link rj-contact-email" : "rj-button rj-button-primary rj-contact-email"} href={contactHref}>Email Ramon about an audit</a>
          {demoHref && <a className="rj-text-link" href={demoHref}>Start the workflow demo</a>}
        </div>
        <div className="rj-contact-media" aria-hidden="true" />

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
          <summary>Model time you could free up <span aria-hidden="true" /></summary>
          <div className="rj-calculator-body">
            {inputs.map(({ label, value, setValue, min, max, unit }) => (
              <label key={label}>
                <span>{label} <strong>{value}{unit}</strong></span>
                <input type="range" min={min} max={max} value={value} onChange={(event) => setValue(event.currentTarget.valueAsNumber)} />
              </label>
            ))}
            <p><output>{hoursPerYear.toLocaleString("en-US")} hours · {currency.format(savings)}</output> in staff time per year</p>
            <p>This scenario uses your assumptions and a 50-week year. Staff time is valued before implementation and running costs.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
