import { useTranslations } from 'next-intl';

export function SiteFooter() {
  const t = useTranslations('footer');

  return (
    <footer className="page-gutter flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-small text-text-muted">
      <p>Steven Cardona</p>
      <p>{t('aiNotice')}</p>
    </footer>
  );
}
