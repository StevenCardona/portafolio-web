import type { Locale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Site } from '@/content/schemas/siteSchema';

/** Opens the chat with Steven, with the first message already written. */
export function getWhatsappUrl(site: Site, locale: Locale): string {
  const { number, message } = site.contact.whatsapp;
  const text = encodeURIComponent(localize(message, locale));

  return `https://wa.me/${number}?text=${text}`;
}
