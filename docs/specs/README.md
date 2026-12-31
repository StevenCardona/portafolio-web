# Specs

What to build, in order. **One spec = one branch = one merge into `dev`.** Process: [`../../AGENTS.md`](../../AGENTS.md) §5.

| Phase | Prefix | Where the work happens | Context |
| --- | --- | --- | --- |
| Repositories on GitHub | `GH` | **Other repositories** (each under its own `AGENTS.md`); this repo keeps the plan and the close-out | [`../context/knowledge-base/04-github-y-repositorios.md`](../context/knowledge-base/04-github-y-repositorios.md), [`../context/delivery/version-control.md`](../context/delivery/version-control.md) §6 |
| Assets | `AS` | AI tools (Steven) + scripts and media in this repo | [`../context/knowledge-base/07-assets-con-ia.md`](../context/knowledge-base/07-assets-con-ia.md), [`../context/assets/pipeline.md`](../context/assets/pipeline.md) |
| Site | `FE` | This repo | [`../context/frontend/architecture.md`](../context/frontend/architecture.md), [`../context/frontend/motion.md`](../context/frontend/motion.md), [`../design/DESIGN.md`](../design/DESIGN.md) |

New spec → copy [`_template.md`](./_template.md), name it `<PREFIX>-<NN>-<slug>.md` inside `gh/`, `as/` or `fe/`, and update the table below.

## Global order

Steven's order (2026-12-22, D-28) has three phases. **Images first. Then every repository in order and published, with automatic deploys where possible. The portfolio code last**, once everything it shows exists.

```text
Phase 1 — Images        GH-01 ✓ ─► AS-01 (hero: Steven generates with free AI) ─► AS-02 (real media of every project)
                                                                                         │
Phase 2 — Repositories  GH-02 (CarLedger) ─► GH-03 (featured) ─► GH-04 (practice apps) ─► GH-05 (learning + cleanup)
                        README with the images · "About" sidebar · Vercel auto-deploy · pushes when Steven says the code is ready
                                                                                         │
Phase 3 — Portfolio     FE-00 ─► FE-01 ─► FE-02 ─► FE-03 ─► FE-04 ─► FE-05 ─► FE-06 ─► FE-07 ─► FE-08 ─► FE-09 ─► FE-10 ─► FE-11 ─► GH-06
                        design  found.   content  motion   hero +   gallery  case     stack +  lab +    SEO      final    deploy   GitHub
                                                           manif.            studies  workflow contact           pass              profile
                                                                                      timeline
```

- Phase 1 produces files, not site code. Frames are cut with the ffmpeg commands of assets/pipeline. Media goes into `public/sequences/` and `public/media/` with a `media.md` list (files and alt texts). The reusable npm scripts (`assets:frames`, `assets:check`) are written in FE-01, and the `project.json` media fields in FE-02.
- AS-02 records each project from its own repo. A project still in development (CarLedger) is recorded in its current state and re-recorded when it changes.
- GH-02 and GH-03 pushes wait for Steven's go (development in progress). The empty public repos `carledger` and `unblock` already exist.
- Phase 3 starts when phase 2 is closed, or when Steven decides otherwise. GH-06 stays last because it links to the live portfolio.
- 2026-12-31: Steven asked to see the whole design first, so FE-00 runs before phase 2 is closed. He approved it the same day. The approved design changes the scope of FE-01 to FE-08 (D-35 to D-41): those specs are rewritten with him before the build starts.
- The order may change only with the user's OK.

## Milestones

| Milestone | Specs | Result |
| --- | --- | --- |
| M1 — Images ready | AS-01, AS-02 | Hero frames and every project's screenshots, previews and demo videos, optimised and reviewed |
| M2 — Repos in order | GH-01 … GH-05 | Every project on GitHub, documented, scanned, with its "About" sidebar and automatic deploys where possible |
| M3 — The portfolio works | FE-00 … FE-08 | Complete home, case studies and lab page running locally within budget |
| M4 — Public | FE-09 … FE-11, GH-06 | SEO, final pass, deployed on the domain, GitHub profile pointing to it |

## Status

Spec files are refined with the user and set to `Ready` right before they start (Definition of Ready below). All are `Draft` today.

| ID | Title | Outcome (what works when done) | Status |
| --- | --- | --- | --- |
| GH-01 | [Tooling and GitHub audit](gh/GH-01-tooling-and-github-audit.md) | `gh`, gitleaks, ffmpeg installed; full inventory including private repos; P-7 resolved; current and target visibility of every repo (D-23) | Done |
| GH-02 | [CarLedger to GitHub](gh/GH-02-carledger-to-github.md) | CarLedger's 132+ commits on GitHub, scanned, README current | In progress |
| GH-03 | [Featured repositories polish](gh/GH-03-featured-repos-polish.md) | AskAI, PrepWise with standard README and pending work pushed; Unblock public repo created; the four client repos made private | In progress |
| GH-04 | [Practice apps to GitHub](gh/GH-04-practice-apps-to-github.md) | Every own practice app on GitHub with README, scanned; `n8n-workflows` repo without credentials | Draft |
| GH-05 | [Learning repositories and account cleanup](gh/GH-05-learning-repos-and-cleanup.md) | `learning-*` repos with index READMEs; course projects with "Origin"; 2023 work archived | Draft |
| GH-06 | [GitHub profile](gh/GH-06-github-profile.md) | Profile README, pinned repos, bio and portfolio link | Draft |
| AS-01 | [Hero sequence](as/AS-01-hero-sequence.md) | Night studio scene generated and cut into layers with free AI tools | In progress |
| AS-02 | [Project media](as/AS-02-project-media.md) | Preview loops, posters, covers and screenshots of every featured project (real recordings), within budget | Draft |
| FE-00 | [Design and storyboard](fe/FE-00-design-and-storyboard.md) | Tokens, fonts, project colours and interactive wireframes for desktop and mobile — approved | Done |
| FE-01 | [Foundation](fe/FE-01-foundation.md) | Next.js app with tokens, i18n routing, layout, tooling, tests, CI, public repo | Draft |
| FE-02 | [Content layer](fe/FE-02-content-layer.md) | `content/` with all projects, schemas, validations and typed functions; build fails on bad content | Draft |
| FE-03 | [Motion foundation and scroll sequence](fe/FE-03-motion-foundation.md) | Lenis + GSAP set up, motion primitives, `ScrollSequence` proven within budget with test frames | Draft |
| FE-04 | [Hero and manifesto](fe/FE-04-hero-and-manifesto.md) | The opening experience: the camera enters the night studio and lands on the projects | Draft |
| FE-05 | [Project gallery](fe/FE-05-project-gallery.md) | Horizontal pinned gallery with six chapters (stacked on mobile), previews, colour changes, indicator | Draft |
| FE-06 | [Case studies](fe/FE-06-case-studies.md) | Six case study pages from MDX, architecture diagrams, next-project navigation | Draft |
| FE-07 | [Stack, workflow and timeline](fe/FE-07-stack-workflow-timeline.md) | Technology constellation linked to projects; "How I work" pinned steps; career timeline that draws with the scroll | Draft |
| FE-08 | [Lab, learning, contact and footer](fe/FE-08-lab-contact-footer.md) | Lab selection + full lab page, learning row, contact, footer, 404 | Draft |
| FE-09 | [SEO](fe/FE-09-seo.md) | Complete metadata, hreflang, sitemap, robots, JSON-LD, OG images; Lighthouse SEO 100 | Draft |
| FE-10 | [Final pass](fe/FE-10-final-pass.md) | Budgets enforced in CI, accessibility, responsive, copy review es/en, cross-browser | Draft |
| FE-11 | [Deployment](fe/FE-11-deployment.md) | Live on the domain with HTTPS, headers, Search Console | Draft |

## Phase 2 backlog

Nothing here is planned until the user agrees; then it becomes a spec row above. New idea → add a row; rejected → remove it or keep one line with the reason.

| # | Idea | Area | Size | Status |
| --- | --- | --- | --- | --- |
| 1 | Contact form (Resend or Formspree) with spam protection | Contact | S | Idea |
| 2 | Blog / notes (MDX), e.g. write-ups of each project's specs | Content | M | Idea |
| 3 | Real-time 3D hero (React Three Fiber) as an alternative to the frame sequence | Motion | L | Idea |
| 4 | Live GitHub stats (contributions, last commit) at build time | Content | S | Idea |
| 5 | ~~Light theme~~ | Design | M | Rejected by Steven: dark only (D-41) |
| 6 | Privacy-friendly analytics (Vercel Web Analytics) | Delivery | S | Idea |
| 7 | CV page generated from `content/` (printable / PDF) | Content | M | Idea |
| 8 | Embedded live demos in a device frame (iframe) | Projects | M | Idea |
| 9 | Testimonials from clients | Content | S | Waiting for clients |
| 10 | Headless CMS if editing JSON becomes painful | Content | M | Not planned |
| 11 | Hosted demos for PrepWise and CarLedger (API + Neon + paid AI provider) | Projects | L | Waiting for budget |

## Sizing rule

- **One verifiable outcome** a human can check (run, see, measure) in one sitting.
- Roughly **1–3 working sessions** and **one reviewable merge**.
- Do **not** mix a new technical risk (spike, new external system) with lots of feature work — risk first.
- Too big? Split by outcome, not by layer. Too small? It is a task inside a spec.

## Definition of Ready

A spec moves from `Draft` to `Ready` only when, together with the user:

- [ ] Goal, Scope In/Out and acceptance criteria are written and each criterion says how it is verified
- [ ] Every fact it uses is in the knowledge base (no `[por confirmar]` it depends on)
- [ ] For FE specs after FE-00: its storyboard frames and wireframes are approved
- [ ] For GH specs: the target repo's `AGENTS.md` was read and the user approved the actions on each repository
- [ ] Nothing in it was not asked for (golden rule)
