import { useLocale, useTranslations } from 'next-intl';
import { getPathname } from '@/i18n/getPathname';
import { PageShell } from '@/shared/layout/PageShell';

export function NotFoundScreen() {
  const t = useTranslations('notFound');
  const locale = useLocale();

  return (
    <PageShell href="/">
      <section className="page-gutter flex min-h-[calc(100svh-9rem)] flex-col items-start justify-center gap-6 py-section">
        <p className="text-title font-semibold text-accent">404</p>
        <h1 className="text-display">{t('title')}</h1>
        <p className="max-w-[38ch] text-lead text-text-muted">{t('text')}</p>
        <a
          href={getPathname({ href: '/', locale })}
          className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-on-accent transition-colors duration-(--duration-fast) hover:bg-accent-strong"
        >
          {t('goHome')}
        </a>
      </section>
    </PageShell>
  );
}
