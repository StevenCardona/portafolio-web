import Image from 'next/image';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import styles from '@/modules/project-page/components/ProductShowcase.module.css';

type ProductShowcaseProps = {
  slug: string;
  media: FeaturedProject['media'];
};

/** Size in the first view, where the monitor is far away. createCameraTimeline asks for the large ones later. */
const firstSizes = '(min-width: 861px) 288px, 128px';

/** The product filling the window when the camera enters the central monitor, and its version for phones. */
export function ProductShowcase({ slug, media }: ProductShowcaseProps) {
  const { cover, phoneCover } = media;

  return (
    <div className={styles.showcase}>
      <div data-has-phone={Boolean(phoneCover)} className={styles.web}>
        <Image src={getProjectMediaPath(slug, cover.file)} alt="" fill sizes={firstSizes} />
      </div>
      {phoneCover && (
        <div className={styles.phone}>
          <Image src={getProjectMediaPath(slug, phoneCover)} alt="" fill sizes={firstSizes} />
        </div>
      )}
    </div>
  );
}
