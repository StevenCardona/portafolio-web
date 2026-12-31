# FE-07 — Stack, workflow and timeline sections

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-07-stack-workflow-timeline` |
| Depends on | FE-05 |
| Repos touched | this repo |

## Goal

Three sections that show breadth, method and path:

- **Stack constellation.** Technologies arrive and group by category. Choosing one lights up the projects that use it.
- **"Cómo trabajo".** A pinned sequence of six steps with real spec excerpts, showing the spec-driven, agent-assisted workflow that sets Steven apart.
- **"Trayectoria".** A vertical timeline of his work and education that draws itself as the visitor scrolls (D-27).

## Scope

**In:**

- `StackSection` (server: grouped list of technologies from `stack.json`, only those used by at least one project) + `TechConstellation` (client: entrance timeline from scattered positions, hover/focus/tap highlight via state, `TechnologyProjects` list with links to cases or repos).
- Guide text when nothing is selected; selection persists until another is chosen; Escape clears.
- `WorkflowSection` (server markup: ordered list of steps with title, text and excerpt) + client wrapper pinning ~200 vh on desktop and switching the active step by progress; excerpt card cross-fade.
- `TimelineSection` (server: an ordered list (`<ol>`) of `TimelineEntry` items from `getTimeline()`, with dates in `<time datetime>` formatted per locale, a work or education marker, organization, role, location, summary, highlights and `TechList`; same-organization consecutive entries joined as a promotion) + `TimelineLine` (client: the line drawn with `scaleY` on scroll, and each entry activated once when the line reaches it, KB 06 §2.6, motion §7).
- Mobile and reduced-motion variants (KB 06 §3–§4).
- Both colour schemes for all three sections.

**Out:** lab and contact (FE-08).

## Tasks

- [ ] 1. `getProjectsByTechnology()` usage + view models + tests (a technology used by no project is not shown).
- [ ] 2. Constellation markup (buttons with `aria-pressed`) + entrance + highlight.
- [ ] 3. Workflow markup + pin + active step.
- [ ] 4. Excerpts in `workflow.json` from a real AskAI spec (Steven approves the excerpts).
- [ ] 5. Timeline markup + date formatting util (`formatMonthYear`, with tests for es/en and `end: null`) + line and entry motion.
- [ ] 6. Mobile and reduced-motion variants.
- [ ] 7. Measure.

## Acceptance criteria

- [ ] AC1 — Choosing "Next.js" lists exactly the projects whose `stack` includes `nextjs` (unit test + visual).
- [ ] AC2 — The constellation works with mouse, keyboard (Tab + Enter/Space, Escape) and touch.
- [ ] AC3 — Workflow: each of the six steps becomes active in its scroll range (recording); on mobile it is a plain list.
- [ ] AC4 — Timeline: the seven entries of `timeline.json` appear newest first. Dates read "abr. 2026 – Actualidad" in es and "Apr 2026 – Present" in en. The two Platec roles are drawn as one promotion. The line draws with the scroll and every entry lights up once (recording).
- [ ] AC5 — Adding an entry to `timeline.json` adds it to the section with no code change, and an entry with `end` before `start` fails the build (demonstrated, then reverted).
- [ ] AC6 — Reduced motion: no entrance motion, no pin; all steps, excerpts and timeline entries visible, line complete.
- [ ] AC7 — All three sections pass contrast AA in dark and light (axe in Playwright, both `colorScheme` values).
- [ ] AC8 — Lighthouse mobile on the home still ≥ 90; constellation code loads with `next/dynamic` below the fold.

## Follow-ups

## Close-out
