# Raijuu rebuild: design direction (phase 1)

Companion to `2026-12-20-website-rebuild-prompt.md`. Written from the Taste skill draw plus the 10K Websites hero laws.

## How the two skills and the reference fit together
- **Taste skill (the style authority).** Drew the **"steps"** direction: *two lines step across a change*. The opening follows one event from attempt to outcome.
- **10K Websites (the hero standard).** A scroll-scrubbed hero video, the 12 prompt laws, cost preflighting, a video gate before anything gets built around the footage, and copy greps before anyone sees the page. Its plain-HTML + Hostinger pipeline does **not** apply. We already decided on Next.js on Railway, so its engineering rules get ported into a React client component.
- **Runbook (inspiration only).** We keep its *idea*: one metaphor carried through the whole site, and live proof the visitor can watch. We drop the surface habits the Taste skill bans: uppercase mono eyebrows, 01/02 numbering, card trios, badges, neon and glow.

## The central idea: "One lead, followed all the way"
Runbook's metaphor is *the night shift*. Raijuu's is **the strike**. *Raijū* is the thunder-beast, and Raijuu is the thing that moves the instant a lead arrives.

The site follows **one lead** from first touch to paid:

> **9:42 pm** missed call → **9:42 pm** text back → **9:47 pm** booked Thu 10:00 → **Thu 10:30** quote sent → **Fri** paid

Every section answers one question about that lead. The steps layout shows *attempt* (grey, what usually happens) and *outcome* (bright, what Raijuu does) side by side. Timestamps are the only monospace on the page, and they're there because they're real data, not decoration.

## Type
- **Display + UI: Familjen Grotesk**, from the Taste draw. `.ts-title` at weight 410 with -0.025em tracking. Menu at weight 460, normal spacing. Licensed under OFL.
- **Body:** Familjen Grotesk at text sizes (one family, kept disciplined).
- **Data only (timestamps, prices, counts):** Geist Mono, already in the repo.
- Replaces Manrope.

## Colour, taken from the hero's light
| Token | Role | Value (first pass) |
|---|---|---|
| `--storm-ink` | canvas, not pure black | `#0c0f17` |
| `--storm-slate` | raised surfaces | `#161b27` |
| `--rain` | body text | `#c9cfdb` |
| `--paper` | headings | `#f1efe9` |
| `--strike` | accent, used sparingly: live events, the main action | `#7d8cff` (the brand's `#4d65ff`, lifted for AA on dark) |
| `--ember` | "done / paid" outcome | `#f0b45b` (warm window light) |

The final values get sampled from the approved hero frame.

## Opening (Taste "steps" layout)
- The headline is two phrases, with the second indented to meet a small live example:
  *"You missed the call."* / *"Raijuu didn't."* *(draft, to be tested against buyer research)*
- The small example is the event trace above, running live: the 9:42 pm call becomes a booked slot.
- One action, **Book a call** (`.ts-button`). A secondary text link, *See a lead run*, scrolls to the demo.
- Behind it all is the scroll-scrubbed hero video.

## Section sequence (Taste story, mapped to Raijuu)
1. **Result:** one finished lead, booked and paid. What changes for the owner.
2. **Problem:** the same lead without Raijuu (voicemail, no reply, lost to a competitor), compared at the same scale.
3. **First edit:** the visitor picks their trade (plumber, clinic, salon…) and the trace rewrites itself.
4. **Precision:** response time, 5 seconds against the industry's hours, with the old value still in view.
5. **Coverage:** which parts Raijuu runs (site, chatbot, ads, follow-up, invoicing) and which stay the owner's.
6. **Pricing ladder:** $299 / $499 / from $1,999, each tier lighting up more of the trace.
7. **Edge case:** what happens when the lead is junk, or after hours on a holiday. The honest exceptions.
8. **Output / Book:** a chip-style brief form, followed by the footer.

That's 8 distinct sections, which meets the Taste skill's minimum.

## Hero video concepts (choose one)
All three obey the 10K laws: motion agrees with scroll-down, one continuous shot, a forgiving subject, a planned ending, and no text or logos.

**A. The strike (recommended).** Night storm clouds over a sleeping town, seen from above. Scrolling down, a single filament of lightning descends straight down the centre and, as it lands, spreads into a quiet web of lit streets. It ends at rest on the town below with warm windows switching on one by one and the storm clearing, leaving calm sky at the top for the settle headline. *Abstract, vertical, ties to the name, and chains well if we extend it later.*

**B. Rain to current.** Rain on dark glass. Drops gather into one rivulet that runs down the pane and feeds a glowing channel. It ends with the channel calm and lit. *The most forgiving subject (fluids). Less tied to the brand name.*

**C. After hours.** The camera descends past a wet shop sign at night to a service van's lit dashboard, and the shop light clicks on. It ends on a warm, open storefront. *The most literal, but carries the highest risk: vehicles, signage and text-like detail.*

## Costs (Higgsfield, 96 credits available)
- Start frame: about 2 credits (exact price preflighted before generating).
- Video: about 10 to 55 credits depending on model. The model is picked together after the frame is approved.
- 2 to 4 supporting stills: about 2 credits each.

**Gate:** nothing gets built around the video until it has been watched and approved.

---

## REVISION 2026-12-20: user feedback ("doesn't match the inspiration")
The storm and "steps" direction above is **superseded**. The user wants the build to follow Runbook's visual system closely, with Raijuu's own content and services (Automation, Web Development, Funnels). Runbook stays inspiration only: no copied copy, photos or brand.

### The reference's visual system (studied page by page, desktop 1440)
- **Canvas:** near-black charcoal `#0b0d10` / `#18191b`. One light cream section (testimonials) breaks up the dark.
- **Accent:** chartreuse lime (~`#d4f25a`), used for the second headline line, dots, chips, active states and pill arrow circles.
- **Type:**
  - Inter Tight display, very large and tight.
  - Headlines in two tones: line 1 white, line 2 lime.
  - Inter for body text.
  - JetBrains Mono, uppercase, for eyebrows, chips, labels and toasts.
- **Eyebrow:** a small lime dot, then a mono uppercase label (`● WHAT WE AUTOMATE`).
- **Photography:** real, warm, evening-lit offices and workplaces with people at work, graded dark and filmic. This is the main visual material, not illustrations.
- **Toasts:** a dark rounded box with a lime dot and a mono timestamp + event (`02:14 INVOICE #4821 SENT`), floating over photos.
- **Buttons:** a white pill with a dark label and a lime circle holding a ↗ arrow. Secondary: a dark outline pill with a lime dot.
- **Sections (homepage):**
  1. Hero: full-bleed office photo, floating toasts, giant two-tone headline bottom-left, two pills, two rolling stats bottom-right.
  2. Why: a two-tone paragraph headline, a photo with a toast on the right, and a 4-stat row with mono indices.
  3. Logo marquee.
  4. What we automate: giant list rows (`01 Invoicing`). The active row expands over a full-width photo with chips and a toast.
  5. Process: a full-viewport horizontal photo strip with giant outline numerals, plus a lime timeline track with week labels.
  6. Tools: a photo background with floating tool cards (mono connects-to, used-in count).
  7. Industries: giant text rows (`Clinics`), each with a lime % on the right. Hovering reveals a tilted photo.
  8. Results: stacked, sticky photo cards. Each card has a huge metric, a lime label pill and an OPEN link.
  9. Night log: a photo on the left, and on the right a live mono event list with a selected-event detail card plus pause and keyboard hints.
  10. Testimonials (the cream section): a portrait photo next to a giant quote, with a numbered pager.
  11. Insights: an asymmetric collage of photo cards.
  12. FAQ: a sticky photo with a giant outline number, next to an accordion.
  13. Book a call: chip-based brief, with a city photo.
  14. Footer: a two-tone slogan, link columns, a giant wordmark with a lime dot, and a live-status photo card.
- **Dividers:** thin lime diagonal hairlines between some sections.
- **Subpages:**
  - Workflows: sticky tab bar with times, each workflow as a photo panel.
  - Pricing: 3 dark cards. The middle one has a photo background and a "MOST CHOSEN" pill. A pay once / monthly toggle, then a comparison table.
  - Process.
  - Industries: big photo cards.
  - Tools: filter chips, photo + outline numeral.
  - Result detail: giant metric, story, and a metadata table.
  - Insights: chip filters and a big photo card grid.
  - Contact and Book: a form with chips, plus a "what happens next" list.
  - About: a timeline with years and photos.

### Raijuu adaptation
- The same system, with Raijuu content: services become **Automation / Web Development / Funnels** rows. The metaphor becomes "every lead answered" (timestamps run through the evening).
- Accent: the user chooses lime (faithful) or the Raijuu blue (see the mockups).
- The Taste skill's bans on mono eyebrows and numbering are overridden here by the user's explicit choice of reference.

### Palette decision (2026-12-20, user)
"Yellow as in like Pikachu, hence the Raijuu reference. Black and white."
The raijū is the thunder-beast, so the accent is electric yellow. There is no lime and no blue.
- `--volt` `#FFD60A`: the accent. Use it for the headline second line, dots, pill arrow circles, active states and toasts.
- `--ink` `#0A0A0A`: the page canvas. Use `#141414` for raised surfaces and `#1F1F1F` for borders.
- `--paper` `#FAFAF7`: near-white text on dark backgrounds, and the background of the one light section (testimonials).
- Greys are neutral, not warm. Yellow is the only colour on the page apart from the photography.
- Contrast: yellow on black is about 14:1. Never set white text on yellow. Put black text on yellow chips.

### Gap check on the v3 mockups (2026-12-20)
Copy, photos and numbers are placeholders by agreement and will be replaced with real work and data. These are the structural gaps the build must close.

**Sections missing compared with the reference**
- Tools / "your stack, wired" section (connected tools as cards).
- Insights / articles section.
- Ongoing step in the process (the reference ends on "Autopilot"; ours stops at Launch, even though the $1,999+ tier sells ongoing optimisation).
- Team: the existing site has a Team section with Dicebear avatars. Decide where it goes (About page is the natural fit).

**Pages not designed yet** (only the homepage is mocked)
Services index plus 3 detail pages (Web Development, Funnels, Automation), Work index plus a case-study page, Process, Pricing (with comparison table), About, Book a call, Contact, Insights index plus an article, Privacy, Terms.

**Inconsistencies in the mockups**
- Eyebrows: "LIVE LOG", "TESTIMONIAL", "FAQ" and "BOOK A CALL" are missing the yellow dot.
- The process headline is one tone. Every other headline is white then yellow.
- Process strip: panel 2 has no number or title. Two panels both say "WEEK 1".
- FAQ: the counter says "01 / 06" but only 5 questions are listed.
- The same sentence appears as both the hero subline and the services intro.
- The results card reuses the process copy ("We map where your leads come from...").
- The hero stats (5 sec, 14 days) are repeated in the "why" stat row.
- The nav says "Work" but the footer has "Philosophy", which is not a page.
- The marquee says "HUB SPOT" instead of "HubSpot".
- There is no mobile menu button (the reference has a menu circle next to Book a call).

**Things that need a decision**
- Hero media: an office still (as mocked) or the scroll-scrubbed video (the earlier storm concept was put on hold).
- Pricing toggle: one-time vs monthly. Which tiers recur?
- Dogfooding: the $299 tier includes a chatbot, but the site itself shows none. Add a live chat widget as the demo.

**Will only show up during the build**
- Apple logos are visible on the iMacs in the hero photo. Regenerate or retouch the real photos before launch.
- Small grey mono labels on black may fail AA contrast. Measure them.
- Mobile layouts, hover and active states, reduced motion and the form success state are not mocked yet.

### Subpage mockups v4 (2026-12-20), in hero-review/v4-subpages
Pages: 01 Services, 02 Funnels (template for the 3 service pages), 03 Work, 04 Case study, 05 Process, 06 Pricing, 07 About (team uses Dicebear-style avatars), 08 Book a call, 09 Contact (includes a chatbot demo), 10 Insights, 11 Article.
Copy, names, photos and numbers are placeholders. Things to fix while building:
- **Footer:** it differs on every page. Build one shared footer: the two-tone slogan, link columns, the giant wordmark and the live-status card.
- **Nav:** Insights appears in the nav only on page 10. Decide whether Insights goes in the nav or only in the footer.
- **CTA style:** the Process page uses solid yellow buttons. Keep the system button everywhere (white pill with a yellow arrow circle).
- **Junk text from the image model:** "rajenkeeyour@gmail.com" (Work), "Privacy Designer - Shippge" (Work), "© 2021 JetBrains Mono" (Contact), garbled body copy (Case study), and mixed years (2024, 2025, 2026).
- **Book a call:** the business-type chips say Agency, SaaS, E-commerce, B2B. Change them to the real audience: Home services, Clinic, Salon, Contractor, Coach, Other.
- **Pricing:** the Launch tier says "7-day delivery" but the rest of the site says 14 days. The add-on prices ($499, $699, $299 per page, $999 a month) were invented by the model and need your real numbers.
- **Work:** the sample names (Apex Roofing and others) could belong to real businesses. Keep them as "Sample ..." until there are real case studies.
- **Article:** the body copy has em dashes, the word "leverage" and an unsourced "390%" stat. That breaks the copy rules. Rewrite it when the real article exists.
- **Photos:** one workshop man appears in 4 places, and Apple logos show on several photos. Use real photos, or one fresh generated set, before launch.
- **Missing pages:** Privacy and Terms are plain text pages and were not mocked.

### Positioning clarified (2026-12-20, user)
"Web Development + Go High Level. Go High Level also has Automation. Which pretty much fits Raijuu AI Automation and Web Development."
- The offer has two pillars. **Web Development** covers custom sites built in this stack. **AI Automation** covers CRM, funnels, booking, SMS and chat, follow-up workflows and the AI chatbot, all delivered on GoHighLevel, with n8n behind it for custom workflows.
- Standing rule from memory: buyer-facing copy does not name GHL or n8n. Describe the outcome instead ("one system for your leads, calls, texts and bookings"). This stays in force unless the user changes it.
- Effect on the mockups: the services section, the Services page and the 3 service pages may become 2 pillars (Web Development, AI Automation), with Funnels sitting under AI Automation. Waiting on the user's pick.

### Audience widened (2026-12-20, user)
"Built for owners part, including Consulting, Professionals like CPA? Other businesses like Ecommerce and Retail."
The "Who we build for" rows, and the business-type chips on Book a call, become:
1. Home services: missed calls and text-back
2. Clinics and wellness: booking and reminders
3. Salons and spas: booking and rebooking
4. Contractors: fast estimates and follow-up
5. Consultants and coaches: discovery-call funnels and nurture
6. Professional services (CPAs, law, insurance): intake, document requests and reminders
7. E-commerce: abandoned-cart and post-purchase follow-up
8. Retail: reviews, loyalty texts and local reach

At 8 rows the list gets long, so on the homepage show the first 5 and add an "All industries" pill. The full list goes on a /industries page (the reference has one too). The Work filters and sample cards should mix in a CPA and a store.

Defaults until the user says otherwise:
- **Services:** 2 pillars, Web Development and AI Automation, with CRM, funnels, booking, SMS, chat and workflows inside AI Automation.
- **GoHighLevel:** not named in buyer copy, following the existing rule.

### Light mode chosen (2026-12-20, user)
"I prefer the light mode, like White for the background then everything else is Yellow and Black."
This replaces the dark canvas. Mockups are in hero-review/v5-light.
- `--paper` `#FFFFFF`: the page background. `#F4F4F2` for card surfaces, `#E5E5E5` for hairlines.
- `--ink` `#0A0A0A`: all text, the primary buttons (black pill with a yellow arrow circle), the live-log panel, the featured pricing card and the footer band.
- `--volt` `#FFD60A`: **fills only on white**. Use it for the highlighter band behind the second headline line, dots, arrow circles, active chips, the highlighted industry row and the testimonial band. Yellow text on white is about 1.5:1 and fails contrast, so it is not allowed there.
- **Yellow text is allowed only on black or on dark photos.** That means the hero's second line, the live log and the footer.
- **Rhythm:** a dark photo hero, then white sections, then a black live-log block, white pricing, a yellow testimonial band, white FAQ and booking, and a black footer.
- **Fix in the build:** the hero's "answered." went white in the mockup. Make it yellow on the photo.

### Light subpages v6 (2026-12-20), in hero-review/v6-light-subpages
These are the 11 subpages in light mode, and they supersede v4. Fixed this round:
- The book-a-call chips now list the 8 audiences.
- The Launch tier says 14 days.
- Sample names are generic ("Sample CPA Firm", "Sample Retail Store").
- Process buttons use the standard style.
- The black footer band with the highlighted slogan now appears on every page.

Still varies, and the build normalises it with shared components:
- The footer link lists and contact lines contain junk from the image model ("Funnent Follow up", a fake email and phone number).
- The article body still has em dashes and "leverage".
- The add-on prices are invented.

### Build v1 (2026-12-20)
- Routes: the light site lives in `app/(site)/` with its own layout (Inter Tight + JetBrains Mono, shared Nav and Footer).
- Content: every line of copy is in `lib/site/content.ts`.
- Photos: 16 generated placeholders in `public/media/site/`.
- Forms: book, contact and newsletter post through `app/actions/site-inquiry.ts` into the existing lead pipeline (`submitLandingInquiry`).
- The old `components/landing/*` homepage is no longer routed. Its files are kept.
- Still placeholder:
  - All work results and testimonials are labeled "Sample".
  - Privacy and terms pages are placeholders.
  - The chat on /contact is a scripted demo.
  - Booking sends an email request. There is no live calendar embed yet.
