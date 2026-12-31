# Frontend — Workflow

Recipes for the Next.js app. Process: [`../../../AGENTS.md`](../../../AGENTS.md). Where things go: [`architecture.md`](architecture.md). Motion: [`motion.md`](motion.md). Style: [`../coding-guidelines.md`](../coding-guidelines.md).

---

## Before any change

Read [`architecture.md`](architecture.md) → the knowledge base file of the section (05 and 06) → [`../../design/DESIGN.md`](../../design/DESIGN.md) → the section in the approved [wireframes](../../design/wireframes/index.html) → the active spec.

## Running it

```bash
npm run dev          # http://localhost:3004 (es) · http://localhost:3004/en
npm run build && npm run start   # production build, needed for Lighthouse and motion checks
```

A phone on the same Wi-Fi opens `http://<PC IP>:3004` (use the production build: the development server only answers to `localhost`).

## Adding a section

1. **Storyboard first** — the section and its single main effect must be in knowledge base 06; if not, stop and propose it.
2. **Content** — fields in `content/` and its schema in `src/content/schemas/` (with a validation test).
3. **Markup** — `modules/<section>/components/<Name>Section.tsx` as a server component: semantic HTML, all text visible without JS.
4. **Motion** — wrap the parts that move with `shared/motion` primitives or a section-specific client component; follow [`motion.md`](motion.md) (matchMedia + reduced-motion branch).
5. **Text** — UI labels in `messages/es.json` and `messages/en.json`; project texts stay in content.
6. **Compose** — add it to `HomeScreen` in the order of knowledge base 05 §2, with its anchor id.
7. **Check** — browser at 1440 and 360 px, es and en, reduced motion on and off, keyboard only; Lighthouse mobile on the production build; record both in the close-out.

## Adding a component

- Used by one section → that module's `components/`.
- Generic, no section knowledge, used by 2+ modules → `shared/components/`.
- Motion primitive reused by 2+ sections → `shared/motion/`.
- Server component by default; `'use client'` only if it needs state, effects, refs to DOM for animation, or browser APIs.

## Adding an image or a video

1. Asset prepared with the pipeline ([`../assets/pipeline.md`](../assets/pipeline.md)) and within budget (`npm run assets:check`).
2. Images through `next/image` with `sizes` set; posters with `priority` only for the hero.
3. Videos: `muted`, `playsInline`, `loop` (previews), `preload="none"`, poster, `<source>` WebM then MP4; played and paused by visibility.

## UI checklist (every frontend spec)

- [ ] Matches the approved wireframe and DESIGN.md tokens; no hex in components
- [ ] Every interactive element has hover, focus-visible, active and disabled states
- [ ] Perfect at 360, 768, 1024, 1440 and 1920 px
- [ ] All UI text from messages files, in es and en; project text from content
- [ ] Reduced motion: complete and readable with no scroll animations
- [ ] Keyboard navigation, visible focus, WCAG AA contrast
- [ ] Import rules respected (architecture test green)
- [ ] Lighthouse mobile on the production build ≥ budget (knowledge base 08 §2); result in the close-out
- [ ] No console errors or warnings in the browser
