import { FileDown } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { getWhatsappUrl } from '@/content/getWhatsappUrl';
import { localize } from '@/content/localize';
import { ContactMotion } from '@/modules/contact/components/ContactMotion';
import styles from '@/modules/contact/components/ContactSection.module.css';
import { BrandIcon } from '@/shared/components/BrandIcon';

/** The end of the page: every way to reach Steven, and both CVs, in front of the studio at dawn. */
export async function ContactSection() {
  const t = await getTranslations('contact');
  const locale = await getLocale();
  const { site, documents } = getContent();
  const { email, github, linkedin } = site.contact;

  return (
    <ContactMotion id="contacto" data-tone="before-dawn" className={`${styles.section} page-gutter`}>
      <div className={styles.backdrop} aria-hidden>
        <picture>
          <source media="(max-width: 860px)" srcSet="/media/scenery/dawn-phone.avif" />
          <img data-dawn src="/media/scenery/dawn.avif" alt="" loading="lazy" width={2200} height={1235} />
        </picture>
      </div>
      <div>
        <h2 className="text-[clamp(3rem,min(1rem+12vw,15.8vw),12.5rem)] leading-[0.9] tracking-[-0.05em] font-stretch-[122%]">
          {t('title')}
        </h2>
        <p className="mt-6 max-w-[34ch] text-lead leading-normal">{localize(site.availability, locale)}</p>
      </div>
      <div className="grid gap-7">
        <a
          href={`mailto:${email}`}
          className="justify-self-start text-[clamp(1.15rem,0.6rem+2.4vw,2.6rem)] leading-tight font-semibold tracking-[-0.025em] wrap-anywhere underline decoration-accent decoration-2 underline-offset-[0.22em] font-stretch-110% hover:text-accent-strong"
        >
          {email}
        </a>
        <div className="flex flex-wrap gap-3 [&>*]:grow desktop:[&>*]:grow-0">
          <a href={getWhatsappUrl(site, locale)} target="_blank" rel="noopener noreferrer" className="button">
            <BrandIcon brand="whatsapp" />
            WhatsApp
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="button button-ghost">
            <BrandIcon brand="linkedin" />
            LinkedIn
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="button button-ghost">
            <BrandIcon brand="github" />
            GitHub
          </a>
          {documents.cvs.map(({ language, file }) => (
            <a key={language} href={`/documents/${file}`} download hrefLang={language} className="button button-ghost">
              <FileDown aria-hidden />
              {t(`cv.${language}`)}
            </a>
          ))}
        </div>
      </div>
    </ContactMotion>
  );
}
