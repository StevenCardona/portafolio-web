import 'server-only';
import { join } from 'node:path';
import sharp from 'sharp';

/** Width and height of a picture of public/, so its place is kept before it loads. Only for prerendered pages. */
export async function getImageSize(path: string): Promise<{ width: number; height: number }> {
  const { width, height } = await sharp(join(process.cwd(), 'public', path)).metadata();

  return { width, height };
}
