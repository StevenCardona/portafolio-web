import { SplitText } from 'gsap/SplitText';
import { gsap } from '@/shared/motion/gsapSetup';

gsap.registerPlugin(SplitText);

/** The lines of a title rise from behind an edge when it enters the window. Afterwards it is plain text again. */
export function revealLines(title: HTMLElement) {
  SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit: (split) =>
      gsap.from(split.lines, {
        yPercent: 108,
        duration: 1,
        stagger: 0.09,
        ease: 'expo.out',
        scrollTrigger: { trigger: title, start: 'top 86%' },
        onComplete: () => {
          split.revert();
        },
      }),
  });
}
