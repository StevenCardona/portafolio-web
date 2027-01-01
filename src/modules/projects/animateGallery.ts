import { gsap } from '@/shared/motion/gsapSetup';
import { motionQuery, phoneQuery } from '@/shared/motion/mediaQueries';

/** How many chapters after the current one have their pictures ready */
const chaptersAhead = 2;

/** The browser does not see pictures that are at one side of the window: they are requested here before they enter. */
function loadPicturesFrom(chapters: HTMLElement[], current: number) {
  const nearbyChapters = chapters.slice(current, current + chaptersAhead + 1);

  nearbyChapters.forEach((chapter) => {
    chapter.querySelectorAll('img').forEach((picture) => {
      picture.loading = 'eager';
    });
  });
}

/** The capture and the name arrive a little later than the chapter that carries them. */
function animateEntrance(chapter: HTMLElement, slide: gsap.core.Tween) {
  const [screen, name, phone] = ['screen', 'name', 'phone'].map((part) =>
    chapter.querySelector(`[data-chapter-${part}]`),
  );

  function enterUntil(end: string): ScrollTrigger.Vars {
    return { trigger: chapter, containerAnimation: slide, start: 'left right', end, scrub: true };
  }

  gsap.from(screen ?? [], { xPercent: 22, scale: 0.9, ease: 'none', scrollTrigger: enterUntil('left 12%') });
  gsap.from(name ?? [], { xPercent: 30, ease: 'none', scrollTrigger: enterUntil('left 35%') });

  if (phone) {
    gsap.from(phone, { yPercent: 40, ease: 'none', scrollTrigger: enterUntil('left left') });
  }
}

/** Desktop: the chapters pass sideways while the track passes. Returns how to undo the listeners. */
function slideChapters(root: HTMLElement, chapters: HTMLElement[]): () => void {
  const buttons = gsap.utils.toArray<HTMLButtonElement>('[data-chapter-button]', root);
  const list = root.querySelector<HTMLElement>('[data-gallery-list]');
  const gallery = root.querySelector<HTMLElement>('[data-gallery]');
  const lastIndex = chapters.length - 1;

  function markChapter(current: number) {
    buttons.forEach((button, index) => button.setAttribute('aria-current', String(index === current)));
  }

  function goToChapter(index: number, behavior: ScrollBehavior) {
    const { top, height } = root.getBoundingClientRect();
    const start = window.scrollY + top;
    const distance = height - window.innerHeight;

    window.scrollTo({ top: start + (distance * index) / lastIndex, behavior });
  }

  function goToClickedChapter({ currentTarget }: MouseEvent) {
    goToChapter(buttons.indexOf(currentTarget as HTMLButtonElement), 'smooth');
  }

  function goToFocusedChapter({ target }: FocusEvent) {
    const index = chapters.findIndex((chapter) => chapter.contains(target as Node));
    const isKeyboard = (target as HTMLElement).matches(':focus-visible');

    if (isKeyboard) {
      // After the jump of the browser to the focused element, which knows nothing about the sideways movement
      setTimeout(() => goToChapter(index, 'instant'), 30);
    }
  }

  const slide = gsap.to(list, {
    xPercent: -100 * lastIndex,
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: ({ progress }) => {
        const current = Math.round(progress * lastIndex);

        markChapter(current);
        loadPicturesFrom(chapters, current);
      },
    },
  });

  chapters.slice(1).forEach((chapter) => animateEntrance(chapter, slide));

  // The gallery melts into the page at both ends instead of beginning and ending in a line
  gsap.fromTo(
    gallery,
    { '--melt-top': '55%' },
    {
      '--melt-top': '0%',
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'top 12%', scrub: true },
    },
  );
  gsap.fromTo(
    gallery,
    { '--melt-bottom': '0%' },
    {
      '--melt-bottom': '70%',
      ease: 'none',
      immediateRender: false,
      scrollTrigger: { trigger: root, start: 'bottom bottom', end: 'bottom 20%', scrub: true },
    },
  );

  markChapter(0);
  buttons.forEach((button) => button.addEventListener('click', goToClickedChapter));
  list?.addEventListener('focusin', goToFocusedChapter);

  // An address such as /#askai leaves the window at the start of the track: the chapter is still at one side
  const linkedIndex = chapters.findIndex(({ id }) => `#${id}` === window.location.hash);
  const isAtStart = Math.abs(root.getBoundingClientRect().top) < 2;

  if (linkedIndex > 0 && isAtStart) {
    goToChapter(linkedIndex, 'instant');
  }

  return () => {
    buttons.forEach((button) => button.removeEventListener('click', goToClickedChapter));
    list?.removeEventListener('focusin', goToFocusedChapter);
  };
}

/** Phones: the capture of each chapter settles when it enters. */
function revealCaptures(chapters: HTMLElement[]) {
  chapters.forEach((chapter) => {
    gsap.from(chapter.querySelector('[data-chapter-media]'), {
      y: 60,
      scale: 0.94,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: chapter, start: 'top 72%' },
    });
  });
}

/** With reduced motion nothing is created: the chapters are stacked and complete. */
export function animateGallery(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);

  media.add({ canMove: motionQuery, isPhone: phoneQuery }, (context) => {
    const { canMove, isPhone } = context.conditions ?? {};
    const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]', root);

    if (!canMove) {
      return undefined;
    }

    if (isPhone) {
      revealCaptures(chapters);
      return undefined;
    }

    return slideChapters(root, chapters);
  });

  return () => media.revert();
}
