import type { Locale } from 'next-intl';
import { getContent } from '@/content/getContent';
import { getProjectTechnologies } from '@/content/getProjectTechnologies';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import type { PageHref } from '@/i18n/getPathname';
import { getPageUrl } from '@/shared/seo/getPageUrl';
import { getSocialImagePath } from '@/shared/seo/getSocialImagePath';
import { siteUrl } from '@/shared/seo/siteUrl';

/** The project and the way to it from the home, for search engines. */
export function getProjectGraph(project: FeaturedProject, locale: Locale) {
  const { site, technologies } = getContent();
  const href: PageHref = `/projects/${project.slug}`;
  const homeUrl = getPageUrl({ href: '/', locale });
  const url = getPageUrl({ href, locale });
  const name = localize(project.name, locale);
  const projectTechnologies = getProjectTechnologies(project, technologies);

  return [
    {
      '@type': 'CreativeWork',
      name,
      description: localize(project.page.solution, locale),
      url,
      image: new URL(getSocialImagePath({ locale, href }), siteUrl).href,
      keywords: projectTechnologies.map((technology) => localize(technology.name, locale)),
      inLanguage: locale,
      author: { '@type': 'Person', name: site.name, url: homeUrl },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: homeUrl },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
  ];
}
