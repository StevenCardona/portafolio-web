import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { CertificateCard } from '@/modules/studies/components/CertificateCard';
import { StudiesMotion } from '@/modules/studies/components/StudiesMotion';

/** Steven's education and his certificates. */
export async function StudiesSection() {
  const t = await getTranslations('studies');
  const locale = await getLocale();
  const { timeline, documents } = getContent();
  const { certificates } = documents;
  const hasFiles = certificates.some(({ file }) => file !== null);

  return (
    <StudiesMotion id="estudios" data-tone="blue-late" data-scene="coast" className="page-gutter py-section">
      <div className="grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-12 desktop:grid-cols-[5fr_7fr]">
        <h2 className="text-display">{t('title')}</h2>
        <ul>
          {timeline.education.map(({ title, organization, place, start, end }) => (
            <li
              key={title.en}
              className="grid gap-x-8 gap-y-1 border-t border-border-strong py-6 desktop:grid-cols-[1fr_auto]"
            >
              <h3 className="text-2xl tracking-[-0.02em]">{localize(title, locale)}</h3>
              <p className="tabular-nums">
                {start === end ? start : t('years', { start: String(start), end: String(end) })}
              </p>
              <p className="text-text/80">
                {organization}, {localize(place, locale)}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-[clamp(2.5rem,5vw,4rem)] mb-7 flex flex-wrap items-baseline justify-between gap-x-12 gap-y-3">
        <h3 className="text-title">{t('certificates')}</h3>
        {hasFiles && <p className="text-text/80">{t('openCertificate')}</p>}
      </div>
      <ul className="grid gap-x-5 gap-y-8 min-[600px]:grid-cols-2 desktop:grid-cols-3">
        {certificates.map((certificate) => (
          <li key={`${certificate.issuer} ${localize(certificate.title, 'en')}`} data-certificate>
            <CertificateCard certificate={certificate} />
          </li>
        ))}
      </ul>
    </StudiesMotion>
  );
}
