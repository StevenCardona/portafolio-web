# FE-06 — Skills and technology filter

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-06-skills-and-filter` |
| Depends on | FE-04 |
| Repos touched | this repo |

## Goal

"Qué sé hacer" shows Steven's eight areas with their tools and where he used them, and what he is learning. "Todos mis proyectos" lists the 35 projects and filters them by technology; a project appears under every technology it uses.

## Scope

**In:** `SkillsSection`; `ProjectExplorer` with counts computed from the content, 18 cards first and a button for the rest; cards that rearrange; phone and reduced-motion versions.
**Out:** search box, combined filters.

## Tasks

- [x] 1. Skills section.
- [x] 2. Counts and filtering, with unit tests.
- [x] 3. Cards, filters and animation.
- [x] 4. Phone, keyboard and reduced motion.
- [x] 5. Measure.

## Acceptance criteria

- [x] AC1 — Every technology lists exactly the projects that use it, and its count matches (test over the real content).
- [x] AC2 — The filter works with mouse, keyboard and touch, and announces the result to screen readers.
- [x] AC3 — Each card leads to its demo or its repository; private code is only a note.
- [x] AC4 — All 35 projects are in the HTML, so search engines see them.
- [x] AC5 — Lighthouse mobile ≥ 90.

## Follow-ups

- FE-07: the blurred city behind "Qué sé hacer" comes with `Scenery`.
- FE-08: on a phone with CPU ÷ 4, preparing the hero and the gallery right after the load is one task of about 600 ms. It happens once and does not come from this spec.
- FE-08: listen to the filter with NVDA.

## Close-out

2027-01-01. The eight areas, what Steven is learning, and the 35 projects with their filter.

| AC | Evidence |
| --- | --- |
| AC1 | Browser test over the real content, desktop and phone: each of the 62 technologies is clicked, and its projects and its count are the ones of `content/` |
| AC2 | Browser tests with click, on the phone profile, and with the keyboard only. The result is in a status element (`<output>`); checked by test, not yet heard with a screen reader |
| AC3 | Browser tests: links to demos and code open in a new tab, and neither language links the code of a client |
| AC4 | Browser test without JavaScript: the 35 projects are visible and there is no filter |
| AC5 | Lighthouse mobile without graphics card: 94 and 98 in Spanish; in English seven runs, median 93 (83 while other commands ran, then 94, 93, 95, 89 and 90 in a row). The computer was at 66 % of its CPU, so FE-08 repeats it on an idle one. Accessibility, best practices and SEO 100; LCP 1.2 to 1.3 s; CLS 0; 491 KB |

- **Design:** compared with the wireframe at 1440 and 390 px; also checked at 360, 820, 1366 × 650 and 1890 px and with reduced motion, without overflow.
- **Different from the plan:** no Flip and no SplitText (D-48). Filtering on a phone with CPU ÷ 4 went from 1.1–1.4 s to about 130 ms; on desktop there is no long task.
- **Scrolling:** once the motion is ready, no task over 180 ms on that phone and none on desktop.
- **Checks:** lint, types, 55 unit tests, build, `npm audit`, `assets:check` and 136 browser tests green (4 desktop-only tests are skipped on phones).
