import { getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { AiToolsPanel } from '@/modules/hero/components/AiToolsPanel';
import { ChecksPanel } from '@/modules/hero/components/ChecksPanel';
import { CodeEditorScreen } from '@/modules/hero/components/CodeEditorScreen';
import styles from '@/modules/hero/components/Hero.module.css';
import { HeroCaptions } from '@/modules/hero/components/HeroCaptions';
import { HeroIntro } from '@/modules/hero/components/HeroIntro';
import { HeroMotion } from '@/modules/hero/components/HeroMotion';
import { ProjectShowcase } from '@/modules/hero/components/ProjectShowcase';
import { TeamChatScreen } from '@/modules/hero/components/TeamChatScreen';
import { Studio } from '@/shared/studio/Studio';

/** The opening: a night studio, and a camera that visits its monitors and enters the projects (KB 06 §2.1). */
export async function Hero() {
  const t = await getTranslations('hero');
  const { hero, projects } = getContent();
  const { editor, chat, checks, aiToolsTitle } = hero.screens;
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <HeroMotion id="inicio" className={styles.track}>
      <section aria-label={t('label')} className={styles.hero}>
        <div className={styles.scene}>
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
          <div data-hero-shade className={styles.shade} />
          <HeroIntro />
        </div>
        <HeroCaptions stops={hero.stops} />
      </section>
    </HeroMotion>
  );
}
