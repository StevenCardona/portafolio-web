function getLuminance(color: string): number {
  const channels = [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16) / 255);
  const [red = 0, green = 0, blue = 0] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG contrast between two colours written as #rrggbb, from 1 to 21. */
export function getContrast(firstColor: string, secondColor: string): number {
  const first = getLuminance(firstColor);
  const second = getLuminance(secondColor);

  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}
