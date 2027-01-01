import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { ProjectScreen } from '@/modules/project-page/components/ProjectScreen';
import { getProjectMetadata } from '@/modules/project-page/getProjectMetadata';

/** Generated in the build, even though GitHub is asked without a cache. An unknown project is a 404. */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  const featuredProjects = getContent().projects.filter((project) => project.featured);

  return featuredProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();

  return getProjectMetadata(slug, locale);
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/projects/[slug]'>) {
  const { slug } = await params;

  return <ProjectScreen slug={slug} />;
}
