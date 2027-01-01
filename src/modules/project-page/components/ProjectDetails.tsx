import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { localize } from '@/content/localize';
import type { FeaturedProject } from '@/content/schemas/projectSchema';
import { BlockIndex } from '@/modules/project-page/components/BlockIndex';
import styles from '@/modules/project-page/components/ProjectDetails.module.css';
import { ProjectPictures } from '@/modules/project-page/components/ProjectPictures';
import { TitledTexts } from '@/modules/project-page/components/TitledTexts';

type Block = { id: string; title: string; content: ReactNode };

type ProjectDetailsProps = {
  project: FeaturedProject;
};

/** How the project is built, one block per subject, with an index at the side. */
export async function ProjectDetails({ project }: ProjectDetailsProps) {
  const t = await getTranslations('projectPage');
  const locale = await getLocale();
  const { steps, parts, tools, ai, quality } = project.details;
  const blocks: Block[] = [
    { id: 'por-dentro', title: t('lookInside'), content: <ProjectPictures project={project} /> },
    { id: 'como-funciona', title: t('howItWorks'), content: <TitledTexts texts={steps} isOrdered /> },
    {
      id: 'arquitectura',
      title: t('architecture'),
      content: (
        <ol className={styles.parts}>
          {parts.map(({ name, technology, text }) => (
            <li key={name.en} data-reveal>
              <div className={styles.part}>
                <h3>{localize(name, locale)}</h3>
                <p>{localize(technology, locale)}</p>
              </div>
              <p>{localize(text, locale)}</p>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'tecnologias',
      title: t('technologies'),
      content: (
        <dl className={styles.tools}>
          {tools.map(({ names, use }) => (
            <div key={localize(names, 'en')}>
              <dt>{localize(names, locale)}</dt>
              <dd>{localize(use, locale)}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  if (ai) {
    blocks.push({ id: 'ia', title: t('ai'), content: <TitledTexts texts={ai} /> });
  }

  blocks.push({ id: 'calidad', title: t('quality'), content: <TitledTexts texts={quality} /> });

  return (
    <div data-scene="city" className={`${styles.layout} page-gutter`}>
      <BlockIndex label={t('index')} blocks={blocks.map(({ id, title }) => ({ id, title }))} />
      <div>
        {blocks.map(({ id, title, content }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className={styles.block}>
            <h2 id={`${id}-title`}>{title}</h2>
            {content}
          </section>
        ))}
      </div>
    </div>
  );
}
