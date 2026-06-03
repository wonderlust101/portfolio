import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Single entry point for GSAP across the site so plugins are registered exactly once.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
