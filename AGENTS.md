# AGENTS.md — Portafolio web

Operating manual for **any** coding agent (Claude Code, Codex, Cursor…) and for humans working in this repo. If something here conflicts with a spec or the knowledge base, **stop and ask** — do not guess.

---

## 1. Golden rule — simple, professional, memorable

- **Professional, clean code, good architecture — without over-engineering.**
- **Build only what was asked or discussed.** No extra sections, effects, libraries, packages or config "just in case". If you think something is needed, propose it and wait for the user's OK.
- **The wow comes from a few strong moments, not from many effects.** One hero, one horizontal gallery, a handful of reveals done perfectly beat twenty animations done roughly. Never add an effect that is not in the storyboard ([`docs/context/knowledge-base/06-experiencia-inmersiva.md`](docs/context/knowledge-base/06-experiencia-inmersiva.md)).
- **Light is a feature.** Every byte the page loads is justified against the budget ([`08-seo-y-rendimiento.md`](docs/context/knowledge-base/08-seo-y-rendimiento.md)). A heavy, slow page fails the goal even if it looks great.
- **Never the typical AI look.** No purple-blue gradients, glass cards everywhere, emoji icons, centred-everything layouts or generic three-card grids ([`docs/design/DESIGN.md`](docs/design/DESIGN.md) §4).
- **Data, not code, for what changes.** Projects, links, demos, texts and stack live in `content/` and `messages/`. Changing a link never means editing a component.

Before opening a spec and before merging it, ask: *"Is there anything here nobody asked for? Could this be simpler and still correct and still beautiful?"*

---

## 2. What this repo is

Steven Cardona's portfolio: a static, bilingual (es/en, switched with a flag), scroll-driven site built with Next.js, dark only. It shows ten featured projects as full-screen chapters, each with its own page, all his repositories in a technology filter, and his career by company. The approved design is [`docs/design/wireframes/`](docs/design/wireframes/index.html). Every project links to a live demo or a video, and to its GitHub repository unless it is client work (D-23).

**There is no backend.** The content layer (`content/` + `src/content/`) is the "API" of the frontend: typed, validated at build time, read by server components. Pages are generated statically.

This repo also tracks the work of **putting every project in order on GitHub** (GH specs), because the portfolio links to those repositories.

Sister projects with the same working rules: `carlegder` (CarLedger), `prepwise`, `rag-portal` (AskAI), `unblock`. Their lessons are folded into the docs below.

---

## 3. Read order — before any change

1. This file.
2. [`docs/context/knowledge-base/README.md`](docs/context/knowledge-base/README.md) — the portfolio directory — and the KB files the task touches. Unknown fact → `[por confirmar]` and ask.
3. [`docs/context/coding-guidelines.md`](docs/context/coding-guidelines.md) — how code is written.
4. The area docs the task touches:
   - Pages, sections, components → [`docs/context/frontend/`](docs/context/frontend/architecture.md) + [`docs/design/DESIGN.md`](docs/design/DESIGN.md) + the FE-00 storyboard
   - Animation, scroll, studio camera → [`docs/context/frontend/motion.md`](docs/context/frontend/motion.md)
   - Projects, links, demos, texts → [`docs/context/content/`](docs/context/content/architecture.md)
   - Images, videos → [`docs/context/assets/pipeline.md`](docs/context/assets/pipeline.md)
   - Metadata, sitemap, structured data → [`docs/context/seo.md`](docs/context/seo.md)
   - Git, PRs, CI, deploy → [`docs/context/delivery/`](docs/context/delivery/version-control.md)
   - Another repository (GH specs) → that repo's own `AGENTS.md` + `docs/context/knowledge-base/04-github-y-repositorios.md` and `docs/specs/gh/` (local files, not in git)
5. The active spec and the status table in [`docs/specs/README.md`](docs/specs/README.md).

---

## 4. Repo map

```text
README.md                Project overview
AGENTS.md  CLAUDE.md     Agent instructions (CLAUDE.md imports this file)
content/                 THE DATA: site.json, stack.json, timeline.json, documents.json, projects/<slug>/, sections/ (from FE-02)
messages/                UI strings: es.json, en.json
public/                  flags/, media/ (studio and project images), documents/ (CVs and certificates) (from FE-02)
src/                     Next.js app: app/ (routes), modules/ (sections), shared/, i18n/, content/ (loader + schemas, from FE-02)
scripts/                 Asset scripts: cut the studio picture, check media weight (from FE-03)
e2e/                     Playwright tests
.github/                 CI workflow, PR template, Dependabot
docs/context/            knowledge-base/ (Spanish, portfolio truth) · architecture.md · coding-guidelines.md ·
                         frontend/ · content/ · assets/ · seo.md · delivery/ · tooling.md · decisions.md
docs/specs/              What to build — one spec = one branch = one PR; README = order, status, phase 2 backlog
docs/design/             Visual system, moodboard notes, storyboard and wireframes (FE-00)
```

---

## 5. Workflow — spec → branch → PR → dev

Branches: `main` (stable, deployed) ← `dev` (integration) ← `spec/<prefix>-NN-<slug>` (one per spec). Git, PR and CI rules: [`docs/context/delivery/version-control.md`](docs/context/delivery/version-control.md).

1. `git checkout dev` → `git pull` → `git checkout -b spec/<prefix>-NN-<slug>`
2. Check the spec is `Ready` (Definition of Ready in [`docs/specs/README.md`](docs/specs/README.md)); set it `In progress`; present a short plan to the user.
3. Implement the tasks in order; small commits (Conventional Commits, English).
4. Verify the acceptance criteria against the running site; write a short *Close-out* in the spec.
5. Spec → `Done` in the spec file and the specs README; commit on the spec branch.
6. **Ask the user**, then push and open the PR into `dev`; CI must be green; the user approves and it is merged with a merge commit.
7. Next spec starts again from `dev`.

GH specs change other repositories: their commits follow **that** repository's workflow; in this repo the GH spec only records the plan, the evidence and the close-out.

Rules: one spec at a time per repo; extra ideas go to the spec's *Follow-ups* or the phase 2 backlog of the specs README; a spec is not `Done` while an acceptance criterion is unverified; push, PR, merge, merge to `main`, repo creation, renaming, archiving or visibility changes only with explicit user approval.

---

## 6. Architecture (summary)

- **Static first.** Every route is generated at build time (`generateStaticParams` for locales and project slugs). No database, no API routes, no server actions. The only runtime code is the browser JavaScript for motion and media.
- **Content is the API.** `content/` holds JSON: language-neutral data + short localised texts. `src/content/` loads it with `fs`, validates it with zod and exposes typed functions (`getContent()`, `getAllProjects()`…). A broken link to a stack id, a missing media file or a missing translation **fails the build** with a clear message.
- **Server components render, client components move.** Sections are server components that receive content as props; only small client components (`'use client'`) touch state, GSAP, Lenis and video.
- **One motion engine.** GSAP (ScrollTrigger, SplitText, Flip) + Lenis, downloaded after the page loads, for smooth scroll; CSS for hovers and simple transitions. No second animation library. Every animation is created inside `gsap.matchMedia()` with a reduced-motion branch.
- **Folders:** `src/app/[locale]/` routes only; `src/modules/<section>/` (`components/ hooks/ utils/ models/`, only what is needed); `src/shared/` (layout, motion primitives, generic components, seo helpers); `src/content/` (loader + schemas); `src/i18n/`.

Details: [`docs/context/architecture.md`](docs/context/architecture.md) and the area folders.

---

## 7. Conventions

- English for identifiers, files, routes, config keys, comments, commits, specs and technical docs. **The knowledge base stays in Spanish.** User-visible UI text only in `messages/es.json` and `messages/en.json`; project texts only in `content/`.
- Names come from the glossary ([`docs/context/knowledge-base/glosario.md`](docs/context/knowledge-base/glosario.md)): `project`, `chapter`, `projectPage`, `technology`, `demo`, `studio`, `stop`… — never `data`, `item`, `helper`, `x`, `tmp`.
- Files: PascalCase components, camelCase everything else (`ProjectChapter.tsx`, `useActiveSection.ts`, `getFeaturedProjects.ts`).
- **Braces always**; no one-liners that hide steps (call → variable → next step).
- One public thing per file; folders group what belongs together; no catch-all files; no barrel files.
- TypeScript strict, no `any`, named exports, Prettier, lint warnings fail; never `dangerouslySetInnerHTML`; no hex colours in components (project accent colours come from content as CSS variables).
- Every image has `alt` text from content; every video is muted, `playsInline` and has a poster.
- Secrets: this repo needs none at runtime. If a tool needs a key (an analytics token, a CLI login), it lives in `.env.local` or the tool's own store — never in code, docs, logs or commits.
- Never commit `.env*` (except `.env.example`), `node_modules/`, `.next/`, `coverage/`, `playwright-report/`, raw AI source videos (`assets-src/`). Before committing, `git status` must show every new source file.

---

## 8. Definition of Done

- [ ] Spec tasks done; acceptance criteria verified (evidence in the close-out)
- [ ] Golden rule respected — nothing unrequested, nothing over-built, no effect outside the storyboard
- [ ] `npm run lint` (0 warnings), `npm run typecheck`, `npm run test`, `npm run build` green locally and in CI
- [ ] `npm audit --audit-level=high` clean
- [ ] Checked in the browser: desktop (1440) and mobile (360), es and en, with `prefers-reduced-motion` on and off, keyboard only
- [ ] Performance budget respected for what the spec touched (Lighthouse mobile run recorded in the close-out)
- [ ] Docs updated only where behaviour changed (KB, area docs, `decisions.md`); spec status in the specs README
- [ ] PR opened with the user's OK; user approved the merge to `dev`

---

## 9. Commands

```bash
npm install
npm run dev            # http://localhost:3004 (es) · http://localhost:3004/en
npm run build          # production build; from FE-02 it also validates all content
npm run start          # serves the production build on port 3004
npm run lint           # oxlint + Prettier check
npm run format         # Prettier write
npm run typecheck
npm run test           # Vitest
npm run e2e            # Playwright against the production build (run the build first)
npm run assets:check   # weight of every file of public/media
```

The Next.js docs of the installed version are in `node_modules/next/dist/docs`: read them before using an API from memory.

---

## 10. Skills and MCP servers

Planned skills and MCP servers, with source and the spec that installs each one: [`docs/context/tooling.md`](docs/context/tooling.md). Once installed (`.claude/skills/`, pinned in `skills-lock.json`; servers in `.mcp.json`), use them **without being asked** when the task matches. Repo rules always win over a skill's generic advice. New skills or servers need the user's OK.
