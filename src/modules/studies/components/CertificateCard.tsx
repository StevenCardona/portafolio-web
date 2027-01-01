import { BadgeCheck } from 'lucide-react';
import { useFormatter, useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Documents } from '@/content/schemas/documentsSchema';

type CertificateCardProps = {
  certificate: Documents['certificates'][number];
};

/** Opens the PDF or the picture of the certificate. While the file is missing it is only a card. */
export function CertificateCard({ certificate }: CertificateCardProps) {
  const format = useFormatter();
  const locale = useLocale();
  const { title, issuer, date, file } = certificate;
  const day = new Date(`${date}-01T00:00:00Z`);

  const card = (
    <>
      <span className="flex aspect-5/2 flex-col justify-between rounded-base border border-border-strong bg-surface-raised/94 px-5.5 py-5 transition-colors duration-(--duration-fast) group-hover:border-accent min-[600px]:aspect-video">
        <BadgeCheck aria-hidden className="size-8.5 text-accent" />
        <strong className="text-[clamp(1.2rem,0.9rem+0.8vw,1.6rem)] leading-[1.15] font-semibold tracking-[-0.02em] font-stretch-110%">
          {localize(title, locale)}
        </strong>
      </span>
      <span className="mt-3 block font-medium">{issuer}</span>
      <span className="block text-small text-text/80">
        {format.dateTime(day, { month: 'long', year: 'numeric', timeZone: 'UTC' })}
      </span>
    </>
  );

  if (!file) {
    return card;
  }

  return (
    <a href={`/documents/${file}`} target="_blank" rel="noopener noreferrer" className="group block">
      {card}
    </a>
  );
}
