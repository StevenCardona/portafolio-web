# Architecture

The system at a glance. Each area has its own document with the details; this page only shows how the pieces fit. Portfolio truth: [`knowledge-base/README.md`](knowledge-base/README.md). Why: [`decisions.md`](decisions.md).

Status: the base of the site exists (FE-01). What is built and what comes next: [`../specs/README.md`](../specs/README.md).

| Area | Read |
| --- | --- |
| How code is written | [`coding-guidelines.md`](coding-guidelines.md) |
| Routes, modules, components, tests | [`frontend/architecture.md`](frontend/architecture.md) · [`frontend/workflow.md`](frontend/workflow.md) |
| Motion: GSAP, Lenis, studio camera, gallery, background | [`frontend/motion.md`](frontend/motion.md) |
| Content layer (the frontend's "API") | [`content/architecture.md`](content/architecture.md) · [`content/workflow.md`](content/workflow.md) |
| Images and videos | [`assets/pipeline.md`](assets/pipeline.md) |
| Metadata, sitemap, structured data | [`seo.md`](seo.md) |
| Git, pull requests, CI | [`delivery/version-control.md`](delivery/version-control.md) |
| Environments, hosting, security headers | [`delivery/deployment.md`](delivery/deployment.md) |
| Skills, MCP servers, local tools | [`tooling.md`](tooling.md) |

---

## 1. Shape

One Next.js app at the repository root (D-02). No monorepo, no backend, no database (D-01).

```text
portafolio-web/
  content/                 THE DATA (edited by Steven): site, stack, projects, timeline, documents, section texts (FE-02)
  messages/                UI strings (es.json, en.json)
  public/
    flags/                 flags of the language switch
    media/studio/          pictures of the night studio (FE-03)
    media/projects/<slug>/ captures of each project (FE-02)
    documents/             CVs and certificates (FE-02)
  src/
    app/[locale]/          routes only
    modules/<section>/     one folder per home section + project page
    shared/                layout, motion primitives, generic components, seo helpers
    content/               loader + zod schemas: the typed "API" over content/ (FE-02)
    i18n/                  locales, navigation, messages
    proxy.ts               serves Spanish at / and English at /en
  scripts/                 asset scripts (FE-03)
  e2e/                     Playwright tests
  docs/                    knowledge base, technical context, specs, design
  .github/                 CI, PR template, Dependabot
```

- Tooling: **npm**, TypeScript strict, oxlint + Prettier, Vitest, Playwright.
- Local port: **3004** (does not clash with PrepWise 3000, CarLedger 3001, Unblock 3002/3003, AskAI 5173).

## 2. Build-time view

```text
content/**/*.json ───► src/content/ (fs + zod) ──► typed functions ──► server components ──► static HTML per locale and slug
messages/*.json ─────► next-intl ────────────────────────────────────┘
public/media ────────► referenced by content, existence checked at build
```

- `next build` prerenders every page: `/`, `/en`, `/proyectos/[slug]`, `/en/projects/[slug]`, plus `sitemap.xml`, `robots.txt` and social images.
- **A content error fails the build** (unknown technology id, missing media file, missing translation). Steven sees which file and field is wrong.

## 3. Runtime view (browser)

```text
Static HTML (all text, first picture) ──► first paint
   └─► hydration of the client islands only:
        LanguageSwitch · smooth scroll · Studio camera · ProjectGallery · ProjectExplorer · entrances · side index
```

- Sections are **server components**; only what moves or reacts is a client component (D-14). The text never depends on JavaScript.
- The only code that runs on a server per request is `src/proxy.ts`, which picks the language from the address.

## 4. What changes are data-only

| Change | Where | Code change? |
| --- | --- | --- |
| Add or reorder a project | `content/projects/<slug>/project.json` (`order`, `featured`) | No |
| Add a demo, change a link, a text or a technology | `project.json` | No |
| Add a technology | `content/stack.json` | No |
| Change contact links | `content/site.json` | No |
| Add a CV or a certificate | file in `public/documents/` + `content/documents.json` | No |
| Add a role or a study | `content/timeline.json` | No |
| Change a button label | `messages/*.json` | No |
| Add a new section or effect | — | Yes: a spec |

## 5. Hosting (summary)

Vercel's free plan (proposed, D-12; decided in FE-09). Until then everything runs locally. Details: [`delivery/deployment.md`](delivery/deployment.md).
