import { CirclePlay, Lock } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { Project } from '@/content/schemas/projectSchema';
import { BrandIcon } from '@/shared/components/BrandIcon';
import { getProjectActions } from '@/shared/components/getProjectActions';

type ProjectActionsProps = {
  project: Project;
};

/** Links to the demo and the code of a project, in a new tab. */
export function ProjectActions({ project }: ProjectActionsProps) {
  const t = useTranslations('project');
  const locale = useLocale();
  const actions = getProjectActions(project);

  if (actions.length === 0) {
    return (
      <p className="flex items-center gap-2 py-1.5 text-text-muted">
        <Lock aria-hidden className="size-4" />
        {t('privateCode')}
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {actions.map(({ kind, url }) => (
        <li key={kind}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-1.5 font-medium text-accent underline decoration-1 underline-offset-[0.28em] hover:text-accent-strong hover:decoration-2 [&_svg]:size-4"
          >
            {kind === 'viewCode' ? <BrandIcon brand="github" /> : <CirclePlay aria-hidden />}
            {t(kind)}
            <span className="sr-only">: {localize(project.name, locale)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
