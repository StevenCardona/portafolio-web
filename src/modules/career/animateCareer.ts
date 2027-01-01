import { gsap, ScrollTrigger } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealTitles } from '@/shared/motion/revealTitles';

/** Height of the window where the line ends, and where it lights each role */
const readingLine = '62%';

/** The line of each company is drawn with the scroll and lights its roles when it reaches them (KB 06 §2.2). */
export function animateCareer(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    const lines = gsap.utils.toArray<HTMLElement>('[data-career-line]', root);
    const lights = gsap.utils.toArray<HTMLElement>('[data-career-light]', root);

    revealTitles(gsap.utils.toArray<HTMLElement>('h2, h3', root));

    lines.forEach((line) => {
      gsap.from(line, {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: line.parentElement,
          start: `top ${readingLine}`,
          end: `bottom ${readingLine}`,
          scrub: 0.4,
        },
      });
    });

    gsap.set(lights, { opacity: 0 });
    ScrollTrigger.batch(lights, {
      start: `top ${readingLine}`,
      once: true,
      onEnter: (entering) => gsap.to(entering, { opacity: 1, duration: 0.4 }),
    });
  });

  return () => media.revert();
}
