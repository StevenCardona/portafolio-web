import { useTranslations } from 'next-intl';
import { PageShell } from '@/shared/layout/PageShell';

export function HomeScreen() {
  const t = useTranslations();

  return (
    <PageShell href="/">
      <section className="page-gutter flex min-h-svh flex-col justify-center py-section">
        <h1 className="text-hero leading-[0.94] tracking-[-0.04em]">Steven Cardona</h1>
        <p className="mt-4 text-title leading-tight font-medium">{t('hero.role')}</p>
        <p className="mt-3 max-w-[34ch] text-lead text-text-muted">{t('hero.phrase')}</p>
      </section>
      <section id="proyectos" className="page-gutter min-h-[60svh] py-section">
        <h2 className="text-display">{t('projects.title')}</h2>
      </section>
      <section id="contacto" className="page-gutter min-h-[60svh] py-section">
        <h2 className="text-display">{t('contact.title')}</h2>
      </section>
    </PageShell>
  );
}
