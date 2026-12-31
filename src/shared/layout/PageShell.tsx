import type { ReactNode } from 'react';
import type { PageHref } from '@/i18n/getPathname';
import { SideBar } from '@/shared/layout/SideBar';
import { SiteFooter } from '@/shared/layout/SiteFooter';
import { SkipLink } from '@/shared/layout/SkipLink';

type PageShellProps = {
  /** This page, so the language switch can lead to its other version */
  href: PageHref;
  children: ReactNode;
};

/** What every page has around its content. */
export function PageShell({ href, children }: PageShellProps) {
  return (
    <div className="pb-(--bottom-bar) desktop:pb-0">
      <SkipLink />
      <SideBar href={href} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
