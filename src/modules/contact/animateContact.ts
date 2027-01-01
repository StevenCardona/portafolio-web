import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealTitles } from '@/shared/motion/revealTitles';

/** The window of the hero, now at dawn: the picture moves away while the section arrives. */
export function animateContact(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    gsap.fromTo(
      '[data-dawn]',
      { yPercent: -14, scale: 1.14 },
      {
        yPercent: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom bottom', scrub: true },
      },
    );
    revealTitles(gsap.utils.toArray<HTMLElement>('h2', root));
  });

  return () => media.revert();
}
