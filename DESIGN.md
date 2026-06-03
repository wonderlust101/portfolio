---
name: Portfolio 2026
description: A 2026 brand portfolio for a design-aware full-stack engineer. Warm-monochrome, section-themed light/dark, neo-grotesque plus technical mono, studio-grade restraint.
---

<!-- SEED: re-run $impeccable document once there's enough code to extract real tokens and components. The color, type, radius, and motion values below are the committed direction; the Components section is the only part still waiting on real code. -->

# Design System: Portfolio 2026

## 1. Overview

**Creative North Star: "The Studio Monograph."**

A portfolio that reads like a small studio's monograph on a single subject: this candidate's body of work. Warm paper, warm ink, set with Swiss restraint and paced as a sequence of light and dark spreads. The page is confident and quiet; the only real color on the whole site is the work itself. The hand of the designer shows in the set of the type, the rhythm of the sections, and the discipline, not in decoration.

PRODUCT.md's positioning (a design-aware full-stack engineer) is held visually by the union of: warm-monochrome discipline, neo-grotesque-plus-technical-mono type, section theming that alternates light and dark, and exponential motion that knows when to stop. The system is art-directed: case-study pages are individual designs in service of the work they describe, not slot-fill templates.

**Reference: Monolog (bymonolog.com).** A studio site built on warm-monochrome restraint: a greige-and-near-black palette with zero chromatic accent, a neo-grotesque paired with a technical mono for labels and figures, big fluid display type, section theming that alternates warm-light and warm-dark, hairline borders, pill controls, and exponential ease-out motion. Adopt the stance (restraint, warmth, evidence over decoration), not a pixel copy.

**Aesthetic-lane honesty.** This direction sits one step from the saturated "editorial-typographic" reflex (display serif, often italic, plus small mono labels, ruled separators, monochromatic restraint: the Klim-influenced, magazine-cover affectation that flooded design-forward brands by 2026). We escape that lane deliberately, the same way the reference does:

- **Grotesque, not display serif.** No italic Fraunces / Playfair masthead. The reading voice is a neutral neo-grotesque.
- **Real imagery.** The work, the portrait, the artifacts. Not a no-image ruled-column broadsheet.
- **Warmth and dark drama.** Warm greige and warm near-black with section theming, not cold paper-white magazine monochrome.
- **Mono is earned, not costume.** Mono labels read as developer-costume on a non-technical brand. This brand is literally an engineer, so the mono carries real register: years, stats, figure and file-like captions, technical metadata.

Explicitly rejected lanes, pulled directly from PRODUCT.md's anti-references:

- **No dark-navy-plus-neon-accent dev template.** No "My Stack" icon grid. No hero metrics ("5+ years, 20+ projects").
- **No cream-and-soft-serif "Hi, I'm…" Squarespace template.** Warmth is earned through craft, never signaled with pastel and rounded corners.
- **No gated entry.** Intro animations longer than ~2 seconds, "scroll to begin" prompts, full-page loaders that hide content. The primary action depends on the hero being reachable in 60 seconds. High-craft motion is in scope; gating is not.
- **No stock illustration / corporate-tech homage.** Imagery is the work, the user, or nothing.
- **No magazine-cover affectation** (the editorial-typographic reflex above).

**Key characteristics:**

- Warm-monochrome system: greige paper and warm near-black ink, zero chromatic accent on the site index.
- Section theming: the document alternates warm-light and warm-dark spreads as its primary structural rhythm.
- Two grotesque voices: a neo-grotesque sans for everything readable, a technical mono for everything labeled.
- Big fluid display, tight tracking, near-1 line-height at scale.
- Per-project signature accent: each case study introduces exactly one restrained hue of its own.
- Hand of the designer in detail: set of the type, section rhythm, focus states drawn on purpose, motion micro-decisions.

## 2. Colors

**Strategy: Restrained, warm-monochrome with per-project accents.** The site index (hero, work index, about, contact) carries no chromatic accent at all, only warm greige neutrals and warm near-black, themed light or dark per section. Color enters the site only on case-study pages, and there only as a single restrained signature hue per project. The discipline of the index is what lets a project's one accent land.

Tint family for neutrals: warm greige, hue ~80–100, chroma ≤0.012. Both the light paper and the dark ink are tinted toward the same warm hue, so light and dark spreads read as one document, not two themes bolted together. (Lifted from the reference's beige `#e8e8e3 → #bfbfb1` and warm-black `#080807 → #6b645c` scales, converted to OKLCH.)

### Light spread (the index baseline)

- **Paper** (`oklch(93% 0.005 95)`): warm greige paper. Body bg, hero, default index surfaces.
- **Paper sunken** (`oklch(89% 0.007 95)`): deeper greige. Passive panels, the portrait fallback.
- **Ink** (`oklch(16% 0.006 80)`): warm near-black. Body text, display type, primary button background.
- **Ink lifted** (`oklch(24% 0.007 80)`): primary-button hover, the monochrome equivalent of a colored hover.
- **Muted** (`oklch(47% 0.010 75)`): warm mid-gray. Secondary text, captions, mono labels.
- **Hairline** (`oklch(80% 0.012 90)`): warm light-gray. Borders, dividers, default link underlines.

### Dark spread (warm-dark sections)

Used for deliberate sections (a positioning line, the contact bookend, a between-projects breath), not as a default. Inverts the light spread inside the same hue family.

- **Ink bg** (`oklch(16% 0.006 80)`): warm near-black ground (the reference's `#080807`).
- **Ink surface** (`oklch(20% 0.006 80)`): slightly lifted dark surface for framed media (the reference's `#181715`).
- **On-ink text** (`oklch(92% 0.004 95)`): light greige text on dark (the reference's `#e8e8e3`).
- **On-ink muted** (`oklch(62% 0.010 80)`): muted greige on dark.
- **On-ink hairline** (`color-mix(in oklch, var(--on-ink-text) 20%, transparent)`): hairline borders on dark, matching the reference's text-at-20% border.

### Per-project signature accent (case-study pages only)

Each case-study page inherits the warm-monochrome system and introduces exactly one signature hue, drawn from the project's real world: its brand color, a dominant screenshot hue, a thematic reference. The accent is restrained: it appears in a few deliberate places per page (a section ground, a key figure or chart, in-page links and underlines, the project's marker on the work index) and never as gradient or ambient decoration. The hue lives in the case-study page's scoped CSS, not the global tokens. Two consecutive projects must not share a hue; the variety across projects is the point.

### Named rules

**The Monochrome Index Rule.** No chromatic accent on the hero, work index, about, or contact. Affordance comes from tonal shifts (ink to ink-lifted), section-theme contrast, and underline / border treatment, never from a hue change. Returning to the index from a project page reads as "returning to baseline."

**The One-Accent-Per-Project Rule.** Each case study asserts a single signature hue against the warm-monochrome ground, in restrained, deliberate placements only. One project, one hue. This is what replaces the old "loud full palette per project": the project's identity now reads through its accent plus its layout, type, imagery, and motion, not through a competing palette.

**The Tinted Neutrals Rule.** No `#000`, no `#fff`. Every neutral, light or dark, carries chroma ≤0.012 toward the warm hue (~80–100). Light paper and dark ink share the hue so the two spreads read as one document.

## 3. Typography

**Two voices, both grotesque-family.** A neo-grotesque sans carries everything readable; a technical mono carries labels, years, stats, and figure captions. This mirrors the reference's Khteka-plus-Suisse-Mono pairing while staying on free, non-reflex-reject faces.

- **Reading + display: Schibsted Grotesk** (variable, Google Fonts, weights 400–900). A contemporary neo-grotesque with editorial character: neutral enough to set body at length, confident enough to hold display near 9rem. Outside the brand.md reflex-reject list (Inter, DM, Outfit, Plus Jakarta Sans, Space Grotesk, IBM Plex, Syne, and the Fraunces / Newsreader / Playfair / Cormorant serifs are all banned).
- **Labels + figures: Spline Sans Mono** (variable, Google Fonts, weights 300–700). A clean grotesque monospace standing in for Suisse Int'l Mono. Used only for technical metadata: years, stats, eyebrow labels, chapter and step markers, figure and file-like captions. Justified by register: the brand is an engineer, so mono is earned, not costume.

No serif anywhere. No italic display moments (that is the magazine reflex we are escaping); emphasis comes from weight, scale, and the switch between the two voices.

**Loading:** both from Google Fonts with `display=swap`. `Schibsted+Grotesk:wght@400..900` and `Spline+Sans+Mono:wght@300..700`.

### Hierarchy

Line heights tighten as size grows: 0.9 at display, ~1.05 at headline, 1.5 at body. Scale ramp lifted from the reference's fluid `clamp` set.

- **Display** (Schibsted Grotesk, wght 500, `clamp(4rem, 11vw, 9rem)`, line-height 0.9, tracking −0.02em): hero name, project titles, the contact bookend. Wraps to multiple lines rather than shrinking.
- **Headline** (Schibsted Grotesk, wght 500, `clamp(2.75rem, 5vw, 4.75rem)`, line-height 1.05, tracking −0.02em): section openers (Work, About, Contact).
- **Title** (Schibsted Grotesk, wght 600, `clamp(1.5rem, 2vw, 2rem)`, line-height 1.15): project list entries, secondary labels.
- **Body** (Schibsted Grotesk, wght 400, `clamp(1rem, 1.1vw, 1.125rem)`, line-height 1.5): long-form copy. Cap line length at 65–75ch.
- **Lead** (Schibsted Grotesk, wght 400, `clamp(1.375rem, 2vw, 1.875rem)`, line-height 1.25, tracking −0.015em): hero positioning line, project introductions.
- **Label** (Spline Sans Mono, wght 400, 0.8125–0.875rem, letter-spacing +0.01em to +0.03em, often uppercase): eyebrow labels, metadata, year stamps, chapter and step markers, figure captions.

### Named rules

**The Two-Voice Rule.** Schibsted Grotesk reads; Spline Sans Mono labels. Never reach for a third family for emphasis, never set body in the mono, never set a label in the sans. The switch between the two voices is itself the signal.

**The Display-Rarity Rule.** The big display cut (wght 500, near-9rem, tracking −0.02em, line-height 0.9) appears only at the hero name, project-page titles, and the closing contact bookend. Not on buttons, not on section headings, not on labels. Its rarity is what makes it land. The contact bookend ("Say hello.") closes the same gesture the hero name opens, set one notch under the hero's scale, so open and close read as a single bracket around the document.

**The 65ch Rule.** Body line length is capped at 65–75ch. Wider and reading collapses. Case-study text is the most-read content on the site; treat it like editorial copy, not marketing copy.

## 4. Elevation, surfaces & borders

Structure comes from **section theming and hairline borders**, not from shadows. This is the reference's move, and it suits a flat, editorial document.

- **Section-theme contrast** is the primary layering device. A warm-dark spread set against warm-light paper reads as a distinct layer with no shadow at all.
- **Hairline borders** (`1.5px`; hairline token on light, on-ink-hairline on dark) divide and frame. Visible and structural, never decorative side-stripes.
- **Type scale shifts** at section boundaries read as elevation: a 4× display-to-body jump does more than any shadow.
- **Shadows are reserved for state**, never structure. A hover-lift on a project entry or a focus glow may use shadow; ambient drop shadows on cards are forbidden.

### Radius

Restrained: pills for interactive elements, near-sharp framed media, and the home's alternating colour bands as rounded panels.

- **Pills** (`--radius-pill: 100vw`): buttons, tags, chips, the contact CTA. The reference's soft signature.
- **Figures** (`--radius-figure: 0.25rem`): framed media and images stay near-sharp; the photography carries its own edges.
- **Section bands** (`--radius-section: 1rem`): the home page's warm-dark bands carry a corner radius so they read as rounded blocks on the greige paper; the light bands stay plain. Full-width, not inset floating cards.

### Named rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows appear only in response to state (hover, focus, drag). No persistent `box-shadow` on sections or containers.

**The Borders-And-Theme-Are-The-Structure Rule.** When two regions need to read as different layers, prefer a section-theme switch or a hairline border over a shadow. The theme contrast is the elevation.

## 5. Components

*Omitted in seed mode; no components exist yet. Re-run `$impeccable document` once buttons, tags, navigation, the work-index entry, and project-page primitives are built. The scan pass will extract real tokens and generate the `.impeccable/design.json` sidecar. The color, radius, border, and motion values above are the committed starting tokens.*

## 6. Do's and Don'ts

### Do:

- **Do** keep the site index warm-monochrome (greige paper and warm near-black ink, zero chromatic accent). Color enters only on case-study pages, one signature hue each (see The Monochrome Index Rule and The One-Accent-Per-Project Rule).
- **Do** use section theming (warm-light vs warm-dark spreads) as the primary structural rhythm, and keep light and dark on the same warm hue so they read as one document.
- **Do** set everything readable in Schibsted Grotesk and everything technical (years, stats, labels, figure captions) in Spline Sans Mono (see The Two-Voice Rule).
- **Do** reserve the big display cut for the hero name, project titles, and the contact bookend (see The Display-Rarity Rule).
- **Do** cap body copy line length at 65–75ch.
- **Do** use exponential ease-out curves: entrances on `cubic-bezier(0.16, 1, 0.35, 1)`, in-and-out moves on `cubic-bezier(0.62, 0.01, 0.25, 1)` (the reference's own curves; both ease out, no bounce).
- **Do** gate every GSAP animation behind `gsap.matchMedia('(prefers-reduced-motion: no-preference)', …)`. Reduced motion is part of the craft argument, not optional.
- **Do** keep keyboard focus styles explicit and designed; never browser default. WCAG AA+ is the accessibility floor per PRODUCT.md.
- **Do** put the contact CTA where it's reachable in one interaction from anywhere on the page (sticky element, nav button, or visible in the hero), per PRODUCT.md's primary action.
- **Do** let each project page carry its own art direction through its one signature hue, its layout, its imagery, and its motion. The work index hints at the variety; the project page delivers it.
- **Do** treat motion as a layering and pacing tool, not as decoration. Every animation should answer the question "what is this telling the reader to look at next?"

### Don't:

- **Don't** ship the **Generic dev portfolio template**: dark navy background, animated gradient blobs, neon green accent, "My Stack" icon grid, hero metrics ("5+ years, 20+ projects"). (PRODUCT.md anti-reference.)
- **Don't** ship the **Squarespace designer template**: cream background, soft serif heading, image grid, soft rounded cards, "Hi, I'm [name], a designer based in…" opener. (PRODUCT.md anti-reference.)
- **Don't** ship the **Magazine-cover affectation**: italic display serif, ruled-column broadsheet, no imagery, mono labels as decoration. We use a grotesque, real imagery, and earned mono instead. (PRODUCT.md anti-reference; the lane this direction must escape.)
- **Don't** ship a **Corporate-tech site**: stock illustration, rounded cards, tech-bro photography. (PRODUCT.md anti-reference.)
- **Don't** gate the content. No intro animations longer than ~2 seconds, no "scroll to begin" prompts, no full-page loaders that hide the hero until they finish.
- **Don't** add a chromatic accent to the site index, and don't let a project use more than one signature hue.
- **Don't** use serif or italic for display; emphasis comes from weight, scale, and the switch between sans and mono.
- **Don't** set body in the mono or labels in the sans. Mono is earned only for technical metadata.
- **Don't** turn sections into inset floating cards or round the framed media; the dark bands carry a small corner radius as full-width blocks, and pills stay for interactive elements. Identical-card grids are the lazy answer; nested cards are always wrong.
- **Don't** use side-stripe borders (`border-left` greater than 1px as a colored accent on cards). Rewrite with full borders, a theme ground, leading numbers / icons, or nothing.
- **Don't** use gradient text (`background-clip: text` + gradient background). Solid color only; emphasis through weight and size.
- **Don't** use glassmorphism / backdrop-blur as a default surface treatment. Rare and purposeful, or nothing.
- **Don't** use `#000` or `#fff`. Tint every neutral toward the warm hue.
- **Don't** use em dashes (`—` or `--`) in product copy. Use commas, colons, semicolons, periods, or parentheses.
- **Don't** animate CSS layout properties (`width`, `height`, `top`, `left`). Animate transforms.
- **Don't** use ease-bounce or ease-elastic. Ease out with exponential curves (ease-out-quart / quint / expo).
