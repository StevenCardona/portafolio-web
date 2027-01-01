'use client';

import type { ComponentProps } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

async function loadContactMotion() {
  const { animateContact } = await import('@/modules/contact/animateContact');

  return animateContact;
}

export function ContactMotion(sectionProps: Omit<ComponentProps<'section'>, 'ref'>) {
  const sectionRef = useLazyMotion<HTMLElement>(loadContactMotion, { waitsUntilNear: true });

  return <section ref={sectionRef} {...sectionProps} />;
}
