import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('notFound');

  return { title: t('title') };
}

/** Any address without a page of its own shows the 404 in the visitor's language. */
export default function UnknownPage() {
  notFound();
}
