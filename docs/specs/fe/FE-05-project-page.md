# FE-05 — Project page

| Field | Value |
| --- | --- |
| Status | In progress |
| Branch | `spec/fe-05-project-page` |
| Depends on | FE-04 |
| Repos touched | this repo |

## Goal

Each featured project has its own page in both languages: the same studio with the project on the monitors, then the captures and how it is built, with a side index.

## Scope

**In:** route `/proyectos/[slug]` and `/en/projects/[slug]`; `Studio` with the project's screens; the blocks of KB 05 §3 (look inside, how it works, architecture, technologies, AI, quality and security); sticky side index, a scrolling row on phones; next project; phone and reduced-motion versions.
**Out:** new texts: they come from FE-02.

## Tasks

- [ ] 1. Route, static parameters and localized pathnames.
- [ ] 2. Studio screens for a project.
- [ ] 3. Blocks and architecture diagram.
- [ ] 4. Side index.
- [ ] 5. Next project; phone and reduced motion.
- [ ] 6. Measure.

## Acceptance criteria

- [ ] AC1 — Ten pages in two languages are prerendered; an unknown project answers 404.
- [ ] AC2 — The language switch goes to the same project.
- [ ] AC3 — The AI block appears only in projects that use it; no roadmap, no decisions, no client code.
- [ ] AC4 — The side index marks the section being read and works with the keyboard, in the ten pages (Playwright).
- [ ] AC5 — Adding a featured project needs only data.
- [ ] AC6 — Lighthouse mobile ≥ 90 and Accessibility 100 on one own product and one client.

## Follow-ups

## Close-out
