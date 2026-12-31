# Architecture

The system at a glance. Each area has its own document with the details; this page only shows how the pieces fit. Portfolio truth: [`knowledge-base/README.md`](knowledge-base/README.md). Why: [`decisions.md`](decisions.md).

Status: planned (no code yet).

| Area | Read |
| --- | --- |
| How code is written | [`coding-guidelines.md`](coding-guidelines.md) |
| Routes, modules, components, tests | [`frontend/architecture.md`](frontend/architecture.md) · [`frontend/workflow.md`](frontend/workflow.md) |
| Motion: GSAP, Lenis, canvas sequence, horizontal gallery | [`frontend/motion.md`](frontend/motion.md) |
| Content layer (the frontend's "API") | [`content/architecture.md`](content/architecture.md) · [`content/workflow.md`](content/workflow.md) |
| Images, videos, frame sequences | [`assets/pipeline.md`](assets/pipeline.md) |
| Metadata, sitemap, structured data | [`seo.md`](seo.md) |
| Git, pull requests, CI | [`delivery/version-control.md`](delivery/version-control.md) |
| Environments, hosting, security headers | [`delivery/deployment.md`](delivery/deployment.md) |
| Skills, MCP servers, local tools | [`tooling.md`](tooling.md) |

---

## 1. Shape

One Next.js app at the repository root (D-02). No monorepo, no backend, no database (D-01).

```text
portafolio-web/
  content/                 THE DATA (edited by Steven): site, stack, projects, learning repos, section texts
  messages/                UI strings (es.json, en.json)
  public/
    media/projects/<slug>/ previews, posters, screenshots
    sequences/hero/        desktop/ and mobile/ frames (WebP) + poster + final image
    cv/                    optional CV PDFs
  src/
    app/[locale]/          routes only
    modules/<section>/     one folder per home section + case study + lab page
    shared/                layout, motion primitives, generic components, seo helpers
    content/               loader + zod schemas: the typed "API" over content/
    i18n/  lib/  providers/
  scripts/                 asset scripts (frames, optimisation, weight check)
  e2e/                     Playwright smoke tests
  docs/                    knowledge base, technical context, specs, design
  .github/                 CI, PR template, Dependabot
  package.json  next.config.ts  tsconfig.json  .oxlintrc.json  .prettierrc  .nvmrc  vitest.config.mts  playwright.config.ts
```

- Tooling: **npm**, TypeScript strict, oxlint + Prettier, Vitest, Playwright — the same base as PrepWise and CarLedger.
- Local port: **3004** (does not clash with PrepWise 3000, CarLedger 3001, Unblock 3002/3003, AskAI 5173).

## 2. Build-time view

```text
content/**/*.json, *.mdx ──► src/content/ (fs + zod) ──► typed functions ──► server components ──► static HTML per locale and slug
messages/*.json ──────────► next-intl ───────────────────────────────────────┘
public/media, sequences ──► referenced by content, existence checked at build
```

- `next build` generates every page: `/`, `/en`, `/proyectos/[slug]`, `/en/projects/[slug]`, `/laboratorio`, `/en/lab`, plus `sitemap.xml`, `robots.txt` and Open Graph images.
- **A content error fails the build** (unknown stack id, missing media file, missing translation, duplicate slug). Steven sees exactly which file and field is wrong.

## 3. Runtime view (browser)

```text
Static HTML (all text, poster image) ──► first paint (LCP)
   └─► hydration of client islands only:
        SmoothScroll (Lenis) · ScrollSequence (canvas) · ProjectGallery (GSAP pin + horizontal) ·
        Reveal / SplitReveal (GSAP) · TechConstellation (interaction) · PreviewVideo (play/pause in view)
   └─► idle: hero frames download by priority; previews download when their chapter comes near
```

- Sections are **server components**; only the motion wrappers are client components (D-14). The text never depends on JavaScript.
- GSAP and Lenis are loaded once, in the client providers; ScrollTrigger is refreshed after fonts and the first frames load.

## 4. What changes are data-only

| Change | Where | Code change? |
| --- | --- | --- |
| Add or reorder a project | `content/projects/<slug>/project.json` (`order`, `featured`) | No |
| Switch a demo from video to live URL | `project.json` → `demo` | No |
| Change a repo link, a text, a stack | `project.json` / `case.<locale>.mdx` | No |
| Add a technology | `content/stack.json` (+ icon) | No |
| Change contact links or CV | `content/site.json` | No |
| Change the hero layer labels or their timing | `content/sections/hero.json` | No |
| Change a button label | `messages/*.json` | No |
| Add a new section or effect | — | Yes: a spec |

## 5. Hosting (summary)

Static output on Vercel's free plan (proposed, D-12; decided in FE-11). Until then everything runs locally. Details: [`delivery/deployment.md`](delivery/deployment.md).
