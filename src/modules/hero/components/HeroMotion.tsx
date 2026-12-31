'use client';

import type { ReactNode } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

type HeroMotionProps = {
  id: string;
  className: string | undefined;
  children: ReactNode;
};

async function loadHeroMotion() {
  const { animateHero } = await import('@/modules/hero/animateHero');

  return animateHero;
}

export function HeroMotion({ id, className, children }: HeroMotionProps) {
  const trackRef = useLazyMotion<HTMLDivElement>(loadHeroMotion);

  return (
    <div ref={trackRef} id={id} className={className}>
      {children}
    </div>
  );
}
