/**
 * Canonical project list, in reading order.
 *
 * One source of truth for every place that needs to know "which projects
 * exist, in what order, under what folio": the case-study ProjectSwitcher
 * (I · II · III · IV), the prev/next handoff, and the home work index can all
 * derive from this instead of re-declaring the set. Keep this ordered
 * I → IV; the roman `number` is the public folio and is assumed unique.
 *
 * Note: the home index (src/pages/index.astro) carries the richer per-project
 * record (imagery, summaries, live links) for its gallery. This module is the
 * lean navigation spine those richer records share an order with.
 */
export interface NavProject {
  /** Stable slug, matches the /work/<id> route and the home index `id`. */
  id: string;
  /** Roman folio, the public project number. Unique. */
  number: string;
  /** Display title. */
  title: string;
  /** Case-study route. */
  href: string;
  /**
   * Signature hue (the page's `--accent`) and the readable colour on it
   * (`--accent-ink`). Mirrored here so the page-transition wipe can wear the
   * *destination's* colour before that page has loaded: the transition runs on
   * the page you are leaving, which has no access to the next page's scoped
   * palette. Keep in sync with each work page's `palette` block.
   */
  accent: string;
  accentInk: string;
}

export const projects: NavProject[] = [
  {
    id: 'tomo',
    number: 'I',
    title: 'Tomo',
    href: '/work/tomo',
    accent: 'oklch(51% 0.15 18)',
    accentInk: 'oklch(97% 0.013 30)',
  },
  {
    id: 'vr-data-visualization',
    number: 'II',
    title: 'Spatial Data Explorer',
    href: '/work/vr-data-visualization',
    accent: 'oklch(54% 0.17 250)',
    accentInk: 'oklch(97% 0.012 250)',
  },
  {
    id: 'telus-world-of-science',
    number: 'III',
    title: 'Telus World of Science',
    href: '/work/telus-world-of-science',
    accent: 'oklch(50% 0.18 320)',
    accentInk: 'oklch(97% 0.012 320)',
  },
  {
    id: 'excel-society',
    number: 'IV',
    title: 'Excel Society',
    href: '/work/excel-society',
    accent: 'oklch(42% 0.11 255)',
    accentInk: 'oklch(96% 0.012 255)',
  },
];

// Drift guard (build-time only — `import.meta.env.SSR` is false in the client
// bundle, so Vite tree-shakes this out of what ships to the browser). The folio
// `number` and the `id` are each assumed unique across the set; if a future
// entry ever duplicates one, fail the build loud here instead of letting the
// switcher, the prev/next handoff, and routeAccent() drift silently.
if (import.meta.env.SSR) {
  const firstDupe = (xs: string[]): string | undefined =>
    xs.find((x, i) => xs.indexOf(x) !== i);
  if (projects.length === 0) throw new Error('projects.ts: the project set is empty.');
  const dupeNumber = firstDupe(projects.map((p) => p.number));
  if (dupeNumber) throw new Error(`projects.ts: duplicate folio "${dupeNumber}".`);
  const dupeId = firstDupe(projects.map((p) => p.id));
  if (dupeId) throw new Error(`projects.ts: duplicate id "${dupeId}".`);
}

/**
 * The index baseline: warm greige paper and warm near-black ink (the global
 * --color-bg / --color-fg tokens). The page-transition wipe wears this hue for
 * any route that is not a case study, so returning to the home/work index reads
 * as colour draining back to baseline (DESIGN.md: "returning to the index reads
 * as a return to baseline").
 */
export const BASELINE_ACCENT = 'oklch(93% 0.005 95)';
export const BASELINE_INK = 'oklch(16% 0.006 80)';

/**
 * Resolve the wipe colour for a destination pathname. A case-study route wears
 * its project's signature hue; everything else (home, the work index, anything
 * off-list) drains to the greige baseline. Tolerant of a trailing slash so it
 * matches regardless of the server's trailingSlash policy.
 */
export function routeAccent(pathname: string): { accent: string; ink: string } {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const project = projects.find((p) => p.href === path);
  return project
    ? { accent: project.accent, ink: project.accentInk }
    : { accent: BASELINE_ACCENT, ink: BASELINE_INK };
}

/**
 * The previous and next projects around `id`, wrapping at the ends so a four
 * project set is a small loop: every study can always offer both directions.
 * Returns `null` for an unknown id so callers can fail soft.
 */
export function siblings(id: string): { prev: NavProject; next: NavProject } | null {
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const n = projects.length;
  return {
    prev: projects[(idx - 1 + n) % n],
    next: projects[(idx + 1) % n],
  };
}

/** Look a project up by its roman folio (the prop the case studies pass). */
export function byNumber(number: string): NavProject | undefined {
  return projects.find((p) => p.number === number);
}
