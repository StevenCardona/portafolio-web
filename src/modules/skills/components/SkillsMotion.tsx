'use client';

import type { ReactNode } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

type SkillsMotionProps = {
  id: string;
  className: string;
  children: ReactNode;
};

async function loadSkillsMotion() {
  const { animateSkills } = await import('@/modules/skills/animateSkills');

  return animateSkills;
}

export function SkillsMotion({ id, className, children }: SkillsMotionProps) {
  const sectionRef = useLazyMotion<HTMLElement>(loadSkillsMotion, { waitsUntilNear: true });

  return (
    <section ref={sectionRef} id={id} className={className}>
      {children}
    </section>
  );
}
