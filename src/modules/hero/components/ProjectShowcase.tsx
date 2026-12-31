import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import { localize } from '@/content/localize';
import type { Project } from '@/content/schemas/projectSchema';
import styles from '@/modules/hero/components/ProjectShowcase.module.css';

type ProjectShowcaseProps = {
  projects: Project[];
};

/** The featured projects inside the central monitor. animateHero asks for the large covers later. */
export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const t = useTranslations('projects');
  const locale = useLocale();

  return (
    <div className={styles.showcase}>
      <p className={styles.title}>{t('title')}</p>
      <ul className={styles.grid}>
        {projects.map(({ slug, name, media }) => (
          <li key={slug}>
            {media.cover && (
              <Image
                src={getProjectMediaPath(slug, media.cover.file)}
                alt={localize(name, locale)}
                fill
                sizes="128px"
                fetchPriority="low"
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
