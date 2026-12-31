import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { ProjectExplorer } from '@/modules/explorer/components/ProjectExplorer';
import { Hero } from '@/modules/hero/components/Hero';
import { PageShell } from '@/shared/layout/PageShell';

export async function HomeScreen() {
  const t = await getTranslations();
  const locale = await getLocale();
  const { site } = getContent();

  return (
    <PageShell href="/">
      <Hero />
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
