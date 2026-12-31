import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Hero } from '@/content/schemas/heroSchema';
import styles from '@/modules/hero/components/MonitorPanel.module.css';

type ChecksPanelProps = {
  checks: Hero['screens']['checks'];
};

export function ChecksPanel({ checks }: ChecksPanelProps) {
  const locale = useLocale();

  return (
    <div data-panel="checks" className={`${styles.panel} ${styles.checks}`}>
      <p className={styles.title}>{localize(checks.title, locale)}</p>
      <ul>
        {checks.steps.map(({ name, result }) => (
          <li key={name.en}>
            {localize(name, locale)} <span>{localize(result, locale)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
