import { useEffect, useRef } from 'react';

/** Starts an animation inside an element and returns how to undo it. */
export type StartMotion = (root: HTMLElement) => () => void;

type LazyMotionOptions = {
  /** For the sections below the first view: waits until the visitor is one window away from them */
  waitsUntilNear?: boolean;
};

function waitForPageLoad(): Promise<void> {
  return new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
    } else {
      window.addEventListener('load', () => resolve(), { once: true });
    }
  });
}

/** Each animation is prepared in its own task, in order, so the page can answer the visitor between them. */
function waitForNextTask(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

function waitUntilNear(element: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          resolve();
        }
      },
      { rootMargin: '100% 0px' },
    );

    observer.observe(element);
  });
}

/**
 * Downloads an animation when the page has finished loading, so it never delays the first paint (KB 08 §2).
 * `loadMotion` must be the same function on every render. Returns the ref of the element to animate.
 */
export function useLazyMotion<Element extends HTMLElement>(
  loadMotion: () => Promise<StartMotion>,
  { waitsUntilNear = false }: LazyMotionOptions = {},
) {
  const rootRef = useRef<Element>(null);

  useEffect(() => {
    let stopMotion: (() => void) | undefined;
    let isGone = false;

    async function start() {
      await waitForPageLoad();

      if (waitsUntilNear && rootRef.current) {
        await waitUntilNear(rootRef.current);
      }

      const startMotion = await loadMotion();
      await waitForNextTask();

      if (rootRef.current && !isGone) {
        stopMotion = startMotion(rootRef.current);
      }
    }

    void start();

    return () => {
      isGone = true;
      stopMotion?.();
    };
  }, [loadMotion, waitsUntilNear]);

  return rootRef;
}
