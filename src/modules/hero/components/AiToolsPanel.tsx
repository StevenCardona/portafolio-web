import { Cpu } from 'lucide-react';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import { getAiToolLogoPath } from '@/content/getAiToolLogoPath';
import { localize } from '@/content/localize';
import type { Hero } from '@/content/schemas/heroSchema';
import type { LocalizedText } from '@/content/schemas/textSchema';
import styles from '@/modules/hero/components/MonitorPanel.module.css';
import { MonitorPanel } from '@/shared/studio/MonitorPanel';

type AiToolsPanelProps = {
  title: LocalizedText;
  tools: Hero['aiTools'];
};

export function AiToolsPanel({ title, tools }: AiToolsPanelProps) {
  const locale = useLocale();

  return (
    <MonitorPanel name="ai" side="left">
      <div className={styles.aiTools}>
        <p className={styles.title}>{localize(title, locale)}</p>
        <ul>
          {tools.map(({ name, logo, use }) => (
            <li key={localize(name, 'en')}>
              {logo ? <Image src={getAiToolLogoPath(logo)} alt="" width={24} height={24} /> : <Cpu />}
              <span>
                <b>{localize(name, locale)}</b>
                {localize(use, locale)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </MonitorPanel>
  );
}
