import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import styles from '@/modules/project-page/components/ProjectTexts.module.css';

type AboutProjectProps = {
  page: FeaturedProject['page'];
};

/** What the project is: the same text in a monitor and in the page. */
export function AboutProject({ page }: AboutProjectProps) {
  const t = useTranslations('projectPage');
  const locale = useLocale();

  return (
    <div className={styles.about}>
      <h3>{t('problem')}</h3>
      <p>{localize(page.problem, locale)}</p>
      <h3>{t('solution')}</h3>
      <p>{localize(page.solution, locale)}</p>
      <h3>{t('features')}</h3>
      <ul>
        {page.features.map((feature) => (
          <li key={feature.en}>{localize(feature, locale)}</li>
        ))}
      </ul>
      <h3>{t('audience')}</h3>
      <p>{localize(page.audience, locale)}.</p>
      <h3>{t('goal')}</h3>
      <p>{localize(page.goal, locale)}</p>
    </div>
  );
}
