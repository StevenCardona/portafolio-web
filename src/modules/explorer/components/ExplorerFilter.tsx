'use client';

import { LayoutGrid } from 'lucide-react';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { useLazyMotion } from '@/shared/motion/useLazyMotion';

type TechnologyOption = {
  id: string;
  name: string;
  count: number;
  /** What is announced when it is chosen, for example "12 projects with React" */
  result: string;
};

type ExplorerFilterProps = {
  /** The title, above the filter */
  children: ReactNode;
  cards: { slug: string; stack: string[]; content: ReactNode }[];
  areas: { label: string; options: TechnologyOption[] }[];
  /** How many cards are shown before choosing a technology or asking for all */
  limit: number;
  labels: { filter: string; all: string; someResults: string; allResults: string; showAll: string };
};

type RearrangeCards = (list: HTMLElement, applyChange: () => void) => void;

const optionClass =
  'min-h-11 rounded-full border border-border-strong px-3.5 py-1 text-small whitespace-nowrap transition-colors cursor-pointer hover:border-text aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-on-accent desktop:min-h-10 [&_span]:ml-1 [&_span]:text-text-muted [&_span]:tabular-nums aria-pressed:[&_span]:text-on-accent';

/** Chooses which cards are shown. Without JavaScript all of them are, and there is no filter. */
export function ExplorerFilter({ children, cards, areas, limit, labels }: ExplorerFilterProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  // Until the animation is downloaded, the cards change at once
  const rearrangeRef = useRef<RearrangeCards>((_list, applyChange) => applyChange());

  const loadMotion = useCallback(async () => {
    const { animateExplorer, rearrangeCards } = await import('@/modules/explorer/animateExplorer');
    rearrangeRef.current = rearrangeCards;

    return animateExplorer;
  }, []);
  const rootRef = useLazyMotion<HTMLDivElement>(loadMotion, { waitsUntilNear: true });

  const selectedOption = areas.flatMap(({ options }) => options).find(({ id }) => id === selectedId);
  const isShort = !selectedOption && !isComplete && cards.length > limit;
  const fullResults = isShort ? labels.someResults : labels.allResults;

  function isVisible(stack: string[], index: number): boolean {
    return selectedId ? stack.includes(selectedId) : !isShort || index < limit;
  }

  function changeCards(applyChange: () => void) {
    if (listRef.current) {
      rearrangeRef.current(listRef.current, () => flushSync(applyChange));
    }
  }

  function showAll() {
    changeCards(() => setIsComplete(true));
    // The button is gone: the keyboard goes on from the first new card
    listRef.current?.querySelectorAll<HTMLElement>(':scope > li')[limit]?.focus({ preventScroll: true });
  }

  function renderOption({ id, name, count }: { id: string | null; name: string; count: number }) {
    return (
      <button
        key={id ?? 'all'}
        type="button"
        aria-pressed={id === selectedId}
        className={optionClass}
        onClick={() => changeCards(() => setSelectedId(id))}
      >
        {name} <span>{count}</span>
      </button>
    );
  }

  return (
    <div ref={rootRef}>
      {children}
      <fieldset className="grid min-w-0 gap-4.5 border-y border-border-strong py-6 noscript:hidden">
        <legend className="sr-only">{labels.filter}</legend>
        <div>{renderOption({ id: null, name: labels.all, count: cards.length })}</div>
        {areas.map(({ label, options }) => (
          <div key={label} className="grid items-baseline gap-x-4 gap-y-2 desktop:grid-cols-[8.5rem_minmax(0,1fr)]">
            <h3 className="text-body font-medium tracking-normal text-text-muted [font-stretch:100%]">{label}</h3>
            <div className="-mx-gutter flex [scrollbar-width:none] gap-2 overflow-x-auto px-gutter py-1 desktop:mx-0 desktop:flex-wrap desktop:overflow-visible desktop:p-0">
              {options.map(renderOption)}
            </div>
          </div>
        ))}
      </fieldset>
      <output className="my-6 block text-lg font-medium noscript:hidden">
        {selectedOption?.result ?? fullResults}
      </output>
      <ul
        ref={listRef}
        className="relative grid grid-cols-[repeat(auto-fill,minmax(min(100%,330px),1fr))] gap-x-[clamp(1.25rem,2.2vw,2.25rem)] gap-y-[clamp(1.75rem,3vw,3rem)] noscript:mt-10"
      >
        {cards.map(({ slug, stack, content }, index) => (
          <li
            key={slug}
            data-project={slug}
            tabIndex={-1}
            className={`group min-w-0 flex-col outline-none ${isVisible(stack, index) ? 'flex' : 'hidden noscript:flex'}`}
          >
            {content}
          </li>
        ))}
      </ul>
      {isShort && (
        <button type="button" className="button button-ghost mt-12 noscript:hidden" onClick={showAll}>
          <LayoutGrid aria-hidden />
          {labels.showAll}
        </button>
      )}
    </div>
  );
}
