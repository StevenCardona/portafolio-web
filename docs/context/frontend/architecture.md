# Frontend — Architecture

How the Next.js app is built. System overview: [`../architecture.md`](../architecture.md). Style: [`../coding-guidelines.md`](../coding-guidelines.md). Recipes: [`workflow.md`](workflow.md). Motion: [`motion.md`](motion.md). Data: [`../content/architecture.md`](../content/architecture.md). Visual system: [`../../design/DESIGN.md`](../../design/DESIGN.md). Sections and pages: [`../knowledge-base/05-sitio-y-secciones.md`](../knowledge-base/05-sitio-y-secciones.md).

Same module idea as PrepWise, CarLedger and Unblock (routes only in `app/`, one folder per area, explicit import rules), adapted to a static site with no API: modules are **page sections**, and data comes from `src/content/` instead of HTTP.

---

## 1. Principles

- **Static and server-first.** Pages and sections are React Server Components that read content and render HTML. Only what moves or reacts is a client component.
- **A route file is one line of intent.** `app/**/page.tsx` loads data and renders a module's screen.
- **Find anything by its name.** Module = section of the site (knowledge base 05 §2); file name = component name.
- **The text never depends on JavaScript.** If JS fails, the page still reads complete.
- **Motion is a wrapper, not a rewrite.** A section renders its markup; a client component wraps it and animates it.

## 2. Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js 16 (App Router) + TypeScript strict | All routes prerendered. Docs of the installed version: `node_modules/next/dist/docs` |
| Styling | Tailwind CSS 4, tokens as CSS variables in `globals.css` | No hex in components. CSS Modules for the studio and what its monitors show, measured in pixels of the picture, and for the hero, the gallery and the project page, whose layout changes with motion or needs selectors that Tailwind makes unreadable |
| Fonts | `next/font/local` (Archivo and JetBrains Mono, latin subset) | Files in `src/app/fonts/` |
| Languages | next-intl, `localePrefix: 'as-needed'` | es at `/`, en at `/en` (D-05); switch with flags (D-25) |
| Motion (FE-03) | GSAP + ScrollTrigger · Lenis | One engine (D-06), loaded after the page (D-46); no other plugin (D-48) |
| Content (FE-02) | `src/content/` (fs + zod) | D-03, D-36 |
| Icons | `simple-icons` (brands) + `lucide-react` (interface) | Imported one by one. Simple Icons has no LinkedIn: its path is in `BrandIcon` |
| Tests | Vitest · Playwright with axe | — |
| Lint / format | oxlint (`--deny-warnings`) · Prettier | — |

## 3. Structure

```text
src/
  app/
    [locale]/
      layout.tsx               html lang, fonts, base metadata
      page.tsx                 home → HomeScreen
      not-found.tsx            404 → NotFoundScreen
      [...unknownPath]/page.tsx  sends every unknown address to the 404
      projects/[slug]/page.tsx → ProjectScreen; `pathnames` in routing.ts serves it as /proyectos/[slug] in es
    icon.svg                   favicon
    globals.css                tokens + base styles
  modules/
    home/                      HomeScreen (composes the sections in order)
    not-found/                 NotFoundScreen
    hero/                      FE-03
    projects/                  FE-04: gallery, chapter, index
    project-page/              FE-05: ProjectScreen, its studio, its blocks and their index
    skills/  explorer/         FE-06
    career/  studies/  contact/  FE-07
  shared/
    layout/                    PageShell (skip link, side bar, main, footer), SideBar, LanguageSwitch
    motion/                    gsapSetup, mediaQueries, useLazyMotion, SmoothScroll (FE-03)
    studio/                    Studio, its geometry, its camera, and the opening that the hero and the project page share
    scenery/                   Scenery: the one background of the page (FE-07)
    components/                pieces used by two or more modules: ProjectActions, TechnologyBadges, BrandIcon
    seo/                       buildMetadata, siteUrl
  content/                     loader + schemas + one function per file (FE-02)
  i18n/                        routing.ts, request.ts, getPathname.ts, messageKeys.test.ts
  proxy.ts                     language from the address
```

### 3.1 Inside a module

`components/`, `hooks/`, `utils/`, `models/`: only the folders the module needs. The section component lives in `components/`; `HomeScreen` composes the sections.

## 4. Routes

- The locale is read with `next/root-params` inside `src/i18n/request.ts`, so no page passes it down and all stay static.
- `dynamicParams = false` on project pages: an unknown project is a 404.
- Every page has `generateMetadata` through `shared/seo/buildMetadata.ts` ([`../seo.md`](../seo.md)).
- Every screen wraps its content in `PageShell` and says which page it is; the language switch gets its address from there.
- Internal addresses come from `src/i18n/getPathname.ts`, never from hand-written language prefixes.
- `next-intl` is used in server components only (D-43).

## 5. Server and client components

- Server by default. `'use client'` only for state, effects, browser APIs or animation.
- Client components receive **plain props** (localized strings, media paths), never the loader.
- No client state library.

## 6. Import rules

| From | May import | Never imports |
| --- | --- | --- |
| `app/` | `modules/`, `content/`, `shared/`, `i18n/` | another route |
| A module | its own files, `shared/`, `i18n/`, `content/` | another module (except `home/`, which composes the sections) |
| `shared/` | `i18n/`, `content/` types | any module, `app/` |
| `content/` | `node:fs`, `zod` | React components, modules |

Imports use the `@/` alias, point to the real file, no barrels. `src/architecture.test.ts` scans imports and fails on a forbidden one.

## 7. Look and accessibility

- Tokens from DESIGN.md as CSS variables. A project's colours arrive as `--chapter` (surface) and `--chapter-accent` from its content, the only place colours come from data.
- WCAG AA, visible focus on every interactive element, keyboard order = reading order, skip link, `lang` per page.
- The gallery's markup is an ordered list of chapters; motion only moves it.

## 8. Tests

| What | How |
| --- | --- |
| Messages: same keys in es and en, no empty text | Vitest |
| Import rules | `src/architecture.test.ts` |
| Content schemas, rules and functions (FE-02) | Vitest, one broken fixture per rule |
| Pages in both languages, links, 404, no console errors | Playwright (`e2e/`), desktop and phone |
| Reduced motion, keyboard, axe | Playwright |
| Performance, SEO, accessibility budgets | Lighthouse CI (`.github/lighthouse/`) |

Motion itself is checked by eye in the browser and recorded in the close-out; tests guard structure, content and accessibility.
