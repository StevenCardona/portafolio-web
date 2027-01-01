# FE-06 — Skills and technology filter

| Field | Value |
| --- | --- |
| Status | In progress |
| Branch | `spec/fe-06-skills-and-filter` |
| Depends on | FE-04 |
| Repos touched | this repo |

## Goal

"Qué sé hacer" shows Steven's eight areas with their tools and where he used them, and what he is learning. "Todos mis proyectos" lists the 35 projects and filters them by technology; a project appears under every technology it uses.

## Scope

**In:** `SkillsSection`; `ProjectExplorer` with counts computed from the content, 18 cards first and a button for the rest; cards that rearrange (Flip); phone and reduced-motion versions.
**Out:** search box, combined filters.

## Tasks

- [ ] 1. Skills section.
- [ ] 2. Counts and filtering, with unit tests.
- [ ] 3. Cards, filters and animation.
- [ ] 4. Phone, keyboard and reduced motion.
- [ ] 5. Measure.

## Acceptance criteria

- [ ] AC1 — Every technology lists exactly the projects that use it, and its count matches (test over the real content).
- [ ] AC2 — The filter works with mouse, keyboard and touch, and announces the result to screen readers.
- [ ] AC3 — Each card leads to its demo or its repository; private code is only a note.
- [ ] AC4 — All 35 projects are in the HTML, so search engines see them.
- [ ] AC5 — Lighthouse mobile ≥ 90.

## Follow-ups

## Close-out
