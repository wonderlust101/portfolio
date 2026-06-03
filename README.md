# sergei-borja.dev

A personal portfolio and case study site for Sergei Borja — full-stack developer with a UX design minor.

## Demo

Live app: https://sergei-borja.dev  
GitHub repo: https://github.com/seborja/portfolio  

![Home page](./screenshots/home.png)

## Features

- Four in-depth case studies (Tomo, VR Data Visualization, Telus World of Science, Excel Society)
- GSAP + ScrollTrigger animations with full reduced-motion support
- Interactive demos embedded in each case study (no external dependencies)
- Responsive layout across mobile, tablet, and desktop
- OG cards, canonical URLs, sitemap, and robots.txt wired for SEO

| | |
|---|---|
| ![Tomo](./screenshots/tomo.png) | ![Spatial Data Explorer](./screenshots/vr.png) |
| ![Telus World of Science](./screenshots/telus.png) | ![Excel Society](./screenshots/excel.png) |

## Tech Stack

**Frontend:** Astro 6, TypeScript (strict), GSAP 3 + ScrollTrigger, Vanilla CSS  
**Deployment:** Vercel (static), Cloudflare (DNS + CDN)  

## Motivation

Built to replace an older Next.js portfolio as I transitioned from a design-internship focus to an engineering-first role. The goal was a site that shows how I think about building — interactive case studies with real code artifacts, not just mockup galleries.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.x

### Installation

```bash
git clone https://github.com/seborja/portfolio.git
cd portfolio
bun install
```

### Running locally

```bash
bun run dev       # dev server at localhost:4321
bun run build     # production build into dist/
bun run preview   # serve the built dist/ locally
bun run check     # type-check .astro and .ts files
```
