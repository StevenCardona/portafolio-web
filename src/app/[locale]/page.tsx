import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { HomeScreen } from '@/modules/home/components/HomeScreen';
import { buildMetadata } from '@/shared/seo/buildMetadata';

/** Generated in the build, even though GitHub is asked without a cache */
export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('metadata');

  return buildMetadata({ locale, href: '/', imageAlt: t('title') });
}

export default function HomePage() {
  return <HomeScreen />;
}
