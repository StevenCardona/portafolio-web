'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

type ProjectMotionProps = {
  className: string | undefined;
  style: CSSProperties;
  children: ReactNode;
};

async function loadProjectMotion() {
  const { animateProjectPage } = await import('@/modules/project-page/animateProjectPage');

  return animateProjectPage;
}

export function ProjectMotion({ className, style, children }: ProjectMotionProps) {
  const pageRef = useLazyMotion<HTMLDivElement>(loadProjectMotion);

  return (
    <div ref={pageRef} className={className} style={style}>
      {children}
    </div>
  );
}
