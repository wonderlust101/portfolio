/// <reference path="../.astro/types.d.ts" />

// Fontsource variable packages ship CSS with no type declarations, so strict
// `astro check` (tsc) can't resolve the side-effect imports in BaseLayout.
// Declare them here; Vite still handles the real CSS resolution at build time.
declare module '@fontsource-variable/schibsted-grotesk';
declare module '@fontsource-variable/spline-sans-mono';
declare module '@fontsource-variable/fraunces';
