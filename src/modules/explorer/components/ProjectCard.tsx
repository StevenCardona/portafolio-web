import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import { localize } from '@/content/localize';
import type { Project } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';
import { ProjectActions } from '@/shared/components/ProjectActions';
import { TechnologyBadges } from '@/shared/components/TechnologyBadges';

type ProjectCardProps = {
  project: Project;
  technologies: Technology[];
};

const visibleTechnologies = 6;

export function ProjectCard({ project, technologies }: ProjectCardProps) {
  const t = useTranslations('project');
  const locale = useLocale();
  const name = localize(project.name, locale);
  const kind = project.kind ? localize(project.kind, locale) : t(`group.${project.group}`);
  const summary = project.featured ? project.page.solution : project.summary;
  const projectTechnologies = project.stack.flatMap((id) => technologies.filter((technology) => technology.id === id));
  const { cover } = project.media;

  return (
    <li className="group flex min-w-0 flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-base bg-surface-raised">
        {cover ? (
          <Image
            src={getProjectMediaPath(project.slug, cover.file)}
            alt={localize(cover.alt, locale)}
            fill
            sizes="(min-width: 861px) 33vw, 100vw"
            className="object-cover object-left-top transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.035]"
          />
        ) : (
          <span
            aria-hidden
            className="flex h-full items-end p-6 text-[clamp(1.8rem,2.6vw,2.6rem)] leading-none font-semibold tracking-[-0.03em] text-text-muted [font-stretch:116%]"
          >
            {name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[1.375rem] tracking-[-0.015em]">{name}</h3>
          <p className="text-small text-text-muted">{kind}</p>
        </div>
        <p className="leading-normal">{localize(summary, locale)}</p>
        <TechnologyBadges technologies={projectTechnologies} limit={visibleTechnologies} />
        <div className="mt-auto">
          <ProjectActions project={project} look="links" />
        </div>
      </div>
    </li>
  );
}
