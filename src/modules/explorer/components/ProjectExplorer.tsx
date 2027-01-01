import { getLocale, getTranslations } from 'next-intl/server';
import { getAllProjects } from '@/content/getAllProjects';
import { getContent } from '@/content/getContent';
import { getProjectTechnologies } from '@/content/getProjectTechnologies';
import { localize } from '@/content/localize';
import { technologyAreas } from '@/content/schemas/technologySchema';
import { ExplorerFilter } from '@/modules/explorer/components/ExplorerFilter';
import { ProjectCard } from '@/modules/explorer/components/ProjectCard';
import { countByTechnology } from '@/modules/explorer/countByTechnology';

/** Cards shown at first: six rows of three on desktop */
const limit = 18;

/** Every project, and a filter: each one appears under all the technologies it uses (KB 05 §2). */
export async function ProjectExplorer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const { technologies } = getContent();
  const projects = await getAllProjects();
  const total = projects.length;
  const counts = countByTechnology(projects, technologies);

  const areas = technologyAreas.map((area) => ({
    label: t(`technologyArea.${area}`),
    options: counts
      .filter(({ technology }) => technology.area === area)
      .map(({ technology, count }) => {
        const name = localize(technology.name, locale);

        return { id: technology.id, name, count, result: t('explorer.countWith', { count, technology: name }) };
      }),
  }));
  const cards = projects.map((project) => ({
    slug: project.slug,
    stack: project.stack,
    content: <ProjectCard project={project} technologies={getProjectTechnologies(project, technologies)} />,
  }));

  return (
    <section id="tecnologias" data-tone="night-soft" className="page-gutter py-section">
      <ExplorerFilter
        cards={cards}
        areas={areas}
        limit={limit}
        labels={{
          filter: t('explorer.filter'),
          all: t('explorer.all'),
          someResults: t('explorer.countSome', { shown: limit, count: total }),
          allResults: t('explorer.count', { count: total }),
          showAll: t('explorer.showAll', { count: total }),
        }}
      >
        <h2 className="text-display">{t('explorer.title')}</h2>
        <p className="mt-5 mb-11 max-w-[46ch] text-lead text-text-muted">{t('explorer.text')}</p>
      </ExplorerFilter>
    </section>
  );
}
