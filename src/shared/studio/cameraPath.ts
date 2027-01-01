import { cameraTargets, mainMonitor, scene } from '@/shared/studio/studioScene';

export type View = { width: number; height: number };

/** The camera looks at a point of the scene, enlarged by `scale` */
export type CameraShot = { x: number; y: number; scale: number };

type StopFraming = {
  /** Share of the window that the target may fill: width and height */
  fill: readonly [width: number, height: number];
  /** Moves the target to the right to leave room for the text, in shares of the window */
  shift?: number;
  /** Moves the target up to leave room for the text, in shares of the window */
  lift?: number;
};

export type CameraStop = { target: keyof typeof cameraTargets; desktop: StopFraming; phone: StopFraming };

function keepInside(center: number, halfView: number, sceneSize: number): number {
  return Math.min(sceneSize - halfView, Math.max(halfView, center));
}

/** Never shows anything beyond the edges of the picture. */
function buildShot({ x, y, scale }: CameraShot, view: View): CameraShot {
  return {
    scale,
    x: keepInside(x, view.width / 2 / scale, scene.width),
    y: keepInside(y, view.height / 2 / scale, scene.height),
  };
}

function frameStop({ target, desktop, phone }: CameraStop, view: View, isPhone: boolean, coverScale: number) {
  const frame = cameraTargets[target];
  const { fill, shift = 0, lift = 0 } = isPhone ? phone : desktop;
  const largestScale = Math.min((view.width * fill[0]) / frame.width, (view.height * fill[1]) / frame.height);
  const scale = Math.max(coverScale, largestScale);
  const x = frame.x - (shift * view.width) / scale;
  const y = frame.y + (lift * view.height) / scale;

  return buildShot({ x, y, scale }, view);
}

/** From the whole scene, through every stop, to the inside of the central monitor. */
export function getCameraShots(view: View, stops: CameraStop[], isPhone: boolean): CameraShot[] {
  const coverScale = Math.max(view.width / scene.width, view.height / scene.height);
  const insideScale = Math.max(view.width / mainMonitor.width, view.height / mainMonitor.height);
  // The same framing as Studio.module.css, which paints it before any JavaScript
  const opening = buildShot(
    { x: isPhone ? mainMonitor.x : scene.width / 2, y: scene.height / 2, scale: coverScale },
    view,
  );
  const visits = stops.map((stop) => frameStop(stop, view, isPhone, coverScale));

  return [opening, ...visits, { x: mainMonitor.x, y: mainMonitor.y, scale: insideScale }];
}

/** Below this change of scale the camera travels instead of zooming */
const zoomThreshold = 0.15;

/** Position 0 is the first shot, 1 the second one, and 1.5 is half way to the third one. */
export function getCameraShotAt(shots: CameraShot[], position: number): CameraShot {
  const index = Math.min(shots.length - 2, Math.floor(position));
  const from = shots[index];
  const to = shots[index + 1];

  if (!from || !to) {
    throw new Error(`The camera has no shot at ${position}`);
  }

  const progress = position - index;
  const zoom = to.scale / from.scale;
  // Geometric, so the zoom feels constant; the position follows it to keep the target steady
  const scale = from.scale * zoom ** progress;
  const isZoom = Math.abs(zoom - 1) > zoomThreshold;
  const share = isZoom ? (1 / from.scale - 1 / scale) / (1 / from.scale - 1 / to.scale) : progress;

  return { scale, x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
}
