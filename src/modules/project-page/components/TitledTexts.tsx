import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { LocalizedText } from '@/content/schemas/textSchema';
import styles from '@/modules/project-page/components/ProjectDetails.module.css';

type TitledTextsProps = {
  texts: { title: LocalizedText; text: LocalizedText }[];
  /** They are steps: numbered */
  isOrdered?: boolean;
};

export function TitledTexts({ texts, isOrdered = false }: TitledTextsProps) {
  const locale = useLocale();
  const List = isOrdered ? 'ol' : 'ul';

  return (
    <List className={`${styles.texts} ${isOrdered ? styles.steps : styles.points}`}>
      {texts.map(({ title, text }) => (
        <li key={title.en} data-reveal>
          <h3>{localize(title, locale)}</h3>
          <p>{localize(text, locale)}</p>
        </li>
      ))}
    </List>
  );
}
