# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager: **bun** — `bun.lock` is the source of truth, don't fall back to npm/pnpm.

- `bun run dev` — Astro dev server with HMR.
- `bun run build` — production build into `dist/` (static output).
- `bun run preview` — serve the built `dist/` locally.
- `bun run check` — type-check `.astro` and `.ts` via `@astrojs/check`.

No test runner or linter is configured.

## Stack

- **Astro 6** — static output (see `astro.config.mjs`).
- **TypeScript strict** — `tsconfig.json` extends `astro/tsconfigs/strict`.
- **GSAP 3 + ScrollTrigger** for animation.
- **Vanilla CSS only**: per-component `<style>` blocks (Astro scopes them automatically) plus one global stylesheet at `src/styles/global.css` imported in `BaseLayout.astro`. No CSS framework, no CSS-in-JS.

## Architecture

### GSAP single-entry pattern

GSAP and its plugins are imported from one shared module — `src/lib/gsap.ts` — which calls `gsap.registerPlugin(ScrollTrigger)` exactly once. All component scripts import from it:

```ts
import { gsap, ScrollTrigger } from '../lib/gsap';
```

When adding new GSAP plugins, register them in `src/lib/gsap.ts` — not inside individual components. Astro's script hoisting then dedupes the resulting `gsap` chunk across the page bundle.

### Reduced-motion is non-optional

Every animation in this codebase is wrapped in `gsap.matchMedia('(prefers-reduced-motion: no-preference)', ...)` so it only runs when the user hasn't requested reduced motion. `global.css` mirrors this for CSS-driven motion. New animated components must follow the same pattern — do not fire tweens unconditionally.

### Astro `<script>` semantics (matters for animation code)

`<script>` blocks inside `.astro` components are bundled by Vite as ES modules and **deduped per page**: a script in a component used N times on a page runs once, not N times. That's why `ScrollSection.astro` queries `gsap.utils.toArray('[data-scroll-section]')` to find all instances instead of scoping to `this` — there is no per-instance script context. When per-instance behaviour is needed, query the DOM inside the script and iterate.

### Folder layout

```
src/
├── components/   # .astro components with co-located <style> and <script>
├── layouts/      # page shells, currently just BaseLayout.astro
├── lib/          # shared TS modules — gsap.ts is the GSAP entry point
├── pages/        # file-based routing
└── styles/       # global.css only; component styles live with their .astro file
```

## Conventions

- **Animation library:** GSAP. Don't introduce Framer Motion, anime.js, or others — they fragment the bundle and the codebase already has GSAP wired up.
- **Selector hooks:** animated elements use `data-anim="<name>"` attributes as JS selectors, separate from CSS classes. Renaming styles doesn't break animations and vice versa.
- **Styles:** prefer Astro's per-component `<style>` blocks. Only add to `global.css` when something genuinely needs to be global (reset, design tokens, root typography).

## Deployment

- **Target:** Vercel via the `@astrojs/vercel` adapter (add when deploying; not wired yet).
- **DNS / Edge:** Cloudflare in front of Vercel (DNS, proxy, CDN). Matches the existing `sergei-borja.dev` setup that fronts the predecessor Next.js portfolio.
- **Domain:** `sergei-borja.dev`. The v2 build replaces the current Next.js portfolio at the same domain when ready; no separate staging domain decided yet.
- **Analytics:** Vercel Analytics. Not yet wired; add `@vercel/analytics/astro` (or the Astro integration) when deploying.
- **OG image strategy:** hand-designed per page for v1 (home + three project pages, four images total). Static WebP / PNG placed under `public/og/`, referenced via `<meta property="og:image">` in `BaseLayout.astro` per route. Move to programmatic OG (Satori / `@vercel/og`) only if project count grows past ~8.

## Docs

- [Product context](docs/PRODUCT.md) — goals, target audience, scope decisions
- [Design system](docs/DESIGN.md) — visual language, typography, spacing, motion tokens

## References

- Astro: https://docs.astro.build
- GSAP: https://gsap.com/docs/v3
- ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger
