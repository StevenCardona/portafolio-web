import type { z } from 'zod';
import { findContentProblems } from '@/content/findContentProblems';
import { documentsSchema, type Documents } from '@/content/schemas/documentsSchema';
import { heroSchema, type Hero } from '@/content/schemas/heroSchema';
import { projectSchema, type Project } from '@/content/schemas/projectSchema';
import { siteSchema, type Site } from '@/content/schemas/siteSchema';
import { skillsSchema, type Skills } from '@/content/schemas/skillsSchema';
import { technologySchema, type Technology } from '@/content/schemas/technologySchema';
import { timelineSchema, type Timeline } from '@/content/schemas/timelineSchema';

/** Every JSON file of content/, by its path inside that folder. */
export type ContentFiles = Record<string, unknown>;

export type Content = {
  site: Site;
  technologies: Technology[];
  /** Sorted by `order` */
  projects: Project[];
  timeline: Timeline;
  documents: Documents;
  hero: Hero;
  skills: Skills;
};

const projectFilePattern = /^projects\/([^/]+)\/project\.json$/;

/**
 * Validates every file and the references between them.
 * Throws one error that lists all the problems, each with its file and field.
 */
export function parseContent(files: ContentFiles, publicFileExists: (path: string) => boolean): Content {
  const problems: string[] = [];

  function parseFile<Schema extends z.ZodType>(path: string, schema: Schema): z.infer<Schema> | undefined {
    if (!(path in files)) {
      problems.push(`content/${path}: the file is missing`);
      return undefined;
    }

    const result = schema.safeParse(files[path]);

    if (!result.success) {
      problems.push(
        ...result.error.issues.map((issue) => `content/${path} › ${issue.path.join('.')}: ${issue.message}`),
      );
    }

    return result.data;
  }

  const site = parseFile('site.json', siteSchema);
  const technologies = parseFile('stack.json', technologySchema.array());
  const timeline = parseFile('timeline.json', timelineSchema);
  const documents = parseFile('documents.json', documentsSchema);
  const hero = parseFile('sections/hero.json', heroSchema);
  const skills = parseFile('sections/skills.json', skillsSchema);
  const projects = Object.keys(files).flatMap((path): Project[] => {
    const slug = projectFilePattern.exec(path)?.[1];
    const project = slug && parseFile(path, projectSchema);

    return project ? [{ ...project, slug }] : [];
  });

  if (!site || !technologies || !timeline || !documents || !hero || !skills || problems.length > 0) {
    throw new Error(formatProblems(problems));
  }

  const content: Content = {
    site,
    technologies,
    projects: projects.toSorted((first, second) => first.order - second.order),
    timeline,
    documents,
    hero,
    skills,
  };
  problems.push(...findContentProblems(content, publicFileExists));

  if (problems.length > 0) {
    throw new Error(formatProblems(problems));
  }

  return content;
}

function formatProblems(problems: string[]): string {
  return `The content has ${problems.length} problem(s):\n${problems.map((problem) => `  - ${problem}`).join('\n')}`;
}
