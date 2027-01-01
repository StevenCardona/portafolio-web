import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { ProjectExplorer } from '@/modules/explorer/components/ProjectExplorer';
import { Hero } from '@/modules/hero/components/Hero';
import { ProjectGallery } from '@/modules/projects/components/ProjectGallery';
import { SkillsSection } from '@/modules/skills/components/SkillsSection';
import { PageShell } from '@/shared/layout/PageShell';

export async function HomeScreen() {
  const t = await getTranslations();
  const locale = await getLocale();
  const { site } = getContent();

  return (
    <PageShell href="/">
      <Hero />
      <ProjectGallery />
      <SkillsSection />
      <ProjectExplorer />
      <section id="contacto" className="page-gutter min-h-[60svh] py-section">
        <h2 className="text-display">{t('contact.title')}</h2>
        <p className="mt-5 max-w-[34ch] text-lead text-text-muted">{localize(site.availability, locale)}</p>
      </section>
    </PageShell>
  );
}
