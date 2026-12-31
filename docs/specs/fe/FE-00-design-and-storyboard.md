# FE-00 — Design and storyboard

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-00-design-and-storyboard` |
| Depends on | — (runs in parallel with GH-01 and AS-01) |
| Repos touched | this repo (`docs/design/`) |

> **Closed with a smaller scope (D-41).** Steven approved the interactive wireframes, which replace the moodboard, the direction and storyboard boards and the component sheet. There is no light theme, English is translated during development, and the 404 page is built with the foundation. The unchecked tasks and criteria below stay as a record of the original plan.

## Goal

The visual system and the experience are defined and approved before any section is built: palette, typography, tokens, project accents, a storyboard frame for every beat of knowledge base 06, and wireframes of every page at desktop and mobile. After this spec, building a section is execution, not design.

## Scope

**In:** install `frontend-design` and `web-design-guidelines` skills (and `taste-skill` only after reading it with Steven); moodboard (`docs/design/moodboard.md`); 2–3 palette + type directions shown to Steven side by side (an HTML board like CarLedger's `design-system/index.html`), one chosen; tokens for **both colour schemes** written in DESIGN.md §5 (D-26); project accents and surfaces per scheme (contrast-checked); the two flag SVGs (D-25); storyboard (`docs/design/storyboard/`) with one frame per beat of KB 06 §2 and §3; wireframes (`docs/design/wireframes/`, HTML) for home (all sections), case study, lab page, 404, at 1440 and 390; component sheet; wordmark/monogram direction and favicon.
**Out:** production code (FE-01+). The hero art itself (AS-01) — the storyboard uses the AS-01 images if ready, otherwise placeholders.

## Decisions

- Boards and wireframes as static HTML files using the tokens (`docs/design/shared/tokens.css`), like CarLedger: they open in any browser and the tokens move to code unchanged.
- The banned-pattern list of DESIGN.md §4 is a review checklist for every board.

## Tasks

- [x] 1. Install the design skills (pinned in `skills-lock.json`).
- [ ] 2. Moodboard: 8–12 references with "what to take" (KB 06 + DESIGN.md §2 sources).
- [ ] 3. Three directions board (palette, type pairing, a hero crop, a chapter crop); Steven chooses.
- [ ] 4. Tokens: colours for dark and light, type scale (desktop/mobile), spacing, radii, motion tokens → DESIGN.md §5 and `docs/design/shared/tokens.css`. The boards get a theme switch so every board can be seen in both schemes.
- [ ] 5. Project accents and surfaces for the six featured projects, for each scheme (AA on their surfaces).
- [ ] 6. Storyboard frames: hero beats (0, 20, 40, 55, 70, 85, 95 %), the hero-to-manifesto reveal in light mode (dark stage → light page), manifesto, gallery (entry, chapter, transition, exit), stack (idle, hover), workflow (step 1, step 4), timeline (line at the start, halfway, complete), lab, contact, case study blocks; mobile variants; reduced-motion frame of the hero.
- [x] 7. (Home and project page, dark.) Wireframes HTML: home (timeline included), case study, lab page, 404; desktop and mobile; home and one case study also in light.
- [ ] 8. Component sheet (buttons, badges, tech list, device frames, lab card, timeline entry with work/education markers, header with language switch (flags) and theme toggle, menu, footer, dialog) with all states, in both schemes. Flags `co.svg` and `us.svg` drawn and saved.
- [x] 9. Review against DESIGN.md §4 and `web-design-guidelines`; Steven approves.

## Acceptance criteria

- [x] AC1 — DESIGN.md §5 has every token; `tokens.css` matches it.
- [ ] AC2 — Every beat in KB 06 §2–§4 has a storyboard frame (checklist in the close-out maps beat → file).
- [ ] AC3 — Wireframes exist for the four pages at 1440 and 390 and open in the browser.
- [x] AC4 — (Dark only.) Every text/background pair in the tokens and project accents passes WCAG AA **in both schemes** (contrast report in the close-out).
- [ ] AC5 — No banned pattern of DESIGN.md §4 appears (review checklist signed by Steven).
- [x] AC6 — Steven approves the direction in writing (comment in the close-out).

## Follow-ups

- Before FE-01: update what still describes the discarded object: `frontend/motion.md`, `frontend/architecture.md`, `assets/pipeline.md`, `knowledge-base/08`, `glosario.md`, `coding-guidelines.md`, FE-03, FE-04, FE-07, FE-10, `AGENTS.md` and `README.md`. The same pass covers what D-35 to D-37 remove or change: header, manifesto, "How I work", MDX case studies, lab page and six featured projects (also in `content/workflow.md`, `seo.md`, FE-02, FE-05, FE-06 and FE-08).

## Close-out

**Progress (2026-12-31)** — moved ahead of phase 2 at Steven's request: he wants to see the whole design before anything is built. Waiting for his approval (AC6).

- First version: Steven approved the direction and asked for changes (D-35, D-36, D-37).
- Second version: Steven liked it and asked for a third one with a presentation taken from his CV, a realistic team chat, one continuous background and more detail per project (D-38, D-39, D-40).
- Third version, with real texts, links and motion: `docs/design/wireframes/` (`index`, `home` and one `project` template for the ten featured projects), and four PDFs in `wireframes/pdf/` (home and projects, desktop and mobile).
- Checked in Edge with real scroll. Home and project pages at 1440 × 900 and 390 × 844 (all ten); home also at 1890 × 900, 1920 × 1080, 1366 × 650, 1280 × 800 and 820 × 1180, and a sample of project pages at 1920 × 1080, 1366 × 650 and 820 × 1180: no console errors, no horizontal overflow.
- Hero: first stop fully readable at 600 px of scroll; at the three stops the text never touches the monitor on screens from 1280 px; 82 px or more between the buttons and the facts from 1280 px.
- Side index of the ten project pages: every link lands on its block and marks it, on a computer or a phone.
- Filter: 62 technologies, 35 projects; every count equals the visible cards. No client or private project links to code. "Ver detalles del proyecto" always opens a new tab.
- Links: 45 of 45 demos and repositories answer 200. LinkedIn blocks automated requests, so it was not verified this way.
- Technologies checked against the packages of each repository; the exceptions come from its documentation or from Steven.
- Keyboard (home): 48 stops, all on screen. Reduced motion: no hidden text; the content of the monitors is also normal text.
- Contrast: AA on every text over a plain colour. Text over the pictures measured on screenshots, against the brightest point behind it: home and two project pages, desktop and phone, no failures.
- Waiting for Steven: approval, what he uses each AI for (KB P-12), certificate files, real captures of AskAI, PrepWise and the Meza web panel.
