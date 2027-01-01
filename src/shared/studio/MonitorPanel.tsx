import type { ReactNode } from 'react';
import styles from '@/shared/studio/MonitorPanel.module.css';

type MonitorPanelProps = {
  /** What an animation calls it */
  name: string;
  side: 'left' | 'right';
  children: ReactNode;
};

/** What the central monitor shows at one side of the person. */
export function MonitorPanel({ name, side, children }: MonitorPanelProps) {
  return (
    <div data-panel={name} className={`${styles.panel} ${styles[side]}`}>
      {children}
    </div>
  );
}
