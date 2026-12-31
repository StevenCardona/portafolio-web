# FE-06 — Case studies

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-06-case-studies` |
| Depends on | FE-05, AS-02 |
| Repos touched | this repo; featured repos' READMEs (portfolio link line) |

## Goal

Each featured project has a case study page, in Spanish and English, that a technical lead can read in three minutes: problem, product, architecture (animated diagram), key decisions, AI, results and known limits, stack, and a strong "next project" block — written from each project's real documentation, never invented.

## Scope

**In:**

- Route `/[locale]/projects/[slug]` (served as `/proyectos/<slug>` and `/en/projects/<slug>`), static params from featured projects, `dynamicParams = false`.
- `CaseStudyScreen`: `CaseHeader` (name, tagline, group, year, status, role, buttons, cover/preview), `CaseIndex` (sticky index with active block), MDX body with the allowed components (`Screenshot`, `Callout`, `ArchitectureDiagram`), stack by layer, `NextProject`.
- `ArchitectureDiagram` per project: SVG of its layers (from each project's architecture doc), stroke-drawing on enter, readable without animation.
- Full case texts `case.es.mdx` / `case.en.mdx` for the six projects, from the sources listed in KB 03 §2.1 (decisions from each project's `decisions.md`, limits from its overview/README).
- Transition from the gallery chapter to the case header: View Transitions if Next.js supports it cleanly (checked with context7), else a simple fade (decision recorded).
- Portfolio link line added to each featured repo's README (each repo's flow).

**Out:** comments, related posts, anything not in KB 05 §3.

## Decisions

- Diagrams are hand-made SVG components (one per project), not a diagram library: few diagrams, full control of style and motion.

## Tasks

- [ ] 1. Route, params, metadata stub (complete in FE-09).
- [ ] 2. Case layout components.
- [ ] 3. Six diagrams.
- [ ] 4. Write the six cases (es first, then en); Steven reviews every one.
- [ ] 5. Transition from the gallery.
- [ ] 6. Next-project block (wraps from last to first).
- [ ] 7. README links in the featured repos.
- [ ] 8. Playwright: every case renders in both locales, all internal links resolve, no console errors.
- [ ] 9. Measure.

## Acceptance criteria

- [ ] AC1 — Six cases × two locales render; unknown slug → 404 (Playwright).
- [ ] AC2 — Every claim in a case can be traced to the project's docs (Steven's review checklist per case in the close-out); no invented metric.
- [ ] AC3 — Diagram draws on enter; with reduced motion it is fully drawn; it is understandable without colour.
- [ ] AC4 — Index highlights the active block while scrolling; keyboard can reach every link.
- [ ] AC5 — "Next project" goes through all six in gallery order and back to the first.
- [ ] AC6 — Lighthouse mobile ≥ 90, Accessibility 100 on two cases (one product, one client).

## Follow-ups

## Close-out
