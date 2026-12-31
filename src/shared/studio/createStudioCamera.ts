import { getCameraShotAt, getCameraShots, type CameraShot, type CameraStop } from '@/shared/studio/cameraPath';

export type StudioCamera = {
  /** Animated by a timeline: 0 is the whole scene and each stop adds 1 */
  state: { position: number };
  /** Calculates the shots for the current window */
  measure: () => void;
  /** Moves the scene to the current position */
  place: () => void;
  /** Gives the scene back to its style sheet */
  reset: () => void;
};

function find(root: HTMLElement, selector: string): HTMLElement {
  const element = root.querySelector<HTMLElement>(selector);

  if (!element) {
    throw new Error(`The studio has no ${selector}`);
  }

  return element;
}

/** Moves the scene of a `Studio` as if a camera travelled through it (KB 06 §2.1). */
export function createStudioCamera(root: HTMLElement, stops: CameraStop[], isPhone: boolean): StudioCamera {
  const view = find(root, '[data-studio-view]');
  const stage = find(root, '[data-studio-stage]');
  const person = find(root, '[data-studio-person]');
  // A phone does not see them in the first view: each one is laid out when the camera leaves the stop before it
  const sideScreens = [
    { screen: find(root, '[data-screen=left]'), wakesAfter: 0 },
    { screen: find(root, '[data-screen=right]'), wakesAfter: 1 },
  ];
  const state = { position: 0 };
  let shots: CameraShot[] = [];

  function place() {
    const { x, y, scale } = getCameraShotAt(shots, state.position);
    const left = view.clientWidth / 2 - x * scale;
    const top = view.clientHeight / 2 - y * scale;

    stage.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scale})`;

    // The person is closer than the desk: grows faster, and leaves before the camera enters the monitor
    const approach = Math.min(1, state.position);
    const exit = Math.max(0, state.position - stops.length);

    person.style.transform = `scale(${1 + approach * 0.1 + exit * 1.1}) translateY(${exit * 14}%)`;
    person.style.opacity = String(Math.max(0, 1 - exit * 2.1));

    sideScreens.forEach(({ screen, wakesAfter }) => {
      if (state.position > wakesAfter) {
        screen.style.contentVisibility = 'visible';
      }
    });
  }

  function measure() {
    shots = getCameraShots({ width: view.clientWidth, height: view.clientHeight }, stops, isPhone);
    place();
  }

  function reset() {
    stage.style.removeProperty('transform');
    person.style.removeProperty('transform');
    person.style.removeProperty('opacity');
    sideScreens.forEach(({ screen }) => {
      screen.style.removeProperty('content-visibility');
    });
  }

  measure();

  return { state, measure, place, reset };
}
