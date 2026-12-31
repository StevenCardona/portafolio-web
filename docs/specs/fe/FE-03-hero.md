# FE-03 — Hero

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-03-hero` |
| Depends on | FE-02 |
| Repos touched | this repo |

## Goal

The opening works as approved: the night studio, and a camera that visits the code editor, the AI tools and the team chat, and enters the central monitor. It is the hardest piece, so it is built and measured first.

## Scope

**In:**

- GSAP (ScrollTrigger, SplitText, `@gsap/react`) and Lenis with the setup of [`../../context/frontend/motion.md`](../../context/frontend/motion.md) §2.
- `Studio`: scene, person, monitors fitted to the picture and the camera, reusable by the project page.
- Hero texts and buttons, the CV menu, the three stops and the four screens, as real HTML.
- The fixed background layer (`Scenery`), ready for the next sections.
- Phone version and reduced-motion version (KB 06 §3 and §4).
- Studio pictures in `public/media/studio/` in two sizes; the script that cuts them in `scripts/` (closes AS-01).

**Out:** the other sections.

## Tasks

- [ ] 1. Motion setup.
- [ ] 2. Pictures in two sizes.
- [ ] 3. `Studio` and its camera, with unit tests for the geometry.
- [ ] 4. The four screens.
- [ ] 5. Texts, buttons and stops.
- [ ] 6. Phone and reduced motion.
- [ ] 7. Measure and adjust.

## Acceptance criteria

- [ ] AC1 — Each stop matches the approved wireframe at 1440 and 390 px (captures side by side).
- [ ] AC2 — The first stop reads complete before 600 px of scroll.
- [ ] AC3 — Reduced motion shows the whole scene and the three texts below, with nothing pinned (Playwright).
- [ ] AC4 — Keyboard focus is never hidden behind the pinned hero (Playwright).
- [ ] AC5 — Lighthouse mobile ≥ 90, LCP < 2.5 s, CLS < 0.05; no long task over 200 ms while scrolling.
- [ ] AC6 — Going to another page and back leaves no duplicated trigger.

## Follow-ups

## Close-out
