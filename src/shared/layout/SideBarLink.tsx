import type { ComponentProps, ReactNode } from 'react';

type SideBarLinkProps = Omit<ComponentProps<'a'>, 'children' | 'className'> & {
  icon: ReactNode;
  label: string;
  isExternal?: boolean;
};

/** One entry of the side bar: the label appears beside the icon on desktop and below it on phones. */
export function SideBarLink({ icon, label, isExternal = false, ...anchorProps }: SideBarLinkProps) {
  const externalProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <a
      {...anchorProps}
      {...externalProps}
      className="group relative flex h-(--bottom-bar) flex-col items-center justify-center gap-1 transition-colors duration-(--duration-fast) hover:bg-accent hover:text-on-accent focus-visible:-outline-offset-3 desktop:size-11 desktop:rounded-full desktop:focus-visible:rounded-full [&_img]:h-5 [&_img]:rounded-[2px] [&_img]:object-contain desktop:[&_img]:h-4 [&_svg]:size-5"
    >
      {icon}
      <span className="text-[0.6875rem] leading-none tracking-[-0.01em] desktop:pointer-events-none desktop:absolute desktop:right-[calc(100%+0.5rem)] desktop:rounded-tight desktop:bg-surface-raised desktop:px-3 desktop:py-2 desktop:text-sm desktop:leading-none desktop:tracking-normal desktop:whitespace-nowrap desktop:text-text desktop:opacity-0 desktop:transition-opacity desktop:duration-(--duration-fast) desktop:group-hover:opacity-100 desktop:group-focus-visible:opacity-100">
        {label}
      </span>
    </a>
  );
}
