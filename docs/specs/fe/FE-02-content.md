# FE-02 — Content

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-02-content` |
| Depends on | FE-01 |
| Repos touched | this repo |

## Goal

Everything the site says lives in data files, in Spanish and English. Steven changes a link, a text or a certificate by editing one file, and a mistake stops the build with a message that names the file and the field.

## Scope

**In:**

- Schemas and loader of [`../../context/content/architecture.md`](../../context/content/architecture.md) §3 to §5: site, stack, projects, timeline, documents, hero and skills.
- The approved Spanish texts moved from `docs/design/wireframes/assets/{data,details,profile}.js` without changes, and their English version.
- The 35 projects, the ten featured ones with `page` and `details`.
- Project captures and both CVs in `public/`, optimised within the budget of KB 08 §2.
- The website of each GitHub repository as the demo of the projects that do not declare one (D-33, D-44).
- The approved cards of the 35 projects on the home, still without the filter, so that the content can be reviewed on the page.
- `TechnologyBadges` and `ProjectActions`, the two pieces every later section shares, with their rules (client code is never shown).
- `contactLinks.ts` replaced by `content/site.json`.

**Out:** the other sections that show the content; the texts inside the studio screens (code editor, chat), which arrive with their component in FE-03.

## Decisions

- One theme per project (accent and surface): the site is dark only (D-41).
- A certificate without a file is allowed and shown without a link until Steven sends it.

## Tasks

- [x] 1. Schemas and types.
- [x] 2. Loader and validation rules, one broken case per rule.
- [x] 3. Public functions and `localize()`.
- [x] 4. Move the Spanish content; write the English one.
- [x] 5. Images and documents to `public/`.
- [x] 6. GitHub data with fallback.
- [x] 7. Badges and action buttons with tests.

## Acceptance criteria

- [x] AC1 — The build passes with the 35 projects in both languages.
- [x] AC2 — Each rule of content/architecture §4 has a broken case whose error names the file and the field (Vitest).
- [x] AC3 — No client project exposes a repository link, in content or in the generated HTML (test).
- [x] AC4 — The build finishes with GitHub unreachable (shown with a wrong host).
- [x] AC5 — Every Spanish text matches the approved wireframes (automatic comparison); every one has its English version, which Steven reads as the pages appear.
- [x] AC6 — `src/content/` cannot reach the browser (`server-only`).

## Follow-ups

- FE-06 adds the filter by technology to the cards.
- FE-08: the 404 is generated on each visit and Vercel copies `content/` and `public/` next to it. Check its size when the images of the studio exist.
- Certificates wait for their files (`file: null`).

## Close-out

2026-12-31. Content, loader, rules, cards and buttons are in place.

| AC | Evidence |
| --- | --- |
| AC1 | `npm run build` green; the browser tests count 35 cards at `/` and `/en` and load every picture |
| AC2 | 33 unit tests; 18 of them break one field of the real content each, plus a wrong folder name and a missing file. A broken `askai/project.json` stopped the real build: `content/projects/askai/project.json › tagline.en: …` |
| AC3 | Rule in the loader, rule in `getProjectActions` (tested with an address by mistake) and a browser test over the HTML of both languages |
| AC4 | Build with the GitHub host replaced by one that does not exist: warning `ENOTFOUND` and exit 0. With GitHub, a project without `demo` took its website |
| AC5 | Automatic comparison: 644 approved texts, 0 missing in `content/` and 0 different from the wireframes |
| AC6 | `getContent` and `getAllProjects` import `server-only`; the JavaScript of the page is still 146 KB |

- **Checks:** lint, types, 33 unit tests, build and 44 browser tests (1440 and 360 px, es/en, reduced motion, keyboard, axe) green. `npm audit`: 0 vulnerabilities. The 45 demo and code addresses answer 200.
- **Lighthouse mobile:** `/` 94 and `/en` 98 in performance; accessibility, best practices and SEO 100; LCP 0.9 s; CLS 0; 397 KB in the first load.
- **Found on the way:** Next.js kept the answer of GitHub between builds, so a new demo would never have appeared. The request is no longer cached.
- CI has not run: the GitHub repository does not exist yet.
