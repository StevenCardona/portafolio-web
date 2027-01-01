import { MonitorPlay } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getContent } from '@/content/getContent';
import { CvMenu } from '@/modules/hero/components/CvMenu';

export function HeroActions() {
  const t = useTranslations('hero');
  const { documents } = getContent();
  const cvLinks = documents.cvs.map(({ language, file }) => ({
    language,
    label: t(`cvLanguage.${language}`),
    href: `/documents/${file}`,
  }));

  return (
    <>
      <a href="#proyectos" className="button">
        <MonitorPlay aria-hidden />
        {t('viewProjects')}
      </a>
      <CvMenu label={t('downloadCv')} links={cvLinks} />
    </>
  );
}
