# Frontend — Architecture

How the Next.js app is built. System overview: [`../architecture.md`](../architecture.md). Style: [`../coding-guidelines.md`](../coding-guidelines.md). Recipes: [`workflow.md`](workflow.md). Motion: [`motion.md`](motion.md). Data: [`../content/architecture.md`](../content/architecture.md). Visual system: [`../../design/DESIGN.md`](../../design/DESIGN.md). Sections and pages: [`../knowledge-base/05-sitio-y-secciones.md`](../knowledge-base/05-sitio-y-secciones.md).

Status: planned (no code yet). Same module idea as PrepWise, CarLedger and Unblock (routes only in `app/`, one folder per area, explicit import rules), adapted to a static site with no API: modules are **page sections**, and data comes from `src/content/` instead of HTTP.

---

## 1. Principles

- **Static and server-first.** Pages and sections are React Server Components that read content and render HTML. Only what moves or reacts is a client component.
- **A route file is one line of intent.** `app/**/page.tsx` loads data with `src/content/` functions and renders a module's screen.
- **Find anything by its name.** Module = section of the site (knowledge base 05 §2); file name = component name.
- **The text never depends on JavaScript.** If JS fails, the page still reads complete.
- **Motion is a wrapper, not a rewrite.** A section renders its markup; a motion component wraps it and animates it (see [`motion.md`](motion.md)).

## 2. Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js (App Router, current stable) + TypeScript strict | All routes statically generated |
| Styling | Tailwind CSS v4, tokens from DESIGN.md as CSS variables in `globals.css` | `cva` for variants; no hex in components |
| Fonts | `next/font` (self-hosted, latin subset) | ≤ 3 families (DESIGN.md) |
| Motion | GSAP + ScrollTrigger + SplitText + `@gsap/react` (`useGSAP`) · Lenis (`lenis/react`) | One engine (D-06) |
| i18n | next-intl with locale routing (`localePrefix: 'as-needed'`: es at `/`, en at `/en`) | D-05; switch with flags D-25 |
| Colour scheme | `next-themes` (`attribute="data-theme"`, `defaultTheme="system"`, `enableSystem`) | Sets the theme before first paint (no flash) without hand-written inline scripts (D-26) |
| Content | `src/content/` (fs + zod) + MDX compiler for RSC | D-03 |
| Icons | `simple-icons` (tech) + `lucide-react` (UI) | Imported per icon, never the whole set |
| UI primitives | Hand-written components on tokens; Radix only for the dialog (video) and the mobile menu if needed | No shadcn: few components, all custom-styled (D-08) |
| Tests | Vitest (content, utils) · Playwright (smoke, reduced motion, keyboard) · Lighthouse CI | — |
| Lint / format | oxlint (`--deny-warnings`) · Prettier | Same as PrepWise |

## 3. Structure

```text
src/
  app/
    [locale]/
      layout.tsx               html lang, fonts, providers, SiteHeader, SiteFooter, skip link
      page.tsx                 home → HomeScreen
      projects/[slug]/page.tsx → CaseStudyScreen   ┐ internal paths in English; next-intl `pathnames`
      lab/page.tsx             → LabScreen         ┘ serves them as /proyectos/[slug] and /laboratorio in es
      not-found.tsx
      opengraph-image.tsx      OG image for home (per locale)
    sitemap.ts  robots.ts  manifest.ts  icon.png  apple-icon.png
    globals.css                tokens + base styles
  modules/
    hero/                      HeroSection, HeroSequence, LayerLabel
    manifesto/                 ManifestoSection, WordReveal, StatCounter
    projects/                  ProjectGallery, ProjectChapter, ChapterIndicator, DeviceFrame, PreviewVideo, DemoButton, VideoDialog
    stack/                     StackSection, TechConstellation, TechnologyProjects
    workflow/                  WorkflowSection, WorkflowStepList, ExcerptCard
    timeline/                  TimelineSection, TimelineEntry, TimelineLine (client, motion)
    lab/                       LabSection, LabCard, LearningRow, LabScreen (full page)
    contact/                   ContactSection, MagneticButton
    case-study/                CaseStudyScreen, CaseHeader, CaseIndex, ArchitectureDiagram, Screenshot, NextProject, mdxComponents.tsx
    home/                      HomeScreen (composes the sections in order)
  shared/
    layout/                    SiteHeader, MobileMenu, SiteFooter, LanguageSwitch (flag + code), ThemeToggle, SkipLink, Section
    motion/                    SmoothScroll, ScrollSequence, Reveal, SplitReveal, Parallax, useReducedMotion, gsapSetup.ts
    components/                TechIcon, TechList, Button, LinkButton, StatusBadge, GroupBadge, Grain
    seo/                       buildMetadata.ts, buildAlternates.ts, personJsonLd.ts, caseStudyJsonLd.ts, JsonLd.tsx
    utils/                     formatYear.ts, cssVarsFromTheme.ts …  (one purpose per file)
  content/                     loader + schemas + one function per file (content/architecture.md §5)
    schemas/                   projectSchema.ts, siteSchema.ts, stackSchema.ts, …
    loadContent.ts  getFeaturedProjects.ts  getProjectBySlug.ts  …
  i18n/                        routing.ts (locales, pathnames), request.ts, navigation.ts
  providers/                   ClientProviders.tsx (Lenis + GSAP registration), only client-side concerns
  lib/                         cn.ts
```

### 3.1 Inside a module

```text
modules/projects/
  components/                  ProjectGallery.tsx (client, motion) · ProjectChapter.tsx (server) · ChapterIndicator.tsx …
  hooks/                       useChapterProgress.ts
  utils/                       buildChapterLinks.ts (+ test)
  models/                      ChapterViewModel.ts (UI-only types; content types come from src/content/schemas)
```

Only the folders a module needs exist. Section entry components (`HeroSection`, `ProjectGallery`…) live in the module's `components/` folder; `HomeScreen` composes them.

## 4. Routes and data loading

```tsx
// src/app/[locale]/projects/[slug]/page.tsx  (sketch)
export function generateStaticParams() {
  const projects = getFeaturedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  return buildMetadata({ locale, page: 'caseStudy', project });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  const caseStudy = await getCaseStudy(slug, locale);

  return <CaseStudyScreen project={project} caseStudy={caseStudy} locale={locale} />;
}
```

- `dynamicParams = false` on dynamic routes: an unknown slug is a 404 at build time.
- Every page has `generateMetadata` through `shared/seo/buildMetadata.ts` ([`../seo.md`](../seo.md)).
- Links use next-intl's `Link` with typed pathnames (`{ pathname: '/projects/[slug]', params: { slug } }`), never hand-written strings; next-intl writes `/proyectos/carledger` or `/en/projects/carledger`.

## 5. Server and client components

| Server (default) | Client (`'use client'`) |
| --- | --- |
| Screens, sections, chapter markup, case study, MDX, header and footer markup, SEO | `SmoothScroll`, `ScrollSequence`, `ProjectGallery` motion wrapper, `Reveal`, `SplitReveal`, `WordReveal`, `StatCounter`, `TechConstellation`, `PreviewVideo`, `VideoDialog`, `MobileMenu`, `LanguageSwitch`, `MagneticButton`, header hide-on-scroll |

- Client components receive **plain props** (already localized strings and resolved media paths), never the loader.
- No client state library. Local `useState`; the stack highlight lives in `TechConstellation`'s state; nothing else is shared.
- `next/dynamic` for client components below the fold that are heavy (constellation, dialog).

## 6. Import rules

| From | May import | Never imports |
| --- | --- | --- |
| `app/` | `modules/*/components` (screens), `content/`, `shared/`, `i18n/` | another route |
| A module | its own files; `shared/`; `content/schemas` types; `lib/` | another module (except `home/` composing sections, and `case-study/` using `projects/` `DeviceFrame` and `TechList` from shared) |
| `shared/` | `lib/`, `i18n/`, `content/schemas` types | any module |
| `content/` | `node:fs`, `zod`, MDX compiler | React components, modules |
| Client components | other client components, `shared/motion` | `content/` (server-only) |

Imports use the `@/` alias, point to the real file, no barrels. A Vitest architecture test scans imports and fails on a forbidden one (FE-01).

## 7. Look and accessibility

- Tokens from DESIGN.md as CSS variables; a project's colours arrive as inline CSS variables for both schemes (`--accent-dark`, `--surface-dark`, `--accent-light`, `--surface-light`) built by `cssVarsFromTheme()` from content — the only place colours come from data. `globals.css` maps them to `--accent` / `--accent-surface` according to `[data-theme]`, so components only use `--accent` / `--accent-surface`.
- WCAG AA, visible focus on every interactive element, keyboard order = reading order, skip link, `lang` per page.
- The gallery's markup is an ordered list of chapters; motion only translates it.

## 8. Tests

| What | How |
| --- | --- |
| Content schemas and validation rules (every rule of content/architecture §4, with a broken fixture each) | Vitest |
| Content functions (sorting, adjacency, stats, by-technology map) | Vitest |
| Utils | Vitest, test next to the file |
| Message parity es/en | Vitest |
| Import rules | `src/architecture.test.ts` |
| Smoke: home and every case render in es and en, no console errors, all internal links resolve | Playwright (`e2e/`) |
| Reduced motion: no pinned sections, hero shows final image, all content visible | Playwright with `reducedMotion: 'reduce'` |
| Keyboard: tab reaches every chapter's buttons; focus is visible | Playwright |
| Performance, SEO, accessibility budgets | Lighthouse CI on the production build (FE-10) |

Motion itself is verified by eye in the browser (and recorded in the close-out); tests guard structure, content and accessibility.
