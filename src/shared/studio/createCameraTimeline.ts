import { gsap } from '@/shared/motion/gsapSetup';
import type { StudioCamera } from '@/shared/studio/createStudioCamera';

/** The covers are tiny in the first view: the large ones are downloaded when the visitor starts to scroll. */
function loadLargePictures(track: HTMLElement, sizes: string) {
  track.querySelectorAll<HTMLImageElement>('[data-showcase] img').forEach((picture) => {
    picture.sizes = sizes;
  });
}

/**
 * Timeline of a `StudioOpening`, tied to the scroll of its track. It lasts 100: the title leaves at the start and
 * each page adds its stops.
 */
export function createCameraTimeline(track: HTMLElement, camera: StudioCamera, showcaseSizes: string) {
  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onRefresh: camera.measure,
      onEnter: () => loadLargePictures(track, showcaseSizes),
    },
  });

  function moveCamera(position: number, start: number, duration: number, ease: string) {
    timeline.to(camera.state, { position, duration, ease, onUpdate: camera.place }, start);
  }

  timeline
    .to('[data-opening-intro]', { autoAlpha: 0, y: -60, duration: 5 }, 1)
    .to('[data-opening-shade]', { opacity: 0, duration: 7 }, 2);

  return { timeline, moveCamera };
}
