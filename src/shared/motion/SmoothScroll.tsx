'use client';

import type { ReactNode } from 'react';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

type SmoothScrollProps = {
  className: string;
  children: ReactNode;
};

async function loadSmoothScroll() {
  const { startSmoothScroll } = await import('@/shared/motion/startSmoothScroll');

  return startSmoothScroll;
}

/** Wraps a whole page. */
export function SmoothScroll({ className, children }: SmoothScrollProps) {
  const pageRef = useLazyMotion<HTMLDivElement>(loadSmoothScroll);

  return (
    <div ref={pageRef} className={className}>
      {children}
    </div>
  );
}
