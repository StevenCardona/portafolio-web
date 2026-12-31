import { describe, expect, it } from 'vitest';
import { getCornerTransform } from '@/shared/studio/getCornerTransform';
import { sideMonitorCorners } from '@/shared/studio/studioScene';

/** Where the browser paints a point of the element */
function project(transform: string, x: number, y: number) {
  const m = transform.slice('matrix3d('.length, -1).split(',').map(Number);
  const at = (index: number) => m[index] ?? 0;
  const w = at(3) * x + at(7) * y + at(15);

  return [(at(0) * x + at(4) * y + at(12)) / w, (at(1) * x + at(5) * y + at(13)) / w];
}

describe('getCornerTransform', () => {
  it.each(['left', 'right'] as const)('puts the four corners of the %s screen on its monitor', (side) => {
    const size = { width: 300, height: 500 };
    const corners = sideMonitorCorners[side];
    const transform = getCornerTransform(size, corners);
    const elementCorners = [
      [0, 0],
      [300, 0],
      [300, 500],
      [0, 500],
    ] as const;

    elementCorners.forEach(([x, y], index) => {
      const [paintedX = 0, paintedY = 0] = project(transform, x, y);

      expect(paintedX).toBeCloseTo(corners[index]?.[0] ?? 0, 0);
      expect(paintedY).toBeCloseTo(corners[index]?.[1] ?? 0, 0);
    });
  });
});
