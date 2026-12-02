# Raijuu Landing Page Redesign Plan (Black, White & Yellow System)

Date: 2026-12-02  
Status: Implementation in progress

## 1. Strategic & Visual Direction

The Raijuu marketing homepage (`/`) is transitioning from the Webflow-derived 3D/dark scroll interlude (`course-of-empire/src/landing/LandingPage`) to a high-contrast editorial **Black, White & Electric Yellow** agency experience tailored to business owners and operations leaders.

### Design Tokens
- **Electric Yellow**: `#FFD400` (hover `#F0C400`, soft `#FFF6CC`) — always paired with `#0A0A0A` ink for WCAG AAA contrast (never white text on yellow).
- **Obsidian Black & Charcoal**: `#0A0A0A` / `#161616`
- **Pure White & Warm Bone**: `#FFFFFF` / `#F5F5F2` / `#FCFCFA`
- **Borders & Muted Ink**: `#E5E5E2` / `#525252`
- **Typography**: Self-hosted `Manrope` Variable (`app/fonts/manrope-variable.woff2`) as primary `--font-manrope` (`font-sans`) with tight display tracking (`-0.04em`), paired with `Geist Mono` (`--font-geist-mono`) for indices (`01`–`06`) and metrics. Fallback font reference remains `course-of-empire/src/landing/media/geist-latin.woff2` if needed.

## 2. Information Architecture & Section Rhythm

1. **Sticky Pill Navbar (`Navbar.tsx`)**: Floating white pill nav (`Services`, `Case Study`, `Pricing`, `Insights`, `Portal /app`) + top-right `#0A0A0A` `"Run 60s AI Audit"` (`/demo`) CTA with portrait avatar; accessible 44px mobile drawer below `1024px`.
2. **Hero (`HeroSection.tsx`)**: Framed inside `#FFD400` outer gutter; `#0A0A0A` rounded stage with looping muted stock video (`hero-motion.mp4`) + poster fallback (`hero-poster.jpg`) + keyboard-accessible Pause/Play motion toggle honoring `prefers-reduced-motion`; primary `/demo` CTA, trust marquee, and floating `+35%` ScaleLabs result card.
3. **Problem Contrast (`ProblemComparisonSection.tsx`)**: Scroll-scrubbed statement reveal + side-by-side **Before Raijuu** (`#F5F5F2`) vs **With Raijuu** comparison cards.
4. **Services & Throughput (`ServicesSection.tsx`)**: Editorial H2, animated Raijuu vs. Manual comparison bar chart, and 5 split-panel service cards (`Workflow Automation`, `24/7 AI Qualification`, `CRM & Pipeline Ops`, `Paid Acquisition & Nurture`, `Executive Dashboards`).
5. **Sprint Process (`ProcessSection.tsx`)**: Interactive 4-phase expanding accordion (`01` P&L Audit → `04` Live Tune-Ups) + build-reel showcase (`process-reel.mp4`) with accessible modal player.
6. **Squad (`TeamSection.tsx`)**: Full-bleed `#FFD400` section with 6 interactive senior squad cards (`01`–`06`) + `#0A0A0A` scoping banner.
7. **Social Proof & Founder Note (`TestimonialsSection.tsx`)**: Editorial featured quote (`featured-testimonial-bg.jpg`), `4.9/5` rating block, 2×2 animated counter metrics, 3 client cards, and founder split CTA (`/demo` + `/app`).
8. **ScaleLabs Case Study Bento (`CaseStudyBentoSection.tsx`)**: `#F5F5F2` bento highlighting `+35%` enrollment conversion and `3x` lead engagement in 90 days.
9. **Interactive Pricing (`PricingSection.tsx`)**: `#0A0A0A` container with radio-selectable tiers (`More Leads $299/mo`, `More Sales $499/mo` Popular in flipped `#FFD400`/`#0A0A0A` contrast, `Less Admin From $1,999/mo`).
10. **FAQ & Playbooks (`FaqInsightsSection.tsx`)**: Category-filtered accordions (`General`, `Pricing`, `Process`, `Security`) with click-to-copy `hello@raijuu.ai` + 2 playable insight modals.
11. **Intake Contact CTA (`ContactCtaSection.tsx`)**: `#0A0A0A` backdrop (`cta-backdrop.jpg`) + frosted-glass intake form wired to `submitLandingInquiry` Server Action (`app/actions/contact.ts`) with Zod validation, IP rate limiting, and resilient `leads` table persistence.
12. **Footer (`FooterSection.tsx`)**: `#F5F5F2` frame inside `#FFD400` outer gutter, newsletter & quick links, and edge-to-edge `raijuu` yellow wordmark plate.

## 3. Media, Font & SEO Assets

- **Local Fonts**: `app/fonts/manrope-variable.woff2` (self-hosted Manrope Variable WOFF2).
- **Local Media (`public/media/landing/`)**:
  - 2 royalty-free MP4 loops (`hero-motion.mp4`, `process-reel.mp4`) sourced from Mixkit.
  - 25 curated stock JPEGs sourced from Unsplash (`hero-poster.jpg`, `process-poster.jpg`, `cta-backdrop.jpg`, 5 service scenes, 2 case study photos, featured testimonial backdrop, careers team photo, 6 team portraits, 5 client avatars, 2 editorial insight cards).
- **Typed Contracts**: `lib/landing/media.ts` (`LANDING_MEDIA`) & `lib/landing/content.ts` (`SITE_META`, `NAV_LINKS`, and section content objects).
- **SEO Metadata Routes**: `app/robots.ts` (allows `/` and `/demo`, disallows private `/app`, `/admin`, `/api`, `/onboard`) and `app/sitemap.ts`.
- **Image Optimization**: `next.config.ts` enables `['image/avif', 'image/webp']` while preserving existing `cdn.prod.website-files.com` remote patterns and Sentry integration.

## 4. Verification Plan

1. Run `npm run typecheck`, `npm run lint`, and `npm run test:ci`.
2. Run `npm run build` to verify static generation of `/`, `/robots.txt`, `/sitemap.xml`, and Server Actions bundling.
3. Verify keyboard navigation, reduced-motion behavior, mobile 320px/390px layout, and form validation/submission feedback in browser.
