/** Id of the section that crosses the middle of the window, or null when that section has none. */
export function findCurrentSectionId(): string | null {
  const middle = window.innerHeight / 2;
  const sections = [...document.querySelectorAll<HTMLElement>('main > [id], main section[id]')];
  const currentSection = sections.find((section) => {
    const { top, bottom } = section.getBoundingClientRect();

    return top <= middle && bottom > middle;
  });

  return currentSection?.id || null;
}
