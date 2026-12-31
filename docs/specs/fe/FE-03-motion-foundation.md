# FE-03 — Motion foundation and scroll sequence

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-03-motion-foundation` |
| Depends on | FE-01; AS-01 scripts (a test sequence is enough; the real one can arrive later) |
| Repos touched | this repo |

## Goal

**Risk first:** the motion engine is set up and the hardest piece — the canvas frame sequence — is proven smooth and within budget on desktop and mobile, before any real section uses it. The primitives every section needs (`SmoothScroll`, `Reveal`, `SplitReveal`, `WordReveal`, `Parallax`, `ScrollSequence`, `useReducedMotion`) exist and follow [`../../context/frontend/motion.md`](../../context/frontend/motion.md).

## Scope

**In:** install GSAP (+ ScrollTrigger, SplitText, `@gsap/react`) and Lenis; install the official `gsap-*` skills and `core-web-vitals`; MCP `chrome-devtools` (verify package); `gsapSetup.ts`, `ClientProviders`, `SmoothScroll` with the Lenis ↔ ScrollTrigger sync and the pointer/reduced-motion conditions; refresh after fonts and poster; the anti-flash method for initial hidden states (decide and document in motion.md §3.4); motion tokens (`motionTokens.ts`) from DESIGN.md; the primitives of motion.md §4; `ScrollSequence` with the loading strategy of motion.md §5.2 (poster as LCP, keyframes, nearest-frame fallback, idle loading, `createImageBitmap`, DPR cap, save-data fallback, reduced-motion fallback, progress bar); a **development-only** test page `/[locale]/dev/motion` (excluded from production build and sitemap) that shows each primitive and the sequence with the AS-01 test or real frames.
**Out:** the real hero (FE-04) and other sections.

## Decisions

- The dev test page lives under a route that returns 404 in production (`notFound()` when `process.env.NODE_ENV === 'production'`), so it never ships content.
- If measurements show the canvas sequence cannot meet the budget on mobile, the mobile hero uses a short muted video or the plan B still image; decision recorded in `decisions.md` with the numbers.

## Tasks

- [ ] 1. Dependencies, skills, MCP.
- [ ] 2. Setup + providers + `SmoothScroll`.
- [ ] 3. Motion tokens; anti-flash method.
- [ ] 4. `Reveal`, `SplitReveal`, `WordReveal`, `Parallax`, `useReducedMotion` (each with its reduced-motion branch).
- [ ] 5. `ScrollSequence` (behaviour + loading strategy + fallbacks).
- [ ] 6. Dev test page.
- [ ] 7. Measure: Lighthouse mobile and desktop on the production build of a page with the sequence; Performance panel recording while scrolling (fps, long tasks); network waterfall (what loads before first paint).
- [ ] 8. Playwright: reduced motion shows the final image and no pinned element; route change home → dev page → home leaves no duplicated ScrollTriggers (count via `ScrollTrigger.getAll().length` exposed in dev).

## Acceptance criteria

- [ ] AC1 — Scrolling the test sequence is smooth: ≥ 55 fps average, no long task > 200 ms while scrolling, on Steven's laptop (Performance recording screenshot).
- [ ] AC2 — Network: before first paint only HTML, CSS, fonts, JS and the poster load; frames start after (waterfall screenshot).
- [ ] AC3 — Fast scroll to the end before frames load never shows a blank canvas (nearest frame shown).
- [ ] AC4 — With reduced motion: no Lenis, no pin, final image shown, all primitive texts fully visible.
- [ ] AC5 — With DevTools "Save-Data"/slow 3G: the sequence is skipped and the fallback is shown.
- [ ] AC6 — Lighthouse mobile on a production page containing the sequence ≥ 90; LCP element is the poster.
- [ ] AC7 — JS added by this spec (GSAP + Lenis + primitives) recorded; total initial JS still < 150 KB.

## Performance and accessibility

See ACs; numbers recorded in the close-out and in motion.md if they change a setting.

## Follow-ups

## Close-out
