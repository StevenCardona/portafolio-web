import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';
import { AboutProject } from '@/modules/project-page/components/AboutProject';
import { HowItIsMade } from '@/modules/project-page/components/HowItIsMade';
import styles from '@/modules/project-page/components/ProjectPage.module.css';

type ProjectSummaryProps = {
  project: FeaturedProject;
  technologies: Technology[];
};

/** The texts of the monitors, for assistive technologies and for everybody when nothing moves. */
export function ProjectSummary({ project, technologies }: ProjectSummaryProps) {
  const t = useTranslations('projectPage');
  const locale = useLocale();

  return (
    <section
      data-project-summary
      aria-label={t('summaryLabel', { name: localize(project.name, locale) })}
      className={`${styles.summary} page-gutter`}
    >
      <div>
        <h2>{t('about')}</h2>
        <AboutProject page={project.page} />
      </div>
      <div>
        <h2>{t('howItIsMade')}</h2>
        <HowItIsMade flow={project.page.flow} technologies={technologies} />
      </div>
    </section>
  );
}
