import type { Corners } from '@/shared/studio/studioScene';

type Size = { width: number; height: number };

/** CSS transform that projects a flat rectangle onto the four corners of a monitor in the picture. */
export function getCornerTransform({ width, height }: Size, corners: Corners): string {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners;
  const deltaX1 = x1 - x2;
  const deltaX2 = x3 - x2;
  const deltaX3 = x0 - x1 + x2 - x3;
  const deltaY1 = y1 - y2;
  const deltaY2 = y3 - y2;
  const deltaY3 = y0 - y1 + y2 - y3;
  const determinant = deltaX1 * deltaY2 - deltaX2 * deltaY1;

  // Perspective terms, then the horizontal and vertical ones
  const g = (deltaX3 * deltaY2 - deltaX2 * deltaY3) / determinant;
  const h = (deltaX1 * deltaY3 - deltaX3 * deltaY1) / determinant;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;

  const columns = [
    [a / width, d / width, 0, g / width],
    [b / height, e / height, 0, h / height],
    [0, 0, 1, 0],
    [x0, y0, 0, 1],
  ];
  const values = columns.flat().map((value) => Number(value.toFixed(9)));

  return `matrix3d(${values.join(',')})`;
}
