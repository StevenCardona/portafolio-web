import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { locale as getRootLocale } from 'next/root-params';
import { routing } from '@/i18n/routing';

export default getRequestConfig(async () => {
  const requestedLocale = await getRootLocale();
  const locale = hasLocale(routing.locales, requestedLocale) ? requestedLocale : routing.defaultLocale;
  const { default: messages } = await import(`../../messages/${locale}.json`);

  return { locale, messages };
});
