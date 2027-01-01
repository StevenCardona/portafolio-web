import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import styles from '@/modules/projects/components/ProjectGallery.module.css';

type ChapterIndicatorProps = {
  projects: FeaturedProject[];
};

/** Says which project is in the window and jumps to any other. animateGallery makes it work. */
export function ChapterIndicator({ projects }: ChapterIndicatorProps) {
  const t = useTranslations('projects');
  const locale = useLocale();

  return (
    <nav aria-label={t('goToProject')} className={styles.indicator}>
      {projects.map(({ slug, name }) => (
        <button key={slug} type="button" data-chapter-button>
          {localize(name, locale)}
        </button>
      ))}
    </nav>
  );
}
