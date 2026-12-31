# FE-04 — Project gallery

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-04-project-gallery` |
| Depends on | FE-03 |
| Repos touched | this repo |

## Goal

The ten featured projects pass horizontally, each with its colour, its capture and its story: what it is, what problem it solves and for whom. On phones they are stacked chapters.

## Scope

**In:** `ProjectGallery`, `ProjectChapter`, `ChapterIndicator`; background that takes each project's colour; soft entrance and exit into the page background; buttons, badges and status; keyboard focus that brings its chapter into view; phone and reduced-motion versions.
**Out:** the project page; preview videos, added as data when AS-02 delivers them.

## Tasks

- [ ] 1. Chapter as an ordered list on the server.
- [ ] 2. Horizontal movement and colour.
- [ ] 3. Index to jump between projects.
- [ ] 4. Keyboard, phone and reduced motion.
- [ ] 5. Measure.

## Acceptance criteria

- [ ] AC1 — The ten chapters match the wireframe at 1440 and 390 px (captures).
- [ ] AC2 — "Ver detalles del proyecto" and the demo open in a new tab; clients show no code button (Playwright).
- [ ] AC3 — The index jumps to the right chapter; Tab keeps the focused button on screen.
- [ ] AC4 — An eleventh featured project appears with no code change (temporary fixture).
- [ ] AC5 — No visible cut with the sections before and after (captures of both joins).
- [ ] AC6 — Lighthouse mobile ≥ 90; no horizontal overflow on phones.

## Follow-ups

## Close-out
