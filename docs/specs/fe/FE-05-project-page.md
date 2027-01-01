# FE-05 — Project page

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-05-project-page` |
| Depends on | FE-04 |
| Repos touched | this repo |

## Goal

Each featured project has its own page in both languages: the same studio with the project on the monitors, then the captures and how it is built, with a side index.

## Scope

**In:** route `/proyectos/[slug]` and `/en/projects/[slug]`; `Studio` with the project's screens; the blocks of KB 05 §3 (look inside, how it works, architecture, technologies, AI, quality and security); sticky side index, a scrolling row on phones; next project; phone and reduced-motion versions.
**Out:** new texts: they come from FE-02.

## Tasks

- [x] 1. Route, static parameters and localized pathnames.
- [x] 2. Studio screens for a project.
- [x] 3. Blocks and architecture diagram.
- [x] 4. Side index.
- [x] 5. Next project; phone and reduced motion.
- [x] 6. Measure.

## Acceptance criteria

- [x] AC1 — Ten pages in two languages are prerendered; an unknown project answers 404.
- [x] AC2 — The language switch goes to the same project.
- [x] AC3 — The AI block appears only in projects that use it; no roadmap, no decisions, no client code.
- [x] AC4 — The side index marks the section being read and works with the keyboard, in the ten pages (Playwright).
- [x] AC5 — Adding a featured project needs only data.
- [x] AC6 — Lighthouse mobile ≥ 90 and Accessibility 100 on one own product and one client.

## Follow-ups

- FE-07: the blurred city behind the blocks arrives with `Scenery`; until then the page is plain night.
- FE-08: social image, structured data and sitemap of these pages; repeat Lighthouse on an idle computer.
- AS-02: real captures of AskAI, PrepWise and Unblock. Until then their pages say that the picture is the design.

## Close-out

2027-01-01. Ten project pages in two languages, filled from `project.json`.

| AC | Evidence |
| --- | --- |
| AC1 | The build prerenders 20 pages. `/proyectos/no-existe`, `/proyectos/azura` (listed, without a page) and `/en/projects/not-here` answer 404 in their language (browser test) |
| AC2 | Browser test: from "Arquitectura" of AskAI to `/en/projects/askai#arquitectura` |
| AC3 | Browser test over the ten pages: the AI block in five, no link to GitHub in the two clients. The template has no roadmap or decisions |
| AC4 | Browser test over the ten pages, desktop and phone: Enter on each link takes to its block and marks it, and only it |
| AC5 | A copy of CarLedger with another name: its two pages were generated and Unblock led to it. Removed afterwards |
| AC6 | Lighthouse mobile without graphics card: CarLedger 91 and 95 (92 in English), Asdeoccidente 95 and 92; accessibility, best practices and SEO 100; LCP 1.1 s; CLS 0; 416 to 422 KB |

- **Design:** CarLedger, AskAI, Asdeoccidente and Meza next to the wireframe at ten moments (1440 px), and two of them at 390 px. First view of the ten pages at 320, 360, 820, 900, 1366 × 650 and 1890 px.
- **Different from the wireframe:** the buttons take the colour of the project, as in the gallery; a project without captures shows its cover with a note instead of an empty block; long names are smaller on phones so they are not cut.
- **Scrolling the whole page:** no long task on desktop nor on a phone with CPU ÷ 4; 95 % of the frames in 17 ms.
- **Checks:** lint, types, 54 unit tests, build, `npm audit`, `assets:check` and 124 browser tests green (4 desktop-only tests are skipped on phones).
- **Shared with the hero:** `StudioOpening`, `createCameraTimeline` and `MonitorPanel` came out of the hero, which looks and moves as before.
