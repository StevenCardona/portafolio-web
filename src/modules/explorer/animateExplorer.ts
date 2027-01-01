import { gsap, ScrollTrigger } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';
import { revealTitles } from '@/shared/motion/revealTitles';

const moveDuration = 0.6;

export function animateExplorer(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add(motionQuery, () => {
    revealTitles(gsap.utils.toArray<HTMLElement>('h2', root));
  });

  return () => media.revert();
}

/** Where each visible card is, also in the middle of another movement. */
function measureCards(cards: HTMLElement[]): Map<HTMLElement, DOMRect> {
  const visibleCards = cards.filter((card) => card.offsetWidth > 0);

  return new Map(visibleCards.map((card) => [card, card.getBoundingClientRect()]));
}

function isNearWindow(place: DOMRect | undefined): boolean {
  return place !== undefined && place.bottom > -window.innerHeight && place.top < window.innerHeight * 2;
}

/**
 * Applies a change to the cards of a list and moves each one from where it was to its new place; the new ones appear.
 * The Flip plugin does the same laying the page out for every card (1.2 s on a slow phone): here it is measured twice.
 */
export function rearrangeCards(list: HTMLElement, applyChange: () => void) {
  if (!window.matchMedia(motionQuery).matches) {
    applyChange();
    return;
  }

  const cards = gsap.utils.toArray<HTMLElement>(list.children);
  const before = measureCards(cards);

  // Only the cards in the middle of a movement: clearing one lays the page out
  const movingCards = cards.filter((card) => gsap.getTweensOf(card).length > 0);
  gsap.killTweensOf(movingCards);
  gsap.set(movingCards, { clearProps: 'transform,opacity' });
  applyChange();

  const after = measureCards(cards);
  const nearbyCards = [...after.keys()].filter((card) => isNearWindow(after.get(card)));
  const movedCards = nearbyCards.filter((card) => before.has(card));
  const newCards = nearbyCards.filter((card) => !before.has(card));

  function getDistance(card: HTMLElement, side: 'left' | 'top'): number {
    return (before.get(card)?.[side] ?? 0) - (after.get(card)?.[side] ?? 0);
  }

  gsap.fromTo(
    movedCards,
    {
      x: (_index: number, card: HTMLElement) => getDistance(card, 'left'),
      y: (_index: number, card: HTMLElement) => getDistance(card, 'top'),
    },
    { x: 0, y: 0, duration: moveDuration, ease: 'power3.inOut', clearProps: 'transform' },
  );
  gsap.fromTo(
    newCards,
    { opacity: 0, scale: 0.94 },
    { opacity: 1, scale: 1, duration: 0.45, delay: 0.15, clearProps: 'transform,opacity' },
  );

  // The page is now longer or shorter: what is animated below the list has moved
  gsap.delayedCall(moveDuration, () => ScrollTrigger.refresh());
}
