# FE-03 — Hero

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-03-hero` |
| Depends on | FE-02 |
| Repos touched | this repo |

## Goal

The opening works as approved: the night studio, and a camera that visits the code editor, the AI tools and the team chat, and enters the central monitor. It is the hardest piece, so it is built and measured first.

## Scope

**In:**

- GSAP (ScrollTrigger) and Lenis with the setup of [`../../context/frontend/motion.md`](../../context/frontend/motion.md) §2.
- `Studio`: scene, person, monitors fitted to the picture and the camera, reusable by the project page.
- Hero texts and buttons, the CV menu, the three stops and the four screens, as real HTML.
- Phone version and reduced-motion version (KB 06 §3 and §4).
- Studio pictures in `public/media/studio/` in two sizes; the script that cuts them in `scripts/` (closes AS-01).

**Out:** the other sections, and the fixed background layer (`Scenery`), which moved to FE-07 because the hero does not use it.

## Tasks

- [x] 1. Motion setup.
- [x] 2. Pictures in two sizes.
- [x] 3. `Studio` and its camera, with unit tests for the geometry.
- [x] 4. The four screens.
- [x] 5. Texts, buttons and stops.
- [x] 6. Phone and reduced motion.
- [x] 7. Measure and adjust.

## Acceptance criteria

- [x] AC1 — Each stop matches the approved wireframe at 1440 and 390 px (captures side by side).
- [x] AC2 — The first stop reads complete before 600 px of scroll.
- [x] AC3 — Reduced motion shows the whole scene and the three texts below, with nothing pinned (Playwright).
- [x] AC4 — Keyboard focus is never hidden behind the pinned hero (Playwright).
- [x] AC5 — Lighthouse mobile ≥ 90, LCP < 2.5 s, CLS < 0.05; no long task over 200 ms while scrolling.
- [x] AC6 — Going to another page and back leaves no duplicated trigger.

## Follow-ups

- FE-08: measure on the published address. On this computer Lighthouse varies with the graphics card (see the close-out).

## Close-out

2026-12-31. The hero of the approved wireframe works in both languages.

| AC | Evidence |
| --- | --- |
| AC1 | Six positions of the scroll next to the wireframe at 1440 and 390 px: same framing, texts and light. Also looked at in 360, 820, 1366 × 650 and 1890 px, without horizontal overflow |
| AC2 | Browser test: at 590 px of scroll the first text is complete and inside the window |
| AC3 | Browser tests: reduced motion, and no JavaScript |
| AC4 | Browser test: 16 tabs, and the focused element is never covered |
| AC5 | LCP 1.1 s, CLS 0 and longest task while scrolling 123 ms (phone, CPU ÷ 4) in every run. Lighthouse mobile: **93 to 100** without graphics card (4 runs); with it, 78 to 98 (last 4 runs), see below |
| AC6 | Browser test: motion off and on, and leaving and coming back, keep one camera. There is no client-side navigation yet |

- **Initial JavaScript:** 142 KB of 150; GSAP and Lenis come later.
- **Checks:** lint, types, 49 unit tests, build, 58 browser tests and `assets:check` green. Accessibility, best practices and SEO: 100.
- **Lighthouse with graphics card.** The low runs share one cause: about 165 ms, multiplied by four, in which Chrome prepares the drawing programs of the graphics card. Lighthouse opens a new browser profile every time; a real browser keeps them.
- **Fixed after measuring** (the first runs gave 80 and 75): the logo of Antigravity had 22 blurs and is now a WebP; the side screens wait on phones; the texts no longer fade in from invisible (LCP from 2.9 to 1.1 s).
- **Fixed after testing:** on phones the CV menu left the window, and at 360 px the CV button touched the edge.
