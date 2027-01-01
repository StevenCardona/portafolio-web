import type { Locale } from 'next-intl';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { getPageUrl } from '@/shared/seo/getPageUrl';

/** Who Steven is, for search engines. */
export function getHomeGraph(locale: Locale) {
  const { site, timeline } = getContent();
  const url = getPageUrl({ href: '/', locale });
  const currentCompanies = timeline.career.filter(({ roles }) => roles.some(({ end }) => end === null));

  return [
    {
      '@type': 'Person',
      '@id': `${getPageUrl({ href: '/', locale: 'es' })}#steven`,
      name: site.name,
      jobTitle: localize(site.role, locale),
      description: localize(site.phrase, locale),
      url,
      sameAs: [site.contact.github, site.contact.linkedin],
      worksFor: currentCompanies.map(({ organization }) => ({ '@type': 'Organization', name: organization })),
      alumniOf: timeline.education.map(({ organization }) => ({
        '@type': 'EducationalOrganization',
        name: organization,
      })),
    },
    { '@type': 'WebSite', name: site.name, url, inLanguage: locale },
  ];
}
