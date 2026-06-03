# sergei-borja.dev

Personal portfolio and case study site. Built with Astro 6, vanilla CSS, and GSAP.

Live at [sergei-borja.dev](https://sergei-borja.dev).

## Stack

- **Astro 6** — static output, file-based routing
- **TypeScript** (strict)
- **GSAP 3 + ScrollTrigger** — all animation
- **Vanilla CSS** — per-component `<style>` blocks + one global stylesheet
- **Bun** — package manager and script runner

## Commands

| Command | Description |
|---|---|
| `bun install` | Install dependencies |
| `bun run dev` | Start dev server at `localhost:4321` |
| `bun run build` | Production build into `dist/` |
| `bun run preview` | Serve the built `dist/` locally |
| `bun run check` | Type-check `.astro` and `.ts` files |

## Structure

```
src/
├── components/     # Astro components with co-located <style> and <script>
├── layouts/        # Page shells (BaseLayout, CaseStudyLayout)
├── lib/            # Shared TS modules — gsap.ts is the GSAP entry point
├── pages/          # File-based routes
│   ├── index.astro
│   └── work/       # Case study pages
└── styles/         # global.css only; component styles live with their .astro file

public/
├── images/         # Case study images (webp), served verbatim
├── og/             # OG cards (1200×630 PNG), one per route
├── robots.txt
├── sitemap.xml
└── sergei-borja-resume.pdf
```

## Key conventions

**GSAP** — imported from `src/lib/gsap.ts` only. All plugins are registered there. Never import GSAP directly in components.

**Reduced motion** — every animation is wrapped in `gsap.matchMedia('(prefers-reduced-motion: no-preference)', ...)`. No unconditional tweens.

**Selector hooks** — animated elements use `data-anim="<name>"` attributes as JS hooks, separate from CSS classes.

**Images** — files in `src/assets/` go through Astro's build-time optimizer (sized WebP srcsets). Files in `public/images/` are served as-is and are already webp.

## Deployment

Vercel (static), with Cloudflare in front for DNS and CDN. Domain: `sergei-borja.dev`.
