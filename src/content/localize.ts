import type { Locale } from 'next-intl';
import type { Name } from '@/content/schemas/textSchema';

/** The text in one language. A plain string is the same in both. */
export function localize(text: Name, locale: Locale): string {
  return typeof text === 'string' ? text : text[locale];
}
