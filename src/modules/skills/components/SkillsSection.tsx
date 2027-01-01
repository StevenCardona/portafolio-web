import { getLocale, getTranslations } from 'next-intl/server';
import { getContent } from '@/content/getContent';
import { localize } from '@/content/localize';
import { SkillsMotion } from '@/modules/skills/components/SkillsMotion';
import { Badges } from '@/shared/components/Badges';

/** What Steven knows how to do, with which tools and where he has used them, and what he is learning. */
export async function SkillsSection() {
  const t = await getTranslations('skills');
  const locale = await getLocale();
  const { areas, learning } = getContent().skills;

  return (
    <SkillsMotion id="habilidades" data-tone="night" data-scene="city" className="page-gutter py-section">
      <div className="mb-[clamp(2.5rem,5vw,4rem)] grid items-end gap-x-16 gap-y-8 desktop:grid-cols-[7fr_5fr]">
        <h2 className="text-display">{t('title')}</h2>
        <p className="max-w-[34ch] text-lead leading-snug text-text-muted">{t('text')}</p>
      </div>
      <ul>
        {areas.map(({ title, text, tools, places }) => (
          <li
            key={title.en}
            className="grid items-start gap-x-[clamp(1.5rem,3.5vw,4rem)] gap-y-4 border-t border-border-strong py-[clamp(1.6rem,2.4vw,2.4rem)] desktop:grid-cols-2 min-[1280px]:grid-cols-[4fr_5fr_6fr]"
          >
            <h3 className="text-[clamp(1.6rem,1.1rem+1.4vw,2.5rem)] desktop:col-span-full min-[1280px]:col-span-1">
              {localize(title, locale)}
            </h3>
            <div className="max-w-[42ch] leading-normal">
              <p>{localize(text, locale)}</p>
              <p className="mt-2.5 text-small text-text-muted">{t('usedIn', { places: localize(places, locale) })}</p>
            </div>
            <div data-skill-tools className="[&_li]:px-3 [&_li]:py-1 [&_ul]:text-sm">
              <Badges names={tools} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-[clamp(1.5rem,3vw,2.5rem)] rounded-base bg-surface/55 p-[clamp(1.75rem,3vw,2.75rem)]">
        <h3 className="text-title">{t('learning')}</h3>
        <ul className="mt-8 grid gap-x-[clamp(1.5rem,2.5vw,2.5rem)] gap-y-7 desktop:grid-cols-2 min-[1280px]:grid-cols-4">
          {learning.map(({ title, text }) => (
            <li key={title.en}>
              <h4 className="text-xl leading-tight tracking-[-0.015em] text-accent">{localize(title, locale)}</h4>
              <p className="mt-2 leading-normal">{localize(text, locale)}</p>
            </li>
          ))}
        </ul>
      </div>
    </SkillsMotion>
  );
}
