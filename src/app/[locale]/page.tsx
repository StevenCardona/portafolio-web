import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { HomeScreen } from '@/modules/home/components/HomeScreen';
import { buildMetadata } from '@/shared/seo/buildMetadata';

/** Generated in the build, even though GitHub is asked without a cache */
export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return buildMetadata({ locale, href: '/' });
}

export default function HomePage() {
  return <HomeScreen />;
}
