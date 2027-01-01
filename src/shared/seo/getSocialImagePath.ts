import type { Locale } from 'next-intl';
import type { PageHref } from '@/i18n/getPathname';

type SocialImage = {
  locale: Locale;
  href: PageHref;
};

/** `/social/es/home.jpg`, `/social/en/askai.jpg`. Served by src/app/social. */
export function getSocialImagePath({ locale, href }: SocialImage): string {
  const name = href === '/' ? 'home' : href.replace('/projects/', '');

  return `/social/${locale}/${name}.jpg`;
}
