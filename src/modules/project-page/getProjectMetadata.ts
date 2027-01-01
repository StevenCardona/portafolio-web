import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { buildMetadata } from '@/shared/seo/buildMetadata';

export function getProjectMetadata(slug: string, locale: Locale): Metadata {
  const project = getContent().projects.find((candidate) => candidate.slug === slug);

  if (!project?.featured) {
    return {};
  }

  return {
    title: localize(project.name, locale),
    description: localize(project.page.solution, locale),
    ...buildMetadata({ locale, href: `/projects/${slug}` }),
  };
}
