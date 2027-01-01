'use client';

import type { ComponentProps } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

async function loadCareerMotion() {
  const { animateCareer } = await import('@/modules/career/animateCareer');

  return animateCareer;
}

export function CareerMotion(sectionProps: Omit<ComponentProps<'section'>, 'ref'>) {
  const sectionRef = useLazyMotion<HTMLElement>(loadCareerMotion, { waitsUntilNear: true });

  return <section ref={sectionRef} {...sectionProps} />;
}
