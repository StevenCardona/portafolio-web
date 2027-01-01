import type { MetadataRoute } from 'next';
import { getContent } from '@/content/getContent';
import type { PageHref } from '@/i18n/getPathname';
import { routing } from '@/i18n/routing';
import { getPageUrl } from '@/shared/seo/getPageUrl';

/** Every page in both languages, each one with its other versions. */
export default function sitemap(): MetadataRoute.Sitemap {
  const featuredProjects = getContent().projects.filter((project) => project.featured);
  const pages: PageHref[] = ['/', ...featuredProjects.map(({ slug }): PageHref => `/projects/${slug}`)];

  return pages.flatMap((href) => {
    const spanishUrl = getPageUrl({ href, locale: 'es' });
    const languages = { es: spanishUrl, en: getPageUrl({ href, locale: 'en' }), 'x-default': spanishUrl };

    return routing.locales.map((locale) => ({ url: getPageUrl({ href, locale }), alternates: { languages } }));
  });
}
