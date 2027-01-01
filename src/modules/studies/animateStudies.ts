import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealOnEnter } from '@/shared/motion/revealOnEnter';
import { revealTitles } from '@/shared/motion/revealTitles';

/** The title rises and the certificates arrive one after the other. */
export function animateStudies(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    const certificates = gsap.utils.toArray<HTMLElement>('[data-certificate]', root);

    revealTitles(gsap.utils.toArray<HTMLElement>('h2', root));
    revealOnEnter(
      certificates,
      { y: 70, opacity: 0, rotation: 1.5 },
      { y: 0, opacity: 1, rotation: 0, stagger: 0.1, clearProps: 'transform' },
    );
  });

  return () => media.revert();
}
