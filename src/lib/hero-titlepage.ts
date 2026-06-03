import { gsap, ScrollTrigger } from './gsap';

/**
 * Hero title-page motion — "The Opening Spread".
 *
 * The home page reads like the title page of a studio monograph: the name set
 * left-aligned in the display cut, filling the column on one line (no per-glyph
 * weight morphing, the wordmark is never distorted or degraded), with a portrait
 * plated opposite it. The cinematic moment is a three-level reveal:
 *
 *   - Inner: each name word lives in a baseline mask and rises out of it,
 *     developing from soft blur to sharp ink, word after word.
 *   - Plate: the portrait develops in on a bottom-up clip-wipe with a slight
 *     push-in settle, laid onto the spread alongside the name.
 *   - Outer: the supporting chrome (status, place/time, lead, CTA, links, scroll
 *     cue) rises in after.
 *
 * On scroll the lockup and the plate drift up and dissolve and the scroll cue
 * drops away, handing the page to the work below. No pinning, no scroll lock:
 * the reveal is a layer over content that is reachable from first paint.
 *
 * Everything here runs only under (prefers-reduced-motion: no-preference). The
 * reduced-motion / no-JS path is the static crisp composition (CSS), shown in
 * full immediately. The first scroll or keyboard intent snaps the reveal to its
 * end so motion never stands between a visitor and the contact CTA.
 */

interface Refs {
  nameEl: HTMLElement;
  lineEls: HTMLElement[];
  chromeEls: HTMLElement[];
  scrollEl: HTMLElement | null;
  plateEl: HTMLElement | null;
}

export interface TitlePage {
  destroy(): void;
}

export function createTitlePage(hero: HTMLElement, refs: Refs): TitlePage {
  const { nameEl, lineEls, chromeEls, scrollEl, plateEl } = refs;

  // ── Entrance reveal ─────────────────────────────────────────────────────────
  let intro: gsap.core.Timeline | null = null;

  const buildReveal = (): gsap.core.Timeline => {
    gsap.set(lineEls, { yPercent: 125, filter: 'blur(11px)', opacity: 0 });
    gsap.set(chromeEls, { opacity: 0, y: 18 });
    // The plate is laid onto the spread: a bottom-up clip-wipe with a slight
    // push-in settle, clearing its pre-reveal opacity:0 hold.
    if (plateEl) {
      gsap.set(plateEl, {
        opacity: 0,
        scale: 1.05,
        clipPath: 'inset(100% 0% 0% 0%)',
        transformOrigin: '50% 100%',
      });
    }

    const tl = gsap.timeline({
      defaults: { ease: 'expo.out' },
      onComplete: () => {
        clearInterrupt();
        // Release the reveal's compositor hint once it has played: the lines
        // aren't animated again (the scroll handoff transforms the whole name),
        // so the persistent will-change layers can be retired.
        gsap.set(lineEls, { willChange: 'auto' });
      },
    });

    // Inner reveal: name words develop out of their masks, soft → sharp.
    tl.to(lineEls, {
      yPercent: 0,
      filter: 'blur(0px)',
      opacity: 1,
      duration: 1.15,
      stagger: 0.13,
    });
    // Plate reveal: the portrait develops in alongside the wordmark.
    if (plateEl) {
      tl.to(
        plateEl,
        {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
        },
        0.35,
      );
    }
    // Outer reveal: the supporting chrome rises in beneath the masthead.
    tl.to(chromeEls, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.5);

    return tl;
  };

  // First scroll / keyboard intent snaps the reveal to its end. Pointer hover
  // and clicks are left alone so the CTA stays usable during the reveal.
  const INTERRUPTS = ['wheel', 'touchmove', 'pointerdown', 'keydown'] as const;
  const onInterrupt = (event: Event): void => {
    if (event.type === 'keydown' && (event as KeyboardEvent).key !== 'Tab') return;
    intro?.progress(1);
  };
  const clearInterrupt = (): void => {
    for (const type of INTERRUPTS) window.removeEventListener(type, onInterrupt);
  };
  const armInterrupt = (): void => {
    for (const type of INTERRUPTS) {
      window.addEventListener(type, onInterrupt, { passive: true });
    }
  };

  // ── Scroll handoff ──────────────────────────────────────────────────────────
  let handoff: gsap.core.Timeline | null = null;

  const buildHandoff = (): gsap.core.Timeline => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });
    // The lockup drifts up and dissolves as the work rises underneath.
    tl.to(nameEl, { yPercent: -14, opacity: 0.16, ease: 'none' }, 0);
    // The plate parallaxes up with the lockup, a touch slower for depth.
    if (plateEl) tl.to(plateEl, { yPercent: -10, opacity: 0.16, ease: 'none' }, 0);
    // The scroll cue leaves first, well before the section edge.
    if (scrollEl) tl.to(scrollEl, { opacity: 0, y: 14, ease: 'none', duration: 0.3 }, 0);
    return tl;
  };

  // ── Boot ──────────────────────────────────────────────────────────────────
  hero.removeAttribute('data-hero-pre');

  intro = buildReveal();
  armInterrupt();
  handoff = buildHandoff();

  // Metrics shift when the webfont swaps in: re-measure the scroll trigger.
  if (document.fonts?.ready) {
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  return {
    destroy(): void {
      clearInterrupt();
      intro?.kill();
      handoff?.scrollTrigger?.kill();
      handoff?.kill();
      gsap.set([...lineEls, ...chromeEls, nameEl], { clearProps: 'all' });
      if (scrollEl) gsap.set(scrollEl, { clearProps: 'all' });
      if (plateEl) gsap.set(plateEl, { clearProps: 'all' });
    },
  };
}
