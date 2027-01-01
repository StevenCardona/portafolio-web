import type { Locale } from 'next-intl';
import type { Project } from '@/content/schemas/projectSchema';
import { getPathname } from '@/i18n/getPathname';

export type ProjectAction = {
  kind: 'viewDetails' | 'viewDemo' | 'viewVideo' | 'viewCode';
  url: string;
};

/** Buttons of a project (KB 05 §2). Client code is never linked, even if its file had an address by mistake. */
export function getProjectActions({ slug, featured, demo, group, repo }: Project, locale: Locale): ProjectAction[] {
  const actions: ProjectAction[] = [];

  if (featured) {
    actions.push({ kind: 'viewDetails', url: getPathname({ href: `/projects/${slug}`, locale }) });
  }

  if (demo?.kind === 'live') {
    actions.push({ kind: 'viewDemo', url: demo.url });
  }

  if (demo?.kind === 'video') {
    actions.push({ kind: 'viewVideo', url: demo.url });
  }

  if (repo && group !== 'client') {
    actions.push({ kind: 'viewCode', url: repo });
  }

  return actions;
}
