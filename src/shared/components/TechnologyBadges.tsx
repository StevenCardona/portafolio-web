import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Technology } from '@/content/schemas/technologySchema';
import { Badges } from '@/shared/components/Badges';

type TechnologyBadgesProps = {
  technologies: Technology[];
  /** How many are shown before "and N more" */
  limit: number;
};

export function TechnologyBadges({ technologies, limit }: TechnologyBadgesProps) {
  const locale = useLocale();

  return <Badges names={technologies.map((technology) => localize(technology.name, locale))} limit={limit} />;
}
