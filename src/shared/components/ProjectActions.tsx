import { CirclePlay, Focus, Lock } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { localize } from '@/content/localize';
import type { Project } from '@/content/schemas/projectSchema';
import { BrandIcon } from '@/shared/components/BrandIcon';
import { getProjectActions } from '@/shared/components/getProjectActions';

type ProjectActionsProps = {
  project: Project;
  look: 'links' | 'buttons';
  /** In the page of the project, which does not link to itself */
  isOwnPage?: boolean;
};

const icons = {
  viewDetails: <Focus aria-hidden />,
  viewDemo: <CirclePlay aria-hidden />,
  viewVideo: <CirclePlay aria-hidden />,
  viewCode: <BrandIcon brand="github" />,
};

const linkClass =
  'inline-flex items-center gap-2 py-1.5 font-medium text-accent underline decoration-1 underline-offset-[0.28em] hover:text-accent-strong hover:decoration-2 [&_svg]:size-4';

/** Links to the page, the demo and the code of a project, in a new tab. */
export function ProjectActions({ project, look, isOwnPage = false }: ProjectActionsProps) {
  const t = useTranslations('project');
  const locale = useLocale();
  const allActions = getProjectActions(project, locale);
  const actions = isOwnPage ? allActions.filter(({ kind }) => kind !== 'viewDetails') : allActions;
  const isButtons = look === 'buttons';

  if (actions.length === 0) {
    return (
      <p className="flex items-center gap-2 py-1.5 text-text-muted">
        <Lock aria-hidden className="size-4" />
        {t('privateCode')}
      </p>
    );
  }

  function getButtonClass(index: number): string {
    return index === 0 ? 'button' : 'button button-ghost';
  }

  return (
    <ul className={isButtons ? 'flex flex-wrap gap-3' : 'flex flex-wrap gap-x-5 gap-y-1'}>
      {actions.map(({ kind, url }, index) => (
        <li key={kind}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={isButtons ? getButtonClass(index) : linkClass}
          >
            {icons[kind]}
            {isButtons && kind === 'viewDetails' ? t('viewProjectDetails') : t(kind)}
            <span className="sr-only">: {localize(project.name, locale)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
