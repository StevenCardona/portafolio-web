import { useEffect, useRef } from 'react';

/** Starts an animation inside an element and returns how to undo it. */
export type StartMotion = (root: HTMLElement) => () => void;

function waitForPageLoad(): Promise<void> {
  return new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
    } else {
      window.addEventListener('load', () => resolve(), { once: true });
    }
  });
}

/**
 * Downloads an animation when the page has finished loading, so it never delays the first paint (KB 08 §2).
 * `loadMotion` must be the same function on every render. Returns the ref of the element to animate.
 */
export function useLazyMotion<Element extends HTMLElement>(loadMotion: () => Promise<StartMotion>) {
  const rootRef = useRef<Element>(null);

  useEffect(() => {
    let stopMotion: (() => void) | undefined;
    let isGone = false;

    async function start() {
      await waitForPageLoad();
      const startMotion = await loadMotion();

      if (rootRef.current && !isGone) {
        stopMotion = startMotion(rootRef.current);
      }
    }

    void start();

    return () => {
      isGone = true;
      stopMotion?.();
    };
  }, [loadMotion]);

  return rootRef;
}
