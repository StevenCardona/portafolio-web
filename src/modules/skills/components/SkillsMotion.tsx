'use client';

import type { ComponentProps } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

async function loadSkillsMotion() {
  const { animateSkills } = await import('@/modules/skills/animateSkills');

  return animateSkills;
}

export function SkillsMotion(sectionProps: Omit<ComponentProps<'section'>, 'ref'>) {
  const sectionRef = useLazyMotion<HTMLElement>(loadSkillsMotion, { waitsUntilNear: true });

  return <section ref={sectionRef} {...sectionProps} />;
}
