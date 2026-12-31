import type { ReactNode } from 'react';
import type { PageHref } from '@/i18n/getPathname';
import { SideBar } from '@/shared/layout/SideBar';
import { SiteFooter } from '@/shared/layout/SiteFooter';
import { SkipLink } from '@/shared/layout/SkipLink';
import { SmoothScroll } from '@/shared/motion/SmoothScroll';

type PageShellProps = {
  /** This page, so the language switch can lead to its other version */
  href: PageHref;
  children: ReactNode;
};

/** What every page has around its content. */
export function PageShell({ href, children }: PageShellProps) {
  return (
    <SmoothScroll className="pb-(--bottom-bar) desktop:pb-0">
      <SkipLink />
      <SideBar href={href} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </SmoothScroll>
  );
}
