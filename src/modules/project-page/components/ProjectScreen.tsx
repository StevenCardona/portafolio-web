import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { getAllProjects } from '@/content/getAllProjects';
import { getContent } from '@/content/getContent';
import { getProjectTechnologies } from '@/content/getProjectTechnologies';
import { NextProject } from '@/modules/project-page/components/NextProject';
import { ProjectDetails } from '@/modules/project-page/components/ProjectDetails';
import { ProjectMotion } from '@/modules/project-page/components/ProjectMotion';
import styles from '@/modules/project-page/components/ProjectPage.module.css';
import { ProjectStudio } from '@/modules/project-page/components/ProjectStudio';
import { ProjectSummary } from '@/modules/project-page/components/ProjectSummary';
import { getProjectGraph } from '@/modules/project-page/getProjectGraph';
import { PageShell } from '@/shared/layout/PageShell';
import { Scenery } from '@/shared/scenery/Scenery';
import { JsonLd } from '@/shared/seo/JsonLd';

type ProjectScreenProps = {
  slug: string;
};

/** One template for every featured project, filled from its project.json (KB 05 §3). */
export async function ProjectScreen({ slug }: ProjectScreenProps) {
  const projects = await getAllProjects();
  const featuredProjects = projects.filter((project) => project.featured);
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  const project = featuredProjects[index];
  const nextProject = featuredProjects[(index + 1) % featuredProjects.length];

  if (!project || !nextProject) {
    notFound();
  }

  const locale = await getLocale();
  const technologies = getProjectTechnologies(project, getContent().technologies);
  const colors = { '--chapter': project.theme.surface, '--chapter-accent': project.theme.accent } as CSSProperties;

  return (
    <PageShell href={`/projects/${slug}`}>
      <JsonLd graph={getProjectGraph(project, locale)} />
      <Scenery scenes={['city']} />
      <ProjectMotion className={styles.page} style={colors}>
        <ProjectStudio project={project} technologies={technologies} />
        <ProjectSummary project={project} technologies={technologies} />
        <ProjectDetails project={project} />
        <NextProject project={nextProject} />
      </ProjectMotion>
    </PageShell>
  );
}
