# Raijuu AI Workflow Automation Studio

This Vite app is the standalone landing page for the Railway service. The repository’s Next.js homepage uses the same `src/landing/LandingPage.tsx` component and adds its demo, pricing, and client portal links.

```sh
npm ci --include=dev
npm run dev
npm run build
npm run lint
```

The opening film uses the supplied 3D footage. Scrolling drives its playhead through the hero, the interlude, and the workflow section. The clip does not autoplay. A locally bundled first frame remains visible when reduced motion is enabled or playback is unavailable. The remaining portfolio and contact sections are ordinary document flow.

The workflow archive links to demonstration builds in `src/case-studies.ts`, adapted from Ramon's AI Automation Portfolio with permission. The project artwork was generated for this redesign. Geist fonts are distributed under the license in `public/assets/fonts/geist.LICENSE.txt`.

The previous Course of Empire experience remains in the source tree for reference. Vite ships `static/` and the new landing assets.

## Contact requests

Set the optional build-time `VITE_AUDIT_WEBHOOK_URL` to an HTTPS endpoint that accepts JSON from the site's origin. With no endpoint configured, the contact button opens an email to Ramon. The endpoint should return success after it has accepted and persisted the request.

The existing request payload includes `name`, `email`, `company`, `notes`, `bottleneck`, `estimatedAnnualSavings`, `source`, and the empty `website` spam trap. The calculator is illustrative. Keep credentials out of `VITE_` variables because Vite exposes these values in the client bundle.
