/**
 * The night studio, measured in the pixels of its picture (2576 × 1446).
 * scripts/buildStudioImages.mjs cuts the pictures with the same coordinates.
 */
export type Point = readonly [x: number, y: number];
export type Corners = readonly [topLeft: Point, topRight: Point, bottomRight: Point, bottomLeft: Point];
export type Frame = { x: number; y: number; width: number; height: number };

export const scene = { width: 2576, height: 1446 };

/** Centre and size of the central monitor, the one the camera enters */
export const mainMonitor: Frame = { x: 1264, y: 851, width: 950, height: 288 };

export const sideMonitorCorners: Record<'left' | 'right', Corners> = {
  left: [
    [433, 616],
    [712, 608],
    [719, 1052],
    [436, 1082],
  ],
  right: [
    [1786, 755],
    [2248, 775],
    [2245, 1053],
    [1785, 1012],
  ],
};

/** What the camera can frame: centre and size */
export const cameraTargets = {
  leftMonitor: { x: 575, y: 846, width: 277, height: 460 },
  mainMonitorLeft: { x: 890, y: 852, width: 240, height: 300 },
  rightMonitor: { x: 2016, y: 905, width: 456, height: 288 },
} satisfies Record<string, Frame>;
