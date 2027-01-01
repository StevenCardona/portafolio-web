import { useTranslations } from 'next-intl';

type BadgesProps = {
  names: string[];
  /** How many are shown before "and N more". Without it, all */
  limit?: number;
};

export function Badges({ names, limit = names.length }: BadgesProps) {
  const t = useTranslations('project');
  const visibleNames = names.slice(0, limit);
  const hiddenCount = names.length - visibleNames.length;

  return (
    <ul className="flex flex-wrap gap-1.5 text-[0.8125rem] leading-snug whitespace-nowrap">
      {visibleNames.map((name) => (
        <li key={name} className="rounded-full border border-text/14 bg-text/10 px-2.5 py-0.5">
          {name}
        </li>
      ))}
      {hiddenCount > 0 && (
        <li className="px-1 py-0.5 text-text-muted">{t('moreTechnologies', { count: hiddenCount })}</li>
      )}
    </ul>
  );
}
