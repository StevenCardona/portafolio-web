import type { CSSProperties, ReactNode } from 'react';
import { getCornerTransform } from '@/shared/studio/getCornerTransform';
import styles from '@/shared/studio/Studio.module.css';
import { sideMonitorCorners } from '@/shared/studio/studioScene';

/** Size in which each side screen is laid out before it is fitted to its monitor */
const leftScreen = { width: 300, height: 500 };
const rightScreen = { desktop: { width: 800, height: 483 }, phone: { width: 480, height: 290 } };

const { left: leftCorners, right: rightCorners } = sideMonitorCorners;
const leftFit: CSSProperties = { ...leftScreen, transform: getCornerTransform(leftScreen, leftCorners) };
const rightFit = {
  '--fit': getCornerTransform(rightScreen.desktop, rightCorners),
  '--fit-phone': getCornerTransform(rightScreen.phone, rightCorners),
} as CSSProperties;

type StudioProps = {
  leftScreen: ReactNode;
  rightScreen: ReactNode;
  /** Panels at both sides of the person, in the central monitor */
  mainScreen: ReactNode;
  /** What fills the window when the camera enters the central monitor */
  showcase: ReactNode;
};

/**
 * The night studio: one picture in two layers, with real HTML in its monitors. It is a picture for assistive
 * technologies: whoever uses it writes the same content as text. Drawn only with CSS until a camera moves it.
 */
export function Studio({ leftScreen: left, rightScreen: right, mainScreen, showcase }: StudioProps) {
  return (
    <div data-studio-view aria-hidden className={styles.view}>
      <div data-studio-stage className={styles.stage}>
        <div data-screen="left" className={`${styles.screen} ${styles.sideScreen}`} style={leftFit}>
          {left}
        </div>
        <div
          data-screen="right"
          className={`${styles.screen} ${styles.sideScreen} ${styles.rightScreen}`}
          style={rightFit}
        >
          {right}
        </div>
        <div data-screen="main" className={`${styles.screen} ${styles.mainScreen}`}>
          {mainScreen}
        </div>
        <div data-showcase className={styles.showcase}>
          {showcase}
        </div>
        <picture>
          <source media="(max-width: 860px)" srcSet="/media/studio/scene-phone.avif" />
          <img src="/media/studio/scene.avif" alt="" fetchPriority="high" className={styles.layer} />
        </picture>
        <picture>
          <source media="(max-width: 860px)" srcSet="/media/studio/person-phone.avif" />
          <img
            data-studio-person
            src="/media/studio/person.avif"
            alt=""
            fetchPriority="high"
            className={`${styles.layer} ${styles.person}`}
          />
        </picture>
      </div>
    </div>
  );
}
