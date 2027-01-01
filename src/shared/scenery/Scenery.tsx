'use client';

import Image from 'next/image';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';
import styles from '@/shared/scenery/Scenery.module.css';

/** The pictures of the background. `city` and `lights` are the same view, seen from the other side. */
const pictures = {
  city: '/media/scenery/city.avif',
  lights: '/media/scenery/city.avif',
  coast: '/media/scenery/coast.avif',
};

type SceneryProps = {
  scenes: (keyof typeof pictures)[];
};

async function loadSceneryMotion() {
  const { animateScenery } = await import('@/shared/scenery/animateScenery');

  return animateScenery;
}

/**
 * One background behind the whole page (D-39). A section names its picture in `data-scene` and its colour in
 * `data-tone`, and the background changes to them while the section passes.
 */
export function Scenery({ scenes }: SceneryProps) {
  const sceneryRef = useLazyMotion<HTMLDivElement>(loadSceneryMotion);

  return (
    <div ref={sceneryRef} aria-hidden data-scenery className={styles.scenery}>
      {scenes.map((scene) => (
        <div key={scene} data-layer={scene} className={styles.layer}>
          <Image src={pictures[scene]} alt="" fill sizes="100vw" />
        </div>
      ))}
    </div>
  );
}
