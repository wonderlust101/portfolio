# Product

## Register

brand

## Users

**Primary audience: hiring managers at product companies, plus internship coordinators and early-talent / new-grad programs.** They scan 10–20 portfolios in a sitting and give each ~60 seconds before deciding whether to read deeper. They're skeptical of taglines and persuaded by evidence: a navigation that feels right, a case study that shows thinking, a detail they didn't expect.

**Owner: Sergei Borja, a recent Computer Science graduate (B.Sc. Computer Science + minor in Digital Experience Design, MacEwan University, Dec 2025), based in Edmonton, Alberta.** Open to entry-level and internship roles; on-site, hybrid, or remote. Positioning is "design-aware engineer," not "design-curious developer." The portfolio credibly holds both claims: working full-stack engineering chops (React, TypeScript, Express, SQL) and credible UX training (Digital Experience Design minor, WCAG study, practiced accessibility work).

**Job to be done:** prove to a recruiter or hiring manager that this is a new-grad worth a first-round conversation. Specifically: proof of both engineering and UX intent, credible breadth across web / AR / VR, ready to ship and learn fast. Different from candidates who can claim only engineering or only design.

**Differentiators to lean on:**

- **Real accessibility study.** WCAG is in Sergei's LinkedIn top skills, formally studied as part of the Digital Experience Design minor and practiced in real-client work on the Excel Society nonprofit redesign. Most entry-level full-stack candidates cannot make this claim authentically.
- **Breadth across web, mobile/AR, and VR.** The three featured case studies span Webflow + CMS (Excel Society), AR + 3D modelling (Telus World of Science Guide Book), and VR + Unity + C# (capstone). Atypical for a junior full-stack portfolio.
- **Capstone leadership.** CMPT 496 (VR Data Visualization) was a Lead UX & Interaction Designer + VR Developer role. Strongest single piece of evidence and the marquee for the work index.

## Product Purpose

A 2026 brand portfolio with one job: get a hiring manager, recruiter, or early-talent coordinator to email or LinkedIn-message Sergei within their 60-second scan. The work below the hero exists to make that decision easy, not to delay it.

**Primary action:** direct contact. The hero CTA targets `sergei.borja0701@gmail.com` (or LinkedIn at `linkedin.com/in/sergei-borja/`). Reachable in one interaction from anywhere on the page. Work, case studies, and the About surface exist to back the contact decision, not to gate it.

**Success looks like:** a reader scans the hero, glances at one or two pieces of work, and reaches out before leaving the site. The portfolio is doing its job when contact happens without requiring a deep case-study read.

## Brand Personality

Warm, confident, restrained. Expressed through art direction and detail, not through softness or template tropes. Voice is first-person, plain-spoken, occasionally dry, carried with quiet conviction: it states what the work is and why it matters, then stops. (The Monolog stance, "outcomes first, taste second," without the manifesto volume.) Personality lives in the set of the type, the rhythm of the sections, copy with a dry edge, and choices a template would never make. Warmth is *earned* through care and craft, never signaled with pastel and rounded corners.

## Anti-references

Five archetypes to explicitly avoid. If a design decision would not be out of place on any of these, change it.

- **Generic dev portfolio template.** Dark navy background, animated gradient blobs, neon green accent, "My Stack" icon grid, hero metrics ("5+ years, 20+ projects"). The trained-data reflex for "developer portfolio."
- **Squarespace designer template.** Cream background, serif heading, soft image grid, "Hi, I'm [name], a designer based in…" opener. Reads as out-of-the-box, not made.
- **Gated entry experiences.** Intro animations longer than ~2 seconds, "scroll to begin" prompts, full-page loaders that delay the content. The primary action (contact within a 60-second scan) requires the hero and contact CTA to be reachable immediately, not earned. Awwwards-caliber craft is in scope; gating the content is not.
- **Corporate-tech site.** Stock illustration, rounded cards, "We deliver value," tech-bro photography. The Vercel-template trap.
- **Magazine-cover affectation.** Italic display serif, ruled-column broadsheet, lowercase track-spaced metadata, no imagery: the editorial-typographic reflex (Klim-adjacent) that floods design-forward sites by 2026. This portfolio's warm-monochrome, mono-labeled look sits one step from this lane and must escape it the way the reference site does: a grotesque instead of an italic serif, real imagery instead of an empty broadsheet, warmth and dark spreads instead of cold paper-white, mono earned by the engineering register rather than worn as costume.

## Design Principles

1. **The portfolio is the proof.** A full-stack-with-design-minor claim only lands if the surface embodies it. Tab through it, resize it, listen to it with VoiceOver: the work has to survive every tier of scrutiny a visitor cares to apply. Practice what you preach.

2. **Warmth through craft, not softness.** Personality shows in voice and detail, not pastel and curves. Resist the reflex to signal warmth visually (that's the Squarespace anti-reference); earn it through choices a template would never make.

3. **Each project gets its own design.** Studio / art-directed means case-study pages are not slot-fill templates. The visual language of each project informs how it's presented. The index hints at the variety; the project pages deliver it.

4. **Hero closes; work proves.** The hero must answer who this person is, what role they're open for, and how to reach them, fast. Work below is the evidence base, not the entry point. A 60-second visitor leaves with enough to send a message.

5. **Accessibility is part of the craft argument.** WCAG AA+ keyboard-complete and screen-reader-tested is a load-bearing claim, not a compliance footnote. Keyboard users find every interaction. Focus states are designed, not default. Semantic landmarks let screen readers move through the site as fluently as sighted visitors.

## Accessibility & Inclusion

- **WCAG AA+ target.** Contrast ≥4.5:1 on body text, ≥3:1 on large text and UI elements.
- **Keyboard-complete.** Every interaction is reachable and operable by keyboard. Focus order matches visual order. Focus styles are designed, not browser default.
- **Screen-reader tested.** Navigated with NVDA (Windows) and VoiceOver (macOS) before launch. Landmarks, headings, and skip links land where expected.
- **Reduced motion respected.** GSAP animations are gated behind `gsap.matchMedia('(prefers-reduced-motion: no-preference)', …)`; CSS motion is gated by `@media (prefers-reduced-motion: reduce)`. Already wired in the scaffold.
- **Color is never the only signal** for state or meaning.
