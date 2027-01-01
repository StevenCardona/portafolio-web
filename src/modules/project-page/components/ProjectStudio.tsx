import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';
import { AboutProject } from '@/modules/project-page/components/AboutProject';
import { HowItIsMade } from '@/modules/project-page/components/HowItIsMade';
import { ProductShowcase } from '@/modules/project-page/components/ProductShowcase';
import pageStyles from '@/modules/project-page/components/ProjectPage.module.css';
import styles from '@/modules/project-page/components/ProjectStudio.module.css';
import { ProjectActions } from '@/shared/components/ProjectActions';
import { TechnologyBadges } from '@/shared/components/TechnologyBadges';
import { MonitorPanel } from '@/shared/studio/MonitorPanel';
import { Studio } from '@/shared/studio/Studio';
import { StudioOpening } from '@/shared/studio/StudioOpening';
import openingStyles from '@/shared/studio/StudioOpening.module.css';

type ProjectStudioProps = {
  project: FeaturedProject;
  technologies: Technology[];
};

const visibleTechnologies = 5;

/** The opening of the page: the studio of the home, with every monitor about this project. */
export function ProjectStudio({ project, technologies }: ProjectStudioProps) {
  const t = useTranslations();
  const locale = useLocale();
  const name = localize(project.name, locale);
  const tagline = localize(project.tagline, locale);
  const status = t(`project.status.${project.status}`);
  const kind = project.kind ? localize(project.kind, locale) : t(`project.group.${project.group}`);

  const howItIsMade = (
    <>
      <h2>{t('projectPage.howItIsMade')}</h2>
      <HowItIsMade flow={project.page.flow} technologies={technologies} />
    </>
  );

  return (
    <div data-project-track className={`${openingStyles.track} ${pageStyles.track} ${styles.monitors}`}>
      <StudioOpening
        label={name}
        title={name}
        role={tagline}
        actions={<ProjectActions project={project} look="buttons" isOwnPage />}
        facts={[
          { title: t('projectPage.audience'), content: localize(project.page.audience, locale) },
          { title: status, content: kind },
          {
            title: t('projectPage.technologies'),
            content: <TechnologyBadges technologies={technologies} limit={visibleTechnologies} />,
            isWide: true,
          },
        ]}
        studio={
          <Studio
            leftScreen={
              <div className={styles.screen}>
                <div data-pane="about" className={styles.pane}>
                  <h2>{t('projectPage.about')}</h2>
                  <AboutProject page={project.page} />
                </div>
                <div data-pane="inside" className={`${styles.pane} ${styles.hiddenPane}`}>
                  {howItIsMade}
                </div>
              </div>
            }
            rightScreen={
              <div className={styles.screen}>
                <div data-pane="wide" className={`${styles.pane} ${styles.widePane}`}>
                  {howItIsMade}
                </div>
              </div>
            }
            mainScreen={
              <>
                <MonitorPanel name="project" side="left">
                  <div className={styles.panel}>
                    <p>{name}</p>
                    <p>{tagline}</p>
                  </div>
                </MonitorPanel>
                <MonitorPanel name="status" side="right">
                  <div className={styles.panel}>
                    <p>{status}</p>
                    <p>{kind}</p>
                  </div>
                </MonitorPanel>
              </>
            }
            showcase={<ProductShowcase slug={project.slug} media={project.media} />}
          />
        }
      />
    </div>
  );
}
