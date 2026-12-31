# Frontend — Motion

How scroll-driven motion is built. What moves and when is decided in the storyboard ([`../knowledge-base/06-experiencia-inmersiva.md`](../knowledge-base/06-experiencia-inmersiva.md)); this document says **how**. Budgets: [`../knowledge-base/08-seo-y-rendimiento.md`](../knowledge-base/08-seo-y-rendimiento.md) §2. Assets: [`../assets/pipeline.md`](../assets/pipeline.md).

Decisions: D-06 (one engine: GSAP + Lenis + CSS), D-07 (hero as canvas sequence), D-09 (horizontal gallery only ≥ 1024 px), D-10 (performance budget as acceptance criteria).

Status: planned (foundation in FE-03).

---

## 1. Tools and where each one is used

| Tool | Used for | Never for |
| --- | --- | --- |
| **GSAP core + `useGSAP`** | Every scripted animation in React, with automatic cleanup | — |
| **ScrollTrigger** | Pinning, scrubbing, the horizontal gallery, triggers by visibility, `matchMedia` breakpoints | Simple hover effects |
| **SplitText** | Letter, word and line reveals (hero title, manifesto, contact) | Long paragraphs on mobile (split by lines only) |
| **Lenis** | Smooth scroll on desktop pointer devices | Touch devices (native scroll), reduced motion |
| **Canvas 2D** | The hero frame sequence | Anything else |
| **CSS transitions** | Hovers, focus, header show/hide, button states | Scroll-linked timelines |
| **CSS scroll-driven animations** (`animation-timeline: view()`) | Optional simple reveals of lab cards, behind `@supports` | Anything that must sync with GSAP |

GSAP and all its plugins are free for commercial use. Exact package names and versions are fixed in FE-03 with context7 and the official GSAP skills.

## 2. Setup (once)

```ts
// src/shared/motion/gsapSetup.ts  (sketch)
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
```

- Registered once in `providers/ClientProviders.tsx` (client), imported by the `[locale]/layout.tsx`.
- **Lenis ↔ ScrollTrigger sync** (official pattern): Lenis is driven by GSAP's ticker and tells ScrollTrigger on every scroll.

```ts
// inside SmoothScroll (sketch)
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(updateLenis);          // updateLenis = (time) => lenis.raf(time * 1000)
gsap.ticker.lagSmoothing(0);
```

- Lenis is created only when `(pointer: fine) and (prefers-reduced-motion: no-preference)`; otherwise native scroll.
- Anchor links (header, chapter indicator) scroll through `lenis.scrollTo` when Lenis exists, `element.scrollIntoView` otherwise.
- `ScrollTrigger.refresh()` after fonts load (`document.fonts.ready`) and after the hero poster is decoded, so pin positions are right.

## 3. Rules for every animation

1. **Inside `useGSAP` with a `scope` ref**, so selectors are scoped and everything is reverted on unmount.
2. **Inside `gsap.matchMedia()`** with these conditions:

   ```ts
   const conditions = {
     isDesktop: '(min-width: 1024px)',
     isMobile: '(max-width: 1023px)',
     reduceMotion: '(prefers-reduced-motion: reduce)',
   };
   ```

   The `reduceMotion` branch sets final states (`gsap.set`) and creates no ScrollTrigger.
3. **Only `transform`, `opacity`, `clip-path`** (and SVG `stroke-dashoffset` for line drawing). Never layout properties.
4. **Initial hidden states are set by JavaScript**, not CSS, so content is visible if JS fails. To avoid a flash, sections that animate in start with a `data-motion="pending"` attribute set by an inline script before paint, removed by `gsap.set` — `[FE-03 decides the exact anti-flash method]`.
5. `scrub: true` or a small number (`0.5`–`1`) for scroll-linked motion; no `snap` that fights the user.
6. Pinned sections use `pin: true` with `pinSpacing` and `anticipatePin: 1`; their scroll length is a setting (`end: '+=300%'`), documented per section.
7. `will-change: transform` only on elements while they animate (GSAP's `force3D` is enough in most cases).
8. One main effect per section (storyboard §1.4).

## 4. Primitives (`src/shared/motion/`)

| Component / hook | What it does | Props (main) |
| --- | --- | --- |
| `SmoothScroll` | Creates Lenis and syncs it with ScrollTrigger (§2) | — |
| `Reveal` | Fade + rise (or a direction) when the element enters the viewport | `from` (`up · left · right · scale`), `delay`, `stagger` for children |
| `SplitReveal` | Splits a heading into chars, words or lines and reveals them | `by` (`chars · words · lines`), `trigger` (`load · view`) |
| `WordReveal` | Scroll-scrubbed word opacity (15 % → 100 %) for the manifesto | `start`, `end` |
| `Parallax` | Moves an element at a different speed than the scroll | `speed` |
| `ScrollSequence` | The canvas frame sequence (§5) | `frames`, `poster`, `finalImage`, `scrollLength`, `onProgress` |
| `useReducedMotion` | Boolean from the media query, reactive | — |

Section-specific motion (gallery, constellation, workflow steps) lives in its module, built on the same rules.

## 5. `ScrollSequence` — the hero canvas

### 5.1 Behaviour

- Markup: a pinned wrapper with the poster `<img>` (server-rendered, `fetchpriority="high"`, it is the LCP) and a `<canvas>` on top that takes over once the first frame is drawn.
- Scroll progress (0–1) of the pinned section → frame index through an easing map (the sequence finishes at ~85 % of the section, storyboard §2.1).
- Drawing: on `requestAnimationFrame`, only when the index changed; `drawImage` with **cover** fit; canvas size = CSS size × `min(devicePixelRatio, 2)`; redraw on resize (debounced).
- If the target frame is not loaded yet, draw the **nearest loaded frame** (search outward); never clear to blank.
- `onProgress(progress)` feeds the layer labels and the closing line (they are DOM, animated by the hero's own timeline from `hero.json` beats).

### 5.2 Loading strategy

| Order | What | When |
| --- | --- | --- |
| 1 | Poster (`poster.avif`) | In the HTML, priority |
| 2 | Keyframes: every 10th frame | After `load` event (or immediately after hydration if `load` already fired) |
| 3 | Frames around the current position | As the user scrolls |
| 4 | All remaining frames | `requestIdleCallback` batches of ~10 |

- Frames decoded with `createImageBitmap` (off main thread where supported); kept in an array of bitmaps.
- Desktop and mobile load **different folders** (`desktop/` 1920 px, `mobile/` 960 px), chosen once by `matchMedia`.
- On `navigator.connection.saveData` or `effectiveType` 2g/3g: skip the sequence, show the final image with a CSS layered animation (plan B of knowledge base 07 §3).
- Reduced motion: no canvas, show `final.avif` and all layer labels.
- A thin progress bar (top of the hero) shows loaded/total; it fades out at 100 %.

### 5.3 Settings

From `content/sections/hero.json`: frame counts per device, scroll length (`300vh` desktop, `200vh` mobile), layer beats, background colour (must equal the DESIGN.md token so edges are invisible).

## 6. Horizontal gallery (`modules/projects/ProjectGallery`)

### 6.1 Desktop (≥ 1024 px)

```ts
// sketch inside matchMedia isDesktop
const track = trackRef.current;
const distance = track.scrollWidth - window.innerWidth;

const horizontalTween = gsap.to(track, {
  x: -distance,
  ease: 'none',
  scrollTrigger: {
    trigger: sectionRef.current,
    pin: true,
    scrub: 1,
    end: () => `+=${distance}`,
    invalidateOnRefresh: true,
  },
});
```

- Each chapter's inner motion (parallax name, preview scale, text stagger, stack icons) uses `containerAnimation: horizontalTween` so it triggers by horizontal position.
- **Colour:** each chapter exposes `--accent`/`--accent-surface`; the section background interpolates between the two neighbouring chapters' surfaces as progress moves (`gsap.utils.interpolate`), set on the section as CSS variables. Each chapter carries both colour sets (`--accent-dark`, `--accent-light`, `--surface-dark`, `--surface-light`, built by `cssVarsFromTheme()`), and the interpolation reads the set of the active colour scheme. When the theme changes, the progress callback runs once to repaint with the new set (subscribe to the theme value, no ScrollTrigger refresh needed).
- **Previews:** the chapter closest to the centre plays its video; others pause (`onToggle` of each chapter's trigger). Videos start loading when the chapter is within one viewport.
- **Indicator:** `ChapterIndicator` reads progress → active chapter; clicking a name scrolls to `section.start + chapterIndex × chapterWidth` (via Lenis).
- **Keyboard:** when focus enters a chapter that is off-screen, scroll so it is centred (`focusin` handler).

### 6.2 Mobile and tablet (< 1024 px)

No pin, no horizontal movement: chapters are stacked full-height sections with a `Reveal` for text and preview; colour changes per chapter by its own background. Previews play only while visible.

### 6.3 Reduced motion

Stacked layout like mobile, no reveals, posters with a play button.

## 7. Other sections (summary)

| Section | Technique |
| --- | --- |
| Manifesto | Pinned ~150 vh; `WordReveal` scrubbed; `StatCounter` tweens a number object and writes `textContent` (rounded), triggered once |
| Stack | One timeline on enter: icons from random offsets (`gsap.utils.random`) to their grid place with stagger; hover/focus via React state + CSS classes (opacity) — no GSAP for the highlight |
| Workflow | Pinned ~200 vh; progress → active step index (state); excerpt card cross-fades (CSS opacity transition) |
| Timeline | Not pinned. The line is a `scaleY` 0 → 1 tween with `transform-origin: top`, scrubbed from the section's top at 70 % of the viewport to its bottom at 70 %. Each entry has its own trigger at the same point: on enter it adds an "active" class (marker colour through CSS) and plays a short `Reveal`, once. Mobile uses the same code; reduced motion shows the line full and every entry visible |
| Lab cards | `Reveal` or CSS `animation-timeline: view()` behind `@supports` |
| Contact | `SplitReveal` by lines with a mask; `MagneticButton` uses `gsap.quickTo` on `x`/`y`, only `(pointer: fine)` |
| Case study | `ArchitectureDiagram` draws SVG strokes (`stroke-dashoffset`) on enter; `CaseIndex` uses IntersectionObserver for the active block; page transition with the View Transitions API if Next.js supports it cleanly (FE-06), else a simple fade |
| Header | CSS transform toggled by scroll direction (small client hook), not GSAP |
| Theme change | CSS only: `background-color`, `color` and `border-color` transition ~200 ms on `html`, disabled under reduced motion. No GSAP |

## 8. Performance checklist (every motion spec)

- [ ] Production build measured: Lighthouse mobile ≥ 90, no long tasks > 200 ms while scrolling (Performance panel recording)
- [ ] 60 fps while scrolling through the section on a mid laptop (Performance panel), no layout shifts
- [ ] Only transform/opacity/clip-path animated
- [ ] Nothing heavy loads before first paint; frames and videos lazy as specified
- [ ] All triggers cleaned on route change (navigate home → case → home twice; no duplicated pins, no console errors)
- [ ] Reduced motion branch verified
