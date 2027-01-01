import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import { getPathname } from '@/i18n/getPathname';
import styles from '@/modules/project-page/components/ProjectPage.module.css';

type NextProjectProps = {
  project: FeaturedProject;
};

/** The one that follows in the gallery, in its own colours. */
export function NextProject({ project }: NextProjectProps) {
  const t = useTranslations('projectPage');
  const locale = useLocale();
  const { slug, name, tagline, media, theme } = project;
  const colors = { '--chapter': theme.surface, '--chapter-accent': theme.accent } as CSSProperties;

  return (
    <a
      data-next-project
      href={getPathname({ href: `/projects/${slug}`, locale })}
      className={`${styles.next} page-gutter`}
      style={colors}
    >
      <div>
        <p className="font-medium text-(--chapter-accent)">{t('nextProject')}</p>
        <p className="mt-2.5 text-display leading-none font-semibold tracking-[-0.035em] [font-stretch:118%]">
          {localize(name, locale)}
        </p>
        <p className="mt-4 text-lead leading-snug">{localize(tagline, locale)}</p>
      </div>
      <div className={styles.nextPicture}>
        <Image src={getProjectMediaPath(slug, media.cover.file)} alt="" fill sizes="(min-width: 861px) 54vw, 92vw" />
      </div>
    </a>
  );
}
