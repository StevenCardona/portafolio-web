import { getAiToolLogoPath } from '@/content/getAiToolLogoPath';
import { getContrast } from '@/content/getContrast';
import { getProjectMediaPath } from '@/content/getProjectMediaPath';
import type { Content } from '@/content/parseContent';
import type { Documents } from '@/content/schemas/documentsSchema';
import type { Hero } from '@/content/schemas/heroSchema';
import type { Project } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';
import type { Timeline } from '@/content/schemas/timelineSchema';

type PublicFileExists = (path: string) => boolean;

/** WCAG AA for normal text */
const minimumContrast = 4.5;

/** Rules that need more than one field or file (docs/context/content/architecture.md §4). */
export function findContentProblems(content: Content, publicFileExists: PublicFileExists): string[] {
  return [
    ...findTechnologyProblems(content.technologies),
    ...findOrderProblems(content.projects),
    ...content.projects.flatMap((project) => findProjectProblems(project, content.technologies, publicFileExists)),
    ...findTimelineProblems(content.timeline),
    ...findDocumentProblems(content.documents, publicFileExists),
    ...findHeroProblems(content.hero, publicFileExists),
  ];
}

function findTechnologyProblems(technologies: Technology[]): string[] {
  const ids = technologies.map((technology) => technology.id);
  const repeatedIds = ids.filter((id, index) => ids.indexOf(id) !== index);

  return repeatedIds.map((id) => `content/stack.json: "${id}" is repeated`);
}

function findOrderProblems(projects: Project[]): string[] {
  return projects.flatMap((project, index) => {
    const previousProject = projects[index - 1];
    const isRepeated = previousProject?.order === project.order;

    return isRepeated ? [`order ${project.order} is used by ${previousProject.slug} and ${project.slug}`] : [];
  });
}

function findProjectProblems(
  project: Project,
  technologies: Technology[],
  publicFileExists: PublicFileExists,
): string[] {
  const file = `content/projects/${project.slug}/project.json`;
  const problems: string[] = [];

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.slug)) {
    problems.push(`content/projects/${project.slug}: the folder name must be kebab-case`);
  }

  if (project.group === 'client' && project.repo) {
    problems.push(`${file} › repo: client projects do not link their code, it must be null`);
  }

  project.stack.forEach((id, index) => {
    const isKnown = technologies.some((technology) => technology.id === id);

    if (!isKnown) {
      problems.push(`${file} › stack.${index}: unknown technology "${id}", add it to content/stack.json`);
    }

    if (project.stack.indexOf(id) !== index) {
      problems.push(`${file} › stack.${index}: "${id}" is repeated`);
    }
  });

  for (const mediaFile of listMediaFiles(project)) {
    const path = getProjectMediaPath(project.slug, mediaFile);

    if (!publicFileExists(path)) {
      problems.push(`${file} › media: public${path} not found`);
    }
  }

  if (project.featured) {
    const contrast = getContrast(project.theme.accent, project.theme.surface);

    if (contrast < minimumContrast) {
      problems.push(
        `${file} › theme.accent: contrast ${contrast.toFixed(1)}:1 on its surface, needs ${minimumContrast}:1`,
      );
    }
  }

  return problems;
}

function listMediaFiles(project: Project): string[] {
  const coverFiles = project.media.cover ? [project.media.cover.file] : [];

  if (!project.featured) {
    return coverFiles;
  }

  const phoneFiles = project.media.phoneCover ? [project.media.phoneCover] : [];
  const screenshotFiles = project.media.screenshots.map((screenshot) => screenshot.file);

  return [...coverFiles, ...phoneFiles, ...screenshotFiles];
}

function findTimelineProblems({ career, education }: Timeline): string[] {
  const file = 'content/timeline.json';
  const problems: string[] = [];

  career.forEach(({ roles }, companyIndex) => {
    roles.forEach((role, roleIndex) => {
      const previousRole = roles[roleIndex - 1];

      if (role.end && role.end < role.start) {
        problems.push(`${file} › career.${companyIndex}.roles.${roleIndex}.end: ${role.end} is before ${role.start}`);
      }

      if (previousRole && previousRole.start < role.start) {
        problems.push(`${file} › career.${companyIndex}.roles.${roleIndex}: roles go from newest to oldest`);
      }
    });
  });

  education.forEach((study, index) => {
    if (study.end < study.start) {
      problems.push(`${file} › education.${index}.end: ${study.end} is before ${study.start}`);
    }
  });

  return problems;
}

function findDocumentProblems({ cvs, certificates }: Documents, publicFileExists: PublicFileExists): string[] {
  const files = [...cvs, ...certificates].flatMap(({ file }) => (file ? [file] : []));
  const missingFiles = files.filter((file) => !publicFileExists(`/documents/${file}`));

  return missingFiles.map((file) => `content/documents.json: public/documents/${file} not found`);
}

function findHeroProblems({ aiTools }: Hero, publicFileExists: PublicFileExists): string[] {
  const logoPaths = aiTools.flatMap(({ logo }) => (logo ? [getAiToolLogoPath(logo)] : []));
  const missingPaths = logoPaths.filter((path) => !publicFileExists(path));

  return missingPaths.map((path) => `content/sections/hero.json › aiTools: public${path} not found`);
}
