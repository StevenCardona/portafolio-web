import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';
import styles from '@/modules/project-page/components/ProjectTexts.module.css';
import { groupByArea } from '@/modules/project-page/groupByArea';

type HowItIsMadeProps = {
  flow: FeaturedProject['page']['flow'];
  technologies: Technology[];
};

/** A simple diagram and every technology by area: the same text in a monitor and in the page. */
export function HowItIsMade({ flow, technologies }: HowItIsMadeProps) {
  const t = useTranslations('technologyArea');
  const locale = useLocale();

  return (
    <div className={styles.made}>
      <ol className={styles.flow}>
        {flow.map(({ name, detail }) => (
          <li key={name.en}>
            <b>{localize(name, locale)}</b> {localize(detail, locale)}
          </li>
        ))}
      </ol>
      <dl className={styles.stack}>
        {groupByArea(technologies).map(({ area, technologies: areaTechnologies }) => (
          <div key={area}>
            <dt>{t(area)}</dt>
            <dd>{areaTechnologies.map((technology) => localize(technology.name, locale)).join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
