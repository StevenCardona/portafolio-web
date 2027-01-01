# Frontend — Motion

How scroll-driven motion is built. What moves and when is decided in the storyboard ([`../knowledge-base/06-experiencia-inmersiva.md`](../knowledge-base/06-experiencia-inmersiva.md)); this document says **how**. The approved code to port is in [`../../design/wireframes/assets/`](../../design/wireframes/assets/) (`studio.js`, `home.js`, `project.js`, `common.js`). Budgets: [`../knowledge-base/08-seo-y-rendimiento.md`](../knowledge-base/08-seo-y-rendimiento.md) §2.

Decisions: D-06 (one engine: GSAP + Lenis + CSS), D-10 (budget as acceptance criteria), D-30 (still studio with a camera), D-39 (one background).

Status: approved in the wireframes; built from FE-03 to FE-07.

---

## 1. Tools and where each one is used

| Tool | Used for |
| --- | --- |
| **GSAP** | Every scripted animation, started by `useLazyMotion` and undone when the component leaves |
| **ScrollTrigger** | Camera of the hero, horizontal gallery, background, entrances |
| **Lenis** | Smooth scroll with a mouse or trackpad; touch keeps the native scroll |
| **CSS transitions** | Hover, focus, menus |
| **IntersectionObserver** | Section marked in the side index of a project page |

GSAP and its plugins are free for commercial use. SplitText and Flip are not used (D-48).

## 2. Setup (once)

- Plugins are registered in `src/shared/motion/gsapSetup.ts`, with `ignoreMobileResize`, so the browser bar of a phone does not move the page.
- **GSAP and Lenis are downloaded after the page has loaded**: a client component calls `useLazyMotion(loadMotion)`, where `loadMotion` does the `import()` of a plain function that receives the element, animates it and returns how to undo it (`HeroMotion` → `animateHero`). They are not part of the initial JavaScript (KB 08 §2).
- A section below the first view passes `{ waitsUntilNear: true }`: its motion starts when the visitor is one window away. Not for the gallery: a keyboard or an address can enter it before that.
- Entrances use `revealOnEnter` (any group of elements) and `revealTitles` (a title rises from behind an edge). Both prepare the whole group at once.
- `SmoothScroll` wraps every page in `PageShell`. Lenis runs on GSAP's ticker and tells ScrollTrigger on every scroll (official pattern), only without `prefers-reduced-motion`.
- The conditions are in `mediaQueries.ts`; the style sheets write the same ones.

## 3. Rules for every animation

1. Inside `gsap.matchMedia(root)` with named conditions: `canMove` (no reduced motion) and `isPhone` (≤ 860 px). What the function returns undoes everything.
2. Without `canMove` nothing is created: everything is visible from the start.
3. Only `transform`, `opacity` and `clip-path`. Exceptions: the background colour of the page and of the gallery, and the masks that melt the gallery into the page, all measured.
4. The page is complete without JavaScript: hidden initial states are set by JavaScript, or in CSS under `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`.
5. The text of the first view is never invisible at the start: a fade from 0 delays the LCP by more than a second. It may slide.
6. Scroll-linked motion uses `scrub`. No `snap`.
7. A section that stays in the window uses `position: sticky` inside a tall track, both in CSS, so nothing jumps when the JavaScript arrives.
8. Triggers are created in page order, or sorted, if a section is pinned with ScrollTrigger.
9. One main effect per section.
10. Read first, write later: one tween for a group of elements, not one for each. A tween per element makes the browser lay the page out every time.

## 4. The studio (`Studio`)

Used by the hero and by every project page.

- The scene is a picture of 2576 × 1446 in two layers (room with transparent monitors, person). Everything is measured in its pixels.
- The monitors are real HTML fitted to the picture: `matrix3d` from the four corners for the side ones (`getCornerTransform`, on the server), a plain scale for the central one.
- The first view is drawn only with CSS (container units), so it is complete before any JavaScript. `createStudioCamera` moves it afterwards.
- The **camera** is one number that goes from stop to stop. Scale is interpolated geometrically and the position follows it, so the zoom feels constant.
- A stop says which monitor it frames, how much of the window it may fill (desktop and phone) and how much it moves aside to leave room for the text.
- Monitors that are not the subject of a stop are dimmed.
- The last stop enters the central monitor, laid out at window size so it is sharp when it arrives.
- Everything is measured again on resize.
- On phones the side screens are outside the first view: `content-visibility: hidden` until the camera approaches them. It halves the layout time of the page load.
- No blur or SVG filter inside the scene: it is drawn again on every zoom.

## 5. The background (`Scenery`)

- A fixed layer behind the page with a colour and the pictures that the page asks for (`<Scenery scenes={['city', 'lights', 'coast']} />`). Sections are transparent over it.
- A section names its picture in `data-scene` and its colour in `data-tone` (a token of `globals.css`). `animateScenery` shows the picture while the section passes and changes the colour when it crosses the middle of the window.
- How much of each picture is seen is in `Scenery.module.css`: the text over it must pass AA contrast.
- With reduced motion or without JavaScript, the city stays behind the whole page.
- The gallery melts into it at both ends with a mask, and the contact picture with another one.

### Career, studies and contact

- `animateCareer`: the line of each company is drawn with the scroll and lights its roles when it reaches them.
- `animateStudies`: the certificates arrive one after the other.
- `animateContact`: the picture of the dawn moves away while the section arrives. The section goes on behind the footer (`--footer-height`).

## 6. The gallery

- ≥ 861 px: the section is sticky and the list moves sideways (`animateGallery`), with a scroll length equal to the distance it moves, written in CSS from the number of chapters. The entrances inside each chapter use `containerAnimation`. Each chapter carries its colour.
- The index, a focused button and an address such as `/#askai` scroll the page to the chapter.
- The browser does not load pictures that are at one side of the window: `animateGallery` asks for those of the next two chapters.
- ≤ 860 px, reduced motion and no JavaScript: stacked chapters, and each colour melts into the page.

## 7. The project page

- `animateProjectPage`: the camera visits the left monitor (what it is), the right one (how it is made) and enters the product. On phones the left monitor, which is tall, shows both texts one after the other.
- The same texts are below the scene for assistive technologies, and for everybody with reduced motion or without JavaScript.
- Elements with `data-reveal` rise once when they enter.
- `BlockIndex` is not GSAP: it marks the block being read also with reduced motion.

## 8. Skills and the technology filter

- `animateSkills`: the titles rise and the tools of each area arrive one after the other.
- `rearrangeCards` measures the cards, applies the filter, measures again and moves each card from its old place to the new one. Only cards near the window move, and the cards that leave disappear at once.
- The change is applied with `flushSync`, so the second measure sees the new list. A filter in the middle of another one starts from where the cards are.

## 9. Performance checklist (every motion spec)

- [ ] Production build measured: Lighthouse mobile ≥ 90, no long task over 200 ms while scrolling
- [ ] No layout shifts
- [ ] Nothing heavy loads before the first paint
- [ ] Going to another page and back leaves no duplicated trigger
- [ ] Reduced motion checked
