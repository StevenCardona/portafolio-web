# Content — Architecture (the frontend's "API")

There is no backend. The portfolio's data lives in versioned files under `content/`, and `src/content/` is the typed API over them: it reads the files at build time, validates them with zod and exposes small functions that server components call. Recipes for editing: [`workflow.md`](workflow.md). Product rules for projects: [`../knowledge-base/03-proyectos.md`](../knowledge-base/03-proyectos.md). Names: [`../knowledge-base/glosario.md`](../knowledge-base/glosario.md).

Decisions: D-01 (no backend), D-03 (JSON validated at build), D-04 (demo kinds), D-36 (project pages from data, no MDX), D-37 (career by company).

Status: planned (built in FE-02).

---

## 1. Principles

- **Edit data, never components.** Anything that may change (links, demos, texts, order, stack, contact) is in `content/` or `messages/`.
- **Fail the build, not the visitor.** Every reference is checked at build time; an error names the file and the field.
- **Language-neutral data once, texts per language.** Links, stack, media and order are written once; texts are short and written as `{ "es", "en" }`.
- **Derived numbers are computed.** Counts (projects, technologies, public repos) come from the content, never typed by hand.
- **Server-only.** `src/content/` imports `server-only`; the browser never receives the loader, only the props a section needs.

## 2. Folder layout

```text
content/
  site.json                    Steven: name, role, tagline, location, availability, email, links, hero facts
  stack.json                   Technology catalog: id, name, category, icon, url
  timeline.json                Career timeline: work and education entries (KB 02 §5.4)
  documents.json               CVs and study certificates (§3.6)
  sections/
    hero.json                  Texts of the three camera stops and the list of AI tools
    skills.json                "What I can do": areas with tools and evidence, and what Steven is learning
  projects/
    carledger/
      project.json             Language-neutral data + short localised texts
    askai/ …  order-flow/ …    One folder per project, 35 today: products, clients, practice and courses
public/media/projects/<slug>/  preview.mp4 · preview.webm · preview-poster.avif · cover.avif · shots/01.avif …
public/media/studio/           scene.webp · person.webp · dawn.webp · section backgrounds
public/documents/              cv/*.pdf · certificates/*.pdf|webp
```

A project folder name **is** its slug. Media files are referenced by file name only; the loader resolves them to `/media/projects/<slug>/<file>` and checks they exist.

## 3. Schemas

Written with zod in `src/content/schemas/`; TypeScript types are inferred from them (`type Project = z.infer<typeof projectSchema>`). The shapes below are the contract; exact field names are fixed in FE-02.

### 3.1 `localizedText`

```json
{ "es": "Practica con propósito.", "en": "Practice with purpose." }
```

Both keys required, non-empty.

### 3.2 `project.json`

```jsonc
{
  "name": "PrepWise",
  "group": "product",                       // product | client | lab | learning
  "featured": true,                          // has a chapter in the gallery and its own page
  "order": 3,                                // unique among featured; sorts the filter too
  "status": "done",                          // live | done | in-progress | design
  "year": 2026,
  "role": { "es": "Diseño y desarrollo full stack", "en": "Full-stack design and development" },
  "tagline": { "es": "Practica con propósito.", "en": "Practice with purpose." },
  "summary": { "es": "…", "en": "…" },
  "page": {                                  // featured only: what the monitors of its page show
    "problem": { "es": "…", "en": "…" },
    "solution": { "es": "…", "en": "…" },
    "audience": { "es": "…", "en": "…" },
    "features": [ { "es": "…", "en": "…" } ],    // 3–4 items
    "goal": { "es": "…", "en": "…" },
    "flow": [ { "title": { "es": "API", "en": "API" }, "detail": ".NET" } ]   // 3–4 boxes of the diagram
  },
  "details": {                               // featured only: the blocks under the monitors, in this order
    "steps": [ { "title": { "es": "…", "en": "…" }, "text": { "es": "…", "en": "…" } } ],    // how it works, 3–4
    "parts": [ { "name": { "es": "API", "en": "API" }, "technology": "ASP.NET Core", "text": { "es": "…", "en": "…" } } ],   // from the screen to the data, 3–5
    "tools": [ { "names": "Clerk y JWT", "use": { "es": "…", "en": "…" } } ],
    "ai": [ { "title": { "es": "…", "en": "…" }, "text": { "es": "…", "en": "…" } } ],       // optional: without it the block is not shown
    "quality": [ { "title": { "es": "…", "en": "…" }, "text": { "es": "…", "en": "…" } } ]
  },
  "stack": ["dotnet", "aspnet-core", "postgresql", "neon", "nextjs"],   // ids from stack.json
  "links": {
    "repo": "https://github.com/StevenCardona/prepwise",   // null if private; always null for client work
    "live": null                                           // live site, if any
  },
  "demo": { "kind": "video", "url": "https://youtu.be/…" },   // see §3.3
  "preview": {
    "kind": "video",                         // video | image | architecture
    "video": "preview.mp4",                  // + preview.webm next to it
    "poster": "preview-poster.avif",
    "device": "laptop"                       // laptop | phone | none
  },
  "media": {
    "cover": "cover.avif",
    "screenshots": [ { "file": "shots/01.avif", "alt": { "es": "…", "en": "…" } } ]
  },
  "theme": {                                 // project colours per colour scheme (data, not code)
    "dark":  { "accent": "#3B82F6", "surface": "#0B1220" },
    "light": { "accent": "#1D4ED8", "surface": "#EEF2FA" }
  },
  "seo": { "description": { "es": "…", "en": "…" } }        // optional override
}
```

### 3.3 `demo` — the switch between live and video (D-04)

| `kind` | Fields | What the site shows |
| --- | --- | --- |
| `live` | `url` | Button **Ver demo** → opens the URL in a new tab |
| `video` | `url` (YouTube/Vimeo) **or** `file` (in the project's media folder) | Button **Ver video** → opens a dialog with the video |
| `none` | — | No demo button |

Moving a project from video to a hosted demo = change `"kind": "video"` to `"kind": "live"` and set `url`. Nothing else.

### 3.4 `stack.json`

```jsonc
[
  { "id": "nextjs", "name": "Next.js", "category": "frontend", "icon": "si:nextdotjs", "url": "https://nextjs.org" },
  { "id": "lmkit", "name": "LM-Kit.NET", "category": "ai", "icon": "local:lmkit.svg", "url": "https://lm-kit.com" }
]
```

`icon`: `si:<slug>` (Simple Icons) or `local:<file>` (an SVG in `public/icons/tech/`). Categories: `frontend · backend · data · ai · mobile · devops · tooling`.

### 3.5 `site.json`, `timeline.json`, `sections/*.json`

- `site.json`: `name`, `role` (localized), `tagline` (localized), `location` (localized, optional), `availability` (localized, optional), `email`, `links` (`github`, `linkedin`, `whatsapp`), `facts` (`[{ "title": localized, "text": localized }]`, the hero details).
- `timeline.json`: career and education, written in display order (newest start date first):

```jsonc
[
  {
    "id": "platec-fullstack",                 // kebab-case, unique
    "kind": "work",                           // work | education
    "organization": "Plataforma Tecnológica (Platec)",
    "role": { "es": "Ingeniero de Software Full-Stack", "en": "Full-Stack Software Engineer" },
    "start": "2026-04",                       // YYYY-MM
    "end": null,                              // YYYY-MM, or null = present
    "location": { "es": "Cali · híbrido", "en": "Cali · hybrid" },
    "summary": { "es": "…", "en": "…" },      // one line
    "highlights": [ { "es": "…", "en": "…" } ],   // 0–3 items
    "stack": ["react", "angular", "nodejs", "dotnet", "sql-server"]   // ids from stack.json, optional
  }
]
```

The site formats the dates per locale (`abr. 2026` · `Apr 2026`) and writes "Actualidad" / "Present" for `end: null`. Consecutive `work` entries with the same `organization` are drawn as one company with a joined line, and the time in each role and company is computed (D-37). `education` entries appear in Studies.

- `sections/hero.json`: `captions`: `[{ "id": "about" | "ai" | "team", "title": localized, "text": localized }]`; `aiTools`: `[{ "name", "use": localized }]`.
- `sections/skills.json`: `areas`: `[{ "id", "title": localized, "text": localized, "tools": [names], "evidence": localized }]`; `learning`: `[{ "title": localized, "text": localized }]`.

### 3.6 `documents.json` (D-32)

```jsonc
[
  { "type": "cv", "language": "es", "title": { "es": "Hoja de vida", "en": "CV in Spanish" }, "file": "cv/steven-cardona-es.pdf" },
  { "type": "certificate", "title": { "es": "…", "en": "…" }, "issuer": "…", "date": "2026-05", "file": "certificates/file.pdf" }
]
```

To add one: copy the file to `public/documents/` and add its object. `cv` entries appear in the hero and Contact; `certificate` entries in Studies, newest first. A missing file fails the build.

### 3.7 GitHub data at build time (D-33)

For each project with a public `links.repo`, the build reads description, homepage, language and last push from the GitHub API. A value written in `project.json` always wins. If GitHub does not answer, the build uses the values in `content/` and prints a warning.

Every field that is not in a schema is rejected (`.strict()`), so typos do not pass silently.

## 4. Validation rules (beyond types)

| Rule | Error example |
| --- | --- |
| Slug = folder name, kebab-case, unique | `content/projects/Prep Wise: folder name must be kebab-case` |
| Every `stack` id exists in `stack.json` | `prepwise/project.json › stack[3]: unknown technology "nextjss"` |
| Every referenced media file exists under `public/` | `askai/project.json › preview.video: public/media/projects/askai/preview.mp4 not found` |
| Featured projects have a complete `page`, a preview and a cover | `unblock/project.json › page.goal: required for featured projects` |
| `order` unique among featured | `order 3 is used by prepwise and askai` |
| `group: client` → `links.repo` is `null` (client code is never shown, KB 04) | `ecuestriando › links.repo: client projects do not link their code` |
| `demo.kind = live` needs `url`; `video` needs `url` or `file` | — |
| `links.repo`, `demo.url`, `links.live` are `https://` URLs | — |
| `theme.dark` and `theme.light` are both present; colours are 6-digit hex; each accent passes contrast AA on its own surface | `ecuestriando › theme.light.accent: contrast 2.9:1 on surface, needs 4.5:1` |
| Timeline: unique `id`; `start` and `end` are `YYYY-MM`; `end` ≥ `start`; entries ordered by `start`, newest first; every `stack` id exists | `timeline.json › globant.end: 2022-02 is before start 2022-03` |

These rules run in the loader (build) and in Vitest (`npm run test`), so CI catches them before a merge.

## 5. The functions (public API of `src/content/`)

| Function | Returns | Used by |
| --- | --- | --- |
| `getSite()` | `Site` | layout, hero, contact, SEO |
| `getStack()` | `Technology[]` | filter, badges |
| `getAllProjects()` | `Project[]` sorted by `order` | filter |
| `getFeaturedProjects()` | `Project[]` sorted by `order` | gallery, sitemap, project navigation |
| `getProjectBySlug(slug)` | `Project` or `notFound()` | project page |
| `getAdjacentProject(slug)` | next featured `Project` (wraps around) | "Next project" block |
| `getTimeline()` | `TimelineEntry[]` in display order | timeline section, `Person` JSON-LD (`worksFor`, `alumniOf`) |
| `getDocuments(type)` | `Document[]` | CV menu, Studies |
| `getHeroSettings()` / `getSkills()` | section settings | hero, skills |
| `localize(text, locale)` | `string` | everywhere a `localizedText` is shown |

One function per file (`getFeaturedProjects.ts`…), reading through one cached `loadContent()` that parses and validates everything once per build.

## 6. No MDX

Project pages are built from the short fields of §3.2 (D-36), so v1 has no long texts and no MDX compiler.
