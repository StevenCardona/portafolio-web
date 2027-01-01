'use client';

import { useEffect, useRef, useState } from 'react';
import styles from '@/modules/project-page/components/BlockIndex.module.css';

type BlockIndexProps = {
  label: string;
  blocks: { id: string; title: string }[];
};

/** A line at 30 % of the window: the block that crosses it is the one being read */
const readingLine = '-30% 0px -69% 0px';

/** Index of the blocks: fixed at the side on desktop, a row that slides at the top on phones. */
export function BlockIndex({ label, blocks }: BlockIndexProps) {
  const navRef = useRef<HTMLElement>(null);
  const [currentId, setCurrentId] = useState(blocks[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const currentEntry = entries.find((entry) => entry.isIntersecting);

        if (currentEntry) {
          setCurrentId(currentEntry.target.id);
        }
      },
      { rootMargin: readingLine },
    );

    blocks.forEach(({ id }) => {
      const block = document.getElementById(id);

      if (block) {
        observer.observe(block);
      }
    });

    return () => observer.disconnect();
  }, [blocks]);

  useEffect(() => {
    const currentLink = navRef.current?.querySelector<HTMLElement>('[aria-current=true]');

    // Only moves the row of the phones: on desktop there is nothing to slide
    navRef.current?.scrollTo({ left: (currentLink?.offsetLeft ?? 0) - 20 });
  }, [currentId]);

  return (
    <nav ref={navRef} aria-label={label} className={styles.index}>
      <ol>
        {blocks.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === currentId}>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
