import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { HomeScreen } from '@/modules/home/components/HomeScreen';
import { buildMetadata } from '@/shared/seo/buildMetadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return buildMetadata({ locale, href: '/' });
}

export default function HomePage() {
  return <HomeScreen />;
}
