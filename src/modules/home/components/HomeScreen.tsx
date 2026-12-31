import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { ProjectExplorer } from '@/modules/explorer/components/ProjectExplorer';
import { PageShell } from '@/shared/layout/PageShell';

export async function HomeScreen() {
  const t = await getTranslations();
  const locale = await getLocale();
  const { site } = getContent();

  return (
    <PageShell href="/">
      <section className="page-gutter flex min-h-svh flex-col justify-center py-section">
        <h1 className="text-hero leading-[0.94] tracking-[-0.04em]">{site.name}</h1>
        <p className="mt-4 text-title leading-tight font-medium">{localize(site.role, locale)}</p>
        <p className="mt-3 max-w-[34ch] text-lead text-text-muted">{localize(site.phrase, locale)}</p>
      </section>
      <section id="proyectos" className="page-gutter py-section">
        <h2 className="text-display">{t('projects.title')}</h2>
      </section>
      <ProjectExplorer />
      <section id="contacto" className="page-gutter min-h-[60svh] py-section">
        <h2 className="text-display">{t('contact.title')}</h2>
        <p className="mt-5 max-w-[34ch] text-lead text-text-muted">{localize(site.availability, locale)}</p>
      </section>
    </PageShell>
  );
}
