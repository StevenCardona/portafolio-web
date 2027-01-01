import 'server-only';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Locale } from 'next-intl';
import { ImageResponse } from 'next/og';
import sharp, { type Sharp } from 'sharp';
import { getContent } from '@/content/getContent';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import { localize } from '@/content/localize';
import { SocialImage } from '@/modules/social-image/SocialImage';
import { socialImageSize } from '@/shared/seo/socialImageSize';

/** The colours of the site, for the page that has no project */
const nightColors = { surface: '#080a0f', accent: '#f0a24b' };
const monitorColor = '#14283f';

function getPublicFile(path: string): string {
  return join(process.cwd(), 'public', path);
}

/** next/og only reads JPEG and PNG */
async function toDataUrl(picture: Sharp): Promise<string> {
  const jpeg = await picture.jpeg({ quality: 88 }).toBuffer();

  return `data:image/jpeg;base64,${jpeg.toString('base64')}`;
}

/** WhatsApp leaves out heavy previews, and next/og only writes PNG */
async function toJpeg(image: ImageResponse): Promise<Buffer> {
  const png = await image.arrayBuffer();

  return sharp(png).jpeg({ quality: 86 }).toBuffer();
}

/** The studio of the hero with its monitors on */
async function drawStudio(): Promise<string> {
  const scene = sharp(getPublicFile('/media/studio/scene-phone.avif'));
  const studio = await scene
    .composite([{ input: getPublicFile('/media/studio/person-phone.avif') }])
    .flatten({ background: monitorColor })
    .toBuffer();

  return toDataUrl(sharp(studio).resize({ ...socialImageSize, fit: 'cover', position: 'bottom' }));
}

/** The social image of the home (`home`) or of a featured project (its slug). Null when there is no such page. */
export async function createSocialImage(name: string, locale: Locale): Promise<Buffer | null> {
  const { site, projects } = getContent();
  const project = projects.find(({ slug }) => slug === name);
  const fontFile = join(process.cwd(), 'src/app/fonts/archivo-social.ttf');
  const fonts = [{ name: 'Archivo', data: await readFile(fontFile), weight: 600 as const, style: 'normal' as const }];

  if (name === 'home') {
    const homeImage = new ImageResponse(
      <SocialImage
        picture={await drawStudio()}
        isPictureBehind
        title={site.name}
        text={localize(site.role, locale)}
        signature="React · .NET · Angular · Node.js"
        colors={nightColors}
      />,
      { ...socialImageSize, fonts },
    );

    return toJpeg(homeImage);
  }

  if (!project?.featured) {
    return null;
  }

  const cover = sharp(getPublicFile(getProjectMediaPath(project.slug, project.media.cover.file)));

  const projectImage = new ImageResponse(
    <SocialImage
      picture={await toDataUrl(cover.resize({ width: 864, height: 540, fit: 'cover', position: 'left top' }))}
      isPictureBehind={false}
      title={localize(project.name, locale)}
      text={localize(project.tagline, locale)}
      signature={site.name}
      colors={project.theme}
    />,
    { ...socialImageSize, fonts },
  );

  return toJpeg(projectImage);
}
