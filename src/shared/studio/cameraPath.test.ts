import { describe, expect, it } from 'vitest';
import { getCameraShotAt, getCameraShots, type CameraStop } from '@/shared/studio/cameraPath';
import { mainMonitor, scene } from '@/shared/studio/studioScene';

const stops: CameraStop[] = [
  { target: 'leftMonitor', desktop: { fill: [0.46, 0.96], shift: 0.2 }, phone: { fill: [0.9, 0.5], lift: 0.22 } },
  { target: 'rightMonitor', desktop: { fill: [0.54, 0.84], shift: 0.19 }, phone: { fill: [1.52, 0.5], lift: 0.26 } },
];
const views = [
  { width: 1440, height: 900 },
  { width: 1366, height: 650 },
  { width: 1920, height: 1080 },
  { width: 820, height: 1180 },
  { width: 360, height: 780 },
];

describe('the camera of the studio', () => {
  it.each(views)('never leaves the picture at $width × $height', (view) => {
    const shots = getCameraShots(view, stops, view.width <= 860);

    for (let position = 0; position <= shots.length - 1; position += 0.05) {
      const { x, y, scale } = getCameraShotAt(shots, position);

      expect(x - view.width / 2 / scale).toBeGreaterThanOrEqual(-0.5);
      expect(y - view.height / 2 / scale).toBeGreaterThanOrEqual(-0.5);
      expect(x + view.width / 2 / scale).toBeLessThanOrEqual(scene.width + 0.5);
      expect(y + view.height / 2 / scale).toBeLessThanOrEqual(scene.height + 0.5);
    }
  });

  it.each(views)('ends with nothing around the central monitor at $width × $height', (view) => {
    const lastShot = getCameraShots(view, stops, view.width <= 860).at(-1);

    expect(view.width / (lastShot?.scale ?? 0)).toBeLessThanOrEqual(mainMonitor.width + 0.001);
    expect(view.height / (lastShot?.scale ?? 0)).toBeLessThanOrEqual(mainMonitor.height + 0.001);
  });

  it('passes exactly through every shot', () => {
    const shots = getCameraShots({ width: 1440, height: 900 }, stops, false);

    shots.forEach((shot, position) => {
      const { x, y, scale } = getCameraShotAt(shots, position);

      expect(x).toBeCloseTo(shot.x);
      expect(y).toBeCloseTo(shot.y);
      expect(scale).toBeCloseTo(shot.scale);
    });
  });
});
