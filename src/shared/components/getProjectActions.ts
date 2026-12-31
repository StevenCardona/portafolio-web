import type { Project } from '@/content/schemas/projectSchema';

export type ProjectAction = {
  kind: 'viewDemo' | 'viewVideo' | 'viewCode';
  url: string;
};

/** Buttons of a project (KB 05 §2). Client code is never linked, even if its file had an address by mistake. */
export function getProjectActions({ demo, group, repo }: Project): ProjectAction[] {
  const actions: ProjectAction[] = [];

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
