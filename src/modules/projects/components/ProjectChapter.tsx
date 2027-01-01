import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';
import styles from '@/modules/projects/components/ProjectGallery.module.css';
import { ProjectActions } from '@/shared/components/ProjectActions';
import { TechnologyBadges } from '@/shared/components/TechnologyBadges';

type ProjectChapterProps = {
  project: FeaturedProject;
  technologies: Technology[];
};

const visibleTechnologies = 13;

/** What the project is, the problem it solves and for whom, next to its capture. */
export function ProjectChapter({ project, technologies }: ProjectChapterProps) {
  const t = useTranslations('project');
  const locale = useLocale();
  const { slug, status, tagline, page, media, theme } = project;
  const name = localize(project.name, locale);
  const kind = project.kind ? localize(project.kind, locale) : t(`group.${project.group}`);
  const projectTechnologies = project.stack.flatMap((id) => technologies.filter((technology) => technology.id === id));
  const colors = { '--chapter': theme.surface, '--chapter-accent': theme.accent } as CSSProperties;

  return (
    <li id={slug} data-chapter className={styles.chapter} style={colors}>
      <div className={styles.copy}>
        <p className={styles.meta}>{t('kindAndStatus', { kind, status: t(`status.${status}`) })}</p>
        <h3 data-chapter-name className={styles.name}>
          {name}
        </h3>
        <p className={styles.tagline}>{localize(tagline, locale)}</p>
        <p className={styles.text}>{localize(page.problem, locale)}</p>
        <p className={styles.text}>{localize(page.solution, locale)}</p>
        <p className={styles.text}>
          <b>{t('audience')}</b> {localize(page.audience, locale)}.
        </p>
        <div className={styles.badges}>
          <TechnologyBadges technologies={projectTechnologies} limit={visibleTechnologies} />
        </div>
        <ProjectActions project={project} look="buttons" />
      </div>
      <div data-chapter-media className={styles.media}>
        <div data-chapter-screen className={styles.screen}>
          <Image
            src={getProjectMediaPath(slug, media.cover.file)}
            alt={localize(media.cover.alt, locale)}
            fill
            sizes="(min-width: 861px) 62vw, 100vw"
          />
        </div>
        {media.phoneCover && (
          <div data-chapter-phone className={styles.phone}>
            <Image
              src={getProjectMediaPath(slug, media.phoneCover)}
              alt={t('onPhone', { name })}
              fill
              sizes="(min-width: 861px) 20vw, 28vw"
            />
          </div>
        )}
        {media.cover.isDesign && <p className={styles.note}>{t('isDesign')}</p>}
      </div>
    </li>
  );
}
