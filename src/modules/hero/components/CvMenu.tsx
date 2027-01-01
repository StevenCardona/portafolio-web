'use client';

import { FileDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

type CvMenuProps = {
  label: string;
  links: { language: string; label: string; href: string }[];
};

/** Opens upwards with one PDF per language. Closes with Escape or a click outside. */
export function CvMenu({ label, links }: CvMenuProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnClickOutside(event: MouseEvent) {
      const menu = menuRef.current;

      if (menu && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      const menu = menuRef.current;

      if (menu?.open && event.key === 'Escape') {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    }

    document.addEventListener('click', closeOnClickOutside);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('click', closeOnClickOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <details ref={menuRef} className="relative">
      <summary className="button button-ghost list-none [&::-webkit-details-marker]:hidden">
        <FileDown aria-hidden />
        {label}
      </summary>
      <ul className="absolute right-0 bottom-[calc(100%+0.5rem)] min-w-52 rounded-base border border-border-strong bg-surface-raised p-1.5 desktop:right-auto desktop:left-0">
        {links.map(({ language, label: linkLabel, href }) => (
          <li key={language}>
            <a
              href={href}
              download
              hrefLang={language}
              className="flex min-h-11 items-center justify-between rounded-tight px-3 hover:bg-border"
            >
              {linkLabel}
              <small className="text-text-muted">PDF</small>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
