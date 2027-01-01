import { gsap, ScrollTrigger } from '@/shared/motion/gsapSetup';

/**
 * Hides the elements and shows each one when it enters the window.
 * They are prepared together: one animation per element makes the browser lay the page out once for each.
 */
export function revealOnEnter(elements: HTMLElement[], hidden: gsap.TweenVars, shown: gsap.TweenVars) {
  gsap.set(elements, hidden);

  ScrollTrigger.batch(elements, {
    start: 'top 88%',
    once: true,
    onEnter: (entering) => gsap.to(entering, { duration: 0.9, ease: 'power3.out', stagger: 0.06, ...shown }),
  });
}
