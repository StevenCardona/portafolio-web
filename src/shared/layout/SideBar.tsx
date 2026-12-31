import { Mail, Monitor, User } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { getPathname, type PageHref } from '@/i18n/getPathname';
import { BrandIcon } from '@/shared/layout/BrandIcon';
import { contactLinks } from '@/shared/layout/contactLinks';
import { LanguageSwitch } from '@/shared/layout/LanguageSwitch';
import { SideBarLink } from '@/shared/layout/SideBarLink';

const flags = { es: '/flags/co.svg', en: '/flags/us.svg' };

/** Line that separates the groups of the bar on desktop */
const groupStart =
  'desktop:mt-3 desktop:before:mx-auto desktop:before:mb-1 desktop:before:block desktop:before:w-5 desktop:before:border-t desktop:before:border-border-strong';

type SideBarProps = {
  href: PageHref;
};

/** The only menu of the site: on the right on desktop, at the bottom on phones (D-35). */
export function SideBar({ href }: SideBarProps) {
  const t = useTranslations();
  const locale = useLocale();
  const otherLocale = locale === 'es' ? 'en' : 'es';
  const homePath = getPathname({ href: '/', locale });
  const whatsappMessage = encodeURIComponent(t('contact.whatsappMessage'));
  const whatsappHref = `${contactLinks.whatsapp}?text=${whatsappMessage}`;

  return (
    <nav
      aria-label={t('nav.label')}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-night/97 desktop:inset-x-auto desktop:top-1/2 desktop:right-[clamp(0.5rem,1vw,1.1rem)] desktop:bottom-auto desktop:-translate-y-1/2 desktop:rounded-full desktop:border-0 desktop:bg-night/82 desktop:p-1"
    >
      <ul className="grid grid-cols-7 desktop:grid-cols-1 desktop:gap-1">
        <li>
          <SideBarLink href={`${homePath}#proyectos`} icon={<Monitor aria-hidden />} label={t('nav.projects')} />
        </li>
        <li>
          <SideBarLink href={`${homePath}#contacto`} icon={<User aria-hidden />} label={t('nav.contact')} />
        </li>
        <li className={groupStart}>
          <SideBarLink href={contactLinks.github} icon={<BrandIcon brand="github" />} label="GitHub" isExternal />
        </li>
        <li>
          <SideBarLink href={contactLinks.linkedin} icon={<BrandIcon brand="linkedin" />} label="LinkedIn" isExternal />
        </li>
        <li>
          <SideBarLink href={whatsappHref} icon={<BrandIcon brand="whatsapp" />} label="WhatsApp" isExternal />
        </li>
        <li>
          <SideBarLink href={contactLinks.email} icon={<Mail aria-hidden />} label={t('nav.email')} />
        </li>
        <li className={groupStart}>
          <LanguageSwitch
            href={getPathname({ href, locale: otherLocale })}
            hrefLang={otherLocale}
            title={t('nav.switchLanguage')}
            icon={<Image src={flags[otherLocale]} alt="" width={22} height={16} />}
            label={t('nav.otherLanguage')}
          />
        </li>
      </ul>
    </nav>
  );
}
