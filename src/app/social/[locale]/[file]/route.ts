import { hasLocale } from 'next-intl';
import { getContent } from '@/content/getContent';
import { routing } from '@/i18n/routing';
import { createSocialImage } from '@/modules/social-image/createSocialImage';

/** One picture per page and language, drawn in the build. */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  const featuredProjects = getContent().projects.filter((project) => project.featured);
  const names = ['home', ...featuredProjects.map(({ slug }) => slug)];

  return routing.locales.flatMap((locale) => names.map((name) => ({ locale, file: `${name}.jpg` })));
}

export async function GET(_request: Request, { params }: RouteContext<'/social/[locale]/[file]'>) {
  const { locale, file } = await params;
  const image = hasLocale(routing.locales, locale) ? await createSocialImage(file.replace(/\.jpg$/, ''), locale) : null;

  if (!image) {
    return new Response(null, { status: 404 });
  }

  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
}
