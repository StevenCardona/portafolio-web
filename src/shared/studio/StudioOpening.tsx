import type { ReactNode } from 'react';
import styles from '@/shared/studio/StudioOpening.module.css';

type OpeningFact = {
  title: string;
  content: ReactNode;
  /** Takes more room than the others, for example a list of badges */
  isWide?: boolean;
  /** Left out on phones, where the first view has less room */
  isDesktopOnly?: boolean;
};

type StudioOpeningProps = {
  /** Name of the section for assistive technologies */
  label: string;
  studio: ReactNode;
  title: string;
  role: string;
  phrase?: string;
  actions: ReactNode;
  facts: OpeningFact[];
  /** Texts that go with the scene */
  children?: ReactNode;
};

/**
 * First section of a page: the studio, with a title, actions and facts over it. Inside an element with
 * `styles.track`, it stays in the window while the camera moves (createCameraTimeline).
 */
export function StudioOpening({ label, studio, title, role, phrase, actions, facts, children }: StudioOpeningProps) {
  return (
    <section aria-label={label} className={styles.opening}>
      <div className={styles.scene}>
        {studio}
        <div data-opening-shade className={styles.shade} />
        <div data-opening-intro className={`${styles.intro} page-gutter`}>
          <div>
            <h1 className={styles.name}>
              <span>{title}</span>
            </h1>
            <p className={styles.role}>{role}</p>
            {phrase && <p className={styles.phrase}>{phrase}</p>}
          </div>
          <div className={styles.introBottom}>
            <div className={styles.actions}>{actions}</div>
            <dl className={styles.facts}>
              {facts.map(({ title: factTitle, content, isWide = false, isDesktopOnly = false }) => (
                <div key={factTitle} data-wide={isWide} data-desktop-only={isDesktopOnly}>
                  <dt>{factTitle}</dt>
                  <dd>{content}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
