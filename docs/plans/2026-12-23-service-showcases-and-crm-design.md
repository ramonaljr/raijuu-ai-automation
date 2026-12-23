# Service showcases and working demo CRMs

Date: 2026-12-23

## Goal

1. Every service page ends by showing the work it sells.
2. The CRM in all 7 demo sites works for real and fits its industry.

## Part 1: service showcases (this repo)

The showcase is the last section before the closing call to action. It replaces the "Working builds and blueprints" cards. The second hero button jumps to it (`#showcase`).

| Service | Showcase | Reuses |
|---|---|---|
| Web Development | 7 live sites, Premium or Basic | `DemoShowcase` |
| Funnels | 7 funnels, Funnel or CRM view | `DemoShowcase` |
| AI Automation | 11 builds by platform | `AutomationExplorer` |

`DemoShowcase` takes the tiers to offer, so one component serves the homepage, `/demos` and both service pages. Each tier gets its own screenshot. Until now every tier showed the Premium homepage.

## Part 2: demo CRMs (the 7 `raijuu-*-demo` repos)

### Decision

Upgrade the existing CRM, with Twenty's feature list as the target. Do not host Twenty for the public demos.

- Twenty needs an always-on server, worker, Postgres and Redis. The demos are static sites on Vercel.
- Without an enterprise key an instance holds 5 workspaces. There are 7 industries.
- A public demo on shared data needs a protected write endpoint and regular resets. Browser storage needs neither.

Twenty stays a good option for a paying client. All data goes through one `CrmStorage` object (`load`, `save`, `clear`), so a Twenty-backed version replaces that object and leaves the screens alone.

### What it covers

| Twenty feature | Demo CRM |
|---|---|
| Create, edit, delete records | Yes, with undo |
| Custom fields | Yes: text, number, money, date, choice, yes/no |
| Custom objects | Yes: seeded per industry, and visitors can add their own |
| Table and board views, filters, sorting, saved views | Yes |
| Pipeline stages | Yes: add, rename, reorder, remove |
| Tasks, notes, timeline | Yes |
| Workflows | Yes: trigger, condition, action. They really run in the browser |
| CSV import and export | Yes |
| Command menu | Yes |
| Companies linked to people | Yes. Linked by name, because forms and CSV files only know the name |
| File attachments | Yes, up to 10 MB each, kept in IndexedDB. Download only, so an attached web page cannot run on the site |
| Multi-step workflows | Yes: steps, waits and checks. Waits run while the CRM is open and catch up on the next visit |
| Custom dashboards | Yes: number, bar, donut, line and list charts over any record type |
| Roles, mailbox sync, public API, several users | No. These need a server |

### Industry objects

| Demo | Objects |
|---|---|
| Solar | Installs, Permits |
| Accounting | Filings, Documents |
| Dental | Treatment plans, Recalls |
| MedSpa | Memberships, Treatment sessions |
| Salon | Formulas, Rebookings |
| Retail | Orders, Waitlist |
| Cafe | Space bookings, Desk passes |

### Data flow

1. The funnel passes its leads to the CRM.
2. `ingest` copies in leads it has not seen, and applies later changes from the funnel, such as a booked time. A record the visitor deleted stays deleted.
3. Every change goes through one reducer, then to browser storage.
4. Bad or old stored data falls back to the sample data.
5. "Reset sample data" in Settings clears everything.

The CRM files stay identical in all 7 repos. Only `crm-dashboard.tsx` differs.
