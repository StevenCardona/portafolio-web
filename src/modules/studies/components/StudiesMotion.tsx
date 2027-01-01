'use client';

import type { ComponentProps } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

async function loadStudiesMotion() {
  const { animateStudies } = await import('@/modules/studies/animateStudies');

  return animateStudies;
}

export function StudiesMotion(sectionProps: Omit<ComponentProps<'section'>, 'ref'>) {
  const sectionRef = useLazyMotion<HTMLElement>(loadStudiesMotion, { waitsUntilNear: true });

  return <section ref={sectionRef} {...sectionProps} />;
}
