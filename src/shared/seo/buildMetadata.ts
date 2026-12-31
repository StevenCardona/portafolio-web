import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getPathname, type PageHref } from '@/i18n/getPathname';

type PageMetadata = {
  locale: Locale;
  href: PageHref;
};

/** Canonical address of a page and its versions in the other languages. */
export function buildMetadata({ locale, href }: PageMetadata): Metadata {
  const spanishPath = getPathname({ href, locale: 'es' });
  const englishPath = getPathname({ href, locale: 'en' });

  return {
    alternates: {
      canonical: locale === 'es' ? spanishPath : englishPath,
      languages: { es: spanishPath, en: englishPath, 'x-default': spanishPath },
    },
  };
}
