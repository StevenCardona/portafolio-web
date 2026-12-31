import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Hero } from '@/content/schemas/heroSchema';
import styles from '@/modules/hero/components/CodeEditorScreen.module.css';
import { splitCodeLine } from '@/modules/hero/splitCodeLine';

type CodeEditorScreenProps = {
  editor: Hero['screens']['editor'];
};

/** Who Steven is, as a file of code. */
export function CodeEditorScreen({ editor }: CodeEditorScreenProps) {
  const locale = useLocale();
  const lines = editor.code[locale].map((line, index) => ({ number: index + 1, parts: splitCodeLine(line) }));

  return (
    <div className={styles.editor}>
      <p className={styles.tabs}>
        {editor.files.map((file) => (
          <span key={file}>{file}</span>
        ))}
      </p>
      <ol className={styles.code}>
        {lines.map(({ number, parts }) => (
          <li key={number}>
            {parts.map(({ kind, text, start }) => (
              <span key={start} className={styles[kind]}>
                {text}
              </span>
            ))}
          </li>
        ))}
      </ol>
      <p className={styles.status}>
        {editor.status.map((status) => (
          <span key={localize(status, 'en')}>{localize(status, locale)}</span>
        ))}
      </p>
    </div>
  );
}
