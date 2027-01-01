import { revealOnEnter } from '@/shared/motion/revealOnEnter';

/** Each title rises from behind an edge. The clip moves against the title, so the edge stays still. */
export function revealTitles(titles: HTMLElement[]) {
  revealOnEnter(
    titles,
    { yPercent: 100, clipPath: 'inset(-10% 0% 110% 0%)' },
    {
      yPercent: 0,
      clipPath: 'inset(-10% 0% -10% 0%)',
      duration: 1,
      ease: 'expo.out',
      clearProps: 'transform,clipPath',
    },
  );
}
