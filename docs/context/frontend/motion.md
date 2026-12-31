# Frontend — Motion

How scroll-driven motion is built. What moves and when is decided in the storyboard ([`../knowledge-base/06-experiencia-inmersiva.md`](../knowledge-base/06-experiencia-inmersiva.md)); this document says **how**. The approved code to port is in [`../../design/wireframes/assets/`](../../design/wireframes/assets/) (`studio.js`, `home.js`, `project.js`, `common.js`). Budgets: [`../knowledge-base/08-seo-y-rendimiento.md`](../knowledge-base/08-seo-y-rendimiento.md) §2.

Decisions: D-06 (one engine: GSAP + Lenis + CSS), D-10 (budget as acceptance criteria), D-30 (still studio with a camera), D-39 (one background).

Status: approved in the wireframes; built from FE-03.

---

## 1. Tools and where each one is used

| Tool | Used for |
| --- | --- |
| **GSAP + `useGSAP`** | Every scripted animation, cleaned up when the component leaves |
| **ScrollTrigger** | Pinned hero, horizontal gallery, background, entrances |
| **SplitText** | Headings revealed by lines, with a mask |
| **Flip** | Cards that rearrange in the technology filter |
| **Lenis** | Smooth scroll with a mouse or trackpad; touch keeps the native scroll |
| **CSS transitions** | Hover, focus, menus |
| **IntersectionObserver** | Section marked in the side index of a project page |

GSAP and its plugins are free for commercial use.

## 2. Setup (once)

- Plugins are registered in `src/shared/motion/gsapSetup.ts`.
- Lenis runs on GSAP's ticker and tells ScrollTrigger on every scroll (official pattern). It is created only without `prefers-reduced-motion`.
- `ScrollTrigger.config({ ignoreMobileResize: true })`, so the browser bar of a phone does not move the page.
- `ScrollTrigger.refresh()` after the fonts load.

## 3. Rules for every animation

1. Inside `useGSAP` with a `scope`, and inside `gsap.matchMedia()` with named branches: `isDesktop` (≥ 861 px), `isPhone` (≤ 860 px), `reduceMotion`.
2. The `reduceMotion` branch creates no ScrollTrigger: everything is visible from the start.
3. Only `transform`, `opacity` and `clip-path`. Exceptions: the background colour of the gallery and the masks that melt it into the page, both measured.
4. Hidden initial states are set by JavaScript, so the page is complete without it.
5. Scroll-linked motion uses `scrub`. No `snap`.
6. Triggers are created in page order, or sorted, because the pinned sections move the ones below.
7. One main effect per section.

## 4. The studio (`Studio`)

Used by the hero and by every project page.

- The scene is a picture of 2576 × 1446 in two layers (room with transparent monitors, person). Everything is measured in its pixels.
- The monitors are real HTML fitted to the picture: `matrix3d` from the four corners for the side ones, a plain scale for the central one.
- The **camera** is one number that goes from stop to stop. Scale is interpolated geometrically and the position follows it, so the zoom feels constant.
- A stop says which monitor it frames, how much of the window it may fill (desktop and phone) and how much it moves aside to leave room for the text.
- Monitors that are not the subject of a stop are dimmed.
- The last stop enters the central monitor, laid out at window size so it is sharp when it arrives.
- Everything is measured again on resize.

## 5. The background (`Scenery`)

A fixed layer behind the page with three pictures and a colour. Each section names its picture; the picture dissolves in and out while the section passes. Sections are transparent. The gallery melts into it at both ends with a mask.

## 6. The gallery

- ≥ 861 px: the section is pinned and the list moves on `x`, with a scroll length equal to the distance it moves. The entrances inside each chapter use `containerAnimation`. The background goes from one project's colour to the next.
- A focused button outside the window scrolls its chapter into view.
- ≤ 860 px and reduced motion: stacked chapters.

## 7. Performance checklist (every motion spec)

- [ ] Production build measured: Lighthouse mobile ≥ 90, no long task over 200 ms while scrolling
- [ ] No layout shifts
- [ ] Nothing heavy loads before the first paint
- [ ] Going to another page and back leaves no duplicated trigger
- [ ] Reduced motion checked
