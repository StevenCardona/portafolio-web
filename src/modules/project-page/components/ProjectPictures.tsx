import { getLocale, getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { getImageSize } from '@/content/getImageSize';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import styles from '@/modules/project-page/components/ProjectDetails.module.css';

type ProjectPicturesProps = {
  project: FeaturedProject;
};

const sizes = {
  laptop: '(min-width: 861px) 66vw, 92vw',
  phone: '(min-width: 861px) 290px, 72vw',
};

/** The captures of the project. Without any, its cover. */
export async function ProjectPictures({ project }: ProjectPicturesProps) {
  const t = await getTranslations('projectPage');
  const locale = await getLocale();
  const { cover, screenshots } = project.media;
  const coverPicture = { file: cover.file, caption: cover.alt, device: 'laptop' as const };
  const pictures = await Promise.all(
    (screenshots.length > 0 ? screenshots : [coverPicture]).map(async ({ file, caption, device }) => {
      const src = getProjectMediaPath(project.slug, file);
      const size = await getImageSize(src);

      return { src, size, device, caption: localize(caption, locale) };
    }),
  );

  return (
    <>
      {cover.isDesign && <p className={styles.note}>{t('designNote')}</p>}
      <div className={styles.pictures}>
        {pictures.map(({ src, size, device, caption }) => (
          <figure key={src} data-device={device} data-reveal>
            <Image src={src} alt={caption} {...size} sizes={sizes[device]} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
