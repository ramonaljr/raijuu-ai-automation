# Raijuu agency and 3D cinema

Vite / React / TypeScript landing page deployed on Railway with this directory as the service root.

```sh
npm ci --include=dev
npm run dev
npm run build
npm run lint
```

The agency website is the default arrival. The 3D Cinema navigation and invitation open the original cinema, including its loading sequence and Enter button. The engine loads on first entry. Returning to the agency pauses rendering and audio, preserves the cinema position, and restores the website position or opens the audit section when requested from the cinema. The cinema uses its original public assets and vendored Three.js modules.

## Contact requests

Without `VITE_AUDIT_WEBHOOK_URL`, visitors get direct email contact instead of a nonfunctional form. To enable the form, set that build-time variable to an HTTPS endpoint which accepts JSON and allows requests from the site origin. Rebuild after changing it. A successful HTTP response is treated as accepted delivery; the endpoint must reliably persist or deliver the request before returning success.

Payload fields: `name`, `email`, `company`, `notes`, `bottleneck`, `estimatedAnnualSavings`, `source`, and the empty `website` honeypot. The calculator amount is an illustrative estimate, not an actual client result. The endpoint should validate requests and apply spam/rate controls. Never put a credential in a `VITE_` variable: those values are included in the public client bundle.

## Motion and QA

The agency includes a four-step invoice workflow walkthrough, portfolio filters and case-study dialogs, an illustrative time-value calculator, and a workflow-audit request. The walkthrough transitions honor reduced-motion preferences.

Before releasing, check desktop, tablet, and narrow-phone layouts, mobile menu and Escape handling, workflow steps, application filters, FAQ expansion, calculator updates, and contact fallback. From the website, check cinema loading, Enter, scrolling through chapters, and returning to the agency. When the form is configured, verify success and failure with the endpoint owner before sending test enquiries.

`npm run build` may report that the two public CSS links will resolve at runtime. Their files are copied to `dist/css` by Vite; this is expected for the retained cinema stylesheet setup.

## Portfolio and portrait provenance

The 11 case studies in `src/case-studies.ts` and their workflow screenshots in `public/assets/portfolio` were adapted with the owner's permission from the sibling `Ramon's AI Automation Portfolio` project. The source marks all 11 as working demonstration builds for fictional clients. Cards and detail dialogs retain that distinction; outcome figures describe documented workflow behavior or tests rather than client ROI. Case-study source links point to the original public repositories.

The founder portrait in `public/assets/portraits/ramon-roman-general.jpg` is a Roman-inspired oil illustration generated from the owner's supplied portfolio photo, with his requested bronze armor and cloak. The original photo and discarded generated variants are not included in this website.
