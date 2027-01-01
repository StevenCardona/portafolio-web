import { getPathname, type PageHref } from '@/i18n/getPathname';
import type { Locale } from 'next-intl';
import { siteUrl } from '@/shared/seo/siteUrl';

type PageUrl = {
  href: PageHref;
  locale: Locale;
};

/** Complete address of a page, with the domain. */
export function getPageUrl({ href, locale }: PageUrl): string {
  return new URL(getPathname({ href, locale }), siteUrl).href;
}
