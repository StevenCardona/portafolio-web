# FE-04 — Project gallery

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-04-project-gallery` |
| Depends on | FE-03 |
| Repos touched | this repo |

## Goal

The ten featured projects pass horizontally, each with its colour, its capture and its story: what it is, what problem it solves and for whom. On phones they are stacked chapters.

## Scope

**In:** `ProjectGallery`, `ProjectChapter`, `ChapterIndicator`; background that takes each project's colour; soft entrance and exit into the page background; buttons, badges and status; keyboard focus that brings its chapter into view; phone and reduced-motion versions.
**Out:** the project page; preview videos, added as data when AS-02 delivers them.

## Tasks

- [x] 1. Chapter as an ordered list on the server.
- [x] 2. Horizontal movement and colour.
- [x] 3. Index to jump between projects.
- [x] 4. Keyboard, phone and reduced motion.
- [x] 5. Measure.

## Acceptance criteria

- [x] AC1 — The ten chapters match the wireframe at 1440 and 390 px (captures).
- [x] AC2 — "Ver detalles del proyecto" and the demo open in a new tab; clients show no code button (Playwright).
- [x] AC3 — The index jumps to the right chapter; Tab keeps the focused button on screen.
- [x] AC4 — An eleventh featured project appears with no code change (temporary fixture).
- [x] AC5 — No visible cut with the sections before and after (captures of both joins).
- [x] AC6 — Lighthouse mobile ≥ 90; no horizontal overflow on phones.

## Follow-ups

- FE-05: "Ver detalles del proyecto" already has its final address and shows the 404 page until the project pages exist.
- FE-08: measure again on an idle computer and on the published address.

## Close-out

2027-01-01. The ten featured projects pass sideways on desktop and are stacked on phones.

| AC | Evidence |
| --- | --- |
| AC1 | Chapters 1, 2, 5, 8 and 10 next to the wireframe at 1440 and 390 px. Also looked at in 360, 900, 1280 (reduced motion), 1366 × 650 and 1890 px: nothing cut, no overflow |
| AC2 | Browser test over the ten chapters, in the two sizes |
| AC3 | Browser tests: click on the index, and Tab through the buttons of four chapters, each one whole inside the window |
| AC4 | A copy of CarLedger with another name and colour: 11 chapters, 11 buttons, and the last one fills the window. Removed afterwards |
| AC5 | Captures of both joins next to the wireframe |
| AC6 | Lighthouse mobile without graphics card: `/` 91 and `/en` 90 with the computer at 50 to 70 % of load from other programs; accessibility, best practices and SEO 100; LCP 1.1 s; CLS 0. Alternating runs with and without the gallery gave the same score. No overflow from 360 to 1920 px |

- **Scrolling:** no long task on desktop; 73 ms at most in the gallery on a phone with CPU ÷ 4.
- **Weight of the first load:** 478 KB. The captures are requested as the visitor approaches them.
- **Checks:** lint, types, 53 unit tests, build and 68 browser tests green (4 desktop-only tests are skipped on phones).
- **Fixed on the way:** the language switch had lost the section of the hero and the projects since FE-03.
