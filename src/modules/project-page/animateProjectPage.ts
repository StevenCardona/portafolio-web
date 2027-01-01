import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery, phoneQuery } from '@/shared/motion/mediaQueries';
import type { CameraStop } from '@/shared/studio/cameraPath';
import { createCameraTimeline } from '@/shared/studio/createCameraTimeline';
import { createStudioCamera } from '@/shared/studio/createStudioCamera';

const leftMonitor: CameraStop = {
  target: 'leftMonitor',
  desktop: { fill: [0.7, 0.96] },
  phone: { fill: [0.98, 0.84] },
};
const rightMonitor: CameraStop = {
  target: 'rightMonitor',
  desktop: { fill: [0.8, 0.92] },
  phone: { fill: [0.97, 0.6] },
};

/** What the project is, how it is made, and the product itself (KB 05 §3). */
function animateStudio(track: HTMLElement, isPhone: boolean): () => void {
  // The right monitor is too wide for a phone: the left one, which is tall, shows both texts
  const stops = isPhone ? [leftMonitor, leftMonitor] : [leftMonitor, rightMonitor];
  const camera = createStudioCamera(track, stops, isPhone);
  const { timeline, moveCamera } = createCameraTimeline(track, camera, '100vw');

  moveCamera(1, 0, 13, 'power2.out');
  moveCamera(2, 36, 15, 'power2.inOut');
  moveCamera(3, 74, 18, 'power2.in');

  if (isPhone) {
    timeline
      .to('[data-pane=about]', { autoAlpha: 0, duration: 5 }, 37)
      .fromTo('[data-pane=inside]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 5 }, 43);
  }

  // The product stays still for a moment before the page goes on
  timeline.to({}, { duration: 8 }, 92);

  return camera.reset;
}

function revealDetails() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 88%' },
    });
  });
}

/** With reduced motion nothing is created: the scene is still and every text is below it. */
export function animateProjectPage(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add({ canMove: motionQuery, isPhone: phoneQuery }, (context) => {
    const { canMove, isPhone = false } = context.conditions ?? {};
    const track = root.querySelector<HTMLElement>('[data-project-track]');

    if (!canMove || !track) {
      return undefined;
    }

    const resetStudio = animateStudio(track, isPhone);
    revealDetails();

    return resetStudio;
  });

  return () => media.revert();
}
