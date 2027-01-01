import { getTranslations } from 'next-intl/server';
import type { CSSProperties } from 'react';
import { getAllProjects } from '@/content/getAllProjects';
import { getContent } from '@/content/getContent';
import { ChapterIndicator } from '@/modules/projects/components/ChapterIndicator';
import { GalleryMotion } from '@/modules/projects/components/GalleryMotion';
import { ProjectChapter } from '@/modules/projects/components/ProjectChapter';
import styles from '@/modules/projects/components/ProjectGallery.module.css';

/** The featured projects, one per window: they pass sideways on desktop and are stacked on phones (KB 06 §2.2). */
export async function ProjectGallery() {
  const t = await getTranslations('projects');
  const { technologies } = getContent();
  const projects = await getAllProjects();
  const featuredProjects = projects.filter((project) => project.featured);
  const trackStyle = { '--chapters': featuredProjects.length } as CSSProperties;

  return (
    <GalleryMotion id="proyectos" className={styles.track} style={trackStyle}>
      <section aria-label={t('featured')} data-gallery className={styles.gallery}>
        <h2 className="sr-only">{t('featured')}</h2>
        <ol data-gallery-list className={styles.list}>
          {featuredProjects.map((project) => (
            <ProjectChapter key={project.slug} project={project} technologies={technologies} />
          ))}
        </ol>
        <ChapterIndicator projects={featuredProjects} />
      </section>
    </GalleryMotion>
  );
}
