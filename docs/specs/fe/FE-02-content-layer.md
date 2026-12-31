# FE-02 — Content layer

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-02-content-layer` |
| Depends on | FE-01; GH-02/GH-03 for final repo links (else `null` + follow-up) |
| Repos touched | this repo |

## Goal

The portfolio's "API" exists: `content/` holds every featured project, the lab projects, learning repos, stack, site data and section texts; `src/content/` validates it with zod and exposes the typed functions of [`../../context/content/architecture.md`](../../context/content/architecture.md) §5. A wrong field fails the build with a clear message. Steven can change any link or text by editing a file.

## Scope

**In:**

- Schemas (`src/content/schemas/`) for `localizedText`, project (with `demo`, `preview`, `media`, `theme` per colour scheme), technology, site, learning repo, timeline entry, hero settings, workflow steps — all `.strict()`.
- `loadContent()` (fs, cached once per build) + validation rules of content/architecture §4, with errors that name file and field.
- The functions of §5, one per file, `server-only`.
- `content/stack.json` with every technology used by any project or timeline entry (ids from KB 03 and KB 02 §5.4), icons (`si:` or `local:`), categories; missing icons as SVG in `public/icons/tech/`.
- `content/projects/<slug>/project.json` for the 6 featured, the lab projects of KB 03 §3 and the non-featured client projects of KB 03 §3.1 (client projects with `links.repo: null`, D-23), texts from each project's own docs (sources in KB 03 §2.1); `case.es.mdx` / `case.en.mdx` **skeletons** with the fixed headings (full text in FE-06).
- `content/site.json` (only confirmed fields of KB 02; unknown ones omitted, not invented), `timeline.json` (the seven entries of KB 02 §5.4, es/en), `learning.json`, `sections/hero.json` (labels and beats from KB 06 §2.1), `sections/workflow.json` (steps; excerpts from an AskAI spec).
- Media references allowed to be missing **only** behind a development flag until AS-02 (`CONTENT_ALLOW_MISSING_MEDIA=true` in dev; never in CI/production) — or placeholder files; decided in the spec plan.
- `localize()`, `cssVarsFromTheme()`, `getSiteStats()`.
- `TechIcon` and `TechList` shared components (render from `stack.json`).
- MDX compiler chosen and verified with context7 (`next-mdx-remote/rsc` or `@mdx-js/mdx`), with the allowed component map.
- Vitest: one passing fixture set + one broken fixture per validation rule.

**Out:** sections that display the content (FE-04+), final case texts (FE-06), real media (AS-02).

## Decisions

- Content texts are written in Spanish first from the projects' KBs, then English (natural, not literal); Steven reviews both.
- `getSiteStats().publicRepos` counts unique public `links.repo` in content plus `learning.json` — computed, never typed.

## Tasks

- [ ] 1. Schemas + inferred types.
- [ ] 2. Loader + validation rules + clear error format.
- [ ] 3. Public functions + utils.
- [ ] 4. `stack.json` + icons.
- [ ] 5. Project files (featured + lab + clients), site, timeline, learning, sections; MDX skeletons.
- [ ] 6. MDX compiler + allowed components.
- [ ] 7. `TechIcon`, `TechList`.
- [ ] 8. Tests (fixtures for every rule).
- [ ] 9. Temporary debug listing on the home placeholder (removed in FE-04) to see the data rendered in es/en.

## Acceptance criteria

- [ ] AC1 — `npm run build` passes with the real content.
- [ ] AC2 — For each rule of content/architecture §4, a broken fixture fails with a message naming file and field (Vitest output in close-out).
- [ ] AC3 — Changing `prepwise/project.json` `demo` from `video` to `live` with a URL changes the rendered button label on the debug listing, with no code change (demonstrated).
- [ ] AC4 — Every featured project has es and en texts reviewed by Steven.
- [ ] AC5 — No field in `site.json` contains an unconfirmed fact (cross-check with KB 02).
- [ ] AC6 — `src/content/` cannot be imported from a client component (architecture test or `server-only` error demonstrated).

## Follow-ups

## Close-out
