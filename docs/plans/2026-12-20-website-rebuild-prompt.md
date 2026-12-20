# Raijuu website rebuild — enhanced brief

## Goal
Rebuild the Raijuu AI Automation marketing site from scratch. Use the "Runbook" Framer site (https://miraculous-beet-889424.framer.app/) as the main design reference. Borrow its structure, pacing and level of craft. Do not copy its words, brand, client names or figures. The result should be unmistakably Raijuu's site and read like a $10K agency build, not a template.

## Tools and skills (use in this order)
1. **`design-taste-frontend` (Taste skill).** Set the visual direction first: type pairing, palette, spacing scale, motion rules, and a list of patterns to avoid.
2. **`10k-websites` skill.** Section architecture, conversion flow and the finish details that separate premium sites from templates.
3. **Higgsfield MCP.** Generate original visuals: a hero background (a night-time office or operations room, cinematic, low-light, plus a short seamless video loop), industry thumbnails, and texture/ambient loops. No stock-photo look, no AI-face uncanniness, and one consistent colour grade across every asset.
4. **Framer MCP.** Optional sketchpad for exploring layouts. The production build happens in Next.js.

## What the reference does well (keep these ideas)
- **One central metaphor carried through every section.** Runbook's is "the night shift": timestamped log toasts (`02:14 INVOICE #4821 SENT`), "tasks run tonight" counters and a live night log. → Raijuu needs its own equivalent. One candidate is the *raijū* thunder-beast: a spark or strike moving through the funnel, from lead captured to booked to paid, with timestamped events.
- **Odometer-style rolling number counters** for proof stats.
- **A dark, cinematic hero** with one lime/neon accent word ("running **itself**.") and pill CTAs with an arrow chip.
- **A mono-uppercase eyebrow label** on every section (`WHY RUNBOOK`, `HOW IT RUNS`) and a two-line serif-free display heading.
- **Numbered cards everywhere** (01 / 05) for workflows, steps, tools, industries, results and FAQ.
- **An interactive "live log" panel** that can be driven from the keyboard (↑ ↓ / →).
- **A booking form built as chips** (team size + "what eats your time", multi-select) in place of a plain form.
- **A footer with live status**: city · local time · "3 workflows running".

## Section map (adapted for Raijuu)
1. **Hero:** outcome headline, sub-line, two CTAs (Book a call / See it work), two rolling stats.
2. **Why Raijuu:** one-paragraph thesis and a four-stat row.
3. **Works with:** a logo marquee of tools clients already use. Do not name GHL or n8n here.
4. **What we build:** the funnel stages, each a hover-to-reveal card with a timestamped event toast.
5. **Pricing ladder:** $299 landing + chatbot → $499 + ads → from $1,999 + workflow automation (modular, scales with the number of workflows).
6. **How it runs:** a five-step process with week labels. Use our 2-week build timeline, not their five weeks.
7. **Industries:** the sectors we target, each with its typical workflows.
8. **Results / case studies:** the figure first, the story one click behind. *Pre-launch: label these honestly as demos or pilot builds. Do not invent client results.*
9. **Live log:** an interactive feed of simulated events, clearly labelled as a demo.
10. **Testimonials:** initials only, no photos (pre-launch rule).
11. **Team:** keep the Dicebear cartoon avatars (pre-launch rule).
12. **Insights:** 3–4 article cards (can be stubs).
13. **FAQ:** an accordion with 6–8 questions.
14. **Book a call:** the chip-based brief form, wired to the real booking flow.
15. **Closing CTA and footer** with live status.

## Hard constraints
- Never name GoHighLevel or n8n in buyer-facing copy. The reference's footer line "Runs on Zapier · Make · n8n" is exactly what we must *not* do.
- Every image and video is original (Higgsfield). Nothing is lifted from the reference.
- Fully responsive from 375 px up, and respects `prefers-reduced-motion` (counters snap, loops pause).
- WCAG AA contrast on the dark theme, including the accent colour on dark.
- Lighthouse performance ≥ 90 on mobile. Hero video ≤ 2 MB, with a poster frame.
- Use pnpm for any code work.

## Definition of done
- Every section in the map is built and responsive, and was reviewed at 375 / 768 / 1440 px.
- The booking form submits to the real endpoint.
- Copy is final, with no lorem ipsum. Demo data is labelled.
- A critique pass (`critique` / `audit` skills) is done and the P0/P1 issues it finds are fixed.

## Where the site lives (decided 2026-12-20)
**This Next.js 16 repo**, deployed on Railway as today. Framer MCP is used only for visual exploration and as a design canvas, not for hosting. The rebuild replaces the current `components/landing/*` site and stays one codebase with the planned demo / intake / ops / portal dashboard. Read the bundled guides in `node_modules/next/dist/docs/` before writing Next.js code.

## Note on the reference (decided 2026-12-20)
The reference is a paid Framer template ("Get template, from $39"). **Decision: inspiration only.** We will not buy or duplicate it. Every layout, component, line of copy and asset is built from scratch for Raijuu.
