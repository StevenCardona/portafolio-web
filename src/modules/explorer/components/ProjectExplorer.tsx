import { getTranslations } from 'next-intl/server';
import { getAllProjects } from '@/content/getAllProjects';
import { getContent } from '@/content/getContent';
import { ProjectCard } from '@/modules/explorer/components/ProjectCard';

/** Every project. FE-06 adds the filter by technology. */
export async function ProjectExplorer() {
  const t = await getTranslations('explorer');
  const { technologies } = getContent();
  const projects = await getAllProjects();

  return (
    <section id="tecnologias" className="page-gutter py-section">
      <h2 className="text-display">{t('title')}</h2>
      <p className="mt-5 text-lead text-text-muted">{t('count', { count: projects.length })}</p>
      <ul className="mt-11 grid grid-cols-[repeat(auto-fill,minmax(min(100%,330px),1fr))] gap-x-[clamp(1.25rem,2.2vw,2.25rem)] gap-y-[clamp(1.75rem,3vw,3rem)]">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} technologies={technologies} />
        ))}
      </ul>
    </section>
  );
}
