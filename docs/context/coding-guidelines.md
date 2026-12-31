# Coding guidelines

How code is written in the portfolio. Where code goes: [`frontend/architecture.md`](frontend/architecture.md), [`content/architecture.md`](content/architecture.md), [`frontend/motion.md`](frontend/motion.md). Process and golden rule: [`../../AGENTS.md`](../../AGENTS.md).

The same rules as the sister projects (PrepWise, CarLedger, Unblock), adapted to a small static site. The goal: anyone finds any piece in seconds and reads it without effort; Steven can maintain it alone.

---

## 1. Readability first

### 1.1 No one-liners that hide steps

Each step gets its own line and, when it produces a value, a variable with a clear name.

```tsx
// Not this
return <ProjectGallery projects={getFeaturedProjects().map((p) => toChapter(p, locale))} />;

// This
const featuredProjects = getFeaturedProjects();
const chapters = featuredProjects.map((project) => toChapterViewModel(project, locale));

return <ProjectGallery chapters={chapters} />;
```

```tsx
// Not this
<button onClick={() => lenis ? lenis.scrollTo(`#${id}`) : document.getElementById(id)?.scrollIntoView()} />

// This
function handleChapterClick() {
  scrollToSection(sectionId);
}

<button onClick={handleChapterClick} />
```

Rules:

- **Braces always** (`if`, loops, arrow functions with more than one expression).
- A call is not passed as the argument of another call when the inner one does real work.
- Long calls break one argument per line; array chains with more than one step: one operator per line.
- No nested ternaries. No `&&` chains of more than two conditions in JSX: compute a named boolean first (`const hasLiveDemo = project.demo.kind === 'live';`).
- Early returns instead of nested `if`s.
- Lines up to ~120 characters (Prettier enforces).
- A function does one thing. Past ~30 lines, split it.

### 1.2 Animation code

- One `useGSAP` per component; inside it, one `gsap.matchMedia()` with named branches (`isDesktop`, `isMobile`, `reduceMotion`).
- Timelines get a name that says what they animate (`heroLayersTimeline`, `chapterEnterTimeline`); magic numbers become named constants at the top of the file with a comment that cites the storyboard (`// KB 06 §2.1 — labels appear from 20 % to 85 %`).
- Durations and eases come from `shared/motion/motionTokens.ts` (mirrors DESIGN.md motion tokens): `durationFast`, `durationBase`, `easeOut`, `easeInOut`.
- No animation logic in server components; no data fetching in client components.

### 1.3 Abstraction that helps, nothing more

- No generic "AnimationManager", no event bus, no custom hooks that only wrap one GSAP call, no wrappers around Next.js APIs.
- A primitive goes to `shared/motion/` only when two sections use it.

## 2. Names

Domain words only from the glossary ([`knowledge-base/glosario.md`](knowledge-base/glosario.md)): `project`, `chapter`, `caseStudy`, `labProject`, `learningRepo`, `demo`, `preview`, `sequence`, `beat`, `layer`…

| Do not use | Use instead |
| --- | --- |
| `data`, `info`, `item`, `obj`, `stuff`, `temp`, `tmp` | `project`, `chapter`, `technology` |
| `helper`, `util`, `manager`, `handler` as vague suffixes | Name the action: `buildChapterLinks`, `drawFrame` |
| `e`, `el`, `res`, `cb`, `ctx`, `idx` | `event`, `element`, `response`, `callback`, `context`, `frameIndex` |

| Thing | Shape | Example |
| --- | --- | --- |
| Components | PascalCase noun | `ProjectChapter`, `ScrollSequence` |
| Functions | verb | `getFeaturedProjects`, `drawFrame`, `localize` |
| Booleans | `is` / `has` / `can` / `should` | `isFeatured`, `hasLiveDemo` |
| Hooks | `use` + what they give | `useChapterProgress` |
| Event handlers / props | `handle…` / `on…` | `handleChapterClick` / `onChapterChange` |
| Constants | camelCase | `heroScrollLength` |
| Content keys (JSON) | camelCase | `showOnHome`, `screenshots` |
| Message keys | `section.element` | `project.viewCase` |
| CSS variables | kebab-case | `--accent-surface` |

### 2.1 File names

| Where | Convention | Example |
| --- | --- | --- |
| Components | PascalCase = component | `ProjectChapter.tsx` |
| Everything else in `src/` | camelCase = main export | `getFeaturedProjects.ts`, `projectSchema.ts` |
| Tests | same name + `.test` | `getFeaturedProjects.test.ts` |
| Content folders and media | kebab-case | `content/projects/order-flow/`, `preview-poster.avif` |
| Next.js route files | framework names | `page.tsx`, `layout.tsx` |

## 3. Comments

- Comments explain **why**, never what the next line does.
- Storyboard and budget values cite their source: `// KB 08 §2 — mobile sequence ≤ 75 frames`.
- JSDoc (one or two lines) on every exported content function, motion primitive and hook.
- No commented-out code. No `TODO` without a spec id: `// TODO(FE-06): …`.

## 4. Files and folders

- **One public thing per file**, file name = that thing. Exceptions: `mdxComponents.tsx` (the map of allowed MDX components), shadcn-like generated files if ever added.
- Small files (≤ ~200 lines; motion components may reach ~250 with comments).
- No catch-all files (`types.ts`, `helpers.ts`, `utils.ts`, `constants.ts` with unrelated things).
- Flat until it hurts (~8 files); group by what belongs together; no folder for a single file; no barrel files.

## 5. TypeScript

- `strict: true` + `noUncheckedIndexedAccess`. No `any`, no non-null `!`, no `as` except on validated data with a comment.
- `type` for shapes; types inferred from zod schemas for content.
- No `enum`: string unions from zod enums (`type ProjectGroup = z.infer<typeof projectGroupSchema>`).
- Named exports only; default exports only where Next.js requires them.
- `async`/`await`, never `.then()` chains.
- Imports with the `@/` alias; relative only within the same folder.

## 6. Styling

- Tailwind classes bound to tokens (`bg-surface`, `text-foreground-muted`); no hex, no arbitrary colour values in components.
- Variants with `cva`; class merging with `cn()`.
- Typography scale and spacing from DESIGN.md; no one-off font sizes.
- Project colours only through the CSS variables set by `cssVarsFromTheme()`.

## 7. Errors

- Content errors throw at build time with file + field + reason.
- Runtime: motion code never throws to the user; if a sequence or video fails to load, fall back to the poster or final image and log once in development.

## 8. Tests

Kinds and tools: [`frontend/architecture.md`](frontend/architecture.md) §8. Test names describe behaviour in English: `it('fails when a stack id is not in the catalog')`.

## 9. Before committing

- [ ] No one-liners hiding steps; no nested ternaries; glossary names
- [ ] One public thing per file; no catch-all files; no barrels
- [ ] JSDoc and storyboard/budget citations where §3 asks
- [ ] `npm run lint`, `npm run typecheck`, `npm run test` green
- [ ] No UI text in code (messages or content only); no hex colours in components; no secret anywhere
