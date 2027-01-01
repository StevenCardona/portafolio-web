import { defineRouting } from 'next-intl/routing';

/** Spanish at `/`, English at `/en`. The address decides the language: nobody is redirected (KB 05 §5). */
export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false,
  // buildMetadata writes the alternates in the page
  alternateLinks: false,
  // getPathname writes the same addresses
  pathnames: {
    '/projects/[slug]': { es: '/proyectos/[slug]', en: '/projects/[slug]' },
  },
});
