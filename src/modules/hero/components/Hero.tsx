import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { AiToolsPanel } from '@/modules/hero/components/AiToolsPanel';
import { ChecksPanel } from '@/modules/hero/components/ChecksPanel';
import { CodeEditorScreen } from '@/modules/hero/components/CodeEditorScreen';
import styles from '@/modules/hero/components/Hero.module.css';
import { HeroActions } from '@/modules/hero/components/HeroActions';
import { HeroCaptions } from '@/modules/hero/components/HeroCaptions';
import { HeroMotion } from '@/modules/hero/components/HeroMotion';
import { ProjectShowcase } from '@/modules/hero/components/ProjectShowcase';
import { TeamChatScreen } from '@/modules/hero/components/TeamChatScreen';
import { Studio } from '@/shared/studio/Studio';
import { StudioOpening } from '@/shared/studio/StudioOpening';
import openingStyles from '@/shared/studio/StudioOpening.module.css';

/** The opening: a night studio, and a camera that visits its monitors and enters the projects (KB 06 §2.1). */
export async function Hero() {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const { hero, projects, site } = getContent();
  const { editor, chat, checks, aiToolsTitle } = hero.screens;
  const featuredProjects = projects.filter((project) => project.featured);
  const facts = site.facts.map((fact, index) => ({
    title: localize(fact.title, locale),
    content: localize(fact.text, locale),
    // The role and the phrase already say the third one
    isDesktopOnly: index === 2,
  }));

  return (
    <HeroMotion id="inicio" className={`${openingStyles.track} ${styles.track}`}>
      <StudioOpening
        label={t('label')}
        title={site.name}
        role={localize(site.role, locale)}
        phrase={localize(site.phrase, locale)}
        actions={<HeroActions />}
        facts={facts}
        studio={
          <Studio
            leftScreen={<CodeEditorScreen editor={editor} />}
            rightScreen={<TeamChatScreen chat={chat} />}
            mainScreen={
              <>
                <AiToolsPanel title={aiToolsTitle} tools={hero.aiTools} />
                <ChecksPanel checks={checks} />
              </>
            }
            showcase={<ProjectShowcase projects={featuredProjects} />}
          />
        }
      >
        <HeroCaptions stops={hero.stops} />
      </StudioOpening>
    </HeroMotion>
  );
}
