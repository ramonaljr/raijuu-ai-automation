import { useState } from 'react';
import type { FormEvent } from 'react';

const EMAIL = 'ramonvallejerajr@gmail.com';
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function AuditPanel() {
  const [team, setTeam] = useState(8);
  const [hours, setHours] = useState(5);
  const [cost, setCost] = useState(30);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const webhook = import.meta.env.VITE_AUDIT_WEBHOOK_URL?.trim();
  const hoursSaved = team * hours * 0.65;
  const savings = Math.round(hoursSaved * cost * 50);
  const inputs = [
    { label: 'People on your team', value: team, min: 1, max: 50, set: setTeam, units: 'people' },
    { label: 'Repetitive work per person', value: hours, min: 1, max: 30, set: setHours, units: 'hrs/week' },
    { label: 'Hourly time value (USD)', value: cost, min: 1, max: 300, set: setCost, units: 'USD/hr' },
  ];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!webhook || formState === 'sending') return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const name = String(values.name).trim();
    const notes = String(values.notes).trim();
    if (values.website) return;
    if (!name || !notes) {
      setError('Enter your name and describe the workflow you’d like to discuss.');
      setFormState('error');
      return;
    }

    setFormState('sending');
    setError('');
    try {
      const response = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          name,
          email: String(values.email).trim(),
          notes,
          estimatedAnnualSavings: savings,
          bottleneck: 'Workflow audit',
          source: 'raijuu-landing',
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      setFormState('success');
    } catch {
      setError('Your request could not be delivered. Please try again or email Ramon directly.');
      setFormState('error');
    }
  }

  return (
    <section className="audit-section" id="site-book" tabIndex={-1} aria-labelledby="audit-title">
      <div className="agency-wrap audit-layout">
        <div>
          <p className="eyebrow">Workflow audit</p>
          <h2 id="audit-title">Bring us the bottleneck.</h2>
          <p>Tell us what your team keeps doing by hand. We’ll talk through the steps, the tools involved, and what we’d automate first.</p>
          <details className="calculator" id="site-roi">
            <summary>Estimate the value of your team’s time</summary>
            <div className="calculator-inputs">
              {inputs.map(input => (
                <label key={input.label}>
                  <span>{input.label} <strong>{input.value} {input.units}</strong></span>
                  <input type="range" min={input.min} max={input.max} value={input.value} onChange={event => input.set(Number(event.target.value))} />
                </label>
              ))}
            </div>
            <output aria-live="polite">{money.format(savings)} in potential annual time value</output>
            <p>About {Math.round(hoursSaved)} hours per week. This illustration assumes 65% of repetitive hours can be recovered over 50 weeks and excludes build and operating costs.</p>
          </details>
        </div>
        <div className="audit-card">
          {!webhook ? (
            <>
              <h3>Talk to the engineer.</h3>
              <p>Email Ramon a short description of the task, how often it happens, and the tools you use.</p>
              <a className="button" href={`mailto:${EMAIL}?subject=Raijuu%20workflow%20audit`}>Email Ramon</a>
            </>
          ) : formState === 'success' ? (
            <>
              <h3 role="status">Your request was delivered.</h3>
              <p>Ramon will review your workflow and follow up by email.</p>
              <button className="text-link" type="button" onClick={() => setFormState('idle')}>Send another request</button>
            </>
          ) : (
            <form onSubmit={submit}>
              <h3>Request an audit.</h3>
              <div className="audit-field-pair">
                <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
                <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              </div>
              <label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={200} /></label>
              <label>What would you like to automate?<textarea name="notes" rows={4} required maxLength={3000} aria-describedby="audit-privacy" /></label>
              <label className="audit-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              <p className="audit-privacy" id="audit-privacy">Share only the details needed to discuss your workflow.</p>
              {error && <p role="alert" className="audit-error">{error}</p>}
              <button className="button" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? 'Sending…' : 'Send request'}</button>
              <a className="text-link" href={`mailto:${EMAIL}`}>Email Ramon directly</a>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
