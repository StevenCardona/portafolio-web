import type { Locale } from 'next-intl';
import { routing } from '@/i18n/routing';

/** A page of the site, without its language. */
export type PageHref = '/' | `/projects/${string}`;

type PathnameOptions = {
  href: PageHref;
  locale: Locale;
};

/**
 * Address of a page in one language: `/` and `/proyectos/askai` in Spanish, `/en` and `/en/projects/askai` in English.
 * next-intl has the same function, but importing it sends its Link and its formatters to the browser (14 KB).
 */
export function getPathname({ href, locale }: PathnameOptions): string {
  const isDefaultLocale = locale === routing.defaultLocale;

  if (isDefaultLocale) {
    return href.replace(/^\/projects\//, '/proyectos/');
  }

  return href === '/' ? `/${locale}` : `/${locale}${href}`;
}
