import { Flip } from 'gsap/Flip';
import { gsap, ScrollTrigger } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealLines } from '@/shared/motion/revealLines';

gsap.registerPlugin(Flip);

export function animateExplorer(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    gsap.utils.toArray<HTMLElement>('h2', root).forEach(revealLines);
  });

  return () => media.revert();
}

/** Applies a change to the cards of a list and moves each one from where it was to its new place. */
export function rearrangeCards(list: HTMLElement, applyChange: () => void) {
  if (!window.matchMedia(motionQuery).matches) {
    applyChange();
    return;
  }

  const before = Flip.getState(list.children);

  applyChange();
  // The cards leave the flow while they move: without this the page below would jump up
  gsap.set(list, { height: list.offsetHeight });

  Flip.from(before, {
    duration: 0.6,
    ease: 'power3.inOut',
    absolute: true,
    onEnter: (cards) =>
      gsap.fromTo(cards, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }),
    onLeave: (cards) => gsap.to(cards, { opacity: 0, scale: 0.94, duration: 0.25 }),
    onComplete: () => {
      gsap.set(list, { clearProps: 'height' });
      // The page is now longer or shorter
      ScrollTrigger.refresh();
    },
  });
}
