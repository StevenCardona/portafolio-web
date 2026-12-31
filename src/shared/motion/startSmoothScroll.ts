import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';

/** Smooth scroll for mouse and trackpad, in step with the animations. Touch keeps the native scroll. */
export function startSmoothScroll(): () => void {
  const media = gsap.matchMedia();

  media.add(motionQuery, () => {
    const lenis = new Lenis({ anchors: true });
    const updateScroll = (seconds: number) => lenis.raf(seconds * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(updateScroll);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateScroll);
      lenis.destroy();
    };
  });

  return () => media.revert();
}
