import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { getContent } from '@/content/getContent';
import { CareerMotion } from '@/modules/career/components/CareerMotion';
import { CompanyRoles } from '@/modules/career/components/CompanyRoles';

/** Where Steven has worked, one line per company, as in LinkedIn. */
export async function CareerSection() {
  const t = await getTranslations('career');
  const { career } = getContent().timeline;

  return (
    <CareerMotion
      id="trayectoria"
      data-tone="blue-hour"
      data-scene="lights"
      className="page-gutter grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-12 py-section desktop:grid-cols-[5fr_7fr]"
    >
      <div className="desktop:sticky desktop:top-16 desktop:self-start">
        <h2 className="text-display">{t('title')}</h2>
        <p className="mt-5 max-w-[34ch] text-lead leading-snug">{t('text')}</p>
        <Image
          src="/media/scenery/shelf.avif"
          alt=""
          width={900}
          height={1664}
          sizes="400px"
          className="mt-10 hidden aspect-4/5 w-full max-w-100 rounded-base object-cover desktop:block"
        />
      </div>
      <div className="grid gap-[clamp(3.5rem,7vw,6rem)]">
        {career.map((company) => (
          <CompanyRoles key={company.organization} company={company} />
        ))}
      </div>
    </CareerMotion>
  );
}
