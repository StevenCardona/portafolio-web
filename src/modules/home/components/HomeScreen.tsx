import { useLocale } from 'next-intl';
import { CareerSection } from '@/modules/career/components/CareerSection';
import { ContactSection } from '@/modules/contact/components/ContactSection';
import { ProjectExplorer } from '@/modules/explorer/components/ProjectExplorer';
import { Hero } from '@/modules/hero/components/Hero';
import { getHomeGraph } from '@/modules/home/getHomeGraph';
import { ProjectGallery } from '@/modules/projects/components/ProjectGallery';
import { SkillsSection } from '@/modules/skills/components/SkillsSection';
import { StudiesSection } from '@/modules/studies/components/StudiesSection';
import { PageShell } from '@/shared/layout/PageShell';
import { Scenery } from '@/shared/scenery/Scenery';
import { JsonLd } from '@/shared/seo/JsonLd';

/** From the night of the hero to the dawn of the contact (KB 06 §1). */
export function HomeScreen() {
  const locale = useLocale();

  return (
    <PageShell href="/">
      <JsonLd graph={getHomeGraph(locale)} />
      <Scenery scenes={['city', 'lights', 'coast']} />
      <Hero />
      <ProjectGallery />
      <SkillsSection />
      <ProjectExplorer />
      <CareerSection />
      <StudiesSection />
      <ContactSection />
    </PageShell>
  );
}
