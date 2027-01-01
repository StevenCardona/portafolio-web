'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

type GalleryMotionProps = {
  id: string;
  className: string | undefined;
  style: CSSProperties;
  children: ReactNode;
};

async function loadGalleryMotion() {
  const { animateGallery } = await import('@/modules/projects/animateGallery');

  return animateGallery;
}

export function GalleryMotion({ id, className, style, children }: GalleryMotionProps) {
  const trackRef = useLazyMotion<HTMLDivElement>(loadGalleryMotion);

  return (
    <div ref={trackRef} id={id} className={className} style={style}>
      {children}
    </div>
  );
}
