# Raijuu landing critique and implementation plan

Baseline: production homepage at commit `5f24cf8`. The page serves business owners and operations leads who need to understand what Raijuu automates, see a credible example, and request an audit. The 3D film provides the visual identity. The hierarchy should feel precise, editorial, and easy to navigate.

## Findings

Impeccable Detect 4.13.0 reported zero flags in the landing source. The browser and interaction review found the following issues.

| Priority | Finding | Implementation | Owner |
| --- | --- | --- | --- |
| P1 | The first screen leads with an abstract promise. The featured examples send a buyer to GitHub before explaining what the workflow does. | Name the service in the first viewport. Show the trigger, review step, and output on the page before the optional source link. Clearly label the builds as samples. | Terra |
| P1 | The audit CTA can lead to a short paragraph and a bare email link. The annual value estimate uses a fixed 65% assumption. | Describe the information to send and the reply to expect. Prefill the email, preserve webhook submission where configured, and make reclaimed time an adjustable scenario. | Lead |
| P2 | The 74svh interlude consumes 548 px on a 740 px-tall screen before the explanation starts. The film has no page-level off switch. | Shorten the interlude, keep the native scroll sequence and full-bleed footage, and provide a keyboard-accessible still-image setting. Keep the poster available with reduced motion or playback failure. | Terra and Luna |
| P2 | At 320 px, Studio disappears and two navigation targets are about 19 px high. | Keep all three links available and give targets a 44 px minimum height, with sufficient room below the fixed navigation at anchor destinations. | Terra |
| P2 | The film carries distinctive visual character. The glass workflow panel and repeated oversized headings make the supporting sections feel more generic. | Keep the dark film and gold accent. Use editorial rules, a stronger title hierarchy, and distinct workflow and case-study layouts. | Terra |

The current page already gives the primary CTA a strong visual treatment, keeps native disclosure controls usable, and carries the film continuously across the first chapters. Preserve those strengths and the existing URL, section anchors, metadata, and demo, pricing, audit, and portal paths.

## Baseline usability assessment

The 0–4 scores are a design review, not user-testing data. The small-screen navigation and long pause are the clearest physical friction.

| Heuristic | Score / 4 | Observation |
| --- | --- | --- |
| Visibility of system status | 2 | The workflow request has feedback when configured. The film has no visible setting or feedback. |
| Match to real-world language | 2 | The hero and workflow headings leave visitors to infer the service. |
| User control and freedom | 2 | Native scrolling and anchors work. The film follows scroll unless system preferences disable it. |
| Consistency and standards | 3 | Native links and disclosure controls are familiar. Navigation disappears at the narrowest width. |
| Error prevention | 3 | The contact form has required fields and privacy guidance. The estimate embeds an uneditable assumption. |
| Recognition rather than recall | 2 | The contact path lacks a prompt for what to send, and examples provide limited evidence before leaving the page. |
| Flexibility and efficiency | 2 | Direct anchors exist. The long film-only passage delays the workflow explanation. |
| Aesthetic and minimalist design | 3 | The scroll-driven artwork is distinct. The glass panel and repeated display hierarchy dilute it. |
| Error recovery | 3 | The form offers an email alternative, and the film has a still fallback. |
| Help and documentation | 3 | FAQ and source repositories are present. The workflow review and output need a clearer explanation in place. |
| **Total** | **25 / 40** | |

## Verification

1. Rerun Impeccable Detect on the shared landing source. Run typecheck, lint, unit tests, and the standalone production build.
2. Inspect desktop, 390 px, and 320 px layouts. Use the keyboard to reach navigation, evidence, motion settings, and contact controls.
3. Verify native forward and reverse scrubbing, still mode, and restoration. Check the portfolio details and email draft link without sending a request.
4. Verify the hosted previews and GitHub CI before merging.
