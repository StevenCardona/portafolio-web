import type { Locale } from 'next-intl';
import { routing } from '@/i18n/routing';

/** A page of the site, without its language. FE-05 adds the project pages. */
export type PageHref = '/';

type PathnameOptions = {
  href: PageHref;
  locale: Locale;
};

/**
 * Address of a page in one language: `/` in Spanish, `/en` in English.
 * next-intl has the same function, but importing it sends its Link and its formatters to the browser (14 KB).
 */
export function getPathname({ href, locale }: PathnameOptions): string {
  const isDefaultLocale = locale === routing.defaultLocale;

  if (isDefaultLocale) {
    return href;
  }

  return `/${locale}`;
}
