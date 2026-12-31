import { MonitorPlay } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { CvMenu } from '@/modules/hero/components/CvMenu';
import styles from '@/modules/hero/components/Hero.module.css';

/** Name, role and the two actions, with the facts on the right. */
export function HeroIntro() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const { documents, site } = getContent();
  const cvLinks = documents.cvs.map(({ language, file }) => ({
    language,
    label: t(`cvLanguage.${language}`),
    href: `/documents/${file}`,
  }));

  return (
    <div data-hero-intro className={`${styles.intro} page-gutter`}>
      <div>
        <h1 className={styles.name}>
          <span>{site.name}</span>
        </h1>
        <p className={styles.role}>{localize(site.role, locale)}</p>
        <p className={styles.phrase}>{localize(site.phrase, locale)}</p>
      </div>
      <div className={styles.introBottom}>
        <div className={styles.actions}>
          <a href="#proyectos" className="button">
            <MonitorPlay aria-hidden />
            {t('viewProjects')}
          </a>
          <CvMenu label={t('downloadCv')} links={cvLinks} />
        </div>
        <dl className={styles.facts}>
          {site.facts.map((fact) => (
            <div key={fact.title.en}>
              <dt>{localize(fact.title, locale)}</dt>
              <dd>{localize(fact.text, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
