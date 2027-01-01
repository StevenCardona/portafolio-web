import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getPathname, type PageHref } from '@/i18n/getPathname';
import { getSocialImagePath } from '@/shared/seo/getSocialImagePath';
import { socialImageSize } from '@/shared/seo/socialImageSize';

type PageMetadata = {
  locale: Locale;
  href: PageHref;
  /** What the social image says, for who cannot see it */
  imageAlt: string;
};

/** Canonical address of a page, its versions in the other languages, and how it looks when it is shared. */
export function buildMetadata({ locale, href, imageAlt }: PageMetadata): Metadata {
  const spanishPath = getPathname({ href, locale: 'es' });
  const englishPath = getPathname({ href, locale: 'en' });
  const path = locale === 'es' ? spanishPath : englishPath;

  return {
    alternates: {
      canonical: path,
      languages: { es: spanishPath, en: englishPath, 'x-default': spanishPath },
    },
    // Next.js adds the title and the description of the page to both
    openGraph: {
      type: href === '/' ? 'website' : 'article',
      url: path,
      siteName: 'Steven Cardona',
      locale: locale === 'es' ? 'es_CO' : 'en_US',
      images: { url: getSocialImagePath({ locale, href }), ...socialImageSize, alt: imageAlt },
    },
    twitter: { card: 'summary_large_image' },
  };
}
