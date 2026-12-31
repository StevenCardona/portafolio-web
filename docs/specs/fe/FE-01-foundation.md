# FE-01 — Foundation

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-01-foundation` |
| Depends on | FE-00 |
| Repos touched | this repo; new GitHub repo `StevenCardona/portafolio-web` |

## Goal

A running, empty-but-real Next.js site: tokens and fonts from FE-00 in both colour schemes, es/en routing with localized paths, the layout shell (header with the flag language switch and the theme toggle, footer, skip link, grain), quality tooling, tests, CI and the public GitHub repository with `main`/`dev` protection. Every later spec only adds sections.

## Scope

**In:**

- `git init`, `.gitignore` (incl. `assets-src/`, `.lighthouseci/`), public repo (with OK), `main` + `dev`, branch protection, PR template, Dependabot.
- Next.js (current stable, App Router), TypeScript strict + `noUncheckedIndexedAccess`, Tailwind 4 with tokens in `globals.css`, `next/font` families from FE-00.
- next-intl: locales `es` (default, no prefix) and `en`; `pathnames` for `/projects/[slug]` → `/proyectos/[slug]` and `/lab` → `/laboratorio`; `messages/es.json` and `en.json` with layout keys; `LanguageSwitch` that shows the flag and code of the other language (D-25), keeps the current page and the current anchor.
- Colour schemes (D-26): `next-themes` provider (`attribute="data-theme"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange` off so the CSS colour transition runs), dark and light tokens in `globals.css`, `.stage-dark` class, `ThemeToggle` (sun/moon icon, accessible label from messages, rendered only after mount to avoid a hydration mismatch).
- Layout: `SiteHeader` (anchors, language switch, theme toggle, hide on scroll down / show on scroll up), `MobileMenu`, `SiteFooter`, `SkipLink`, `Grain`, `not-found.tsx`; home with empty section placeholders and their anchor ids (KB 05 §2).
- Base metadata (`buildMetadata` with title template, `metadataBase` from `NEXT_PUBLIC_SITE_URL`, alternates) — completed in FE-09.
- Security headers of deployment §4 in `next.config.ts`.
- Tooling: oxlint (`--deny-warnings`), Prettier, Vitest (+ message parity test, architecture import test), Playwright (smoke: `/` and `/en` render, no console errors; reduced-motion project; keyboard skip link), npm scripts of AGENTS §9.
- CI workflow (quality, audit, e2e) of version-control §5.
- Skills of tooling.md marked "FE-01"; MCP `context7`, `next-devtools` in `.mcp.json`; (optional, with OK) the Claude Code setup of tooling.md §5.
- Merge AS-01's minimal `package.json` scripts if it already exists.

**Out:** content loader (FE-02), motion (FE-03), sections.

## Decisions

- Port 3004 (D-22). Node version pinned in `.nvmrc` (24).
- `typedRoutes` enabled if compatible with next-intl pathnames (checked with context7); otherwise next-intl's typed `Link` is the guard.

## Tasks

- [ ] 1. Repo + branches + protection + templates (OK for each GitHub action).
- [ ] 2. Scaffold Next.js; strict TS; Tailwind tokens; fonts.
- [ ] 3. next-intl routing, pathnames, messages, `LanguageSwitch` with flags.
- [ ] 3b. `next-themes`, both token sets, `ThemeToggle`.
- [ ] 4. Layout components and home placeholders.
- [ ] 5. Base SEO helper and security headers.
- [ ] 6. Lint, format, Vitest (parity + architecture tests), Playwright (smoke, reduced motion, skip link).
- [ ] 7. CI workflow; Dependabot.
- [ ] 8. Skills + MCP config; update AGENTS §9 with the real scripts.

## Acceptance criteria

- [ ] AC1 — `npm run dev` serves `/` (es) and `/en` (en) with header, footer and section placeholders; `<html lang>` correct.
- [ ] AC2 — The language switch on `/` shows the US flag + "EN" and goes to `/en`; there it shows the Colombian flag + "ES" and comes back; `/laboratorio` ↔ `/en/lab` resolves (placeholder page); the switch has an accessible name in both languages.
- [ ] AC2b — With the system in dark mode the first visit is dark, and in light mode it is light, with no flash of the other theme on reload (Playwright `colorScheme` emulation + screenshot of the first paint). The toggle switches the scheme, the choice survives a reload, and the hero placeholder stays dark in light mode.
- [ ] AC3 — `npm run lint`, `typecheck`, `test`, `build`, `e2e` green locally and in CI on the first PR.
- [ ] AC4 — Removing a key from `en.json` makes the parity test fail; importing a module from another module makes the architecture test fail (both demonstrated, then reverted).
- [ ] AC5 — Response headers include the CSP and the others of deployment §4 (`curl -I` on `next start`).
- [ ] AC6 — Header hides on scroll down and shows on scroll up; with reduced motion it stays visible without transition.
- [ ] AC7 — Lighthouse mobile on the production build: Performance ≥ 95, Accessibility 100, SEO ≥ 90 (empty shell baseline).

## Performance and accessibility

Baseline JS weight of the shell recorded (target well under 100 KB so sections have room).

## Follow-ups

## Close-out
