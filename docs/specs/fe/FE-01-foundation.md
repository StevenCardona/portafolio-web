# FE-01 — Foundation

| Field | Value |
| --- | --- |
| Status | In progress (built and verified; waiting for Steven's review) |
| Branch | `spec/fe-01-foundation` |
| Depends on | FE-00 |
| Repos touched | this repo; the GitHub repo is created at the end, with Steven's OK |

## Goal

A running Next.js site with the approved look and nothing else: tokens, fonts, side bar, Spanish and English, footer and 404 page, with the quality checks every later spec relies on. Later specs only add sections.

## Scope

**In:**

- Next.js (App Router), TypeScript strict + `noUncheckedIndexedAccess`, Tailwind 4 with the tokens of [`../../design/shared/tokens.css`](../../design/shared/tokens.css) in `src/app/globals.css`, self-hosted Archivo (JetBrains Mono arrives with the code editor of FE-03).
- next-intl: `es` at `/` and `en` at `/en`, no automatic redirect, `messages/es.json` and `messages/en.json`.
- Layout: `SideBar` (bottom bar on phones) with projects, contact, GitHub, LinkedIn, WhatsApp, email and language; `LanguageSwitch` with the flag, which keeps the page and the anchor; `SiteFooter`; `SkipLink`; 404 page in both languages.
- Home with the name, the role and the two sections the side bar points to, empty. FE-03 to FE-07 fill it.
- Base metadata: title template, description, canonical and `hreflang` per locale. Favicon.
- Security headers of [`../../context/delivery/deployment.md`](../../context/delivery/deployment.md) §4.
- oxlint, Prettier, Vitest (message parity, import rules), Playwright (smoke, reduced motion, keyboard, accessibility).
- CI workflow, PR template and Dependabot, ready for the day the repo exists on GitHub.

**Out:** content files (FE-02), GSAP and Lenis (FE-03), sections, sitemap and social images (FE-08).

## Decisions

- `next-intl` reads the locale from `next/root-params`, so pages stay static without passing it down by hand.
- Only server components use `next-intl`. Its provider and its `Link` added 17 KB to every page, so `src/i18n/getPathname.ts` writes the addresses and each screen tells `PageShell` which page it is.
- Pathnames in Spanish (`/proyectos/[slug]`) are added in FE-05 with the page they belong to.
- The contact links live in `src/shared/layout/contactLinks.ts` until FE-02 moves them to `content/site.json`.
- No new skills, MCP servers or Claude Code hooks are installed: the bundled Next.js docs (`node_modules/next/dist/docs`) were enough.

## Tasks

- [x] 1. Packages, TypeScript, Next.js config with security headers, lint and format.
- [x] 2. Tokens, fonts and base styles.
- [x] 3. Languages: routing, messages, navigation.
- [x] 4. Side bar, language switch, footer, skip link, 404, home placeholder.
- [x] 5. Metadata and favicon.
- [x] 6. Unit and browser tests.
- [x] 7. CI, PR template, Dependabot.
- [x] 8. Docs: AGENTS §9 and README with the real commands.

## Acceptance criteria

- [x] AC1 — `/` is in Spanish and `/en` in English, each with its own `<html lang>`; both are prerendered (build output).
- [x] AC2 — The language switch on `/` shows the United States flag and goes to `/en`; there it shows the Colombian flag and comes back. It keeps the anchor. Its accessible name is in both languages (Playwright).
- [x] AC3 — The side bar is on the right on desktop and at the bottom on phones, with its seven entries; every link points to the approved address (Playwright).
- [x] AC4 — An unknown address shows the 404 page in its language with status 404 (Playwright).
- [x] AC5 — `lint`, `typecheck`, `test`, `build` and `e2e` are green; `npm audit --audit-level=high` is clean.
- [x] AC6 — Removing a key from `en.json` fails the parity test; importing a module from `shared/` fails the import test (both shown, then reverted).
- [x] AC7 — The production server answers with every header of deployment §4.
- [x] AC8 — No horizontal overflow at 360, 768, 1024, 1440 and 1920 px; keyboard and reduced motion checked.
- [x] AC9 — Lighthouse mobile on the production build: Performance ≥ 95, Accessibility 100, SEO ≥ 90.

## Performance and accessibility

Lighthouse mobile on the production build, 2026-12-31, on Steven's laptop:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 97 | 100 | 100 | 100 | 0.8 s | 0 | 200 ms |
| `/en` | 96 | 100 | 100 | 100 | 0.8 s | 0 | 210 ms |

First load: 250 KB in total, 146 KB of it JavaScript (limit 150 KB) and 89 KB the font.

## Follow-ups

- **JavaScript budget (FE-03).** Next.js and React already take most of the 150 KB. GSAP and Lenis have to load after the first paint, or the limit has to be discussed with Steven with the numbers in hand.
- **404 without JavaScript.** Next.js answers status 404 but draws the page in the browser, because the root layout is inside `[locale]`. The alternative, `global-not-found`, is still experimental. Review in FE-08.
- FE-05 adds the project addresses to `getPathname` and to `routing.ts`.

## Close-out

2026-12-31. The site runs in Spanish and English with the approved look, the side bar, the footer and the 404 page.

| AC | Evidence |
| --- | --- |
| AC1 | Build output: `/es` and `/en` prerendered; `lang` checked by Playwright |
| AC2–AC4 | Playwright, on desktop (1440 px) and phone (360 px) |
| AC5 | `lint`, `typecheck`, `test` (3), `build` and `e2e` (32) green; `npm audit`: 0 vulnerabilities |
| AC6 | Without `nav.email` in `en.json`, and with `shared/` importing a module, both tests fail and name the culprit; reverted |
| AC7 | `e2e/headers.spec.ts` |
| AC8 | Playwright: seven widths from 360 to 1920 px, skip link, reduced motion; captures reviewed |
| AC9 | Table above |

CI has not run yet: it needs the repository on GitHub. Simplicity check: no skills, hooks or MCP servers were added; no component library.
