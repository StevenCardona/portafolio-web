# Content — Architecture (the frontend's "API")

There is no backend. The portfolio's data lives in versioned files under `content/`, and `src/content/` is the typed API over them: it reads the files at build time, validates them with zod and exposes small functions that server components call. Recipes for editing: [`workflow.md`](workflow.md). Product rules for projects: [`../knowledge-base/05-sitio-y-secciones.md`](../knowledge-base/05-sitio-y-secciones.md) §2. Names: [`../knowledge-base/glosario.md`](../knowledge-base/glosario.md).

Decisions: D-01 (no backend), D-03 (JSON validated at build), D-04 (demo kinds), D-36 (project pages from data, no MDX), D-37 (career by company).

Status: built in FE-02. The schemas in `src/content/schemas/` are the exact contract; this page explains it.

---

## 1. Principles

- **Edit data, never components.** Anything that may change (links, demos, texts, order, stack, contact) is in `content/` or `messages/`.
- **Fail the build, not the visitor.** Every reference is checked at build time; an error names the file and the field.
- **Language-neutral data once, texts per language.** Links, stack, media and order are written once; texts are short and written as `{ "es", "en" }`.
- **Derived numbers are computed.** Counts (projects, technologies, public repos) come from the content, never typed by hand.
- **Server-only.** `getContent` and `getAllProjects` import `server-only`; the browser never receives the loader, only the props a section needs.

## 2. Folder layout

```text
content/
  site.json                    Steven: name, role, phrase, availability, hero facts, contact
  stack.json                   Technologies: id, name, area
  timeline.json                Career by company, and education (KB 02 §5.4)
  documents.json               CVs and certificates (§3.6)
  sections/
    hero.json                  Texts of the three camera stops and the list of AI tools
    skills.json                "What I can do": areas with tools and places, and what Steven is learning
  projects/<slug>/project.json One folder per project, 35 today: products, clients, practice and courses
public/media/projects/<slug>/  cover.webp and the other captures of the project
public/documents/              cv/*.pdf · certificates/*
```

A project folder name **is** its slug. Media files are referenced by file name only; `getProjectMediaPath` turns them into `/media/projects/<slug>/<file>` and the build checks they exist.

## 3. Schemas

### 3.1 Texts and names

- A **text** is always written in both languages, non-empty: `{ "es": "Practica con propósito.", "en": "Practice with purpose." }`.
- A **name** (project, technology, certificate) may be a plain string when it is written the same in both: `"PrepWise"`.
- `localize(text, locale)` reads both.

### 3.2 `project.json`

Every project:

| Field | Value |
| --- | --- |
| `name` | name |
| `group` | `product` · `client` · `lab` · `learning` |
| `kind` | optional text that replaces the name of the group ("Technical test") |
| `order` | unique position among all projects |
| `stack` | ids of `stack.json`, the most important first |
| `repo` | https address, or `null` when the code is private; always `null` for client work |
| `demo` | optional, see §3.3 |
| `featured` | `true` or `false`; decides the rest of the fields |

`featured: false` (only a card) adds:

- `summary`: text
- `media.cover`: `{ file, alt }`, or `null` to show the name instead of a picture

`featured: true` (chapter in the gallery and its own page) adds:

- `status`: `live` · `done` · `in-progress` · `design`
- `tagline`: text
- `page`, what the monitors show: `problem`, `solution` (also the summary of its card), `audience`, `features[]`, `goal`, `flow[{ name, detail }]`
- `details`, the blocks under the monitors: `steps[{ title, text }]`, `parts[{ name, technology, text }]`, `tools[{ names, use }]`, `ai[{ title, text }]` (optional: without it the block is not shown), `quality[{ title, text }]`
- `media`: `cover { file, alt, isDesign? }` (`isDesign` when the picture is a design and not the working app), `phoneCover?`, `screenshots[{ file, caption, device: laptop | phone }]`
- `theme`: `surface` and `accent`, 6-digit hex (dark only, D-41)

The project video of AS-02 adds its field when the first video exists.

### 3.3 `demo` — the switch between live and video (D-04)

| Value | What the site shows |
| --- | --- |
| `{ "kind": "live", "url": "…" }` | **Ver demo**, in a new tab |
| `{ "kind": "video", "url": "…" }` | **Ver video**, in a new tab |
| `{ "kind": "none" }` | No demo button, whatever GitHub says |
| no `demo` field | The website its GitHub repository declares, if any (§3.7) |

A project with no demo and no `repo` shows "Código privado". The rules are in `src/shared/components/getProjectActions.ts`.

### 3.4 `stack.json`

```json
[{ "id": "nextjs", "name": "Next.js", "area": "frontend" }]
```

Areas, which are the rows of the filter: `frontend · backend · data · ai · mobile · quality`. Their labels are in `messages/`.

### 3.5 `site.json`, `timeline.json`, `sections/*.json`

- `site.json`: `name`, `role`, `phrase`, `availability`, `facts[{ title, text }]`, `contact { email, github, linkedin, whatsapp { number, message } }`. The number has only digits, with the country code.
- `timeline.json`: `career[{ organization, place, roles[{ title, start, end, summary, highlights[], tools[] }] }]` and `education[{ title, organization, place, start, end }]`. Roles are inside their company, newest first; dates are `YYYY-MM` and `end: null` means today. The site computes the time in each role and company (D-37). Education uses years.
- `sections/hero.json`: `stops[{ id: about | ai | team, title, subtitle, points[{ label, text }] }]` and `aiTools[{ name, logo, use }]`, where `logo` is a file of `public/media/ai-tools/` that must exist, or `null`. `screens`: what the monitors show (`editor`, `chat`, `aiToolsTitle`, `checks`); the chat is an invented example.
- `sections/skills.json`: `areas[{ title, text, tools[], places }]` and `learning[{ title, text }]`.

### 3.6 `documents.json` (D-32)

```jsonc
{
  "cvs": [{ "language": "es", "file": "cv/steven-cardona-es.pdf" }],
  "certificates": [
    { "title": "React", "issuer": "HackerRank", "date": "2022-03", "file": null }   // null: shown without a link
  ]
}
```

To add one: copy the file to `public/documents/` and add its object.

### 3.7 GitHub data at build time (D-33, D-44)

`getAllProjects()` makes one request per build to the public GitHub API and reads the website of each repository. A project without a `demo` field takes it as its live demo; what `project.json` says always wins. Without an answer in 5 seconds the build prints a warning and goes on. The request is never cached, or a later build would reuse an old answer; for that reason a page that lists projects declares `dynamic = 'force-static'`.

Fields that are not in a schema are rejected, so typos do not pass silently.

## 4. Validation rules (beyond types)

| Rule | Error |
| --- | --- |
| The folder name is kebab-case | `content/projects/My App: the folder name must be kebab-case` |
| Every `stack` id exists and is not repeated | `content/projects/askai/project.json › stack.0: unknown technology "reactt", add it to content/stack.json` |
| Every media file exists under `public/` | `content/projects/askai/project.json › media: public/media/projects/askai/no.webp not found` |
| `order` is unique | `order 1 is used by carledger and askai` |
| Client projects have `repo: null` | `content/projects/ecuestriando/project.json › repo: client projects do not link their code, it must be null` |
| The accent has AA contrast on its surface | `content/projects/askai/project.json › theme.accent: contrast 1.2:1 on its surface, needs 4.5:1` |
| Technology ids are unique | `content/stack.json: "react" is repeated` |
| Dates end after they start; roles go from newest to oldest | `content/timeline.json › career.2.roles.0.end: 2022-01 is before 2022-03` |
| Every document exists | `content/documents.json: public/documents/cv/no.pdf not found` |

First the shape of every file is checked, then the rules of this table. Each step lists all its problems at once. They run in the build and in Vitest, where each rule is tested by breaking one field of the real content.

## 5. The functions (public API of `src/content/`)

| Function | Returns |
| --- | --- |
| `getContent()` | everything validated: `site`, `technologies`, `projects`, `timeline`, `documents`, `hero`, `skills`. Read once per page |
| `getAllProjects()` | the projects in order, with the demos of GitHub. Only in prerendered pages: the 404 is generated on each visit and must not ask GitHub |
| `localize(text, locale)` | the text in one language |
| `getProjectMediaPath(slug, file)` | the address of a picture |

Later specs add a function when a section needs it, for example `getFeaturedProjects` in FE-04. `parseContent` is pure (files in, content or error out), so the tests need no build.

## 6. No MDX

Project pages are built from the short fields of §3.2 (D-36), so v1 has no long texts and no MDX compiler.
