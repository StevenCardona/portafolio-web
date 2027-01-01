import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealLines } from '@/shared/motion/revealLines';

/** The titles rise by lines and the tools of each area arrive one after the other. */
export function animateSkills(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    gsap.utils.toArray<HTMLElement>('h2, h3', root).forEach(revealLines);

    gsap.utils.toArray<HTMLElement>('[data-skill-tools] ul', root).forEach((list) => {
      gsap.from(list.children, {
        opacity: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.03,
        ease: 'power2.out',
        scrollTrigger: { trigger: list, start: 'top 88%' },
      });
    });
  });

  return () => media.revert();
}
