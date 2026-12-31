import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery, phoneQuery } from '@/shared/motion/mediaQueries';
import type { CameraStop } from '@/shared/studio/cameraPath';
import { createStudioCamera, type StudioCamera } from '@/shared/studio/createStudioCamera';

/** The code editor, the AI tools and the team chat. Approved framing, for desktop and phone. */
const stops: CameraStop[] = [
  { target: 'leftMonitor', desktop: { fill: [0.46, 0.96], shift: 0.2 }, phone: { fill: [0.9, 0.5], lift: 0.22 } },
  { target: 'mainMonitorLeft', desktop: { fill: [0.4, 0.86], shift: 0.2 }, phone: { fill: [0.9, 0.46], lift: 0.24 } },
  {
    target: 'rightMonitor',
    desktop: { fill: [0.54, 0.84], shift: 0.19 },
    phone: { fill: [1.52, 0.5], shift: 0.287, lift: 0.26 },
  },
];

/** When each text enters and leaves. The timeline lasts 100, and the first text reads before 600 px (KB 06 §2.1). */
const captionTimes = [
  { enter: 7, leave: 26 },
  { enter: 34, leave: 48 },
  { enter: 58, leave: 72 },
];

/** Light of a monitor that is not the subject of the stop */
const dimmed = 0.07;

const monitors = {
  editor: '[data-screen=left] > *',
  aiTools: '[data-panel=ai]',
  checks: '[data-panel=checks]',
  chat: '[data-screen=right] > *',
  showcase: '[data-showcase]',
};

/** The covers are tiny in the first view: the large ones are downloaded when the visitor starts to scroll. */
function loadLargeCovers(root: HTMLElement) {
  root.querySelectorAll<HTMLImageElement>('[data-showcase] img').forEach((cover) => {
    cover.sizes = '48vw';
  });
}

function buildCameraTimeline(root: HTMLElement, camera: StudioCamera) {
  const cameraTimeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onRefresh: camera.measure,
      onEnter: () => loadLargeCovers(root),
    },
  });

  function moveCamera(position: number, start: number, duration: number, ease: string) {
    cameraTimeline.to(camera.state, { position, duration, ease, onUpdate: camera.place }, start);
  }

  function setLight(monitor: keyof typeof monitors, start: number, opacity: number) {
    cameraTimeline.to(monitors[monitor], { opacity, duration: 6 }, start);
  }

  moveCamera(1, 0, 11, 'power2.out');
  moveCamera(2, 27, 11, 'power2.inOut');
  moveCamera(3, 49, 13, 'power2.inOut');
  moveCamera(4, 74, 21, 'power2.in');

  cameraTimeline
    .to('[data-hero-intro]', { autoAlpha: 0, y: -60, duration: 5 }, 1)
    .to('[data-hero-shade]', { opacity: 0, duration: 7 }, 2)
    .to('[data-hero-captions]', { opacity: 1, duration: 4 }, 6)
    .to('[data-hero-captions]', { opacity: 0, duration: 4 }, 73);

  // Only the monitor of each stop is readable, so nothing competes with the text
  setLight('aiTools', 2, dimmed);
  setLight('checks', 2, dimmed);
  setLight('showcase', 2, dimmed);
  setLight('chat', 2, dimmed);
  setLight('editor', 27, dimmed);
  setLight('aiTools', 29, 1);
  setLight('aiTools', 49, dimmed);
  setLight('chat', 52, 1);
  setLight('showcase', 72, 1);
  setLight('chat', 74, 0.3);

  gsap.utils.toArray<HTMLElement>('[data-hero-caption]').forEach((caption, index) => {
    const { enter, leave } = captionTimes[index] ?? { enter: 0, leave: 0 };

    cameraTimeline
      .fromTo(caption, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 4, ease: 'power2.out' }, enter)
      .to(caption, { opacity: 0, y: -24, duration: 3, ease: 'power2.in' }, leave);
  });

  // The projects stay still for a moment before the page goes on
  cameraTimeline.to({}, { duration: 5 }, 95);
}

/** Moves the camera with the scroll. With reduced motion the scene is still and the texts are below it. */
export function animateHero(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add({ canMove: motionQuery, isPhone: phoneQuery }, (context) => {
    const { canMove, isPhone } = context.conditions ?? {};

    if (!canMove) {
      return undefined;
    }

    const camera = createStudioCamera(root, stops, Boolean(isPhone));
    buildCameraTimeline(root, camera);

    return camera.reset;
  });

  return () => media.revert();
}
