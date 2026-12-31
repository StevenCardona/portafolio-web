import { useTranslations } from 'next-intl';

export function SkipLink() {
  const t = useTranslations('common');

  return (
    <a
      href="#contenido"
      className="fixed top-0 left-4 z-50 -translate-y-[120%] bg-accent px-4 py-3 text-on-accent focus:translate-y-0"
    >
      {t('skipToContent')}
    </a>
  );
}
