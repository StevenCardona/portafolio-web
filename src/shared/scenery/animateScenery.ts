import { gsap, ScrollTrigger } from '@/shared/motion/gsapSetup';
import { motionQuery } from '@/shared/motion/mediaQueries';

/** The picture of a section appears when the section arrives and dissolves before it leaves. */
function showPicture(section: HTMLElement, layer: HTMLElement) {
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: section, start: 'top 95%', end: 'bottom 5%', scrub: true },
    })
    .fromTo(layer, { yPercent: -5 }, { yPercent: 5, duration: 100 }, 0)
    .fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 24 }, 0)
    .to(layer, { opacity: 0, duration: 24 }, 76);
}

/** From night to dawn: the page takes the colour of the section that crosses the middle of the window. */
function changeTones(scenery: HTMLElement, sections: HTMLElement[]) {
  function paint(tone = 'night') {
    gsap.to(scenery, { backgroundColor: `var(--${tone})`, duration: 0.9, overwrite: true });
  }

  sections.forEach((section, index) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 55%',
      onEnter: () => paint(section.dataset.tone),
      onLeaveBack: () => paint(sections[index - 1]?.dataset.tone),
    });
  });
}

export function animateScenery(scenery: HTMLElement): () => void {
  const media = gsap.matchMedia();

  media.add(motionQuery, () => {
    gsap.utils.toArray<HTMLElement>('[data-scene]').forEach((section) => {
      const layer = scenery.querySelector<HTMLElement>(`[data-layer=${section.dataset.scene}]`);

      if (layer) {
        showPicture(section, layer);
      }
    });

    changeTones(scenery, gsap.utils.toArray<HTMLElement>('[data-tone]'));
  });

  return () => media.revert();
}
