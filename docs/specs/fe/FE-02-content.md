# FE-02 — Content

| Field | Value |
| --- | --- |
| Status | Draft |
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
- GitHub data at build time (D-33) with the values in `content/` as fallback.
- `TechnologyBadges` and `ProjectActions`, the two pieces every later section shares, with their rules (client code is never shown).
- `contactLinks.ts` replaced by `content/site.json`.

**Out:** the sections that show the content.

## Decisions

- One theme per project (accent and surface): the site is dark only (D-41).
- A certificate without a file is allowed and shown without a link until Steven sends it.

## Tasks

- [ ] 1. Schemas and types.
- [ ] 2. Loader and validation rules, one broken fixture per rule.
- [ ] 3. Public functions and `localize()`.
- [ ] 4. Move the Spanish content; write the English one.
- [ ] 5. Images and documents to `public/`.
- [ ] 6. GitHub data with fallback.
- [ ] 7. Badges and action buttons with tests.

## Acceptance criteria

- [ ] AC1 — The build passes with the 35 projects in both languages.
- [ ] AC2 — Each rule of content/architecture §4 has a broken fixture whose error names the file and the field (Vitest).
- [ ] AC3 — No client project exposes a repository link, in content or in the generated HTML (test).
- [ ] AC4 — The build finishes with GitHub unreachable (shown with a wrong host).
- [ ] AC5 — Every Spanish text matches the approved wireframes (automatic comparison); Steven reads the English ones.
- [ ] AC6 — `src/content/` cannot reach the browser (`server-only`).

## Follow-ups

## Close-out
