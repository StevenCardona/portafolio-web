'use client';

import type { ComponentProps, MouseEvent } from 'react';
import { findCurrentSectionId } from '@/shared/layout/findCurrentSectionId';
import { SideBarLink } from '@/shared/layout/SideBarLink';

/** Opens the same page in the other language, at the section being read (D-25). */
export function LanguageSwitch(props: ComponentProps<typeof SideBarLink>) {
  function keepCurrentSection(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.hash = findCurrentSectionId() ?? '';
  }

  return <SideBarLink {...props} onClick={keepCurrentSection} />;
}
