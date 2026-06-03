import { gsap } from './gsap';

export interface HeroParallax {
  destroy(): void;
}

/**
 * Scroll parallax for a hero band. Decorative layers drift at different rates as
 * the hero scrolls out of view, so the spread gains depth the moment the reader
 * starts scrolling down. The hero itself moves with the page at rate 1; each
 * opted-in layer is offset against that on a scrubbed timeline keyed to the
 * hero's own scroll-out (`top top` → `bottom top`).
 *
 * Layers opt in with `data-parallax="<yPercent>"` — the fraction of the layer's
 * own height it travels across that range. Positive values drift *down* as you
 * scroll, so the layer lags the page and reads as further back; negative values
 * lead, reading as closer. Background fields are `position:absolute; inset:0`
 * inside an `overflow:clip` hero, so a positive drift is always gap-free: the
 * layer is clipped at the bottom as the hero exits upward (drift < scroll
 * distance throughout). Foreground art is transparent, so either direction is
 * safe.
 *
 * Motion-gated by the caller (this assumes motion is allowed); reduced-motion
 * visitors never reach it and keep the static composition.
 */
export function createHeroParallax(hero: HTMLElement): HeroParallax {
  const layers = gsap.utils.toArray<HTMLElement>(hero.querySelectorAll('[data-parallax]'));

  const tweens = layers.map((layer) => {
    const travel = parseFloat(layer.dataset.parallax ?? '0') || 0;
    return gsap.fromTo(
      layer,
      { yPercent: 0 },
      {
        yPercent: travel,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });

  return {
    destroy() {
      for (const t of tweens) {
        t.scrollTrigger?.kill();
        t.kill();
      }
    },
  };
}
