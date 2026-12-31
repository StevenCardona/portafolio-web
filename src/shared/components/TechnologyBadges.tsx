import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { Technology } from '@/content/schemas/technologySchema';

type TechnologyBadgesProps = {
  technologies: Technology[];
  /** How many are shown before "and N more" */
  limit: number;
};

export function TechnologyBadges({ technologies, limit }: TechnologyBadgesProps) {
  const t = useTranslations('project');
  const locale = useLocale();
  const visibleTechnologies = technologies.slice(0, limit);
  const hiddenCount = technologies.length - visibleTechnologies.length;

  return (
    <ul className="flex flex-wrap gap-1.5 text-[0.8125rem] leading-snug whitespace-nowrap">
      {visibleTechnologies.map((technology) => (
        <li key={technology.id} className="rounded-full border border-text/14 bg-text/10 px-2.5 py-0.5">
          {localize(technology.name, locale)}
        </li>
      ))}
      {hiddenCount > 0 && (
        <li className="px-1 py-0.5 text-text-muted">{t('moreTechnologies', { count: hiddenCount })}</li>
      )}
    </ul>
  );
}
