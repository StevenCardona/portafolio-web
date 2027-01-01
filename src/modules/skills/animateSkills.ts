import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealOnEnter } from '@/shared/motion/revealOnEnter';
import { revealTitles } from '@/shared/motion/revealTitles';

/** The titles rise and the tools of each area arrive one after the other. */
export function animateSkills(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    const titles = gsap.utils.toArray<HTMLElement>('h2, h3', root);
    const tools = gsap.utils.toArray<HTMLElement>('[data-skill-tools] li', root);

    revealTitles(titles);
    revealOnEnter(tools, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.03 });
  });

  return () => media.revert();
}
