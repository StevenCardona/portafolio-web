# FE-01 — Foundation

| Field | Value |
| --- | --- |
| Status | In progress |
| Branch | `spec/fe-01-foundation` |
| Depends on | FE-00 |
| Repos touched | this repo; the GitHub repo is created at the end, with Steven's OK |

## Goal

A running Next.js site with the approved look and nothing else: tokens, fonts, side bar, Spanish and English, footer and 404 page, with the quality checks every later spec relies on. Later specs only add sections.

## Scope

**In:**

- Next.js (App Router), TypeScript strict + `noUncheckedIndexedAccess`, Tailwind 4 with the tokens of [`../../design/shared/tokens.css`](../../design/shared/tokens.css) in `src/app/globals.css`, self-hosted Archivo and JetBrains Mono.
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
- Pathnames in Spanish (`/proyectos/[slug]`) are added in FE-05 with the page they belong to.
- The contact links live in `src/shared/layout/contactLinks.ts` until FE-02 moves them to `content/site.json`.
- No new skills, MCP servers or Claude Code hooks are installed: the bundled Next.js docs (`node_modules/next/dist/docs`) were enough.

## Tasks

- [ ] 1. Packages, TypeScript, Next.js config with security headers, lint and format.
- [ ] 2. Tokens, fonts and base styles.
- [ ] 3. Languages: routing, messages, navigation.
- [ ] 4. Side bar, language switch, footer, skip link, 404, home placeholder.
- [ ] 5. Metadata and favicon.
- [ ] 6. Unit and browser tests.
- [ ] 7. CI, PR template, Dependabot.
- [ ] 8. Docs: AGENTS §9 and README with the real commands.

## Acceptance criteria

- [ ] AC1 — `/` is in Spanish and `/en` in English, each with its own `<html lang>`; both are prerendered (build output).
- [ ] AC2 — The language switch on `/` shows the United States flag and goes to `/en`; there it shows the Colombian flag and comes back. It keeps the anchor. Its accessible name is in both languages (Playwright).
- [ ] AC3 — The side bar is on the right on desktop and at the bottom on phones, with its seven entries; every link points to the approved address (Playwright).
- [ ] AC4 — An unknown address shows the 404 page in its language with status 404 (Playwright).
- [ ] AC5 — `lint`, `typecheck`, `test`, `build` and `e2e` are green; `npm audit --audit-level=high` is clean.
- [ ] AC6 — Removing a key from `en.json` fails the parity test; importing a module from `shared/` fails the import test (both shown, then reverted).
- [ ] AC7 — The production server answers with every header of deployment §4.
- [ ] AC8 — No horizontal overflow at 360, 768, 1024, 1440 and 1920 px; keyboard and reduced motion checked.
- [ ] AC9 — Lighthouse mobile on the production build: Performance ≥ 95, Accessibility 100, SEO ≥ 90.

## Performance and accessibility

## Follow-ups

## Close-out
